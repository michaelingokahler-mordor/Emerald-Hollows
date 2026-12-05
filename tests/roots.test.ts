import {describe, expect, it} from 'vitest';
import {levelHash, runReplay, Simulation, validateLevel} from '../src/core/simulation';
import {HYDRO_RULES_VERSION, type LevelDefinition} from '../src/core/types';

function cave(rows:string[]):LevelDefinition {
  const width=Math.max(...rows.map(row=>row.length))+2;
  const border='X'.repeat(width);
  const map=[border, ...rows.map(row=>'X'+row.padEnd(width-2,'X')+'X'), border];
  return {id:'root-test',name:'',subtitle:'',hint:'',solution:'',route:'',difficulty:1,parTicks:0,
    width,height:map.length,map,quota:3,timeSeconds:90,rulesVersion:'emerald-hollows/9'};
}
function wait(sim:Simulation,ticks:number) {
  for (let i=0;i<ticks;i++) sim.step();
}

describe('Corruption',()=>{
  it('only accepts cores in v9 and counts each core as one diamond',()=>{
    const level=cave(['P.WE']);
    expect(()=>validateLevel(level)).not.toThrow();
    expect(()=>validateLevel({...level,quota:4})).toThrow('insufficient gems');
    expect(()=>validateLevel({...level,rulesVersion:HYDRO_RULES_VERSION})).toThrow('unknown tile');
    expect(levelHash(level)).not.toEqual(levelHash({...level,map:cave(['PW.E']).map}));
  });
  it('keeps sealed cores dormant, wakes on a side dig, and gives twelve ticks of warning',()=>{
    const sim=new Simulation(cave(['P.WE']));
    wait(sim,24);
    expect(sim.state.roots!.colonies[0].awakeAt).toBeUndefined();
    sim.step({direction:'right',snap:true});
    expect(sim.state.roots!.colonies[0]).toMatchObject({awakeAt:25,nextPulse:37,targets:[{x:2,y:1}]});
    wait(sim,11);
    expect(sim.terrainAt(2,1)).toBe('empty');
    sim.step();
    expect(sim.terrainAt(2,1)).toBe('root');
    expect(sim.state.status).toBe('playing');
  });
  it('extends one cardinal layer from a common snapshot, without diagonal growth',()=>{
    const sim=new Simulation(cave(['P.E','   ',' W ','   ']));
    expect(sim.state.roots!.colonies[0].targets).toHaveLength(4);
    wait(sim,12);
    expect(sim.state.roots!.colonies[0].cells).toHaveLength(5);
    expect(sim.terrainAt(1,2)).toBe('empty');
    expect(sim.terrainAt(3,4)).toBe('empty');
    expect(sim.state.roots!.colonies[0].targets).toContainEqual({x:1,y:2});
  });
  it('lets the miner leave a threatened tile on the pulse and kills a miner who stays',()=>{
    const level=cave(['WP.E']);
    const caught=new Simulation(level);
    wait(caught,12);
    expect(caught.state.status).toBe('dead');
    expect(caught.entityAt(1,1)).toBeUndefined();
    const escaped=new Simulation(level);
    wait(escaped,11);
    escaped.step({direction:'right'});
    expect(escaped.state.status).toBe('playing');
    expect(escaped.terrainAt(2,1)).toBe('root');
  });
  it('holds a beetle-blocked front alive and keeps roots and crust through its explosion',()=>{
    const sim=new Simulation(cave(['W>XXXXP.E']));
    wait(sim,12);
    expect(sim.entityAt(1,1)).toBeUndefined();
    expect(sim.terrainAt(1,1)).toBe('root');
    wait(sim,48);
    expect(sim.state.beetles!.explosions).toBeGreaterThan(0);
    expect(sim.terrainAt(2,1)).toBe('root');
    wait(sim,12);
    expect(sim.entityAt(1,1)?.kind).toBe('diamond');
    expect(sim.terrainAt(2,1)).toBe('crust');
  });
  it('resolves a gate before a pulse and refuses to close it through live or petrified growth',()=>{
    const level=cave(['W #PE','XXX#X']);
    level.mechanisms={gates:[{id:'g',x:2,y:1,label:'',open:true}],dispensers:[],
      levers:[{id:'l',x:4,y:2,label:'',gates:['g'],dispensers:[]}]};
    const early=new Simulation(level);
    wait(early,11);early.step({direction:'down',snap:true});
    expect(early.entityAt(1,1)?.kind).toBe('diamond');
    expect(early.terrainAt(2,1)).toBe('wall');
    const late=new Simulation(level);
    wait(late,12);
    for(const terrain of ['root','crust']){
      expect(late.terrainAt(2,1)).toBe(terrain);
      expect(late.step({direction:'down',snap:true})).toContainEqual({type:'blocked',x:4,y:2});
      expect(late.state.mechanisms!.gates.g).toBe(true);
      wait(late,11);
    }
    expect(late.state.entities.filter(e=>e.kind==='diamond')).toHaveLength(1);
  });
  it('wakes on draining water and keeps acid, sand and portal endpoints clear',()=>{
    const level=cave(['  !XP#E',' :W~  X','XX XXX ','XX  XXX']);
    level.hydrology={sluice:'drain'};
    level.mechanisms={gates:[],dispensers:[],levers:[{id:'drain',x:6,y:1,label:'',gates:[],dispensers:[]}]};
    level.passages={keys:[],doors:[],portals:[{id:'a',pair:'p',x:3,y:3},{id:'b',pair:'p',x:4,y:4}]};
    const sim=new Simulation(level);
    wait(sim,8);
    expect(sim.state.roots!.colonies[0].awakeAt).toBeUndefined();
    sim.step({direction:'right',snap:true});wait(sim,4);
    expect(sim.state.roots!.colonies[0]).toMatchObject({awakeAt:13,nextPulse:25,targets:[{x:4,y:2}]});
    wait(sim,12);
    expect(sim.terrainAt(4,2)).toBe('root');
    expect(sim.terrainAt(3,3)).toBe('empty');
    expect(sim.terrainAt(3,1)).toBe('acid');
    expect(sim.terrainAt(2,2)).toBe('quicksand');
  });
  it('grows into newly drained water on the same tick as its scheduled pulse',()=>{
    const level=cave(['   XP#E',' W~XXXX']);
    level.hydrology={sluice:'drain'};
    level.mechanisms={gates:[],dispensers:[],levers:[{id:'drain',x:6,y:1,label:'',gates:[],dispensers:[]}]};
    const sim=new Simulation(level);
    wait(sim,7);
    sim.step({direction:'right',snap:true});
    wait(sim,3);
    expect(sim.terrainAt(3,2)).toBe('water');
    sim.step();
    expect(sim.terrainAt(3,2)).toBe('root');
  });
  it('merges a simultaneous common target, then leaves one ordinary diamond at each original core',()=>{
    const sim=new Simulation(cave(['W WXP.E']));
    wait(sim,12);
    expect(sim.state.roots!.colonies).toHaveLength(1);
    expect(sim.state.roots!.colonies[0].cores[0]).toEqual({x:1,y:1});
    expect(sim.state.roots!.colonies[0].cells).toHaveLength(3);
    wait(sim,12);
    expect(sim.state.roots!.colonies).toHaveLength(0);
    expect(sim.entityAt(1,1)?.kind).toBe('diamond');
    expect(sim.entityAt(3,1)?.kind).toBe('diamond');
    expect(sim.terrainAt(2,1)).toBe('crust');
  });
  it('does not advertise a new core diamond when its neighboring bud wakes in the harvest tick',()=>{
    const level=cave(['P#E','XXXX',' WW#']);
    level.mechanisms={gates:[{id:'g',x:4,y:3,label:'',open:false}],dispensers:[],
      levers:[{id:'l',x:2,y:1,label:'',gates:['g'],dispensers:[]}]};
    const sim=new Simulation(level);
    wait(sim,23);
    sim.step({direction:'right',snap:true});
    expect(sim.entityAt(2,3)?.kind).toBe('diamond');
    expect(sim.state.roots!.colonies[0].targets).toEqual([{x:4,y:3}]);
  });
  it.each(['D','R'])('catches %s above acid on a flat living tip and carries it after petrification',tile=>{
    const level=cave(['X'+tile+'XP#E','X#XXXX','X  XXX','W  XXX','X!!XXX']);
    level.mechanisms={gates:[{id:'g',x:2,y:2,label:'',open:false}],dispensers:[],
      levers:[{id:'l',x:5,y:1,label:'',gates:['g'],dispensers:[]}]};
    const missed=new Simulation(level);
    missed.step({direction:'right',snap:true});
    wait(missed,4);
    expect(missed.state.entities).toHaveLength(0);
    const caught=new Simulation(level);
    wait(caught,12);
    expect(caught.terrainAt(2,4)).toBe('root');
    caught.step({direction:'right',snap:true});
    wait(caught,10);
    expect(caught.entityAt(2,3)).toMatchObject({kind:tile==='R'?'rock':'diamond',falling:false});
    expect(caught.terrainAt(3,3)).toBe('empty');
    expect(caught.terrainAt(3,4)).toBe('empty');
    wait(caught,37);
    expect(caught.terrainAt(2,4)).toBe('crust');
    expect(caught.entityAt(2,3)).toMatchObject({kind:tile==='R'?'rock':'diamond',falling:false});
  });
  it('preserves crust in a neighboring beetle explosion and lets the miner collect the ordinary core gem',()=>{
    const sim=new Simulation(cave(['P.W XXE','XXXX>XX']));
    wait(sim,24);
    expect(sim.terrainAt(4,1)).toBe('crust');
    expect(sim.entityAt(3,1)?.kind).toBe('diamond');
    wait(sim,36);
    expect(sim.state.beetles!.explosions).toBe(1);
    expect(sim.terrainAt(4,1)).toBe('crust');
    sim.step({direction:'right'});
    sim.step({direction:'right'});
    expect(sim.state).toMatchObject({points:3,open:true});
    sim.step({direction:'right',snap:true});sim.step({direction:'right'});
    expect(sim.state.player).toMatchObject({x:3,y:1});
  });
  it('continues in the older clock after roots with different wake times meet',()=>{
    const level=cave(['P#E','XXX','W  #W']);
    level.mechanisms={gates:[{id:'g',x:4,y:3,label:'',open:false}],dispensers:[],
      levers:[{id:'l',x:2,y:1,label:'',gates:['g'],dispensers:[]}]};
    const sim=new Simulation(level);
    wait(sim,4);sim.step({direction:'right',snap:true});
    wait(sim,19);
    expect(sim.state.roots!.colonies).toHaveLength(1);
    expect(sim.state.roots!.colonies[0]).toMatchObject({awakeAt:0,nextPulse:36});
    wait(sim,11);expect(sim.entityAt(5,3)).toBeUndefined();
    sim.step();expect(sim.entityAt(5,3)?.kind).toBe('diamond');
  });
  it('keeps the existing older deadline when the younger colony is the one to make contact',()=>{
    const level=cave(['P#E','XXXX','W #W']);
    level.mechanisms={gates:[{id:'g',x:3,y:3,label:'',open:false}],dispensers:[],
      levers:[{id:'l',x:2,y:1,label:'',gates:['g'],dispensers:[]}]};
    const sim=new Simulation(level);
    wait(sim,4);sim.step({direction:'right',snap:true});
    wait(sim,12);
    expect(sim.state.roots!.colonies).toHaveLength(1);
    expect(sim.state.roots!.colonies[0].nextPulse).toBe(24);
    wait(sim,7);
    expect(sim.entityAt(4,3)?.kind).toBe('diamond');
  });
  it('replays checkpoints before growth and harvest and restores asleep/awake clocks on restart',()=>{
    const level=cave(['P.E','XXX','W ']);
    const sim=new Simulation(level);
    for(const n of [11,23]){
      wait(sim,n-sim.state.tick);
      const restored=runReplay(level, JSON.parse(JSON.stringify(sim.exportReplay())));
      const worker=new Simulation(level);
      worker.state=JSON.parse(JSON.stringify(sim.state));
      sim.step();restored.step();worker.step();
      expect(restored.state).toEqual(sim.state);
      expect(worker.state).toEqual(sim.state);
    }
    sim.reset();
    expect(sim.state).toEqual(new Simulation(level).state);
  });
});
