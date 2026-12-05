import {describe,expect,it} from 'vitest';
import {DRAIN_ROW_TICKS,QUICKSAND_TICKS} from '../src/core/hydrology';
import {levelHash,runReplay,Simulation,validateLevel} from '../src/core/simulation';
import {BEETLE_RULES_VERSION,HYDRO_RULES_VERSION,type LevelDefinition} from '../src/core/types';

function cave(rows:string[]):LevelDefinition {
  const width=Math.max(...rows.map(row=>row.length))+2;
  const border='X'.repeat(width), map=[border,...rows.map(row=>'X'+row.padEnd(width-2,'X')+'X'),border];
  return {id:'test',name:'',subtitle:'',hint:'',solution:'',route:'',difficulty:1,parTicks:0,
    map,width,height:map.length,quota:1,timeSeconds:90,rulesVersion:HYDRO_RULES_VERSION};
}

function withSluice(level:LevelDefinition,x=2,y=1):LevelDefinition {
  return {...level,hydrology:{sluice:'drain'},
    mechanisms:{levers:[{id:'drain',x,y,label:'A',gates:[],dispensers:[]}],gates:[],dispensers:[]}};
}

function wait(sim:Simulation,ticks:number) {
  for(let i=0;i<ticks;i++)sim.step();
}

describe('terrain version and sluice validation',()=>{
  it.each(['!', '~', ':'])('limits terrain %s to the new rule set',tile=>{
    const level=cave(['P'+tile+'ME']);
    expect(()=>validateLevel(level)).not.toThrow();
    expect(()=>validateLevel({...level,rulesVersion:BEETLE_RULES_VERSION})).toThrow('unknown tile');
  });
  it('requires water and a valid control and takes its binding into the map hash',()=>{
    const level=withSluice(cave(['P# M~E']));
    expect(()=>validateLevel(level)).not.toThrow();
    expect(()=>validateLevel({...level,hydrology:{sluice:'missing'}})).toThrow('unknown sluice');
    expect(()=>validateLevel(withSluice(cave(['P# ME'])))).toThrow('no water');
    expect(()=>validateLevel({...level,hydrology:undefined})).toThrow('lever links');
    expect(()=>validateLevel(withSluice(cave(['P~#ME'])))).toThrow('invalid device');
    expect(levelHash(level)).not.toEqual(levelHash({...level,hydrology:{sluice:'other'}}));
  });
});

describe('acid and flooded cells',()=>{
  it('dissolves each falling rock or gem on entry and keeps the acid in place',()=>{
    const sim=new Simulation(cave(['P   E',' RMD ',' !!! ']));
    sim.step();
    expect(sim.state.entities).toEqual([]);
    expect(sim.state.points).toBe(0);
    expect(sim.state.terrain[3].slice(2,5)).toEqual(['acid','acid','acid']);
  });
  it('permits snapping beside acid and kills the first step into it',()=>{
    const sim=new Simulation(cave(['P!ME']));
    sim.step({direction:'right',snap:true});
    expect(sim.state.status).toBe('playing');
    sim.step({direction:'right'});
    expect(sim.state.player).toMatchObject({x:2,y:1});
    expect(sim.state.status).toBe('dead');
  });
  it('lets a loose key sink through water and dissolve if it reaches acid',()=>{
    const sim=new Simulation(cave(['P  ME',' X~XX',' X!XX']));
    sim.state.beetles!.drops.push({id:'sun',seal:'sun',x:3,y:1,bornTick:0});
    sim.step();expect(sim.state.beetles!.drops[0]).toMatchObject({x:3,y:2});
    sim.step();expect(sim.state.beetles!.drops).toEqual([]);
    expect(sim.terrainAt(3,3)).toBe('acid');
  });
  it.each(['~',':'])('blocks walking or digging through %s',tile=>{
    const sim=new Simulation(cave(['P'+tile+'ME']));
    sim.step({direction:'right',snap:true});sim.step({direction:'right'});
    expect(sim.state.player.x).toBe(1);
    expect(sim.state.status).toBe('playing');
    expect(sim.terrainAt(2,1)).not.toBe('empty');
  });
  it('sinks rock and gems through water and prevents dry-side snap collection',()=>{
    const sim=new Simulation(cave(['   DRE','P  ~~X','   ~~X']));
    sim.step();sim.step({direction:'down'});
    expect(sim.entityAt(4,3)?.kind).toBe('diamond');
    expect(sim.entityAt(5,3)?.kind).toBe('rock');
    sim.step({direction:'right'});sim.step({direction:'right'});
    sim.step({direction:'right',snap:true});sim.step({direction:'right'});
    expect(sim.state.points).toBe(0);
    expect(sim.state.player).toMatchObject({x:3,y:3});
    expect(sim.entityAt(4,3)?.kind).toBe('diamond');
  });
  it('lowers all pools in world-row order, preserves the floor, and never refills on repeated snaps',()=>{
    const level=withSluice(cave(['P#    E','~M X~ X',' XXXXXX','~~ X~~X']));
    const sim=new Simulation(level);
    const flip=()=>sim.step({direction:'right',snap:true});
    flip();wait(sim,DRAIN_ROW_TICKS-2);flip();
    expect(sim.terrainAt(1,2)).toBe('water');
    expect(sim.state.hydrology?.nextDrainTick).toBe(1+DRAIN_ROW_TICKS);
    wait(sim,1);
    expect(sim.terrainAt(1,2)).toBe('empty');expect(sim.terrainAt(5,2)).toBe('empty');
    expect(sim.terrainAt(1,4)).toBe('water');expect(sim.terrainAt(5,4)).toBe('water');
    const checkpoint=JSON.parse(JSON.stringify(sim.exportReplay()));
    const restored=runReplay(level,checkpoint);
    wait(sim,DRAIN_ROW_TICKS);wait(restored,DRAIN_ROW_TICKS);
    expect(restored.state).toEqual(sim.state);
    expect(sim.state.terrain.flat()).not.toContain('water');
    expect(sim.terrainAt(4,4)).toBe('steel');
    flip();expect(sim.state.hydrology).toEqual({opened:true});
    expect(sim.state.mechanisms?.levers.drain).toBe(true);
    sim.reset();
    expect(sim.terrainAt(5,4)).toBe('water');expect(sim.state.hydrology).toEqual({opened:false});
  });
  it('makes a submerged gem collectible once its own row dries',()=>{
    const sim=new Simulation(withSluice(cave(['P#M E','  ~XX'])));
    sim.step({direction:'right',snap:true});sim.step({direction:'down'});
    sim.step({direction:'right'});sim.step({direction:'right',snap:true});
    expect(sim.state.points).toBe(0);
    sim.step();sim.step({direction:'right',snap:true});
    expect(sim.state.points).toBe(1);expect(sim.state.open).toBe(true);
  });
  it('keeps the sluice closed when an occupied gate prevents a linked switch',()=>{
    const level=withSluice(cave(['P  ~ME','X#XXXX']),2,2);
    level.mechanisms!.gates=[{id:'gate',label:'B',x:2,y:1,open:true}];
    level.mechanisms!.levers[0].gates=['gate'];
    const sim=new Simulation(level);
    sim.step({direction:'right'});
    expect(sim.step({direction:'down',snap:true})).toContainEqual({type:'blocked',x:2,y:2});
    wait(sim,2*DRAIN_ROW_TICKS);
    expect(sim.state.hydrology).toEqual({opened:false});
    expect(sim.terrainAt(4,1)).toBe('water');
  });
  it('allows beetles on newly exposed floor and keeps them out of water, acid and sand',()=>{
    const level=withSluice(cave(['P# M E ','XXXXXXX','>  ~~!:']));
    const sim=new Simulation(level),beetle=sim.state.entities.find(e=>e.kind==='crawler')!;
    const visited=new Set<number>();
    for(let i=0;i<24;i++){sim.step();visited.add(beetle.x);}
    expect([...visited].sort()).toEqual([1,2,3]);
    sim.step({direction:'right',snap:true});visited.clear();
    for(let i=0;i<36;i++){sim.step();visited.add(beetle.x);}
    expect([...visited].sort()).toEqual([1,2,3,4,5]);
    const sand=new Simulation(cave(['P ME','XXXX','>  :']));
    wait(sand,9);
    expect(sand.state.entities.find(e=>e.kind==='crawler')!.x).toBe(2);
  });
});

