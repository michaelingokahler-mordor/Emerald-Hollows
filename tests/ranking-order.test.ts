import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';
import ts from 'typescript';

// Execute the real menu function without booting Phaser or mocking its UI.
// Parse the declaration rather than duplicating its implementation in the test.
const source=ts.createSourceFile('main.ts',readFileSync(new URL('../src/main.ts',import.meta.url),'utf8'),ts.ScriptTarget.Latest,true);
const declaration=source.statements.find(node=>ts.isFunctionDeclaration(node)&&node.name?.text==='loadRanking')!;
const code=ts.transpile(declaration.getText(source),{target:ts.ScriptTarget.ES2022});
function deferred(){let resolve!:(value:unknown)=>void,reject!:(reason:unknown)=>void;const promise=new Promise((yes,no)=>{resolve=yes;reject=no;});return {promise,resolve,reject};}
function menu(){
  const requests:Array<ReturnType<typeof deferred>>=[];
  const context=createContext({ranking:[],rankingMessage:'',rankingLevel:0,rankingRequest:0,screen:'ranking',LEVELS:[{id:'01'},{id:'02'}],Error,render:()=>{},
    online:{request:()=>{const pending=deferred();requests.push(pending);return pending.promise;}}});
  runInContext(code,context);
  return {context,requests,load:(level:number)=>{context.rankingLevel=level;return runInContext('loadRanking()',context) as Promise<void>;}};
}
const first={nickname:'First cave',ticks:20,score:8,points:8,rank:1};
const second={nickname:'Second cave',ticks:30,score:10,points:10,rank:1};
describe('leaderboard request ordering',()=>{
  it('keeps the selected cave when an older successful response arrives last',async()=>{
    const m=menu(),a=m.load(0),b=m.load(1);
    m.requests[1].resolve({entries:[second]});await b;
    m.requests[0].resolve({entries:[first]});await a;
    expect(m.context.rankingLevel).toBe(1);expect(m.context.ranking).toEqual([second]);
  });
  it('ignores an older error after a newer request succeeds',async()=>{
    const m=menu(),a=m.load(0),b=m.load(1);
    m.requests[1].resolve({entries:[second]});await b;
    m.requests[0].reject(new Error('Old request failed'));await a;
    expect(m.context.ranking).toEqual([second]);expect(m.context.rankingMessage).not.toContain('failed');
  });
  it('keeps loading while only an older request has completed',async()=>{
    const m=menu(),a=m.load(0),b=m.load(1);
    m.requests[0].resolve({entries:[first]});await a;
    expect(m.context.ranking).toEqual([]);expect(m.context.rankingMessage).toBe('Bestzeiten werden geladen …');
    m.requests[1].resolve({entries:[]});await b;expect(m.context.rankingMessage).toContain('Noch keine');
  });
  it('distinguishes repeated selections of the same cave',async()=>{
    const m=menu(),a=m.load(0),b=m.load(1),c=m.load(0);
    m.requests[2].resolve({entries:[first]});await c;
    m.requests[1].resolve({entries:[second]});await b;
    m.requests[0].resolve({entries:[]});await a;
    expect(m.context.ranking).toEqual([first]);
  });
});
