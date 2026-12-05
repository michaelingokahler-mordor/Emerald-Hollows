import Phaser from 'phaser';
import type {GameState,LevelDefinition} from './core/types';
import type {SliderDefinition} from './core/sliders';
const CELL=64;
/** Fixed tracks and end stops stay visible while the solid bar changes position. */
export class SliderView {
 private rail:Phaser.GameObjects.Graphics;
 private blocked:Phaser.GameObjects.Graphics;
 private stops:Phaser.GameObjects.Text[]=[];
 private bars:Array<{def:SliderDefinition;node:Phaser.GameObjects.Container;label:Phaser.GameObjects.Text}>=[];
 constructor(scene:Phaser.Scene,level:LevelDefinition){
  this.rail=scene.add.graphics().setDepth(1);
  this.blocked=scene.add.graphics().setDepth(4);
  for(const d of level.sliders??[]){
   const left=Math.min(d.x,d.toX)*CELL,right=(Math.max(d.x,d.toX)+d.width)*CELL,y=d.y*CELL;
   this.rail.lineStyle(4,0xba9e67,.9).lineBetween(left,y+8,right,y+8).lineBetween(left,y+d.height*CELL-8,right,y+d.height*CELL-8);
   for(let x=left;x<=right;x+=CELL)this.rail.lineStyle(2,0x776b50).lineBetween(x+8,y+12,x+8,y+d.height*CELL-12);
   this.rail.lineStyle(6,0xe9ce8a).lineBetween(left+4,y,left+4,y+d.height*CELL).lineBetween(right-4,y,right-4,y+d.height*CELL);
   for(const [x,mark] of [[d.x,'I'],[d.toX,'II']] as const)this.stops.push(scene.add.text((x+d.width/2)*CELL,y-4,d.label+' '+mark,{fontFamily:'Arial',fontSize:'16px',fontStyle:'bold',color:'#ffe2a0',backgroundColor:'#253638',padding:{x:4,y:2}}).setOrigin(.5,1).setDepth(4));
   const node=scene.add.container(0,y).setDepth(3),g=scene.add.graphics();node.add(g);
   g.fillStyle(0x667778).fillRoundedRect(2,3,d.width*CELL-4,d.height*CELL-6,7);
   g.lineStyle(4,0xc0c7b3).strokeRoundedRect(3,4,d.width*CELL-6,d.height*CELL-8,6);
   g.lineStyle(5,0x303f43).lineBetween(7,d.height*CELL-8,d.width*CELL-7,d.height*CELL-8);
   for(let x=1;x<d.width;x++)g.lineStyle(2,0x394b50).lineBetween(x*CELL,9,x*CELL,d.height*CELL-10);
   for(const x of [12,d.width*CELL-12])for(const yy of [14,d.height*CELL-14])g.fillStyle(0xddbb6e).fillCircle(x,yy,4);
   const label=scene.add.text(d.width*CELL/2,d.height*CELL/2,d.label,{fontFamily:'Arial',fontSize:'25px',fontStyle:'bold',color:'#fff1bd',stroke:'#182c31',strokeThickness:5}).setOrigin(.5);node.add(label);
   this.bars.push({def:d,node,label});
  }
 }
 update(s:GameState){
  for(const b of this.bars){const position=s.sliders?.positions[b.def.id]??b.def.initial;b.node.setX((position?b.def.toX:b.def.x)*CELL);b.label.setText(b.def.label+' '+(position?'II':'I'));}
  this.blocked.clear();const p=s.sliders?.blocked;if(p)this.blocked.lineStyle(6,0xffa05d).strokeRect(p.x*CELL+6,p.y*CELL+6,CELL-12,CELL-12);
 }
 destroy(){this.rail.destroy();this.blocked.destroy();for(const b of this.bars)b.node.destroy();for(const t of this.stops)t.destroy();this.bars=[];this.stops=[];}
}
