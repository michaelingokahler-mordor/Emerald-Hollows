import Phaser from 'phaser';
import type {GameState, Point} from './core/types';
import {ROOT_PULSE_TICKS} from './core/roots';

const TILE = 64;
const SIDES = [[0,-1], [1,0], [0,1], [-1,0]] as const;
const key = (point:Point) => point.y + ',' + point.x;
type Ink = Phaser.GameObjects.Graphics;

function stroke(g:Ink, corners:Point[]):void {
  g.beginPath().moveTo(corners[0].x,corners[0].y);
  for(const p of corners.slice(1))g.lineTo(p.x,p.y);
  g.strokePath();
}

function twig(g:Ink, x:number, y:number, dx:number, dy:number, length:number, thin:boolean):void {
  const endX = x + dx * length, endY = y + dy * length;
  const bendX = x + dx * length * .50 - dy * 3, bendY = y + dy * length * .50 + dx * 3;
  const stem = [{x,y}, {x:bendX,y:bendY}, {x:endX,y:endY}];
  stroke(g.lineStyle(thin ? 7 : 12, 0x321f39, 1),stem);
  stroke(g.lineStyle(thin ? 4 : 7, thin ? 0xc98bb5 : 0x9b698d, 1),stem);
  g.lineStyle(2, thin ? 0xffe6bb : 0xdeacc1, 1).lineBetween(bendX-dy,bendY+dx,endX,endY);
  g.lineStyle(thin ? 2 : 3, 0xcf9aad, 1)
    .lineBetween(bendX,bendY,bendX + dx*8 + dy*7,bendY + dy*8 - dx*7);
  const spurX=x+dx*length*.72, spurY=y+dy*length*.72;
  stroke(g.lineStyle(2,0xa46e89,.95),[
    {x:spurX,y:spurY},{x:spurX+dx*4-dy*7,y:spurY+dy*4+dx*7},
    {x:spurX+dx*10-dy*9,y:spurY+dy*10+dx*9}
  ]);
}

function budTexture(scene:Phaser.Scene, awake:boolean):string {
  const name=awake?'corruption-open-bud':'corruption-closed-bud';
  if(scene.textures.exists(name))return name;
  const texture=scene.textures.createCanvas(name,TILE,TILE)!;
  const c=texture.getContext();
  // Fine roots anchor the bulb in the cave floor. Open sepals expose a warm centre.
  c.lineCap='round';
  c.fillStyle='rgba(15,9,21,.58)';
  c.beginPath();c.ellipse(32,36,26,17,0,0,Math.PI*2);c.fill();
  for(let i=0;i<8;i++){
    c.save();c.translate(32,35);c.rotate(i*Math.PI/4+.13);
    c.beginPath();c.moveTo(6,0);c.bezierCurveTo(13,-6,16,5,21,0);c.quadraticCurveTo(24,-4,29,-2);
    c.strokeStyle='#352535';c.lineWidth=4;c.stroke();
    c.strokeStyle='#ae8092';c.lineWidth=1.5;c.stroke();c.restore();
  }
  function petal(angle:number,spread:number){
    c.save();c.translate(32,35);c.rotate(angle);
    const fill=c.createLinearGradient(-10,1,7,-24);
    fill.addColorStop(0,'#342738');fill.addColorStop(.4,'#653c59');
    fill.addColorStop(.75,'#ad758e');fill.addColorStop(1,'#e1b5b4');
    c.beginPath();c.moveTo(0,8);
    c.bezierCurveTo(-14,-1,-10,-14,-spread,-24);
    c.quadraticCurveTo(4,-18,8,-9);c.quadraticCurveTo(11,2,0,8);
    c.fillStyle=fill;c.fill();c.strokeStyle='#33222d';c.lineWidth=1.5;c.stroke();
    c.beginPath();c.moveTo(0,5);c.quadraticCurveTo(-4,-6,-spread,-21);
    c.strokeStyle='#ddb0b2';c.lineWidth=1.2;c.stroke();
    c.restore();
  }
  for(const angle of awake?[-2.5,-1.25,0,1.3,2.55]:[-.8,.72,-.15])petal(angle,awake?7:2);
  if(awake){
    const glow=c.createRadialGradient(31,32,1,32,34,11);
    glow.addColorStop(0,'#fff2c4');glow.addColorStop(.4,'#ffcb86');glow.addColorStop(.7,'#ad735a');glow.addColorStop(1,'#4c3045');
    c.fillStyle=glow;c.beginPath();c.ellipse(32,34,10,9,-.35,0,Math.PI*2);c.fill();
    c.fillStyle='#ffedbe';c.fillRect(29,30,2,2);
  }
  texture.refresh();
  return name;
}

