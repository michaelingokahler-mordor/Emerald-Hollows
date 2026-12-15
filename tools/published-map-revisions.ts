// Maps already published on GitHub before the parallel chapter branches were integrated.
// Match exact pairs only. Unknown snapshots must still fail a chapter check.
const transitions={
  '27':{before:'02b07595',after:'dbd90a94'},
  '38':{before:'e525d620',after:'df3073ad'},
  '59':{before:'c2dfb872',after:'7da6f650'},
  '60':{before:'eb7a28b9',after:'c6736d21'},
  '68':{before:'c250cbc9',after:'2afdecd1'},
  '76':{before:'9a85846d',after:'bb5973d0'},
  '90':{before:'bed5a555',after:'6fefe582'},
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
// Apply this pass second because 08 already had a published revision.
const polish={
  '05':{before:'ef31b71f',after:'b44020ea'},
  '08':{before:'1057e31d',after:'ec96e1e0'},
  '12':{before:'980b5e6c',after:'e34d47e3'},
  '21':{before:'3300a653',after:'b930c60a'},
  '32':{before:'8993f9aa',after:'b2cae56d'},
  '35':{before:'67d6d303',after:'258832f4'},
  '42':{before:'ae0c15ca',after:'3e0e27b8'},
  '47':{before:'ce6a3774',after:'526c4956'},
  '67':{before:'3b52c9b7',after:'10aa0ce1'},
  '84':{before:'7c8ed0c4',after:'eaf6dce6'},
  '88':{before:'50a5d735',after:'261dba8d'},
  '93':{before:'7ab23714',after:'67efa2f8'},
  '99':{before:'46816e60',after:'493ce500'},
};
export function withPublishedMapRevisions(snapshot:Record<string,string>):Record<string,string>{
  const result={...snapshot};
  for(const batch of [transitions,polish]){
    for(const [id,{before,after}] of Object.entries(batch))if(result[id]===before)result[id]=after;
  }
  return result;
}
