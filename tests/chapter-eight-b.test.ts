import {describe,expect,it} from 'vitest';
import {RUNE_CAVES_B,RUNE_ROUTES_B} from '../src/chapter-eight-b';
import {runReplay,Simulation} from '../src/core/simulation';
import {DELTAS,type Point,type LevelDefinition} from '../src/core/types';
import {beetleReach} from '../src/core/beetles';
import {solve} from '../tools/solution';

const cave=(id:string)=>RUNE_CAVES_B.find(l=>l.id===id)!;
const stage=(id:string,route:string)=>solve({...cave(id),route},0,false);
const key=(p:Point)=>p.x+','+p.y;
const adjacent=(p:Point)=>Object.values(DELTAS).map(d=>({x:p.x+d.x,y:p.y+d.y}));
// Deliberately overestimate movement by ignoring objects and granting all
// earth excavation. Walls, magic, water, sand and closed doors still matter.
function reach(s:Simulation,from:Point=s.state.player){
  const seen=new Map([[key(from),0]]),q=[from];
  for(let i=0;i<q.length;i++)for(const p of adjacent(q[i]))if(!seen.has(key(p))&&['earth','empty'].includes(s.terrainAt(p.x,p.y))){seen.set(key(p),seen.get(key(q[i]))!+1);q.push(p);}
  return seen;
}
function harvestable(s:Simulation,area:Map<string,number>,p:Point){return s.terrainAt(p.x,p.y)!=='water'&&[p,...adjacent(p)].some(q=>area.has(key(q)));}
function allGatesOpen(level:LevelDefinition){const s=new Simulation(level);for(const g of level.mechanisms?.gates??[]){s.state.terrain[g.y][g.x]='empty';s.state.mechanisms!.gates[g.id]=true;}return s;}
const beforeExit=(route:string)=>route.slice(0,route.lastIndexOf(';'));

describe('timed Runengalerien 76–80',()=>{
  it('wins its main and alternative routes in three starting phases',()=>{
    expect(RUNE_CAVES_B.map(l=>l.id)).toEqual(['76','77','78','79','80']);
    for(const level of RUNE_CAVES_B)for(const route of [level.route,...Object.values(RUNE_ROUTES_B[level.id])])for(const phase of [0,1,2]){
      const s=solve({...level,route},phase);
      expect(s.state).toMatchObject({status:'won',practice:false});
      expect(s.state.remainingTicks).toBeGreaterThan(0);
      if(!phase&&route===level.route)expect(s.state.tick).toBe(level.parTicks);
      expect(runReplay(level,s.exportReplay()).state).toEqual(s.state);
    }
  });
});

describe('76 · harvest now or refine',()=>{
  it('cannot pay the quota from every upper emerald and both fixed finds',()=>{
    const s=stage('76','walk 3 2; use right; walk 3 3; harvest 3 6 18 2; walk 10 12; move down');
    expect(s.state).toMatchObject({points:7,open:false,status:'playing'});
    expect(s.state.magic!.groups.B.startedAt).toBeUndefined();
    expect(s.state.entities).toMatchObject([{kind:'rock',x:13,y:14}]);
    expect(5+2).toBeLessThan(cave('76').quota);
    const open=allGatesOpen(cave('76'));
    for(const x of [6,9,12,15,18]){
      expect(reach(open,{x,y:2}).has(x+',9')).toBe(false);
      expect(harvestable(open,reach(open),{x,y:2})).toBe(false);
    }
  });
  it('even both prepared outlets and both side finds cannot pay for skipping the upper harvest',()=>{
    const l=cave('76');
    const drop='walk 3 2; use right; walk 3 9; use right; wait 8';
    for(const prepare of [false,true]){
      const fallen=stage('76',(prepare?'walk 18 12; snap up; ':'')+drop);
      const maximum=fallen.state.points+fallen.state.entities.reduce((sum,e)=>sum+(e.kind==='diamond'?3:e.kind==='emerald'?1:0),0);
      expect(maximum).toBe(prepare?8:5);
      expect(maximum).toBeLessThan(l.quota);
      expect(fallen.state.magic!.lost).toBe(prepare?0:1);
      expect(fallen.state.entities.filter(e=>e.kind==='diamond').length).toBe(prepare?2:1);
    }
  });
  it('uses one diamond for exact quota, or two with an extra margin',()=>{
    for(const [route,diamonds,points] of [[cave('76').route,1,9],[RUNE_ROUTES_B['76'].twoDiamonds,2,11]] as const){
      const solved=solve({...cave('76'),route}),replay=new Simulation(cave('76'));let collected=0;
      for(const frame of solved.inputs)collected+=replay.step(frame).filter(e=>e.type==='diamond').length;
      expect(collected).toBe(diamonds);expect(solved.state.points).toBe(points);
      expect(solved.state.magic!.converted).toBe(5+diamonds);
    }
  });
});

