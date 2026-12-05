import {describe,expect,it} from 'vitest';
import {CHAPTER_FIVE} from '../src/chapter-five';
import {portalTarget} from '../src/core/passages';
import {Simulation} from '../src/core/simulation';
import {DELTAS,isCrawler,type GameEvent,type Point} from '../src/core/types';
import {routesSilkMiddle} from '../tools/routes-silk-middle';
import {solve} from '../tools/solution';

const cave=(id:string)=>CHAPTER_FIVE.find(l=>l.id===id)!;
const cell=(p:Point)=>`${p.x},${p.y}`;

// Grant all ore, traversable earth, unoccupied portal arrivals and free movement
// past enemies and loose rocks. Even a failed search under these assumptions
// excludes reverse approaches and collecting one's way around a closed gate.
function reachable(sim:Simulation) {
  const queue:Point[]=[sim.state.player];
  const seen=new Set([cell(sim.state.player)]);
  for(let i=0;i<queue.length;i++)for(const d of Object.values(DELTAS)) {
    const next={x:queue[i].x+d.x,y:queue[i].y+d.y};
    if(!['empty','earth','exit'].includes(sim.terrainAt(next.x,next.y)))continue;
    const end=portalTarget(sim.level,next.x,next.y)??next;
    if(!seen.has(cell(end))){seen.add(cell(end));queue.push(end);}
  }
  return seen;
}

function openGate(sim:Simulation,id:string) {
  const g=sim.level.mechanisms!.gates.find(g=>g.id===id)!;
  sim.state.terrain[g.y][g.x]='empty';
}

function trace(id:string,variant:string) {
  const l=cave(id),routes=routesSilkMiddle(l,{}),sim=new Simulation(l);
  const replay=solve({...l,route:routes[variant]}).exportReplay();
  const events:Array<GameEvent & {tick:number;points:number}>=[];
  const keyCocoons=new Set<string>();
  for(const frame of replay.inputs) {
    for(const ev of sim.step(frame))events.push({...ev,tick:sim.state.tick,points:sim.state.points});
    for(const e of sim.state.entities)if(e.kind==='cocoon' && e.prey?.key)keyCocoons.add(e.prey.key.id);
  }
  expect(sim.state.status).toBe('won');
  return {sim,events,keyCocoons};
}

describe('45 · the single worker and the predator chamber',()=>{
  it('cannot drill through the closed work gate, even after waiting',()=>{
    const sim=new Simulation(cave('45'));
    for(let i=0;i<180;i++)sim.step();
    expect(sim.state.entities.some(e=>e.kind==='digger')).toBe(true);
    expect(sim.terrainAt(12,14)).toBe('bedrock');
    expect(sim.terrainAt(24,14)).toBe('bedrock');
    expect(reachable(sim).has('16,13')).toBe(false);
  });

  it('cannot replace the worker with either shutter, outside ore or creature rewards',()=>{
    const sim=new Simulation(cave('45'));
    openGate(sim,'WORK');openGate(sim,'FOOD');
    const area=reachable(sim);
    for(const p of ['11,20','32,9','29,24','16,13'])expect(area.has(p),p).toBe(false);
    const loose=sim.state.entities.filter(e=>area.has(cell(e)))
      .reduce((n,e)=>n+(e.kind==='diamond'?3:e.kind==='emerald'?1:0),0);
    // Every beetle gets the most valuable possible white-form drop, even
    // outside this area. Every original spider gets its ruby.
    const creatures=sim.state.entities.reduce((n,e)=>n+(isCrawler(e.kind)?3:e.kind==='spider'?2:0),0);
    expect(loose).toBe(2);
    expect(loose+creatures).toBeLessThan(sim.level.quota);
  });

  it('still requires the chamber shutter after granting the whole drill seam and both mines',()=>{
    const sim=new Simulation(cave('45'));
    openGate(sim,'WORK');
    for(const row of sim.state.terrain)for(let x=0;x<row.length;x++)if(row[x]==='bedrock')row[x]='empty';
    const mined=reachable(sim);
    expect(mined.has('32,9')).toBe(true);
    expect(mined.has('29,24')).toBe(true);
    expect(mined.has('11,20')).toBe(false);
    openGate(sim,'FOOD');
    expect(reachable(sim).has('11,20')).toBe(true);
  });

  it('clears the chamber on either side of the main ore collection',()=>{
    for(const variant of ['main','earlyChamber']) {
      const {events}=trace('45',variant);
      const breakthrough=events.find(e=>e.type==='bore' && cell(e)==='24,14')!;
      const open=events.find(e=>e.type==='switch' && cell(e)==='16,12')!;
      expect(open.tick).toBeGreaterThan(breakthrough.tick);
      expect(open.points>=cave('45').quota).toBe(variant==='main');
      expect(events.some(e=>e.type==='ignite' && cell(e)==='17,18')).toBe(true);
    }
  });
});

