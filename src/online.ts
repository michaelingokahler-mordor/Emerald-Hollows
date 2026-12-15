import {SILK_RULES_VERSION,HYDRO_RULES_VERSION,ROOT_RULES_VERSION,MAGIC_RULES_VERSION,SLIDER_RULES_VERSION} from './core/types';
const advancedRules=new Set<string>([SILK_RULES_VERSION,HYDRO_RULES_VERSION,ROOT_RULES_VERSION,MAGIC_RULES_VERSION,SLIDER_RULES_VERSION]);
import type { SaveData } from './storage';
export interface RankedEntry {nickname:string;ticks:number;points:number;score:number;rank:number}
class OnlineRequestError extends Error {
  constructor(readonly status:number,message:string){super(message);}
}
export class OnlineService {
  base='';supportedRules:string[]=[];busy=false;message='Online-Rangliste wird vorbereitet.';
  async configure():Promise<void>{
    try{const c=await(await fetch(import.meta.env.BASE_URL+'online.json',{cache:'no-store'})).json();if(typeof c.apiBase==='string'&&(/^https:\/\//.test(c.apiBase)||/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(c.apiBase)))this.base=c.apiBase.replace(/\/$/,'');}catch{/* The offline game remains fully playable. */}
    this.message=this.base?'Für die öffentliche Rangliste kannst du ein Profil anlegen.':'Öffentliche Rangliste noch nicht verbunden. Deine Bestzeiten bleiben lokal gespeichert.';
  }
  async request(path:string,body?:unknown,profile?:SaveData['profile']):Promise<any>{
    if(!this.base)throw new Error('Die öffentliche Rangliste ist noch nicht verbunden.');
    const response=await fetch(this.base+path,{method:body===undefined?'GET':'POST',headers:{...(body===undefined?{}:{'Content-Type':'application/json'}),...(profile?{Authorization:`Bearer ${profile.id}.${profile.token}`}:{})},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(15000)});
    if(!response.ok)throw new OnlineRequestError(response.status,response.status===429||response.status===503?'Der Server ist ausgelastet. Dein Ergebnis bleibt gespeichert und wird später geprüft.':response.status===401?'Der Wiederherstellungscode ist ungültig.':'Die Anfrage konnte nicht verarbeitet werden.');
    return response.json();
  }
  async capabilities():Promise<void>{
    this.supportedRules=[];
    try{const h=await this.request('/health');if(Array.isArray(h.supportedRules)&&h.supportedRules.every((r:unknown)=>typeof r==='string'))this.supportedRules=h.supportedRules;}catch{/* Retry before submitting new chapter proofs next time. */}
  }
  async sync(save:SaveData,persist:()=>void):Promise<void>{
    if(this.busy||!navigator.onLine)return;
    this.busy=true;
    try{
      if(!this.base)await this.configure();
      if(!this.base||!save.profile)return;
      // Never continue a multi-request proof with another profile's credentials.
      const profile=save.profile;
      if(save.pending.some(r=>r.status==='pending'&&!r.serverId&&advancedRules.has(r.replay.rulesVersion??'')))await this.capabilities();
      const supported=(run:SaveData['pending'][number])=>!!run.serverId||!advancedRules.has(run.replay.rulesVersion??'')||this.supportedRules.includes(run.replay.rulesVersion!);
      let refusalMessage:string|undefined;
      const refused=new Set<string>(),retried=new Set<string>();
      while(save.profile?.id===profile.id&&save.pending.some(r=>r.status==='pending'&&!refused.has(r.id)&&supported(r))){
        const run=save.pending.find(r=>r.status==='pending'&&!refused.has(r.id)&&supported(r))!;
        if(!run.serverId){
          try{const started=await this.request('/runs',{id:run.id,replay:run.replay},profile);run.serverId=started.id;persist();}
          catch(error){
            // A refusal can come from an older server. Preserve the pending
            // proof for a later sync and let unrelated runs upload this time.
            // Authentication, rate limits and outages stop the current sync.
            if(!(error instanceof OnlineRequestError)||![400,409,413,415,422].includes(error.status))throw error;
            refused.add(run.id);refusalMessage=error.message;continue;
          }
        }
        let status='pending';
        while(status==='pending'&&save.profile?.id===profile.id){
          try{
            const result=await this.request(`/runs/${run.serverId}/verify`,{},profile);
            status=result.status;
          }catch(error){
            if(!(error instanceof OnlineRequestError)||error.status!==404)throw error;
            // A restored server may lack an already uploaded proof. Reuse its
            // original idempotency key once per sync, then allow other proofs through.
            delete run.serverId;
            persist();
            if(retried.has(run.id)){
              refused.add(run.id);
              refusalMessage='Ein Durchlauf wartet auf die nächste Online-Prüfung.';
            }else{
              retried.add(run.id);
              if(advancedRules.has(run.replay.rulesVersion))await this.capabilities();
            }
            break;
          }
          if(status==='confirmed'||status==='rejected'){run.status=status;persist();}
        }
      }
      if(save.profile?.id!==profile.id)return;
      this.message=refusalMessage??(save.pending.some(r=>r.status==='pending')?'Neue Höhlen warten noch auf die Online-Prüfung. Deine Durchläufe bleiben gespeichert.':'Alle wartenden Durchläufe wurden geprüft.');
    }catch(error){this.message=error instanceof Error?error.message:'Offline – Ergebnisse warten auf Verbindung.';}
    finally{this.busy=false;}
  }
}