describe('77 · a manufactured tool and the offset carrier',()=>{
  it('separates raw supply, carrier and locked seam even with every shutter open',()=>{
    const s=allGatesOpen(cave('77')),area=reach(s);
    expect(reach(s,{x:7,y:2}).has('7,15')).toBe(false);
    expect(area.has('13,18')).toBe(false);
    expect(area.has('20,22')).toBe(false);
    for(const e of s.state.entities.filter(e=>e.kind==='diamond'))expect(harvestable(s,area,e)).toBe(false);
    expect(s.terrainAt(13,17)).toBe('water');expect(s.terrainAt(13,19)).toBe('water');
    const carrier=s.state.entities.find(e=>e.kind==='key-crawler')!;
    expect(beetleReach(s.state,carrier,20).length).toBe(5);
    for(let i=0;i<500;i++)s.step();
    expect(s.state.beetles!.explosions).toBe(0);expect(s.state.passages!.collected).toHaveLength(0);
  });
  it('cannot replace the locked seam by harvesting both intermediate diamonds',()=>{
    const harvest='walk 3 3; use right; until 7 9 diamond; walk 6 9; snap right';
    const s=stage('77',harvest+'; '+harvest+'; wait 250');
    expect(s.state).toMatchObject({points:6,open:false});
    expect(s.state.magic!.groups.C.startedAt).toBeUndefined();
    expect(s.state.passages!.doors).toHaveLength(0);
    expect(2*3).toBeLessThan(cave('77').quota);
  });
  it('requires the sideways transport before the keyed crush',()=>{
    const solved=solve(cave('77')),s=new Simulation(cave('77'));let pushes=0,crushed=false;
    for(const input of solved.inputs)for(const e of s.step(input)){
      if(e.type==='push'){pushes++;expect(e.y).toBe(15);}
      if(e.type==='key-drop'){expect(pushes).toBe(6);expect(e.x).toBe(13);crushed=true;}
    }
    expect(crushed).toBe(true);expect(s.state.passages!.collected).toEqual(['K']);
    const noPush=stage('77',cave('77').route.split('; walk 6 15')[0]+'; wait 200');
    expect(noPush.entityAt(7,15)?.kind).toBe('rock');expect(noPush.state.passages!.collected).toHaveLength(0);
  });
  it('recovers a real missed shot by clearing the key landing before using the reserve',()=>{
    const level=cave('77'),route=RUNE_ROUTES_B['77'].missedShotRecovery;
    const miss=stage('77',route.split('; walk 12 22; move right')[0]);
    expect(miss.state.mechanisms!.crushed).toBe(0);expect(miss.entityAt(13,22)?.kind).toBe('rock');
    const win=solve({...level,route});expect(win.state.magic!.converted).toBe(6);
    expect(win.state.mechanisms!.released).toBe(2);expect(win.state.passages!.collected).toEqual(['K']);
  });
});

