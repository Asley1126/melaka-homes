// ===== 你的资料（上线前一定要填） =====
const CONFIG = {
  name: 'Asley',
  whatsapp: '601158511154',        // WhatsApp 号码，60 开头，不要 + 和空格，例如 60123456789
  ren: '',                        // 你的 REN 号码
  agency: 'IPG Realty (Melaka)',  // 公司名
  agencyReg: 'MC00059'           // 公司注册号
};

// ===== 项目（一个一个加） =====
// area: 地区名（会变成筛选按钮）
// ll: [纬度, 经度]  ⚠️ 这个文件是公开的，只放「已偏移约 500m–1km」的坐标，不要放准确位置
// t: single | double     k: terrace | semid
// u: [尺寸, sqft, Bumi NET, Non-Bumi NET, 标签]   没有的写 null
// u 第 6 格: PLANS 里的户型名（有 floor plan 才有室内 3D）
// photos: ['photos/xx/1.jpg', ...]   plans: [['22x65','photos/xx/plan.jpg'], ...]
const BB_PHOTOS = ['1-living','2-dining','3-kitchen','4-master','5-room','6-room','7-stairs','8-bath','9-bath'].map(n => 'photos/bb/' + n + '.jpg');

const PROJECTS = [
  { id:'bb', area:'Batu Berendam', ll:[2.2755, 102.2601], name:'Batu Berendam Project', t:'single', k:'terrace',
    ten:'Leasehold 99 yrs', done:{ bumi:'Q3 2027', nb:'Q4 2028' }, rooms:'4 bed · 2 bath',
    f:['Single storey in a mature area','Near MITC (new access) & new Gangsa Jaya commercial area','Free legal fees, stamp duty & disbursement'],
    fx:{ bumi:['Zero booking fee','Limited Bumi units'], nb:['Booking RM500 (to IPG Realty company account)','Extra 22x60 size'] },
    u:[['22x60',null,null,334800,'3 bed · 2 bath + utility',"C22x60"],['22x65',990,332000,365400,'',"A22x65"],['20x70',1000,326600,396000,'',"B20x70"]],
    photos:BB_PHOTOS, plans:[['22x60','photos/bb/plan-22x60.jpg'],['22x65','photos/bb/plan-22x65.jpg'],['20x70','photos/bb/plan-20x70.jpg']] }
];

// ===== Floor plan 室内布局（尺，x 从左到右，z 从屋前往后）=====
// [房间, x, z, 宽, 深]   房间: living dining kitchen master bed bath yard utility
const PLANS = {
  A22x65: { w:22, d:45.4, rooms:[
    ['living',0,0,11,11],['master',11,0,11,11],['dining',0,11,11,16],['bath',14,11,8,6],['bed',11,17,11,10],
    ['kitchen',0,27,8.5,10],['bed',8.5,27,13.5,10],['yard',0,37,5.5,8.4],['bath',5.5,37,3.5,8.4],['bed',9,37,13,8.4] ] },
  B20x70: { w:20, d:49, rooms:[
    ['living',0,0,10,12],['master',10,0,10,12],['dining',0,12,10,16.5],['bath',13,12,7,5.5],['bed',10,17.5,10,11],
    ['kitchen',0,28.5,8,11],['bed',8,28.5,12,11],['yard',0,39.5,5,9.5],['bath',5,39.5,3.5,9.5],['bed',8.5,39.5,11.5,9.5] ] },
  C22x60: { w:22, d:40, rooms:[
    ['living',0,0,10.8,14.4],['dining',0,14.4,10.8,8.9],['master',10.8,0,10.8,9.3],['bath',14.7,9.3,6.9,4.9],['bed',10.8,14.2,10.8,9.1],
    ['kitchen',0,23.3,8.6,11.2],['bed',8.6,23.3,13,8],['utility',16.2,31.3,5.8,8.7],['bath',7.1,34.5,9.1,5.5],['yard',0,34.5,7.1,5.5] ] }
};
