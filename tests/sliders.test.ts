import {describe,it,expect} from 'vitest';
import {Simulation,levelHash} from '../src/core/simulation';
import {CaveDesign} from '../src/cave-design';
import type {LevelDefinition} from '../src/core/types';

function fixture():LevelDefinition {
 const c=new CaveDesign(14,10).rect(1,1,12,8,' ').set(2,7,'P').set(12,7,'E').set(1,8,'D');
 c.rect(1,9,12,9,'X');
 return {id:'slider-test',name:'test',subtitle:'',hint:'',solution:'',route:'',parTicks:10,difficulty:1,width:14,height:10,map:c.map(),quota:1,timeSeconds:60,rulesVersion:'emerald-hollows/11',
 sliders:[{id:'A',label:'A',x:4,y:5,width:2,height:1,toX:9,initial:0}],
 mechanisms:{gates:[],dispensers:[],levers:[{id:'L',label:'A',x:2,y:6,gates:[],dispensers:[],sliders:['A']},{id:'R',label:'A',x:3,y:6,gates:[],dispensers:[],sliders:['A']}]}} as LevelDefinition;
}
describe('fixed-rail stone bars',()=>{
 it('opens the old footprint, fills the new one and synchronizes both controls',()=>{const s=new Simulation(fixture());s.step({direction:'up',snap:true});expect(s.terrainAt(4,5)).toBe('empty');expect(s.terrainAt(9,5)).toBe('steel');expect(s.state.mechanisms?.levers).toEqual({L:true,R:true});});
 it.each(['player','rock','diamond','key','wall'])('rejects the whole move for intermediate %s',kind=>{const s=new Simulation(fixture());if(kind==='player')s.state.player={x:7,y:5,direction:'up'};else if(kind==='key')s.state.beetles!.drops.push({id:'k',seal:'sun',bornTick:0,x:7,y:5});else if(kind==='wall')s.state.terrain[5][7]='wall';else s.state.entities.push({id:99,kind:kind as 'rock',x:7,y:5,falling:false,direction:'down'});
 // Invoke from a reachable control position, except the direct occupancy check.
 const before=JSON.stringify([s.state.sliders?.positions,s.state.sliders?.moves]);const events:any[]=[];
 return import('../src/core/sliders').then(({activateSlider})=>{expect(activateSlider(s.level,s.state,'L',events)).toBe(true);expect(JSON.stringify([s.state.sliders?.positions,s.state.sliders?.moves])).toBe(before);expect(s.terrainAt(4,5)).toBe('steel');expect(events[0].type).toBe('blocked');});});
 it('drops supported material without transporting it',()=>{const l=fixture();l.map[4]=l.map[4].slice(0,4)+'R'+l.map[4].slice(5);const s=new Simulation(l);s.step({direction:'up',snap:true});expect(s.entityAt(4,5)?.kind).toBe('rock');expect(s.entityAt(9,4)).toBeUndefined();});
 it('does not repeat while held and survives JSON restore',()=>{const l=fixture(),a=new Simulation(l);a.step({direction:'up',snap:true});const b=new Simulation(l);b.state=JSON.parse(JSON.stringify(a.state));for(let i=0;i<5;i++)b.step({direction:'up',snap:true});expect(b.terrainAt(9,5)).toBe('steel');b.step();b.step({direction:'up',snap:true});expect(b.terrainAt(4,5)).toBe('steel');});
 it('hashes the rail geometry and refuses unsupported old rules',()=>{const a=fixture(),b=structuredClone(a);b.sliders![0].toX=8;expect(levelHash(a)).not.toBe(levelHash(b));b.rulesVersion='emerald-hollows/9';expect(()=>new Simulation(b)).toThrow(/slider|Riegel/i);});
 it('rejects an earth-filled rail and a multi-slider lever',()=>{const a=fixture();a.map[5]=a.map[5].slice(0,7)+'.'+a.map[5].slice(8);expect(()=>new Simulation(a)).toThrow();const b=fixture();b.mechanisms!.levers[0].sliders=['A','A'];expect(()=>new Simulation(b)).toThrow();});
});