describe('78 · plan arrivals rather than switch order alone',()=>{
  it('loses the quota when the short source is started at the earliest reachable time',()=>{
    const early='walk 3 5; use right; walk 15 25; use left; wait 130; harvest 3 27 13 6; walk 15 31; walk 16 32';
    const s=stage('78',beforeExit(early));
    expect(s.state.points).toBeLessThan(10);expect(s.state.open).toBe(false);
    const firstShort=stage('78','walk 15 25; use left; walk 3 5; use right; wait 170; walk 3 12; harvest 4 27 12 6; walk 15 31');
    expect(firstShort.state.points).toBe(6);expect(firstShort.state.magic!.converted).toBe(4);
  });
  it('requires both supplies, and encloses every quicksand cell against side access',()=>{
    const level=cave('78'),s=allGatesOpen(level),area=reach(s);
    for(let y=9;y<=25;y++){
      expect(area.has('6,'+y)).toBe(false);
      expect(s.terrainAt(5,y)).toBe('wall');expect(s.terrainAt(7,y)).toBe('wall');
    }
    expect(6+2).toBeLessThan(level.quota);expect(4+2).toBeLessThan(level.quota);
    const slowOnly=stage('78','walk 3 5; use right; walk 3 12; wait 150; harvest 4 27 12 6; walk 15 31');
    expect(slowOnly.state.points).toBe(2);
    const saved=stage('78','walk 3 5; use right; walk 3 12; walk 4 28; use down; wait 150; harvest 3 27 13 6; walk 15 31');
    expect(saved.state.points).toBe(8);expect(slowOnly.state.magic!.converted).toBe(6);
  });
  it('allows a prompt switch, or a late switch after saving two emeralds',()=>{
    for(const wait of [0,1,2,3,4,12]){
      const route=cave('78').route.replace('until 6 27 emerald;','until 6 27 emerald; wait '+wait+';');
      expect(solve({...cave('78'),route}).state.status).toBe('won');
    }
    const late=stage('78',beforeExit(cave('78').route.replace('until 6 27 emerald;','until 6 27 emerald; wait 31;')));
    expect(late.state.points).toBeLessThan(10);
    const rescue=solve({...cave('78'),route:RUNE_ROUTES_B['78'].wholeSlowShipment});
    expect(rescue.state.points).toBe(10);
    const s=solve(cave('78'));
    expect(s.state.magic!.groups.A.startedAt).toBe(83);expect(cave('78').magic!.groups[0].durationTicks).toBe(50);
  });
});

describe('79 · drainage changes access to the harvest and patrol',()=>{
  it('denies water snaps and bounds all dry/first-stage rewards below quota',()=>{
    const s=stage('79','walk 6 5; use left; wait 30; walk 6 12; walk 8 14; walk 9 14; snap right'),area=reach(s);
    expect(s.state.points).toBe(2);expect(s.state.open).toBe(false);
    for(const e of s.state.entities.filter(e=>e.kind==='diamond'))expect(harvestable(s,area,e)).toBe(false);
    for(const x of [10,14])expect(area.has(x+',6')).toBe(false);
    expect(2+2).toBeLessThan(cave('79').quota); // Generously grant both inaccessible first-stage emeralds.
    expect(s.state.entities.filter(e=>e.kind.includes('crawler')).map(e=>e.kind)).toEqual(['crawler']);
  });
  it('opens the patrol connection only after drainage, with a working optional shield',()=>{
    const shield=stage('79','walk 7 9; use left; walk 6 7; use left; clear 10 14');
    const exposed=stage('79','walk 6 7; use left; clear 10 14');
    expect(reach(shield).has('22,10')).toBe(false);expect(reach(exposed).has('22,10')).toBe(true);
    for(const s of [shield,exposed])expect(reach(s).has('14,14')).toBe(true);
  });
});

