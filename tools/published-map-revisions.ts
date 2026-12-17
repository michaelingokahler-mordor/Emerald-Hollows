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
const progression={
  '51':{before:'1af67d0f',after:'b571c072'},
  '52':{before:'30083858',after:'c19a2c2d'},
  '53':{before:'90b12e3f',after:'b659d9ba'},
  '54':{before:'1ae19a42',after:'d0507abb'},
  '55':{before:'a2d1715d',after:'8e314d3e'},
  '56':{before:'3104dcf4',after:'e835413c'},
  '57':{before:'5d065003',after:'9fbe1975'},
  '58':{before:'ecc0b93e',after:'afb9723a'},
  '59':{before:'7da6f650',after:'fe18e16d'},
  '60':{before:'c6736d21',after:'1673a4f5'},
  '61':{before:'c3219412',after:'6352dad3'},
  '62':{before:'dd383ede',after:'4119b6ed'},
  '63':{before:'a366dee3',after:'507f2e43'},
  '64':{before:'493e8b7e',after:'8b197758'},
  '65':{before:'03ee6c6c',after:'7a787605'},
  '66':{before:'02f2c691',after:'c562866c'},
  '67':{before:'10aa0ce1',after:'5d12a395'},
  '68':{before:'2afdecd1',after:'25bc44e8'},
  '69':{before:'60c0771c',after:'a58635bb'},
  '70':{before:'6815c777',after:'ede8742f'},
  '71':{before:'7a64720d',after:'300ed84d'},
  '72':{before:'28e11d12',after:'15a6402b'},
  '73':{before:'7e0fa354',after:'596554f6'},
  '74':{before:'2b3802a9',after:'364aa90e'},
  '75':{before:'4b52cf19',after:'885f6791'},
  '76':{before:'bb5973d0',after:'7540267e'},
  '77':{before:'a8f1afa2',after:'6ff1c740'},
  '78':{before:'f807a2d6',after:'65b19b8a'},
  '79':{before:'5ef16d63',after:'8353b88d'},
  '80':{before:'22dc81e7',after:'1e0440ba'},
  '81':{before:'5d31df10',after:'27e9303e'},
  '82':{before:'db9174de',after:'7a82d5e0'},
  '83':{before:'b6fa771d',after:'62f1bd84'},
  '84':{before:'eaf6dce6',after:'a962e52d'},
  '85':{before:'1e3133e5',after:'9dd05567'},
  '86':{before:'60b5285a',after:'4652c2b6'},
  '87':{before:'95300109',after:'d75a1e6e'},
  '88':{before:'261dba8d',after:'f2a3b8a3'},
  '89':{before:'67205c97',after:'5e187f43'},
  '90':{before:'6fefe582',after:'10a69b3c'},
  '91':{before:'7da905d3',after:'e14b05ec'},
  '92':{before:'51e056df',after:'a1d9d779'},
  '93':{before:'67efa2f8',after:'315afa66'},
  '94':{before:'5c6a35eb',after:'e8f87836'},
  '95':{before:'f4ec2977',after:'4ea3b3fd'},
  '96':{before:'3d9bb75c',after:'5ad6ab36'},
  '97':{before:'2d5c44f2',after:'f3905a5f'},
  '98':{before:'bc9e812e',after:'7bdbd30d'},
  '99':{before:'493ce500',after:'24da3d8c'},
  '100':{before:'fba42eb3',after:'b995c956'},
};
export function withPublishedMapRevisions(snapshot:Record<string,string>):Record<string,string>{
  const result={...snapshot};
  for(const batch of [transitions,polish,progression]){
    for(const [id,{before,after}] of Object.entries(batch))if(result[id]===before)result[id]=after;
  }
  return result;
}
