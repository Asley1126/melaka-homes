// ===== 你的资料（上线前一定要填） =====
const CONFIG = {
  name: 'Asley',
  whatsapp: '601158511154',        // WhatsApp 号码，60 开头，不要 + 和空格，例如 60123456789
  ren: '',                        // 你的 REN 号码
  agency: 'IPG Realty (Melaka)',  // 公司名
  agencyReg: 'MC00059'           // 公司注册号
};

// ===== 地区（只到地区，不是项目准确位置） =====
const AREAS = {
  rembia:  { n: 'Rembia / Krubong', ll: [2.300, 102.210] },
  bertam:  { n: 'Bertam',           ll: [2.285, 102.245] },
  cheng:   { n: 'Cheng',            ll: [2.262, 102.220] },
  malim:   { n: 'Malim Jaya',       ll: [2.240, 102.235] },
  tm:      { n: 'Tanjung Minyak',   ll: [2.260, 102.190] },
  bb:      { n: 'Batu Berendam',    ll: [2.252, 102.255] },
  klebang: { n: 'Klebang',          ll: [2.218, 102.200] },
  bk:      { n: 'Bukit Katil',      ll: [2.225, 102.285] },
  molek:   { n: 'Ayer Molek',       ll: [2.210, 102.320] },
  jasin:   { n: 'Jasin',            ll: [2.308, 102.430] }
};

// ===== 项目 =====
// t: single | double     k: terrace | semid
// u: [尺寸, sqft, Bumi NET, Non-Bumi NET, 标签]   没有的写 null
// photos: ['photos/c1/1.jpg', ...]   floorplan: 'photos/c1/plan.jpg'
const PROJECTS = [
  { id:'b1', a:'bertam', name:'Bertam Project A', t:'single', k:'terrace', ten:'Freehold', done:'Q2 2027', rooms:'4 bed · 2 bath',
    f:['Fully free package (legal & loan fees)','Zero downpayment possible'], u:[['22x70',1100,316800,316800]] },
  { id:'b2', a:'bertam', name:'Bertam Project B', t:'single', k:'terrace', ten:'MCL (Bumi only)', done:'Q2 2028', ceil:11,
    f:['24 ft wide — roomier than the usual 22 ft','11 ft high ceiling'], u:[['24x65',1080,345600,null],['24x70',1080,355500,null]] },
  { id:'b3', a:'bertam', name:'Bertam Project C', t:'double', k:'terrace', ten:'MCL (Bumi only)', rooms:'4 bed · 3 bath',
    f:['Double storey for bigger families'], u:[['20x65',null,373100,null]] },
  { id:'b4', a:'bertam', name:'Bertam Project D', t:'double', k:'terrace', done:'CCC ready', rooms:'4 bed · 4 bath',
    f:['Big built-up, about 2,900 sqft','Completed — view the actual house'], u:[['22x80',2900,555750,555750]] },
  { id:'b5', a:'bertam', name:'Bertam Project E', t:'double', k:'semid', done:'CCC ready',
    f:['40x80 Semi-D, light on three sides'], u:[['40x80',null,726750,767125]] },
  { id:'b6', a:'bertam', name:'Bertam Project F', t:'double', k:'terrace', done:'End 2027',
    f:['Terrace, cluster and Semi-D in one township'],
    u:[['22x70',1421,338300,358200,'Terrace'],['36x70',1705,421200,444600,'Cluster'],['40x80',2710,680000,null,'Semi-D']] },
  { id:'c1', a:'cheng', name:'Cheng Project A', t:'double', k:'terrace', done:'Q1 2028',
    f:['Entry 20x55 or spacious 20x70'], u:[['20x55',1649,381920,428800],['20x70',2310,516920,528800]] },
  { id:'c2', a:'cheng', name:'Cheng Ready Project', t:'double', k:'terrace', ten:'Leasehold (to 2123)', done:'CCC ready', rooms:'4 bed · 3 bath',
    f:['Completed — move in sooner','5 mins to Lotus Cheng'], u:[['20x65',null,403000,453600],['20x70',null,428400,494100]] },
  { id:'c3', a:'cheng', name:'Cheng Project B', t:'double', k:'terrace', done:'Q1–Q2 2028',
    f:['Double storey from RM3xxk'], u:[['18x65',1554,null,339800]] },
  { id:'c4', a:'cheng', name:'Cheng Project C', t:'double', k:'terrace', done:'Q3 2027',
    f:['22 ft wide double storey'], u:[['22x70',null,435780,497650]] },
  { id:'m1', a:'malim', name:'Malim Jaya Project', t:'single', k:'terrace', ten:'MCL (Bumi only)', done:'Q2 2028',
    f:['Single storey with Semi-D and corner options'],
    u:[['22x70',null,322200,null,'Intermediate'],['22x70',null,426375,null,'Corner'],['40x80',null,448200,null,'Semi-D']] },
  { id:'t1', a:'tm', name:'Tanjung Minyak Project', t:'double', k:'terrace', done:'Q1 2028', rooms:'3 bed · 3 bath',
    f:['Double storey from RM3xxk'], u:[['18x65',1260,304200,null]] },
  { id:'bb1', a:'bb', name:'Batu Berendam Project', t:'single', k:'terrace', ten:'Leasehold 99 yrs', done:'Q1 2027',
    f:['Single storey close to town'], u:[['22x65',null,332000,null],['20x70',null,326600,null],['22x65',null,488600,null,'Corner']] },
  { id:'k1', a:'bk', name:'Bukit Katil Semi-D', t:'single', k:'semid', rooms:'4 bed · 2 bath',
    f:['Single storey Semi-D — no stairs'], u:[['40x80',1410,480000,null]] },
  { id:'mo1', a:'molek', name:'Ayer Molek Project', t:'double', k:'terrace', ten:'Freehold', done:'End 2028',
    f:['Gated & guarded','Three sizes to choose from'], u:[['20x70',1799,439300,439300],['22x70',1977,469020,469020],['22x75',2676,592700,592700]] },
  { id:'kl1', a:'klebang', name:'Klebang Project', t:'double', k:'terrace', ten:'Strata', done:'Completed',
    f:['Completed house near the coast'], u:[['22x65',null,420000,420000],['40x80',null,628200,628200,'Semi-D']] },
  { id:'j1', a:'jasin', name:'Jasin Project', t:'double', k:'terrace',
    f:['Double storey from RM2xxk (Bumi)'], u:[['18x65',null,268900,298800]] },
  { id:'r1', a:'rembia', name:'Rembia Project', t:'single', k:'terrace', done:'Mid 2027',
    f:['Single storey from RM2xxk (Bumi)'], u:[['22x70',null,287790,301100],['22x75',null,null,322000]] }
];
