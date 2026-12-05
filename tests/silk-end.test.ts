import {describe,expect,it} from 'vitest';
import {CHAPTER_FIVE as originalCaves} from '../src/chapter-five-original';
import {reviseSilkEnd} from '../src/revise-silk-end';
import {DELTAS,type GameEvent,type InputFrame,type LevelDefinition,type Point} from '../src/core/types';
import {levelHash,Simulation} from '../src/core/simulation';
import {portalTarget} from '../src/core/passages';
import {routesSilkEnd} from '../tools/routes-silk-end';
import {solve} from '../tools/solution';

const cave=(id:string)=>reviseSilkEnd(originalCaves.find(level=>level.id===id)!);
const cell=(p:Point)=>`${p.x},${p.y}`;
const steps=Object.values(DELTAS);

// Grant all moveable occupants, ore and destructible ordinary walls. Test the
// remaining severed connections with normal portal transfers in both directions.
function reachable(level:LevelDefinition,closed:string[],allowMining:boolean,blocked:string[]=[]){
  const sim=new Simulation(level);
  const devices=[...level.mechanisms!.gates,...level.passages!.doors];
  const locked=new Set([...blocked,...devices.filter(d=>closed.includes(d.id)).map(cell)]);
  const devicesOpen=new Set(devices.filter(d=>!closed.includes(d.id)).map(cell));
  const fixed=new Set([...level.mechanisms!.levers,...level.mechanisms!.dispensers,...level.mining!.pits].map(cell));
  const queue:Point[]=[sim.state.player],seen=new Set(queue.map(cell));
  for(let i=0;i<queue.length;i++)for(const d of steps){
    const p={x:queue[i].x+d.x,y:queue[i].y+d.y},key=cell(p);
    if(locked.has(key)||fixed.has(key))continue;
    const terrain=sim.terrainAt(p.x,p.y);
    if(!devicesOpen.has(key)&&(terrain==='steel'||terrain==='bedrock'&&!allowMining))continue;
    const dest=portalTarget(level,p.x,p.y)??p;
    if(!locked.has(cell(dest))&&!seen.has(cell(dest))){seen.add(cell(dest));queue.push(dest);}
  }
  return seen;
}

function proof(level:LevelDefinition,name:string){
  const route=routesSilkEnd(level,{main:level.route})[name];
  const full=solve({...level,route}),sim=new Simulation(level);
  const events:Array<GameEvent & {tick:number}>=[];
  for(const frame of full.exportReplay().inputs){
    for(const e of sim.step(frame))events.push({...e,tick:sim.state.tick});
  }
  expect(sim.state.status).toBe('won');
  return {sim,events};
}

function omitAt(level:LevelDefinition,frames:InputFrame[],forbidden:Point){
  const sim=new Simulation(level);
  for(const frame of frames){
    const d=frame.direction&&DELTAS[frame.direction];
    const reaches=d&&sim.state.player.x+d.x===forbidden.x&&sim.state.player.y+d.y===forbidden.y;
    sim.step(reaches?{}:frame);
  }
  return sim;
}

