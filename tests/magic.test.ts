import {describe,expect,it} from 'vitest';
import {Simulation,hash,levelHash,runReplay,validateLevel} from '../src/core/simulation';
import {type LevelDefinition,type Kind} from '../src/core/types';
import {checkedReplay} from '../src/core/replay-validation';
import {LEVELS} from '../src/levels';

const VERSION='emerald-hollows/10';
function cave(input='R',output=' '):LevelDefinition {
  const map=['XXXXXXXXX',`XP ${input}  MEX`,'XXX XXXXX','XXX#XXXXX',`XXX${output}XXXXX`,'XXX XXXXX','XXXXXXXXX'];
  return {id:'magic-test',name:'',subtitle:'',hint:'',solution:'',route:'',difficulty:1,parTicks:0,map,width:9,height:7,quota:1,timeSeconds:90,rulesVersion:VERSION,
    magic:{groups:[{id:'A',label:'A',durationTicks:3,tiles:[{x:3,y:3}]}]}};
}
function hit(sim:Simulation,kind:Kind='rock',x=3,y=2){
  sim.state.entities.push({id:Math.max(0,...sim.state.entities.map(e=>e.id))+1,x,y,kind,falling:true,direction:'down'});
  sim.step();
}
describe('versioned magic walls',()=>{
  it.each([['R','emerald'],['M','diamond'],['D','rock']])('converts falling %s into %s without scoring or a same-tick second move',(input,kind)=>{
    const sim=new Simulation(cave(input));sim.step();sim.step();
    expect(sim.entityAt(3,4)).toMatchObject({kind,falling:true,bornTick:2});
    expect(sim.state.magic).toEqual({groups:{A:{startedAt:2}},converted:1,lost:0});
    expect(sim.state.points).toBe(0);sim.step();expect(sim.entityAt(3,5)?.kind).toBe(kind);
  });
  it('does not start on a stationary or unsupported input',()=>{
    const unsupported=new Simulation(cave(' '));hit(unsupported,'ruby');
    expect(unsupported.state.magic?.groups.A.startedAt).toBeUndefined();expect(unsupported.entityAt(3,2)?.kind).toBe('ruby');
    const sim=new Simulation(cave(' '));sim.state.entities.push({id:99,x:3,y:2,kind:'rock',falling:false,direction:'down'});sim.step();
    expect(sim.state.magic?.groups.A.startedAt).toBeUndefined();expect(sim.entityAt(3,2)?.falling).toBe(false);
  });
  it.each(['.','~','#','M'])('consumes and starts on blocked outlet %s',output=>{
    const sim=new Simulation(cave('R',output));if(output==='M')sim.state.terrain[5][3]='steel';
    sim.step();sim.step();expect(sim.entityAt(3,2)).toBeUndefined();
    expect(sim.state.magic).toEqual({groups:{A:{startedAt:2}},converted:0,lost:1});
    expect(sim.events.some(e=>e.type==='blocked'&&e.x===3&&e.y===4)).toBe(true);
  });
  it('accepts the last active tick, then holds unchanged forever',()=>{
    const sim=new Simulation(cave(' '));hit(sim);sim.state.entities=sim.state.entities.filter(e=>e.x!==3);sim.step();hit(sim,'emerald');
    expect(sim.entityAt(3,4)?.kind).toBe('diamond');sim.state.entities=sim.state.entities.filter(e=>e.x!==3);hit(sim);
    expect(sim.entityAt(3,2)).toMatchObject({kind:'rock',falling:false});expect(sim.state.magic?.groups.A.startedAt).toBe(1);
    for(let i=0;i<8;i++)sim.step();expect(sim.state.magic?.converted).toBe(2);
  });
  it('shares a group start across simultaneous inputs and separates independent clocks',()=>{
    const l=cave(' ');l.map=['XXXXXXXXX','XP    MEX','X       X','X#X#X#XXX','X       X','XXXXXXXXX','XXXXXXXXX'];
    l.magic!.groups=[{id:'A',label:'A',durationTicks:3,tiles:[{x:1,y:3},{x:3,y:3}]},{id:'B',label:'B',durationTicks:3,tiles:[{x:5,y:3}]}];
    const sim=new Simulation(l);for(const x of [1,3])sim.state.entities.push({id:Math.max(0,...sim.state.entities.map(e=>e.id))+1,x,y:2,kind:'rock',falling:true,direction:'down'});
    sim.step();expect(sim.state.magic?.converted).toBe(2);expect(sim.state.magic?.groups).toEqual({A:{startedAt:1},B:{}});
    hit(sim,'rock',5);expect(sim.state.magic?.groups.B.startedAt).toBe(2);
  });
  it('restores serialized state and replay identically across activation and expiry',()=>{
    const l=cave();const original=new Simulation(l);
    for(let tick=0;tick<6;tick++){const restored=new Simulation(l);restored.state=JSON.parse(JSON.stringify(original.state));original.step();restored.step();expect(hash(restored.state)).toBe(hash(original.state));}
    expect(runReplay(l,original.exportReplay()).state).toEqual(original.state);original.reset();expect(original.state.magic?.groups.A).toEqual({});
  });
  it('validates version, geometry, duration and unique cells and hashes authored magic',()=>{
    const l=cave();expect(()=>validateLevel({...l,rulesVersion:'emerald-hollows/9'})).toThrow(/magic/i);
    for(const durationTicks of [0,1.5,NaN])expect(()=>validateLevel({...l,magic:{groups:[{...l.magic!.groups[0],durationTicks}]}})).toThrow(/magic/i);
    expect(()=>validateLevel({...l,magic:{groups:[{...l.magic!.groups[0],tiles:[{x:3,y:2}]}]}})).toThrow(/magic/i);
    expect(()=>validateLevel({...l,magic:{groups:[l.magic!.groups[0],l.magic!.groups[0]]}})).toThrow(/magic/i);
    expect(levelHash(l)).not.toBe(levelHash({...l,magic:undefined}));
  });
  it('counts finite rock conversion potential when there are no starting gems',()=>{
    const l=cave();l.map[1]='XP R   EX';expect(()=>validateLevel(l)).not.toThrow();
    expect(()=>validateLevel({...l,quota:4})).toThrow('insufficient gems');
  });
  it('runs three distinct stages one per tick and preserves the single material item',()=>{
    const l=cave();l.map=['XXXXXXXXX','XP R  MEX','XXX XXXXX','XXX#XXXXX','XXX XXXXX','XXX#XXXXX','XXX XXXXX','XXX#XXXXX','XXX XXXXX','XXXXXXXXX'];l.height=l.map.length;
    l.magic!.groups=[3,5,7].map((y,i)=>({id:String(i),label:String(i),durationTicks:3,tiles:[{x:3,y}]}));
    const sim=new Simulation(l);sim.step();
    for(const [y,kind] of [[4,'emerald'],[6,'diamond'],[8,'rock']] as const){sim.step();expect(sim.entityAt(3,y)?.kind).toBe(kind);expect(sim.state.entities.filter(e=>e.x===3)).toHaveLength(1);}
    expect(sim.state.magic?.converted).toBe(3);expect(sim.state.points).toBe(0);
  });
  it.each(['open-gate','closed-gate','portal','key','player'])('rejects output occupied by %s',type=>{
    const l=cave();
    if(type.includes('gate'))l.mechanisms={gates:[{id:'gate',label:'G',x:3,y:4,open:type==='open-gate'}],levers:[],dispensers:[]};
    if(type==='portal')l.passages={keys:[],doors:[],portals:[{id:'a',pair:'p',x:3,y:4},{id:'b',pair:'p',x:2,y:1}]};
    const sim=new Simulation(l);if(type==='player')sim.state.player={x:3,y:4,direction:'down'};
    // Keep a key from falling away before the impact.
    if(type==='key'){sim.state.terrain[5][3]='steel';sim.state.beetles!.drops.push({id:'key',seal:'sun',x:3,y:4,bornTick:0});}
    sim.step();sim.step();expect(sim.state.magic?.lost).toBe(1);expect(sim.state.magic?.converted).toBe(0);
  });
  it('processes digging and drain completion before evaluating the outlet',()=>{
    const digging=new Simulation(cave('R','.'));digging.state.player={x:2,y:4,direction:'right'};digging.state.terrain[4][2]='empty';digging.step();digging.step({direction:'right',snap:true});
    expect(digging.state.magic?.converted).toBe(1);
    const l=cave('R','~');l.mechanisms={gates:[],dispensers:[],levers:[{id:'drain',label:'D',x:2,y:1,gates:[],dispensers:[]}]};l.hydrology={sluice:'drain'};
    const draining=new Simulation(l);draining.state.hydrology={opened:true,nextDrainTick:2};draining.step();draining.step();expect(draining.state.magic?.converted).toBe(1);
  });
  it('supports optional silk and roots in v10 without adding them to legacy states',()=>{
    const l=cave();l.silk={webs:[],spiders:[]};expect(()=>new Simulation(l)).not.toThrow();
    const rooted=cave();rooted.map[1]='XPWR  MEX';expect(new Simulation(rooted).state.roots?.colonies).toHaveLength(1);
    const legacy={...cave(),rulesVersion:'emerald-hollows/6',magic:undefined};const sim=new Simulation(legacy);
    expect(Object.hasOwn(sim.state,'magic')).toBe(false);expect(Object.hasOwn(sim.state,'roots')).toBe(false);expect(Object.hasOwn(sim.state,'silk')).toBe(false);
    expect(levelHash(legacy)).toBe(levelHash(Object.fromEntries(Object.entries(legacy).filter(([key])=>key!=='magic')) as unknown as LevelDefinition));
  });
  it('accepts recorded tool switches only when v10 has silk',()=>{
    const l=cave();l.silk={webs:[],spiders:[]};LEVELS.push(l);
    try {const sim=new Simulation(l);sim.step({toggleTool:true});expect(checkedReplay(sim.exportReplay())).toEqual(sim.exportReplay());}
    finally {LEVELS.pop();}
    const plain=cave();LEVELS.push(plain);
    try {const sim=new Simulation(plain);sim.step({toggleTool:true});expect(()=>checkedReplay(sim.exportReplay())).toThrow('Ungültige Eingaben');}
    finally {LEVELS.pop();}
  });
  it('keeps sideways-pushed rock resting and the flat wall asleep',()=>{
    const sim=new Simulation(cave(' '));sim.state.player={x:1,y:2,direction:'right'};sim.state.terrain[2][1]='empty';sim.state.terrain[2][2]='empty';
    sim.state.entities.push({id:99,x:2,y:2,kind:'rock',falling:false,direction:'down'});
    sim.step({direction:'right'});sim.step();
    expect(sim.entityAt(3,2)).toMatchObject({kind:'rock',falling:false});expect(sim.state.magic?.groups.A).toEqual({});
  });
  it('keeps rune terrain intact after an adjacent beetle explosion',()=>{
    const sim=new Simulation(cave(' '));sim.state.terrain[3][4]='empty';sim.state.entities.push({id:99,x:4,y:3,kind:'crawler',falling:false,direction:'down'});
    for(let i=0;i<60;i++)sim.step();expect(sim.state.beetles?.explosions).toBe(1);expect(sim.terrainAt(3,3)).toBe('magic-wall');
  });
});
