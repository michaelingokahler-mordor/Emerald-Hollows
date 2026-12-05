import {describe,it,expect} from 'vitest';
import {colourShell,CanvasBeetleShells} from '../src/beetle-canvas';

describe('Canvas beetle pixel colours',()=>{
  it('paints actual golden pixels while preserving transparency and the source',()=>{
    const original=new Uint8ClampedArray([100,100,100,128,255,255,255,0]);
    const coloured=colourShell(original,0xff8000,2);
    expect([...coloured]).toEqual([200,100,0,128,255,255,0,0]);
    expect([...original]).toEqual([100,100,100,128,255,255,255,0]);
  });
  it('makes a red warning visibly different from white armour',()=>{
    const pixels=new Uint8ClampedArray([100,100,100,255]);
    expect([...colourShell(pixels,0xffffff,2)]).toEqual([200,200,200,255]);
    expect([...colourShell(pixels,0xff0000,2.4)]).toEqual([240,0,0,255]);
  });
  it('reuses each beetle surface across animation/pulse changes and releases removed beetles',()=>{
    const active=new Map<string,unknown>(),draws:string[]=[];
    const context={clearRect:()=>{},drawImage:()=>draws.push('draw'),getImageData:()=>({data:new Uint8ClampedArray([100,100,100,255])}),putImageData:()=>{}};
    const textures={createCanvas:(key:string)=>{const texture={key,context,refresh:()=>{}};active.set(key,texture);return texture;},
      getFrame:()=>({source:{image:{}},cutX:0,cutY:0,cutWidth:1,cutHeight:1}),remove:(key:string)=>active.delete(key)};
    const shells=new CanvasBeetleShells({textures} as any);
    const key=shells.paint(1,'crawler-0',0xffffff,2);
    shells.paint(1,'crawler-0',0xffffff,2);expect(draws).toHaveLength(1);
    for(let colour=0;colour<100;colour++)expect(shells.paint(1,'crawler-1',colour,2.4)).toBe(key);
    expect(active.size).toBe(1);
    shells.paint(2,'crawler-0',0xff8000,2.4);expect(active.size).toBe(2);
    shells.remove(1);expect(active.has(key)).toBe(false);
    shells.clear();expect(active.size).toBe(0);
  });
});
