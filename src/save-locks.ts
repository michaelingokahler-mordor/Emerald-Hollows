// Web Locks order the callbacks, but another renderer's localStorage cache
// can still show the previous value when it acquires the lock. IndexedDB
// transactions give every tab the same counter. No player data goes here.
function openRevisions():Promise<IDBDatabase>{
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('emerald-hollows.save-revisions',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('revisions');
    request.onerror=()=>reject(request.error);
    request.onblocked=()=>reject(new Error('Revision database unavailable'));
    request.onsuccess=()=>{
      const db=request.result;
      db.onversionchange=()=>db.close();
      resolve(db);
    };
  });
}
function revision(db:IDBDatabase,key:string,next?:number):Promise<number>{
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('revisions',next===undefined?'readonly':'readwrite');
    const store=tx.objectStore('revisions');
    const request=next===undefined?store.get(key):store.put(next,key);
    tx.oncomplete=()=>resolve(next??request.result??0);
    tx.onabort=()=>reject(tx.error);
  });
}

export function browserSaveLocks(key:string,storage:Pick<Storage,'getItem'>,locks?:LockManager){
  if(!locks)return undefined;
  // Queue the initial read before this tab can submit a write. If the
  // browser blocks IndexedDB, retain the existing lock and byte checks.
  const initial=locks.request(key,async()=>{
    try{
      const db=await openRevisions();
      return {db,expected:await revision(db,key)};
    }catch{return undefined;}
  });
  return {
    async request(name:string,commit:()=>boolean){
      return locks.request(name,async()=>{
        const guard=await initial;
        if(!guard)return commit();
        if(await revision(guard.db,key)!==guard.expected)return false;
        const before=storage.getItem(key);
        if(!commit())return false;
        if(storage.getItem(key)!==before){
          guard.expected=await revision(guard.db,key,guard.expected+1);
        }
        return true;
      });
    }
  };
}
