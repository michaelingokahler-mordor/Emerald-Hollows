import {describe,expect,it} from 'vitest';
import {MACHINE_ALTERNATES as alternatives,MACHINE_CAVES as caves} from '../src/revised-six-machines';
import {Simulation,runReplay} from '../src/core/simulation';
import {beetleReach} from '../src/core/beetles';
import {DELTAS,isCrawler,type LevelDefinition,type Point,type GameEvent,type InputFrame,type Direction} from '../src/core/types';
import {solve} from '../tools/solution';

const key=(p:Point)=>p.x+','+p.y;
const stage=(l:LevelDefinition,route:string,offset=0)=>solve({...l,route},offset,false);
function reachable(s:Simulation,forbidden='',from=s.state.player as Point){
  const q=[from],seen=new Set([key(from)]);
  for(let i=0;i<q.length;i++)for(const d of Object.values(DELTAS)){
    const p={x:q[i].x+d.x,y:q[i].y+d.y};
    if(key(p)!==forbidden&&!seen.has(key(p))&&['earth','empty','exit'].includes(s.terrainAt(p.x,p.y))){
      seen.add(key(p));q.push(p);
    }
  }
  return seen;
}
function trace(l:LevelDefinition,route:string,offset=0){
  const full=solve({...l,route},offset),s=new Simulation(l);
  const events:Array<GameEvent & {tick:number;miner:string}>=[],track:Array<{miner:string;guard?:string;points:number}>=[];
  for(const input of full.inputs){
    for(const e of s.step(input))events.push({...e,tick:s.state.tick,miner:key(s.state.player)});
    const g=s.state.entities.find(e=>isCrawler(e.kind));
    track.push({miner:key(s.state.player),guard:g&&key(g),points:s.state.points});
  }
  expect(runReplay(l,full.exportReplay()).state).toEqual(s.state);
  expect(s.state).toMatchObject({status:'won',practice:false,points:l.quota});
  expect(s.state.remainingTicks).toBeGreaterThan(0);
  return {s,events,track};
}

describe('revision 55–57 timed solutions',()=>{
  it('replays each authored route identically from six different starting offsets',()=>{
    for(const l of caves)for(const route of [l.route,...Object.values(alternatives[l.id])]){
      for(let offset=0;offset<6;offset++)trace(l,route,offset);
    }
  });
});

