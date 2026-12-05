import {describe,it,expect,vi} from 'vitest';
import type {Entity,GameState} from '../src/core/types';

// Phaser needs a browser at import time. Keep our renderState method real and
// replace only the browser engine boundary; the browser smoke uses real Phaser.
vi.mock('phaser',()=>({default:{
  Scene:class {}, WEBGL:2,
  Math:{Linear:(a:number,b:number,t:number)=>a+(b-a)*t},
  Display:{Color:{
    ValueToColor:(v:number)=>({red:v>>16&255,green:v>>8&255,blue:v&255,r:v>>16&255,g:v>>8&255,b:v&255}),
    Interpolate:{ColorWithColor:(a:{r:number;g:number;b:number})=>a},
    GetColor:(r:number,g:number,b:number)=>(r<<16)|(g<<8)|b
  }}
}}));
import {CaveScene} from '../src/scene';

function image(){
  const data=new Map<string,unknown>();
  const sprite:any={x:0,y:0,filters:null,tint:0xffffff,texture:{key:'tiles'},
    getData:(key:string)=>data.get(key),setData:(key:string,value:unknown)=>{data.set(key,value);return sprite;},
    setTint:(tint:number)=>{sprite.tint=tint;return sprite;},clearTint:()=>{sprite.tint=0xffffff;return sprite;},
    setPosition:(x:number,y:number)=>{sprite.x=x;sprite.y=y;return sprite;},
    setTexture:(key:string)=>{sprite.texture={key};return sprite;},
    enableFilters:vi.fn(()=>sprite)
  };
  for(const name of ['setAlpha','setAngle','setFlipX','setFrame','setDisplaySize'])sprite[name]=()=>sprite;
  return sprite;
}
function render(kind:Entity['kind'],renderer:number,trapTicks=0){
  const scene=new CaveScene({active:()=>false} as any),sprite=image();
  const matrix={active:false,colorMatrix:{set:vi.fn()}};
  sprite.enableFilters.mockImplementation(()=>{if(renderer===2)sprite.filters={internal:{addColorMatrix:()=>matrix}};return sprite;});
  (scene as any).game={renderer:{type:renderer}};
  (scene as any).canvasShells={paint:()=> 'canvas-shell-1',remove:()=>{}};
  scene.entities.set(1,sprite);scene.player=image();
  const state:GameState={terrain:[],entities:[{id:1,kind,x:2,y:2,direction:'left',falling:false}],player:{x:0,y:0,direction:'down'},tick:1,points:0,status:'playing',remainingTicks:100,open:false,practice:false,deathReason:'',
    beetles:{brains:{1:{visits:{},exits:{},trapTicks,hand:'right'}},drops:[],defeated:{},explosions:0,changes:0}};
  scene.renderState(state,1);
  return {sprite,matrix};
}
describe('beetle renderer fallback',()=>{
  it.each([['crystal-crawler',0],['key-crawler',0],['crawler',20]] as const)('renders %s with fuse %i on Canvas without a filter controller',(kind,fuse)=>{
    const {sprite}=render(kind,1,fuse);
    expect(sprite.filters).toBeNull();expect(sprite.enableFilters).not.toHaveBeenCalled();
    // Canvas ignores tint: affected sprites must use painted pixel data.
    expect(sprite.texture.key).toBe('canvas-shell-1');expect(sprite.x).toBe(160);
  });
  it('retains luminance filters for white beetles on WebGL',()=>{
    const {sprite,matrix}=render('crystal-crawler',2);
    expect(matrix.active).toBe(true);expect(matrix.colorMatrix.set).toHaveBeenCalledWith(expect.arrayContaining([1]));
    expect(sprite.tint).toBe(0xffffff);
  });
});
