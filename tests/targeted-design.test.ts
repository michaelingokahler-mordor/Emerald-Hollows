import {readFileSync} from 'node:fs';
import {describe,expect,it} from 'vitest';
import {LEVELS} from '../src/levels';
import {LEGACY_LEVELS} from '../src/legacy-levels';
import {levelHash,Simulation} from '../src/core/simulation';
import type {GameEvent,InputFrame,Replay} from '../src/core/types';
import {mainReplayLabels,replayChoices} from '../src/replay-choices';
import {translate} from '../src/i18n';
import {withPublishedMapRevisions} from '../tools/published-map-revisions';

const level=(id:string)=>LEVELS[Number(id)-1];
function inputs(file:string):InputFrame[]{
  const replay:Replay=JSON.parse(readFileSync('public/replays/'+file+'.json','utf8'));
  return replay.inputs;
}
function play(file:string,frames=inputs(file)){
  const s=new Simulation(level(file.split('-')[0]));
  const events:Array<GameEvent & {tick:number;playerX:number}>=[];
  const path:string[]=[];
  for(const frame of frames){
    for(const e of s.step(frame))events.push({...e,tick:s.state.tick,playerX:s.state.player.x});
    path.push(s.state.player.x+','+s.state.player.y);
    if(s.state.status!=='playing')break;
  }
  return {s,events,path};
}
function switches(file:string){
  return play(file).events.filter(e=>e.type==='switch').map(e=>e.x+','+e.y);
}