describe('quicksand kinetics',()=>{
  it('holds a rock for the same duration in every cell and resumes from midway through a shaft',()=>{
    const level=cave(['P R   ME','XX:XXXXX','XX:XXXXX','XX XXXXX']);
    const sim=new Simulation(level);
    sim.step();
    const rock=sim.entityAt(3,2)!;
    expect(rock.sandEnteredTick).toBe(1);
    wait(sim,QUICKSAND_TICKS-1);
    expect(rock.y).toBe(2);
    const restored=runReplay(level,JSON.parse(JSON.stringify(sim.exportReplay())));
    sim.step();
    expect(rock).toMatchObject({y:3,sandEnteredTick:1+QUICKSAND_TICKS});
    wait(sim,QUICKSAND_TICKS-1);
    expect(rock.y).toBe(3);
    sim.step();wait(restored,QUICKSAND_TICKS+1);
    expect(restored.state).toEqual(sim.state);
    expect(rock).toMatchObject({y:4,falling:true});
    expect(rock.sandEnteredTick).toBeUndefined();
  });
  it('holds an obstructed rock in sand until the landing clears, even beside an open cell',()=>{
    const sim=new Simulation(cave(['  R   ME','  :     ',' P.XXXXX']));
    wait(sim,QUICKSAND_TICKS+6);
    const rock=sim.entityAt(3,2)!;
    expect(rock).toMatchObject({kind:'rock',sandEnteredTick:1});
    sim.step({direction:'right',snap:true});
    expect(rock.y).toBe(3);expect(rock.sandEnteredTick).toBeUndefined();
  });
  it('allows pushing into a shaft, keeps its exit lethal and offers time to step aside',()=>{
    const level=cave(['PR: ME','     X']);
    const play=(escape:boolean)=>{
      const sim=new Simulation(level);
      sim.step({direction:'right'});
      expect(sim.entityAt(3,1)?.sandEnteredTick).toBe(1);
      sim.step({direction:'down'});sim.step({direction:'right'});
      wait(sim,QUICKSAND_TICKS-3);
      expect(sim.state.status).toBe('playing');
      if(escape)sim.step({direction:'left'});else sim.step();
      sim.step();
      return sim;
    };
    expect(play(false).state.status).toBe('dead');
    const survivor=play(true);expect(survivor.state.status).toBe('playing');
    expect(survivor.entityAt(3,2)?.kind).toBe('rock');
  });
  it('lets only rock enter sand, with both gem types resting on top',()=>{
    const sim=new Simulation(cave(['PRMDE','X:::X']));
    wait(sim,2*QUICKSAND_TICKS);
    expect(sim.entityAt(2,2)?.kind).toBe('rock');
    expect(sim.entityAt(3,1)?.kind).toBe('emerald');
    expect(sim.entityAt(4,1)?.kind).toBe('diamond');
  });
});