function crust(g:Ink, x:number, y:number):void {
  const left=x*TILE, top=y*TILE;
  const seam = (x+y)%2 ? 18 : 32;
  g.fillStyle(0x35343f).fillRoundedRect(left+1,top+1,62,62,5);
  g.fillStyle(0x55515b).fillTriangle(left+4,top+6,left+59,top+4,left+seam,top+29);
  g.lineStyle(3,0xa39ca0).lineBetween(left+4,top+4,left+58,top+4);
  stroke(g.lineStyle(3,0x211f28),[
    {x:left+seam-8,y:top+5},{x:left+seam+4,y:top+22},{x:left+seam,y:top+33},{x:left+seam+14,y:top+52}
  ]);
  g.lineBetween(left+seam,top+33,left+7,top+42);
  g.lineStyle(2,0x726775).lineBetween(left+8,top+51,left+18,top+46);
}

/** Render from the saved simulation tick, including when paused or watching a replay. */
export class CorruptionView {
  private readonly ink:Ink;
  private readonly buds=new Map<string,Phaser.GameObjects.Image>();
  private lastTick = -1;

  constructor(private readonly scene:Phaser.Scene){
    this.ink=scene.add.graphics().setName('corruption').setDepth(2.5);
  }

  update(state:GameState):void {
    if(!state.roots || this.lastTick===state.tick)return;
    this.lastTick=state.tick;
    const g=this.ink.clear();
    const livingBuds=new Set<string>();
    for(let y=0;y<state.terrain.length;y++){
      for(let x=0;x<state.terrain[y].length;x++){
        if(state.terrain[y][x]==='crust')crust(g,x,y);
      }
    }
    for(const colony of state.roots.colonies){
      const cores=new Set(colony.cores.map(key)), targets=new Set(colony.targets.map(key));
      const awake=colony.awakeAt!==undefined;
      const phase=awake ? 1-Math.max(0,Math.min(ROOT_PULSE_TICKS,(colony.nextPulse ?? state.tick)-state.tick))/ROOT_PULSE_TICKS : 0;
      for(const cell of colony.cells){
        const x=(cell.x+.5)*TILE, y=(cell.y+.5)*TILE;
        if(awake){
          for(const [dx,dy] of SIDES){
            const other={x:cell.x+dx,y:cell.y+dy};
            if(state.terrain[other.y]?.[other.x]==='root')twig(g,x,y,dx,dy,TILE/2+1,false);
            else if(targets.has(key(other)))twig(g,x,y,dx,dy,TILE/2+7+phase*15,true);
          }
        }
        const id=key(cell);
        if(cores.has(id)){
          livingBuds.add(id);
          const texture=budTexture(this.scene,awake);
          let sprite=this.buds.get(id);
          if(!sprite){
            sprite=this.scene.add.image(x,y,texture).setDepth(2.6);
            this.buds.set(id,sprite);
          }else if(sprite.texture.key!==texture)sprite.setTexture(texture);
        }else{
          g.fillStyle(0x664561).fillEllipse(x,y,19,15);
          g.fillStyle(0xd299b1).fillEllipse(x-2,y-2,9,5);
        }
      }
      // The bright ring marks the threatened square, even at a junction.
      for(const target of colony.targets){
        const x=(target.x+.5)*TILE, y=(target.y+.5)*TILE;
        g.lineStyle(2,0xffddb5,.55+phase*.40).strokeCircle(x,y,5+phase*3);
      }
    }
    for(const [id,sprite] of this.buds){
      if(!livingBuds.has(id)){sprite.destroy();this.buds.delete(id);}
    }
  }

  destroy():void { this.ink.destroy(); for(const sprite of this.buds.values())sprite.destroy(); }
}