describe('Route choices after the 32 targeted revisions',()=>{
  it('05 brings the observation run down to the bend and back past the same junction',()=>{
    const {events,path}=play('05-observe');
    expect(events.some(e=>e.type==='morph')).toBe(true);
    expect(events.some(e=>e.type==='diamond'&&e.x===16&&e.y===8)).toBe(true);
    expect(path.filter(p=>p==='15,7')).toHaveLength(2);
  });
  it('08 keeps both cuts stable before mining and reverses the loaded side in the lower eastern cut',()=>{
    const s=new Simulation(level('08'));
    const deposits=()=>s.state.entities.filter(e=>['emerald','diamond','rock'].includes(e.kind)).map(e=>[e.kind,e.x,e.y]);
    const initial=deposits();
    for(let i=0;i<60;i++)s.step();
    expect(deposits()).toEqual(initial);
    expect(s.entityAt(24,10)?.kind).toBe('rock');
    expect(s.entityAt(27,17)?.kind).toBe('rock');
    for(const file of ['08','08-east','08-mixed']){
      const {events,s}=play(file);
      const [ore,miner]=file==='08-east'?[25,26]:[26,25];
      expect(events.some(e=>e.x===ore&&e.playerX===miner&&e.type==='diamond')).toBe(true);
      expect(s.state.points).toBe(40);
    }
  });
  it('10 escapes before the blast, 12 can choose to skip the middle pocket',()=>{
    const {events,s}=play('10-escape');
    expect(s.state.status).toBe('won');
    expect(events.some(e=>e.type==='explode'||e.type==='crush')).toBe(false);
    expect(play('12').path).toContain('20,5');
    expect(play('12-eastFirst').path).not.toContain('20,5');
  });
  it('25 looks back at both ends of B before collecting the seam',()=>{
    const {path,events}=play('25-discovery');
    const {room}=level('25').lookouts!.find(v=>v.at.x===20&&v.at.y===17)!;
    for(const [x,y] of [[15,4],[22,5]]){
      expect(x>=room.x&&x<room.x+room.width&&y>=room.y&&y<room.y+room.height).toBe(true);
    }
    expect(path.indexOf('20,17')).toBeGreaterThan(0);
    expect(path.indexOf('20,17')).toBeLessThan(events.find(e=>e.type==='diamond')!.tick-1);
  });
  it('32 rewards entering the bay, 35 comes back through the breached lower wall after G2',()=>{
    expect(play('32').s.state.points).toBe(play('32-bend').s.state.points+1);
    const {events,path}=play('35');
    expect(new Simulation(level('35')).terrainAt(17,12)).toBe('wall');
    const trip=path.slice(events.find(e=>e.type==='switch'&&e.x===22)!.tick,events.find(e=>e.type==='switch'&&e.x===29)!.tick);
    expect(trip).toContain('17,12');
    expect(trip).toContain('17,13');
    expect(trip).not.toContain('28,12');
  });
  it('40 has extra late hits when the worker is held, but the normal shot works without G3',()=>{
    const frames=inputs('40'),hold=play('40').events.filter(e=>e.type==='switch'&&e.x===35&&e.y===11);
    const untreated=frames.map((f,i)=>hold.some(e=>e.tick===i+1)?{}:f);
    expect(play('40',untreated).s.state.status).toBe('won');
    const shot=play('40').events.find(e=>e.type==='release'&&e.x===38)!.tick-1;
    const delayed=(f:InputFrame[])=>play('40',[...f.slice(0,shot),...Array(6).fill({}),...f.slice(shot,shot+15)])
      .events.some(e=>e.type==='transmute'&&e.x===38);
    expect(delayed(frames)).toBe(true);
    expect(delayed(untreated)).toBe(false);
  });
  it('42 takes the ceiling diamond during the stun window and 44 can leave without G2 or ruby',()=>{
    const {events}=play('42-rescue');
    const dt=events.find(e=>e.type==='diamond'&&e.x===21&&e.y===6)!.tick-events.find(e=>e.type==='rescue')!.tick;
    expect(dt).toBeGreaterThan(0);expect(dt).toBeLessThan(30);
    const edge=play('44-edge');
    expect(edge.s.state.points).toBe(level('44').quota);
    expect(edge.events.some(e=>['switch','ruby','equip'].includes(e.type))).toBe(false);
    expect(switches('44-west')).toContain('26,3');
  });
  it('47 rewards the longer western return, 49 and 50 omit unnecessary switches',()=>{
    const west=play('47').s.state,east=play('47-eastExit').s.state;
    expect(west.tick).toBeGreaterThan(east.tick);expect(west.points).toBeGreaterThan(east.points);
    for(const file of ['49','49-south'])expect(switches(file)).not.toContain('39,15');
    for(const file of ['50','50-earlySupport','50-pitFirst'])expect(switches(file)).not.toContain('34,23');
  });
  it('64 starts on the west setting and 65 trades timing tolerance for speed',()=>{
    expect(switches('64')).not.toContain('8,11');
    expect(switches('64-eastVein')).toContain('8,11');
    const successes=(name:string)=>Array.from({length:48},(_,i)=>
      play(name,[...Array(i).fill({}),...inputs(name)]).s.state.status).filter(v=>v==='won').length;
    expect(successes('65')).toBeGreaterThan(successes('65-followGuard'));
    expect(successes('65')).toBeGreaterThan(successes('65-sprint'));
    expect(inputs('65-sprint').length).toBeLessThan(inputs('65-followGuard').length);
    expect(inputs('65-followGuard').length).toBeLessThan(inputs('65').length);
  });
  it('67 has a shorter exit for the eastern load and 75 leaves Z optional',()=>{
    expect(switches('67-eastLift')).toEqual(['25,7']);
    expect(play('67-eastLift').s.state.tick).toBeLessThan(play('67-deepBay').s.state.tick);
    expect(switches('75')).toEqual(['12,8']);expect(switches('75-extra')).toContain('13,8');
    const {s}=play('75',inputs('75').slice(0,22));
    expect(s.entityAt(8,17)?.kind).toBe('emerald');
  });
  it('79 allows an unshielded run but G protects a delayed recovery',()=>{
    const frames=inputs('79');
    const late=(guard:boolean,wait:number)=>{
      const start=frames.slice(0,45);
      if(!guard)start[3]={};
      return play('79',[...start,...Array(wait).fill({}),...frames.slice(45)]).s.state.status;
    };
    expect(late(false,0)).toBe('won');
    const delay=Array.from({length:120},(_,i)=>i).find(i=>late(false,i)==='dead')!;
    expect(delay).toBeGreaterThan(0);expect(late(true,delay)).toBe('won');
  });
  it('84 crosses at different depths and 88 approaches the return handle from two sides',()=>{
    const mixed=play('84-mixed');
    expect(mixed.path.filter(p=>p==='16,8')).toHaveLength(1);
    expect(mixed.s.state.passages!.transfers).toBe(1);
    expect(mixed.s.state.points).toBeGreaterThan(Math.max(play('84').s.state.points,play('84-east').s.state.points));
    const face=(file:string)=>play(file).events.find(e=>e.type==='switch'&&e.x===15&&e.y===11)!.playerX;
    expect([face('88'),face('88-side')]).toEqual([16,15]);
    expect(play('88-side').s.entityAt(14,10)?.kind).toBe('rock');
    expect(play('88').s.entityAt(13,9)?.kind).toBe('rock');
  });
  it('96 omits the second trip to Z, 99 starts beside the tempting support',()=>{
    expect(switches('96-single')).toEqual(['13,10','23,7']);
    expect(inputs('96-single').length).toBeLessThan(inputs('96').length);
    const start=new Simulation(level('99'));
    expect(start.entityAt(start.state.player.x+1,start.state.player.y)?.kind).toBe('diamond');
  });
  it('offers localized extra hints and distinct recordings in the final chapter',()=>{
    for(const id of ['55','58']){
      const {hint,followUpHint}=level(id);
      expect(hint.length).toBeLessThan(160);
      expect(translate(followUpHint!.de,'en')).toBe(followUpHint!.en);
    }
    for(const [de,en] of Object.values(mainReplayLabels))expect(translate(de,'en')).toBe(en);
    for(const id of ['91','92','94']){
      const names=[id,...Object.keys(replayChoices[id]).map(v=>id+'-'+v)];
      expect(new Set(names.map(n=>JSON.stringify(inputs(n)))).size).toBe(names.length);
    }
  });
  it('retains the exact previously playable maps, including the second revision of 08',()=>{
    const before:Record<string,string>={
      '05':'ef31b71f','08':'1057e31d','12':'980b5e6c','21':'3300a653','32':'8993f9aa','35':'67d6d303',
      '42':'ae0c15ca','47':'ce6a3774','67':'3b52c9b7','84':'7c8ed0c4','88':'50a5d735','93':'7ab23714','99':'46816e60'
    };
    const current=withPublishedMapRevisions(before);
    for(const [id,hash] of Object.entries(before)){
      expect(LEGACY_LEVELS.some(l=>l.id===id&&levelHash(l)===hash),id).toBe(true);
      expect(current[id]).not.toBe(hash);
      expect(current[id]).toBe(levelHash(level(id)));
    }
  });
});