describe('80 · support first, final emerald last',()=>{
  const level=cave('80');
  const takeWorkpiece='walk 3 3; use right; until 6 10 diamond; walk 5 10; snap right; walk 3 6; walk 3 23';
  const closeTrack='walk 11 15; use up';
  const release=(y:number)=>'walk 8 '+y+'; use right; walk 11 15; snap right';
  it('proves each remote release is farther away than the first diamond fall, including earliest snaps',()=>{
    for(const [y,gateId,diamondY] of [[12,'Q1',7],[11,'Q2',4],[10,'Q3',1]] as const){
      const s=stage('80',takeWorkpiece+'; '+closeTrack+'; walk 8 '+y);
      // Grant open downstream shutters and remove the other two diamonds,
      // making the most favourable isolated fall for this release.
      s.state.entities=s.state.entities.filter(e=>e.kind!=='diamond'||e.y===diamondY);
      for(const g of level.mechanisms!.gates.filter(g=>g.id.startsWith('Q')&&g.id!==gateId)){s.state.terrain[g.y][g.x]='empty';s.state.mechanisms!.gates[g.id]=true;}
      const distance=reach(s).get('11,15')!;
      expect(distance).toBeGreaterThan(16-diamondY);
      s.step({direction:'right',snap:true});
      for(let tick=0;tick<distance-1;tick++)s.step();
      expect(s.entityAt(12,16)?.kind).toBe('diamond');
      s.state.player={x:11,y:15,direction:'right'};s.step({direction:'right',snap:true});
      expect(s.state.points).toBe(5);
      expect(s.terrainAt(12,16)).toBe('water');
    }
  });
  it('counts a drowned diamond as substitute support and still comes up one point short',()=>{
    const s=stage('80',takeWorkpiece+'; '+closeTrack+'; '+release(12)+'; '+release(11)+'; '+release(10)+'; walk 3 19; use right; wait 15; walk 11 20; snap right; walk 3 23; move left');
    expect(s.state).toMatchObject({points:11,open:false,status:'playing'});
    expect(3+6+2).toBeLessThan(level.quota);
    expect(s.state.entities).toMatchObject([{kind:'diamond',x:5,y:18}]); // D made a rock, discarded in sand/acid.
    expect(s.state.magic!.converted).toBe(3);
  });
  it('isolates raw material and the D throat even after every gate opens',()=>{
    const s=allGatesOpen(level),area=reach(s);
    expect(reach(s,{x:6,y:2}).has('6,16')).toBe(false);
    expect(area.has('12,16')).toBe(false);expect(area.has('12,18')).toBe(false);
    expect(s.terrainAt(11,18)).toBe('wall');expect(s.terrainAt(13,18)).toBe('wall');
    expect(s.terrainAt(12,21)).toBe('quicksand');expect(s.terrainAt(12,22)).toBe('acid');
    expect(level.hydrology).toBeUndefined();
    const start=new Simulation(level),startArea=reach(start);
    for(const p of [{x:12,y:1},{x:12,y:4},{x:12,y:7}])expect(harvestable(start,startArea,p)).toBe(false);
  });
  it('loses a vein diamond without the track closure and cannot replace the final emerald',()=>{
    const noClosure=level.route.replace('walk 11 15; use up;','walk 11 15;');
    const lost=stage('80',beforeExit(noClosure));expect(lost.state.points).toBeLessThan(12);
    expect(lost.state.entities.some(e=>e.kind==='diamond'&&lost.terrainAt(e.x,e.y)==='water')).toBe(true);
    const noFinal=stage('80',level.route.split('; walk 3 19')[0]+'; walk 3 23; move left');
    expect(noFinal.state).toMatchObject({points:11,open:false,status:'playing'});
    expect(noFinal.entityAt(12,16)?.kind).toBe('rock');
  });
  it('allows a prepared batch but loses the entire vein after opening the floor too early',()=>{
    const tool=level.route.split('; walk 8 12')[0];
    const early=stage('80',tool+'; walk 3 19; use right; walk 7 23; walk 11 23; walk 11 20; until 12 20 emerald; snap right; walk 11 23; walk 7 23; '+release(12)+'; '+release(11)+'; '+release(10)+'; walk 3 23; move left');
    expect(early.state).toMatchObject({points:3,status:'playing',open:false});
    expect(early.state.entities).toMatchObject([{kind:'diamond',x:5,y:18}]);
    const batch=solve({...level,route:RUNE_ROUTES_B['80'].batchHarvest});
    expect(batch.state.points).toBe(12);expect(batch.state.tick).toBeLessThan(level.parTicks);
    const batchSteps=RUNE_ROUTES_B['80'].batchHarvest.slice(RUNE_ROUTES_B['80'].batchHarvest.indexOf('walk 8 10'),RUNE_ROUTES_B['80'].batchHarvest.indexOf('; walk 3 19'));
    const substitute=stage('80',takeWorkpiece+'; '+closeTrack+'; '+batchSteps+'; walk 3 23; move left');
    expect(substitute.state).toMatchObject({points:11,open:false});
  });
});