describe('55: separately loaded and unloaded shipments',()=>{
  const level=caves[0];
  const floor='walk 14 27; use up',lower='walk 15 23; use right';
  const unload='walk 11 23; until 10 23 emerald; snap left; until 10 23 diamond; snap left';
  const prepared=[floor,lower,unload].join('; ');
  it('has a sealed lower magazine, no alternative deposits and loses its first load without the catch',()=>{
    const s=new Simulation(level),access=reachable(s);
    for(const e of s.state.entities.filter(e=>['diamond','emerald'].includes(e.kind))){
      for(const d of Object.values(DELTAS))expect(access.has(key({x:e.x+d.x,y:e.y+d.y}))).toBe(false);
    }
    const closed=stage(level,floor+'; walk 11 23; snap left; wait 30');
    expect(closed.state.points).toBe(0);
    const lost=stage(level,lower+'; wait 30');
    expect(lost.state.entities.filter(e=>e.kind==='diamond')).toHaveLength(2);
    expect(lost.state.entities.some(e=>e.kind==='emerald')).toBe(false);
    expect(lost.state.open).toBe(false);
  });
  it('a shove from the east parks rubble on the sole control face, even after resetting K or opening the floor',()=>{
    const s=stage(level,prepared+'; wait 2; move left; '+lower+'; '+floor+'; wait 20');
    expect(s.entityAt(9,23)?.kind).toBe('rock');
    const access=reachable(s,'9,23');
    for(const d of Object.values(DELTAS))expect(access.has(key({x:8+d.x,y:23+d.y}))).toBe(false);
    expect(s.terrainAt(9,24)).toBe('wall');
    expect(s.terrainAt(8,23)).toBe('wall');
    expect(s.state.points).toBe(4);
  });
  it('the unprepared anvil dumps a quota diamond into uncollectable water; Z alone cannot move ore through closed K',()=>{
    const route=level.route.replace('walk 6 16; move right; ','');
    const s=stage(level,route.slice(0,route.lastIndexOf('until 10 23 diamond'))+'wait 25');
    expect(s.entityAt(8,16)?.kind).toBe('diamond');
    expect(s.terrainAt(8,16)).toBe('water');
    expect(s.state.points).toBe(7);
    const sealed=stage(level,level.route.slice(0,level.route.indexOf('; walk 15 23',level.route.indexOf('use left')))+'; wait 30');
    expect(sealed.state.points).toBe(4);
    expect(sealed.state.mechanisms!.gates.lower).toBe(false);
    expect(sealed.entityAt(10,20)?.kind).toBe('diamond');
  });
  it('each source loses its own diamond without its bench preparation; a staged source cannot substitute for either vein',()=>{
    for(const [release,x] of [['walk 2 6; walk 2 5; snap right',4],['walk 16 6; use right',13]] as const){
      const lost=stage(level,release+'; wait 30');
      expect(lost.entityAt(x,6)?.kind).toBe('diamond');
      expect(lost.terrainAt(x,6)).toBe('water');
      expect(lost.state.points).toBe(0);
    }
    const west=stage(level,'walk 2 6; move right; use up; wait 30');
    expect(west.entityAt(9,12)?.kind).toBe('diamond');
    expect(west.entityAt(13,3)?.kind).toBe('diamond');
    expect(west.state.mechanisms!.gates.bridge).toBe(true);
    const east=stage(level,'walk 16 6; move left; move left; walk 16 6; use right; wait 30');
    expect(east.entityAt(15,3)?.kind).toBe('rock');
    expect(east.entityAt(13,6)?.kind).toBe('diamond');
  });
  it('uses the high bridge between the two releases in both directions and closes it from the second bench',()=>{
    for(const [r,first,second] of [[level.route,'3,5','17,6'],[alternatives['55'].diamondsFirst,'17,6','3,5']] as const){
      const {events,track,s}=trace(level,r);
      const start=events.find(e=>e.type==='switch'&&key(e)===first)!.tick;
      const end=events.find(e=>e.type==='switch'&&key(e)===second)!.tick;
      const crossing=track.slice(start,end).map(row=>row.miner);
      const western=crossing.indexOf('8,1'),eastern=crossing.indexOf('10,1');
      expect(Math.min(western,eastern)).toBeGreaterThanOrEqual(0);
      expect(western<eastern).toBe(first==='3,5');
      expect(s.state.mechanisms!.gates.bridge).toBe(false);
      expect(events.filter(e=>e.type==='push').map(key)).toContain('14,6');
      expect(events.filter(e=>e.type==='dig').map(key)).toContain('15,4');
    }
  });  it('uses the eastern then western windows, dumping the same rubble by two distinct exits',()=>{
    for(const [name,r] of Object.entries({main:level.route,...alternatives['55']})){
      const {events,s}=trace(level,r);
      expect(events.filter(e=>e.type==='diamond'||e.type==='emerald').map(e=>e.miner)).toEqual(['11,23','11,23','9,23','9,23']);
      expect(events.filter(e=>e.type==='impact').map(key)).toContain(name==='main'?'12,25':'10,25');
      expect(s.entityAt(8,16)?.kind).toBe('rock');
    }
  });
});