describe('46 · one key, two ways to recover it',()=>{
  it('has no passage into the eastern mine or exit behind the sun door, including both portal landings',()=>{
    const sim=new Simulation(cave('46'));
    openGate(sim,'LANE');
    const outside=reachable(sim);
    for(const portal of sim.level.passages!.portals)expect(outside.has(cell(portal))).toBe(true);
    expect(outside.has('38,25')).toBe(false);
    expect(outside.has('45,4')).toBe(false);
    sim.state.points=sim.level.quota;
    sim.state.player={x:38,y:20,direction:'down'};
    sim.step({direction:'down'});
    expect(sim.terrainAt(38,21)).toBe('wall');
    expect(sim.state.passages!.doors).toEqual([]);
    sim.state.passages!.inventory.sun=1;
    sim.step({direction:'down'});
    expect(reachable(sim).has('45,4')).toBe(true);
  });

  it('crushes a live gold carrier with its first rock while keeping the spider shut in',()=>{
    const {sim,events,keyCocoons}=trace('46','main');
    expect(keyCocoons.size).toBe(0);
    expect(sim.state.mechanisms!.gates.LANE).toBe(false);
    expect(Object.values(sim.state.beetles!.defeated)).toContain('crushed');
    expect(events.filter(e=>e.type==='key-drop').map(cell)).toEqual(['25,11']);
    expect(sim.state.passages!.doors).toEqual(['SUN']);
  });

  it('feeds that same key carrier, burns the cocoon before hatching and spends its one key',()=>{
    const {sim,events,keyCocoons}=trace('46','cocoon');
    expect([...keyCocoons]).toEqual(['sun-46']);
    expect(sim.state.mechanisms!.gates.LANE).toBe(true);
    const feed=events.find(e=>e.type==='feed')!,drop=events.find(e=>e.type==='key-drop')!;
    expect(cell(drop)).toBe(cell(feed));
    expect(events.some(e=>e.type==='ignite' && cell(e)===cell(drop) && e.tick===drop.tick)).toBe(true);
    expect(drop.tick).toBeLessThan(feed.tick+150);
    expect(sim.state.silk!.hatched).toBe(0);
    expect(sim.state.passages!.inventory.sun).toBe(0);
    expect(sim.state.passages!.doors).toEqual(['SUN']);
  });

  it('can recover the same key after a missed fifteen-second window',()=>{
    const level=cave('46');
    const route=routesSilkMiddle(level,{}).cocoon.replace('walk 26 7;', 'walk 23 7; wait 150; walk 26 7;');
    const sim=solve({...level,route});
    expect(sim.state.silk!.hatched).toBe(1);
    expect(sim.state.passages!.collected).toEqual(['sun-46']);
    expect(sim.state.passages!.doors).toEqual(['SUN']);
  });
});

describe('47 · separate fire bridges and exit entrances',()=>{
  it('requires at least one exit entrance even when every ore chamber is reachable',()=>{
    const sim=new Simulation(cave('47'));
    const outside=reachable(sim);
    for(const p of ['10,8','35,5','13,27','44,23'])expect(outside.has(p),p).toBe(true);
    expect(outside.has('20,3')).toBe(false);
    for(const id of ['WEST','EAST-EXIT']) {
      const one=new Simulation(sim.level);openGate(one,id);
      expect(reachable(one).has('20,3')).toBe(true);
    }
  });

  it('burns the chosen connected districts in real runs and enters from opposite sides',()=>{
    for(const variant of ['main','eastExit']) {
      const {sim,events}=trace('47',variant),west=variant==='main';
      const burned=new Set(events.filter(e=>e.type==='ignite').map(cell));
      expect(sim.state.player.direction).toBe(west?'right':'left');
      expect(burned.has('9,7')).toBe(!west);
      for(const p of ['31,19','17,26','44,29'])expect(burned.has(p),p).toBe(west);
      expect(sim.state.entities.some(e=>e.kind==='purple-crawler')).toBe(!west);
    }
  });

  it('G3 alone saves the southwest web while fire still reaches the southeast island',()=>{
    const sim=new Simulation(cave('47'));
    // Isolate fire propagation from roaming and reweaving. The real runs above
    // exercise these same fuses with their full populations.
    sim.state.entities=sim.state.entities.filter(e=>!isCrawler(e.kind) && e.kind!=='spider');
    sim.state.player={x:28,y:16,direction:'up'};
    sim.step({direction:'up',snap:true});sim.step();
    expect(sim.state.mechanisms!.gates.SOUTH).toBe(false);
    expect(sim.state.mechanisms!.gates.EAST).toBe(true);
    expect(reachable(sim).has('20,3')).toBe(false);
    sim.state.player={x:29,y:16,direction:'up'};
    sim.state.silk!.hasTorch=true;sim.state.silk!.tool='torch';
    sim.step({direction:'up',snap:true});
    const burned=new Set<string>();
    for(let i=0;i<800;i++)for(const e of sim.step())if(e.type==='ignite')burned.add(cell(e));
    expect(burned.has('44,29')).toBe(true);
    expect(burned.has('17,26')).toBe(false);
    expect(sim.state.silk!.webs['17,26']).toBeDefined();
  });
});