describe('48 · western store and haulage switch',()=>{
  const level=cave('48');
  it('west ore and every early control leave G2 beyond bedrock; the closed delivery gate isolates the exit even after all mining',()=>{
    const start=reachable(level,['RETURN','DELIVERY'],false);
    expect(start.has('5,22')&&start.has('9,25')).toBe(true);
    const lever=level.mechanisms!.levers.find(l=>l.id==='G2')!;
    expect(steps.some(d=>start.has(cell({x:lever.x+d.x,y:lever.y+d.y})))).toBe(false);
    expect(start.has('5,6')).toBe(false);
    expect(reachable(level,['DELIVERY'],true).has('5,6')).toBe(false);
    expect(reachable(level,[],true).has('5,6')).toBe(true);
  });
  it('stopping after one worker needs eastern ore; the west store buys out the northern trip while a second worker emerges',()=>{
    const direct=proof(level,'main'),store=proof(level,'expanded');
    expect(direct.sim.state.mining!.pits.P1.spawned).toBe(1);
    expect(store.sim.state.mining!.pits.P1.spawned).toBe(2);
    for(const run of [direct,store]){
      expect(run.sim.state.mechanisms!.gates).toMatchObject({CROSSCUT:false,DELIVERY:true,RETURN:true});
      expect(run.sim.state.mining!.pits.P1.active).toBe(false);
    }
    expect(store.events.filter(e=>e.type==='diamond'&&e.x<11)).toHaveLength(2);
    expect(store.events.filter(e=>e.type==='diamond'&&e.y<13)).toHaveLength(0);
    expect(direct.events.filter(e=>e.type==='diamond'&&e.y<13).length).toBeGreaterThan(0);
    for(const id of ['P1','G2']){
      const lever=level.mechanisms!.levers.find(l=>l.id===id)!;
      const skipped=omitAt(level,direct.sim.inputs,lever);
      expect(skipped.state.mechanisms!.gates.DELIVERY).toBe(false);
      expect(skipped.state.status).not.toBe('won');
    }
  });
});

describe('49 · two moon-key treatments',()=>{
  const level=cave('49');
  it('the sun seal and its downstream return control withstand backwards entry, and the moon seal alone protects the exit',()=>{
    const west=reachable(level,['SUN','RETURN'],true);
    expect(west.has('50,20')).toBe(false);
    expect(west.has('39,16')).toBe(false);
    expect(reachable(level,['MOON'],true).has('57,4')).toBe(false);
    expect(reachable(level,[],true).has('57,4')).toBe(true);
  });
  it('all ore plus every non-ruby transformation falls below quota',()=>{
    const {entities}=new Simulation(level).state;
    const ore=entities.reduce((n,e)=>n+(e.kind==='diamond'?3:e.kind==='emerald'?1:0),0);
    expect(ore).toBe(25);
    // A lone colour-changing blue/purple beetle can never supply a fusion.
    const ordinary=entities.filter(e=>e.kind==='crawler'||e.kind==='purple-crawler').length;
    const white=entities.filter(e=>e.kind==='crystal-crawler'||e.kind==='digger').length;
    expect(ordinary).toBe(1);
    expect(level.mining!.pits).toHaveLength(0);
    expect(ore+3*(white+Math.floor(ordinary/2))).toBeLessThan(level.quota);
  });
  it('both treatments win; the brood route releases the moon key on a hatch before the player disturbs the drop rock',()=>{
    const direct=proof(level,'main'),brood=proof(level,'south');
    expect(direct.sim.state.silk!.fed).toBe(0);
    expect(direct.sim.entityAt(51,19)).toBeUndefined();
    const birth=brood.events.find(e=>e.type==='hatch')!;
    expect(brood.events).toContainEqual({...birth,type:'key-drop'});
    const support=brood.events.find(e=>e.type==='dig'&&e.x===51&&e.y===20);
    expect(support?.tick??Infinity).toBeGreaterThan(birth.tick);
    expect(brood.events.some(e=>e.type==='diamond'&&e.y<14&&e.tick>birth.tick-150&&e.tick<birth.tick)).toBe(true);
    expect(brood.sim.state.passages!.doors).toEqual(['SUN','MOON']);
    for(const door of level.passages!.doors){
      expect(omitAt(level,direct.sim.inputs,door).state.status).not.toBe('won');
    }
  });
});

