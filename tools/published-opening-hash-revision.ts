// Maps already published on GitHub before the parallel chapter branches were integrated.
const transitions={
  "10": {
    "before": "58f81010",
    "after": "ca4ee86c"
  },
  "07": {
    "before": "8582274e",
    "after": "3c0c13be"
  },
  "08": {
    "before": "f557c3d8",
    "after": "1057e31d"
  }
};
export function withPublishedOpeningRevisions(snapshot:Record<string,string>):Record<string,string>{
 const result={...snapshot};
 for(const [id,{before,after}] of Object.entries(transitions))if(result[id]===before)result[id]=after;
 return result;
}