describe('56: drainage and a living guard on shared ground',()=>{
  const level=caves[1];
  const openArm='walk 8 5; snap down; walk 8 4; use right';
  const drain='walk 11 3; use down; clear 10 9';
  it('even an excavated west arm gives no dry approach to ore; every central crossing cell is a cut on both legs',()=>{
    const dry=stage(level,openArm);
    for(const gem of dry.state.entities.filter(e=>e.kind==='diamond'))for(const d of Object.values(DELTAS))expect(reachable(dry).has(key({x:gem.x+d.x,y:gem.y+d.y}))).toBe(false);
    const wet=stage(level,'use down; '+drain);
    expect(reachable(wet).has('22,7')).toBe(true);
    for(let x=13;x<=16;x++){
      expect(reachable(wet,x+',6').has('22,7')).toBe(false);
      expect(reachable(wet,x+',6',{x:22,y:7}).has('5,2')).toBe(false);
    }
    const early=stage(level,'use down; '+drain);
    const guard=early.state.entities.find(e=>isCrawler(e.kind))!;
    expect(beetleReach(early.state,guard,999).some(p=>p.x===16&&p.y===6)).toBe(true);
    expect(beetleReach(early.state,guard,999).some(p=>p.x===5&&p.y===6)).toBe(false);
  });
  it('closes G behind the live guard before S; with G open the guard passes each occupied refuge in opposite directions',()=>{
    for(let phase=0;phase<6;phase++){
      const shut=trace(level,level.route,phase),open=trace(level,alternatives['56'].follow,phase);
      const switches=shut.events.filter(e=>e.type==='switch');
      expect(switches.map(key)).toEqual(['9,4','6,4','11,4','20,5']);
      const g=shut.s.state.entities.find(e=>isCrawler(e.kind))!;
      expect(beetleReach(shut.s.state,g,999).every(p=>p.x<9&&p.y===6)).toBe(true);
      expect(open.s.state.mechanisms!.gates.west).toBe(true);
      for(const [p,guards,points] of [['12,7',['13,6','12,6','11,6'],0],['20,4',['20,6','21,6'],6]] as const){
        let index=-1;
        for(const guard of guards){index=open.track.findIndex((t,i)=>i>index&&t.miner===p&&t.guard===guard&&t.points===points);expect(index).toBeGreaterThanOrEqual(0);}
      }
    }
  });
  it('physically requires both refuge faces with G open, even granting all diggable earth and ignoring the guard',()=>{
    const shut=stage(level,drain);
    const all=reachable(shut);
    expect(all.has('12,7')).toBe(true);
    expect(all.has('22,7')).toBe(false);
    for(const delta of Object.values(DELTAS)){
      const face=key({x:12+delta.x,y:8+delta.y});
      if(face!=='12,7')expect(all.has(face)).toBe(false);
    }
    const unlocked=stage(level,'use down; '+drain);
    const noNorth=reachable(unlocked,'17,5');
    for(const d of Object.values(DELTAS))expect(noNorth.has(key({x:17+d.x,y:3+d.y}))).toBe(false);
  });
  it('replays complete two-deposit rushes through the return and exit attempt with and without the west lure',()=>{
    const run=(dir:Direction,n=1):InputFrame[]=>Array.from({length:n},()=>({direction:dir}));
    const snap=(direction:Direction):InputFrame=>({direction,snap:true});
    const home=[...run('down'),...run('left',9),...run('up',6),...run('right',4),...run('up')];
    for(const lure of ['',openArm+'; ']){
      const enter=stage(level,lure+drain+'; walk 10 8').inputs;
      for(const prepare of [false,true]){
        const toLane=prepare?[...run('up'),...run('right',2),snap('down'),...run('up')]:run('up',2);
        const first=[...run('right',prepare?10:12),snap('down'),...run('left',5)];
        const second=prepare?[...run('up'),snap('up'),snap('up'),...run('down')]:[snap('up'),snap('up')];
        const fromLane=prepare?[...run('left',5),...run('down'),snap('down'),...run('left',2),...run('down')]:[...run('left',7),...run('down',2)];
        const inputs=[...enter,...toLane,...first,...second,...fromLane,...home];
        let wins=0,deaths=0,outboundPasses=0,returnPasses=0,fastest=Infinity,winningOffset=-1;
        for(let delay=0;delay<120;delay++){
          const s=new Simulation(level);
          for(let t=0;t<delay;t++)s.step();
          const previous=[0,0],passed=[false,false];
          for(const input of inputs){
            s.step(input);
            const miner=s.state.player,guard=s.state.entities.find(e=>isCrawler(e.kind))!;
            if(miner.x<10||miner.x>22||miner.y<5||miner.y>7||guard.y!==6)continue;
            const leg=Number(s.state.points>0),side=Math.sign(miner.x-guard.x);
            if(side&&previous[leg]&&side!==previous[leg])passed[leg]=true;
            if(side)previous[leg]=side;
          }
          if(s.state.status==='won'){if(s.state.tick<fastest){fastest=s.state.tick;winningOffset=delay;}wins++;outboundPasses+=Number(passed[0]);returnPasses+=Number(passed[1]);}
          if(s.state.status==='dead')deaths++;
          expect(s.state.mechanisms!.gates.west).toBe(true);
          if(!prepare)expect(s.state.points).toBe(0);
        }
        expect([wins,deaths,outboundPasses,returnPasses,fastest,winningOffset]).toEqual(
          prepare ? (lure ? [0,118,0,0,Infinity,-1] : [0,88,0,0,Infinity,-1])
                  : [0,lure ? 94 : 120,0,0,Infinity,-1]);
      }
    }
  });
});