describe('50 · support, drill access and moon portal',()=>{
  const level=cave('50');
  it('the initial west cannot operate the return switch, reach the torch or reach the main shaft without drilling',()=>{
    const west=reachable(level,['RETURN'],false);
    expect(west.has('28,22')).toBe(false);
    expect(west.has('35,23')).toBe(false);
    expect(west.has('48,24')).toBe(false);
  });
  it('sun-locked ore cannot be replaced by every finite outside reward',()=>{
    const outside=reachable(level,['SUN'],true);
    expect(outside.has('50,24')).toBe(false);
    const {entities}=new Simulation(level).state;
    const value=(kind:string)=>({diamond:3,emerald:1,spider:2,crawler:2,'purple-crawler':2,
      'key-crawler':2,digger:3,'crystal-crawler':3}[kind]??0);
    const rewards=entities.filter(e=>outside.has(cell(e))).reduce((n,e)=>n+value(e.kind),0);
    const reserve=level.mining!.pits.reduce((n,p)=>n+3*p.stock!,0);
    expect(rewards+reserve).toBeLessThan(level.quota);
  });
  it('the two occupied tiles and final moon door separately cut off the exit with every other lock, seam and portal granted',()=>{
    for(const tile of ['35,29','35,28']){
      const reachableWithoutTile=reachable(level,[],true,[tile]);
      expect(reachableWithoutTile.has('36,29')).toBe(true);
      expect(reachableWithoutTile.has('6,4')).toBe(false);
    }
    expect(reachable(level,['MOON'],true).has('6,4')).toBe(false);
    expect(reachable(level,[],true).has('6,4')).toBe(true);
  });
  it('the stable support falls only when taken; its rock must then be parked to use the shaft from the side',()=>{
    const s=new Simulation(level);
    const rock=s.entityAt(35,28)!.id;
    for(let i=0;i<10;i++)s.step();
    expect(s.entityAt(35,28)?.id).toBe(rock);
    s.state.player={x:36,y:29,direction:'left'};
    s.step({direction:'left',snap:true});
    expect(s.entityAt(35,29)?.id).toBe(rock);
    s.step();s.step({direction:'left'});
    expect(s.entityAt(34,29)?.id).toBe(rock);
    expect(s.state.player).toMatchObject({x:35,y:29});
    s.step({direction:'up'});s.step({direction:'up'});
    expect(s.state.player).toMatchObject({x:5,y:5});
  });
  it('frames the support, parking recess and portal on approach, and the moon door and exit on arrival',()=>{
    const within=(v:{x:number;y:number;width:number;height:number},p:Point)=>p.x>=v.x&&p.x<v.x+v.width&&p.y>=v.y&&p.y<v.y+v.height;
    for(const [x,y,targets] of [[36,29,[[35,28],[35,29],[34,29],[35,27]]],[5,5,[[5,5],[6,5],[6,4]]]] as const){
      const room=level.lookouts!.find(v=>v.at.x===x&&v.at.y===y)!.room;
      for(const [tx,ty] of targets)expect(within(room,{x:tx,y:ty})).toBe(true);
    }
  });
  it('permits a southern-only breakthrough and distinguishes support work before or after fetching the moon key',()=>{
    for(const name of ['main','earlySupport','pitFirst']){
      const {sim,events}=proof(level,name);
      const support=events.find(e=>e.type==='emerald'&&e.x===35&&e.y===29)!;
      const moon=events.filter(e=>e.type==='key').at(-1)!;
      expect(support.tick<moon.tick).toBe(name==='earlySupport');
      expect(sim.entityAt(34,29)?.kind).toBe('rock');
      expect(sim.state.mining!.pits.P1.spawned).toBe(name==='pitFirst'?1:0);
      if(name==='main'){
        for(const target of [{x:35,y:29},...level.passages!.doors]){
          expect(omitAt(level,sim.inputs,target).state.status).not.toBe('won');
        }
      }
      if(name==='pitFirst'){
        expect(sim.state.mechanisms!.gates.WORK).toBe(false);
        expect(sim.terrainAt(25,20)).toBe('bedrock');
        expect(sim.terrainAt(29,28)).toBe('empty');
      }
    }
  },15000);
});

it('preserves the source mesh and device definitions for historical offline runs',()=>{
  const before=originalCaves.map(levelHash);
  for(const original of originalCaves){
    const current=reviseSilkEnd(original);
    if(['48','49','50'].includes(original.id))expect(levelHash(current)).not.toBe(levelHash(original));
    else expect(current).toBe(original);
  }
  expect(originalCaves.map(levelHash)).toEqual(before);
});
