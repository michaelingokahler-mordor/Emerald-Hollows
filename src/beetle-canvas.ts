import type Phaser from 'phaser';

/** Match the WebGL luminance matrix without relying on Canvas tint support. */
export function colourShell(pixels:Uint8ClampedArray,colour:number,light:number):Uint8ClampedArray {
  const result=new Uint8ClampedArray(pixels),red=colour>>16&255,green=colour>>8&255,blue=colour&255;
  for(let i=0;i<result.length;i+=4){
    const luminance=(.2126*pixels[i]+.7152*pixels[i+1]+.0722*pixels[i+2])*light/255;
    result[i]=luminance*red;result[i+1]=luminance*green;result[i+2]=luminance*blue;
  }
  return result;
}

/** One reusable surface per live beetle; pulse colours cannot grow the cache. */
export class CanvasBeetleShells {
  private surfaces=new Map<number,{texture:Phaser.Textures.CanvasTexture;last:string}>();
  constructor(private scene:Phaser.Scene){}
  paint(id:number,frame:string,colour:number,light:number):string {
    let surface=this.surfaces.get(id);
    if(!surface){
      const texture=this.scene.textures.createCanvas('canvas-shell-'+id,128,128)!;
      surface={texture,last:''};this.surfaces.set(id,surface);
    }
    const signature=`${frame}/${colour}/${light}`;
    if(surface.last!==signature){
      const source=this.scene.textures.getFrame('tiles',frame)!,context=surface.texture.context;
      context.clearRect(0,0,128,128);
      context.drawImage(source.source.image as CanvasImageSource,source.cutX,source.cutY,source.cutWidth,source.cutHeight,0,0,128,128);
      const pixels=context.getImageData(0,0,128,128);
      pixels.data.set(colourShell(pixels.data,colour,light));context.putImageData(pixels,0,0);
      surface.texture.refresh();surface.last=signature;
    }
    return surface.texture.key;
  }
  remove(id:number):void {
    const surface=this.surfaces.get(id);if(!surface)return;
    this.scene.textures.remove(surface.texture.key);this.surfaces.delete(id);
  }
  clear():void {for(const id of this.surfaces.keys())this.remove(id);}
}
