import Phaser from 'phaser';
import type {GameState,LevelDefinition} from './core/types';
import {magicOutputFree} from './core/magic';
import {runeStatus} from './magic-help';

const CELL=64;
/** Engraved runes use the existing stone art; state is readable without colour or animation. */
export class MagicView {
  private ink:Phaser.GameObjects.Graphics;
  private labels:Array<{id:string;x:number;y:number;text:Phaser.GameObjects.Text}>=[];
  private lastTick=-1;

  constructor(private scene:Phaser.Scene,private level:LevelDefinition){
    this.ink=scene.add.graphics().setName('magic-walls').setDepth(2.4);
    for(const group of level.magic?.groups??[])for(const tile of group.tiles){
      const text=scene.add.text((tile.x+.5)*CELL,(tile.y+.73)*CELL,'',{
        fontFamily:'Arial',fontSize:'14px',fontStyle:'bold',color:'#f9e5a8',stroke:'#151925',strokeThickness:4,
      }).setOrigin(.5).setDepth(2.6);
      this.labels.push({id:group.id,x:tile.x,y:tile.y,text});
    }
  }

  update(state:GameState):void {
    if(!state.magic||this.lastTick===state.tick)return;
    this.lastTick=state.tick;
    const g=this.ink.clear();
    for(const group of this.level.magic!.groups){
      const status=runeStatus(group.durationTicks,state.magic.groups[group.id]?.startedAt,state.tick);
      const active=status.phase==='active', spent=status.phase==='spent';
      for(const tile of group.tiles){
        const left=tile.x*CELL, top=tile.y*CELL, x=left+32,y=top+24;
        g.fillStyle(spent?0x292a30:0x263344,.94).fillRoundedRect(left+3,top+3,58,58,6);
        g.lineStyle(3,spent?0x777176:active?0xb7f1e4:0xcbac73,1).strokeRoundedRect(left+5,top+5,54,54,5);
        g.lineStyle(3,0x151c29,1).lineBetween(left+6,top+60,left+58,top+60);
        const color=spent?0x777176:active?0xb8ffe9:0xe9c889;
        g.lineStyle(3,color,1);
        if(spent){
          g.lineBetween(x-11,y-11,x-3,y-3).lineBetween(x+3,y+3,x+11,y+11)
            .lineBetween(x+10,y-12,x-10,y+12);
        }else{
          g.beginPath().moveTo(x,y-13).lineTo(x+12,y).lineTo(x,y+13).lineTo(x-12,y).closePath().strokePath();
          g.lineBetween(x,y-9,x,y+9);
          if(active){
            const phase=state.tick%10/10;
            g.lineStyle(2,color,.45+phase*.5).strokeCircle(x,y,17+phase*3);
            g.fillStyle(color).fillCircle(x,y,3);
          }
        }
        const blocked=!magicOutputFree(this.level,state,tile.x,tile.y+1);
        if(blocked&&!spent){
          g.lineStyle(4,0x241d24).lineBetween(x-5,top+67,x+5,top+77).lineBetween(x+5,top+67,x-5,top+77);
          g.lineStyle(2,0xffbc8e).lineBetween(x-5,top+67,x+5,top+77).lineBetween(x+5,top+67,x-5,top+77);
        }
        this.labels.find(label=>label.id===group.id&&label.x===tile.x&&label.y===tile.y)!.text
          .setText(group.label+' '+(spent?'×':active?status.seconds+'s':'◇'));
      }
    }
  }

  destroy():void {this.ink.destroy();for(const label of this.labels)label.text.destroy();}
}