describe('57: two shots and two different landing sites',()=>{
  const level=caves[2];
  it('cannot bypass the conversion from either collection window, and the short shot loses a genuine hit without F',()=>{
    const s=new Simulation(level),access=reachable(s);
    for(let x=6;x<=21;x++)expect(access.has(x+',8')).toBe(false);
    expect(s.state.entities.filter(e=>['emerald','diamond'].includes(e.kind))).toHaveLength(0);
    const lost=stage(level,level.route.slice(level.route.indexOf('walk 8 5'),level.route.indexOf('; walk 9 10'))+'; wait 40');
    expect(lost.state.mechanisms!.transmuted).toBe(1);
    expect(lost.state.entities.filter(e=>e.kind==='diamond'||isCrawler(e.kind))).toHaveLength(0);
    expect(lost.state.open).toBe(false);
    expect(()=>solve({...level,route:level.route.slice(level.route.indexOf('walk 8 5'))})).toThrow('timed out');
  });
  it('spends the missed rock in acid before pushing the reserve into its own chute from the opposite ledge',()=>{
    for(let phase=0;phase<6;phase++){
      const {events,s}=trace(level,alternatives['57'].recovery,phase);
      const pushes=events.filter(e=>e.type==='push'),lost=events.find(e=>e.type==='impact'&&key(e)==='10,12')!;
      expect(pushes.map(key)).toEqual(['9,5','19,3','18,3']);
      expect(lost.tick).toBeGreaterThan(pushes[0].tick);
      expect(lost.tick).toBeLessThan(pushes[2].tick);
      expect(events.filter(e=>e.type==='transmute').map(key)).toEqual(['17,8']);
      expect(events.find(e=>e.type==='diamond')).toMatchObject({x:17,y:10});
      expect(s.state.entities).toHaveLength(0);
    }
    for(const [route,hit,remaining] of [[level.route,'10,8','19,3'],[alternatives['57'].safeShot,'17,8','9,5']] as const){
      const run=trace(level,route);
      expect(run.events.filter(e=>e.type==='transmute').map(key)).toEqual([hit]);
      expect(run.s.state.entities.map(key)).toEqual([remaining]);
    }
  });
  it('lets both shots miss without creating replacement ore or ammunition',()=>{
    const s=stage(level,'walk 8 5; move right; walk 20 3; move left; until 21 8 crystal-crawler; move left; wait 55; walk 18 10; snap left');
    expect(s.entityAt(17,11)?.kind).toBe('rock');
    expect(s.state.entities.some(e=>e.kind==='diamond')).toBe(false);
    expect(s.state.entities.some(e=>isCrawler(e.kind))).toBe(true);
    expect(s.state).toMatchObject({points:0,open:false});
  });
});
