(() => {
const T = {
 en:{inside:'Inside',outside:'Outside',planT:'Floor plan',su:'Show unit photos: furniture and renovation are for display only.',rm:{living:'Living',dining:'Dining',kitchen:'Kitchen',master:'Master',bed:'Bedroom',bath:'Bath',yard:'Yard',utility:'Utility'},soonT:'New projects coming soon',soon:'I\'m adding new Melaka projects one by one. WhatsApp me for the latest list and prices.',rights:'All rights reserved. Photos and content may not be copied or reused.',tag:'New landed homes around Melaka',all:'All',single:'Single storey',double:'Double storey',semid:'Semi-D / Cluster',bumi:'Bumi price',nb:'Non-Bumi price',any:'Any budget',under:'Under',
  allAreas:'All areas',projects:'projects',showing:'Net price',back:'← Back',backAll:'← All areas',from:'from',view3d:'3D view',sqft:'sqft',sqftNA:'Size to be updated',
  noPhotos:'Show unit photos coming soon — WhatsApp me for photos & video.',noMatch:'No project matches these filters. Try another budget or type.',
  waTop:'WhatsApp',waCta:'WhatsApp me about this project',waAsk:'Ask me',
  waMsg:(p,u)=>`Hi ${CONFIG.name}, I'm interested in ${p}${u?' ('+u+')':''}. Can share more details?`,waGen:`Hi ${CONFIG.name}, I'm looking for a new home in Melaka.`,
  fine:'Net prices after rebate, subject to developer\'s latest price list. Map shows the general area only, not the exact site. 3D is an estimated block model from lot size, not the official design.',
  drag:'Drag to rotate · pinch or scroll to zoom',nbrs:'Neighbours',close:'Close',porch:'Car porch',back2:n=>`Back yard ~${n} ft`,wide:n=>`${n} ft wide`,info:(w,d,hw,hd,f)=>`Land ${w}×${d} ft · house ~${hw}×${hd} ft · ${f} storey`},
 ms:{inside:'Dalam',outside:'Luar',planT:'Pelan lantai',su:'Gambar show unit: perabot dan ubah suai untuk paparan sahaja.',rm:{living:'Ruang tamu',dining:'Ruang makan',kitchen:'Dapur',master:'Bilik utama',bed:'Bilik',bath:'Bilik air',yard:'Yard',utility:'Utiliti'},soonT:'Projek baru akan datang',soon:'Saya sedang tambah projek baru di Melaka satu persatu. WhatsApp saya untuk senarai dan harga terkini.',rights:'Hak cipta terpelihara. Gambar dan kandungan tidak boleh disalin atau diguna semula.',tag:'Rumah baru landed sekitar Melaka',all:'Semua',single:'Setingkat',double:'Dua tingkat',semid:'Semi-D / Cluster',bumi:'Harga Bumi',nb:'Harga Non-Bumi',any:'Semua bajet',under:'Bawah',
  allAreas:'Semua kawasan',projects:'projek',showing:'Harga net',back:'← Kembali',backAll:'← Semua kawasan',from:'dari',view3d:'Lihat 3D',sqft:'kaki persegi',sqftNA:'Saiz akan dikemas kini',
  noPhotos:'Gambar show unit akan datang — WhatsApp saya untuk gambar & video.',noMatch:'Tiada projek untuk pilihan ini. Cuba bajet atau jenis lain.',
  waTop:'WhatsApp',waCta:'WhatsApp saya tentang projek ini',waAsk:'Tanya saya',
  waMsg:(p,u)=>`Hi ${CONFIG.name}, saya berminat dengan ${p}${u?' ('+u+')':''}. Boleh share lebih details?`,waGen:`Hi ${CONFIG.name}, saya sedang cari rumah baru di Melaka.`,
  fine:'Harga net selepas rebat, tertakluk kepada senarai harga terkini pemaju. Pin peta hanya tunjuk kawasan umum. 3D ialah model anggaran dari saiz lot, bukan reka bentuk rasmi.',
  drag:'Seret untuk pusing · cubit atau scroll untuk zoom',nbrs:'Jiran',close:'Tutup',porch:'Porch kereta',back2:n=>`Halaman belakang ~${n} kaki`,wide:n=>`Lebar ${n} kaki`,info:(w,d,hw,hd,f)=>`Tanah ${w}×${d} kaki · rumah ~${hw}×${hd} kaki · ${f} tingkat`},
 zh:{inside:'室内',outside:'外观',planT:'Floor plan 平面图',su:'Show unit 照片：家具和装修只供展示。',rm:{living:'客厅',dining:'饭厅',kitchen:'厨房',master:'主人房',bed:'房间',bath:'厕所',yard:'后院',utility:'储物间'},soonT:'新项目即将上线',soon:'我正在一个一个加入马六甲的新项目，可以先 WhatsApp 我拿最新的项目和价格。',rights:'版权所有，图片与内容不得复制或转用。',tag:'马六甲新房 landed 项目',all:'全部',single:'单层',double:'双层',semid:'Semi-D / Cluster',bumi:'Bumi 价',nb:'Non-Bumi 价',any:'不限预算',under:'以下',
  allAreas:'全部地区',projects:'个项目',showing:'NET 价',back:'← 返回',backAll:'← 全部地区',from:'起',view3d:'看 3D',sqft:'sqft',sqftNA:'面积待更新',
  noPhotos:'Show unit 照片即将更新，可以先 WhatsApp 我拿照片和视频。',noMatch:'这个条件下没有项目，换个预算或类型试试。',
  waTop:'WhatsApp',waCta:'WhatsApp 我了解这个项目',waAsk:'问我',
  waMsg:(p,u)=>`Hi ${CONFIG.name}，我对 ${p}${u?'（'+u+'）':''} 有兴趣，可以多分享资料吗？`,waGen:`Hi ${CONFIG.name}，我在找马六甲的新房。`,
  fine:'价格为扣除 rebate 后的 NET 价，以发展商最新价单为准。地图只标示大概地区。3D 是按地契尺寸估算的体块模型，不是官方设计。',
  drag:'拖动旋转 · 双指或滚轮缩放',nbrs:'邻居',close:'关闭',porch:'车位',back2:n=>`后院约 ${n} 尺`,wide:n=>`${n} 尺宽`,info:(w,d,hw,hd,f)=>`地 ${w}×${d} 尺 · 屋身约 ${hw}×${hd} 尺 · ${f} 层`}
};
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rm = v => 'RM' + v.toLocaleString('en-MY');
const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z"/></svg>';

let lang = 'en';
try { lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || 'en' } catch (e) {}
if (!T[lang]) lang = 'en';
const st = { type:'all', race:'bumi', budget:9e9, area:null, open:null };
const t = () => T[lang];
const pr = u => st.race === 'bumi' ? u[2] : u[3];
const isSemi = (p,u) => /Semi|Cluster/.test(u[4]||'') || p.k !== 'terrace';
function units(p){ return p.u.filter(u => { const v = pr(u); if (v == null || v > st.budget) return false;
 if (st.type==='single') return p.t==='single'; if (st.type==='double') return p.t==='double'; if (st.type==='semid') return isSemi(p,u); return true }) }
const doneOf = p => p.done && typeof p.done === 'object' ? p.done[st.race] : p.done;
const feats = p => [...(p.f||[]), ...((p.fx||{})[st.race]||[])];
const vis = () => PROJECTS.filter(p => units(p).length);
const waLink = txt => 'https://wa.me/' + CONFIG.whatsapp.replace(/\D/g,'') + '?text=' + encodeURIComponent(txt);

/* ---------- map ---------- */
const areaOf = p => p.area;
const areas = () => [...new Set(PROJECTS.map(areaOf))];
const short = v => 'RM' + Math.round(v/1000) + 'k';
const map = new maplibregl.Map({ container:'map', style:'https://tiles.openfreemap.org/styles/positron', center:[102.26,2.25], zoom:11, attributionControl:{ compact:true } });
map.addControl(new maplibregl.NavigationControl({ showCompass:false }), 'top-left');
const ring = (ll, km) => { const pts = []; for (let i = 0; i <= 48; i++) { const a = i/48*2*Math.PI;
 pts.push([ll[1] + km/111.32/Math.cos(ll[0]*Math.PI/180)*Math.cos(a), ll[0] + km/110.57*Math.sin(a)]) } return pts };
const bounds = ps => ps.reduce((b,p) => b.extend([p.ll[1],p.ll[0]]), new maplibregl.LngLatBounds([ps[0].ll[1],ps[0].ll[0]],[ps[0].ll[1],ps[0].ll[0]]));
const fitTo = ps => { if (!ps.length) return; if (ps.length === 1) map.flyTo({ center:[ps[0].ll[1],ps[0].ll[0]], zoom:13.5, duration:600 });
 else map.fitBounds(bounds(ps), { padding:{ top:80, bottom:40, left:50, right:50 }, maxZoom:13.5, duration:600 }) };
const markers = {};
map.on('load', () => {
 map.addSource('rings', { type:'geojson', data:{ type:'FeatureCollection', features:[] } });
 map.addLayer({ id:'ring-fill', type:'fill', source:'rings', paint:{ 'fill-color':'#a63a2b', 'fill-opacity':.08 } });
 map.addLayer({ id:'ring-line', type:'line', source:'rings', paint:{ 'line-color':'#a63a2b', 'line-width':1.2, 'line-dasharray':[2,2] } });
 drawMap(); if (PROJECTS.length) fitTo(PROJECTS);
});
function drawMap(){
 const v = new Set(vis().map(p => p.id));
 const src = map.getSource && map.getSource('rings');
 if (src) src.setData({ type:'FeatureCollection', features:PROJECTS.filter(p => v.has(p.id)).map(p => ({ type:'Feature', properties:{}, geometry:{ type:'Polygon', coordinates:[ring(p.ll,.8)] } })) });
 for (const p of PROJECTS) {
  let m = markers[p.id];
  if (!m) { const el = document.createElement('button'); el.className = 'tagpin'; el.type = 'button';
   el.onclick = e => { e.stopPropagation(); st.open = p.id; render(); map.flyTo({ center:[p.ll[1],p.ll[0]], zoom:Math.max(map.getZoom(),13.5), duration:600 }); if (innerWidth <= 860) $('aside').scrollIntoView({ behavior:'smooth' }) };
   m = markers[p.id] = new maplibregl.Marker({ element:el, anchor:'bottom' }).setLngLat([p.ll[1],p.ll[0]]).addTo(map) }
  const us = units(p), el = m.getElement();
  el.hidden = !v.has(p.id);
  if (us.length) { el.innerHTML = `<b>${esc(short(Math.min(...us.map(pr))))}</b><span>${esc(p.area)}</span>`; el.setAttribute('aria-label', p.name) }
  el.classList.toggle('on', st.open === p.id);
 }
}

/* ---------- panel ---------- */
function filters(){
 const L1 = t(), b = (k,v,txt) => `<button class="chip" data-k="${k}" data-v="${v}" aria-pressed="${st[k]===v}">${txt}</button>`;
 $('#filters').hidden = !PROJECTS.length;
 $('#filters').innerHTML = b('type','all',L1.all)+b('type','single',L1.single)+b('type','double',L1.double)+b('type','semid',L1.semid)
  + b('race','bumi',L1.bumi)+b('race','nb',L1.nb)
  + `<select id="budget" aria-label="Budget">${[[9e9,L1.any],[300000],[400000],[500000]].map(([v,x]) =>
     `<option value="${v}"${st.budget==v?' selected':''}>${x || (lang==='zh' ? 'RM'+v/1000+'k '+L1.under : L1.under+' RM'+v/1000+'k')}</option>`).join('')}</select>`;
}
const cntA = a => vis().filter(p => p.area === a).length;
function list(){
 const L1 = t();
 if (!PROJECTS.length) { $('#panel').innerHTML = `<h2>${L1.soonT}</h2><p class="meta">${L1.soon}</p>
  <div class="cta"><a class="wa" target="_blank" rel="noopener" href="${esc(waLink(L1.waGen))}">${waIcon}${L1.waTop}</a></div>`; return }
 let ps = vis(); if (st.area) ps = ps.filter(p => p.area === st.area);
 $('#panel').innerHTML = `${st.area?`<button class="back" id="all">${L1.backAll}</button>`:''}
 <h2>${esc(st.area || L1.allAreas)}</h2>
 <div class="meta">${ps.length} ${L1.projects} · ${st.race==='bumi'?L1.bumi:L1.nb} (${L1.showing})</div>
 ${st.area?'':`<div class="areas">${areas().filter(cntA).map(a=>`<button class="chip" data-area="${esc(a)}">${esc(a)} · ${cntA(a)}</button>`).join('')}</div>`}
 <div class="list">${ps.length ? ps.map(p => { const us = units(p), lo = Math.min(...us.map(pr));
  return `<button class="item" data-p="${esc(p.id)}"><b>${esc(p.name)}</b>
   <span class="meta">${esc(p.area)} · ${p.t==='single'?L1.single:L1.double} · ${us.map(u=>esc(u[0])).join(' / ')}</span><br>
   <span class="price">${lang==='zh'?rm(lo)+(us.length>1?' '+L1.from:''):(us.length>1?L1.from+' ':'')+rm(lo)}</span>
   <span class="tags">${doneOf(p)?`<span class="tag">${esc(doneOf(p))}</span>`:''}${p.ten?`<span class="tag g">${esc(p.ten)}</span>`:''}</span></button>` }).join('')
  : `<p class="meta">${L1.noMatch}</p>`}</div>
 <p class="fine">${L1.fine}</p>`;
}
function detail(p){
 const L1 = t(), us = units(p);
 $('#panel').innerHTML = `<button class="back" id="bk">${L1.back}</button>
 <h2>${esc(p.name)}</h2>
 <div class="meta">${esc(p.area)} · ${p.t==='single'?L1.single:L1.double}${p.rooms?' · '+esc(p.rooms):''}</div>
 <div class="tags">${doneOf(p)?`<span class="tag">${esc(doneOf(p))}</span>`:''}${p.ten?`<span class="tag g">${esc(p.ten)}</span>`:''}</div>
 ${(p.photos&&p.photos.length) ? `<div class="gal">${p.photos.map((s,i)=>`<img src="${esc(s)}" alt="${esc(p.name)} show unit ${i+1}" loading="lazy">`).join('')}</div><p class="fine" style="margin-top:6px">${L1.su}</p>` : `<div class="nogal">${L1.noPhotos}</div>`}
 <ul class="feat">${feats(p).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <div class="units">${us.map(u => { const i = p.u.indexOf(u);
  return `<div class="unit"><div><div class="sz">${esc(u[0])}${u[4]?' · '+esc(u[4]):''}</div>
   <div class="meta">${u[1]?u[1].toLocaleString()+' '+L1.sqft:L1.sqftNA}</div>
   <div class="price">${rm(pr(u))}</div></div>
   <button class="btn" data-3d="${i}">${L1.view3d}</button></div>` }).join('')}</div>
 ${(p.plans||[]).length?`<h3 class="plh">${L1.planT}</h3><div class="gal plans">${p.plans.map(([n,src])=>`<figure><img src="${esc(src)}" alt="${esc(n)} floor plan" loading="lazy"><figcaption>${esc(n)}</figcaption></figure>`).join('')}</div>`:''}
 <div class="cta"><a class="wa" target="_blank" rel="noopener" href="${esc(waLink(L1.waMsg(p.name, us.map(u=>u[0]).join(', '))))}">${waIcon}${L1.waCta}</a></div>
 <p class="fine">${L1.fine}</p>`;
}
function chrome(){
 const L1 = t();
 document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
 document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
 $('#tagline').textContent = L1.tag;
 $('#waTop').innerHTML = waIcon + '<span>' + L1.waTop + '</span>'; $('#waTop').href = waLink(L1.waGen);
 $('#foot').textContent = [CONFIG.name, CONFIG.ren, (CONFIG.agency + ' ' + CONFIG.agencyReg).trim(), `© ${new Date().getFullYear()} ${CONFIG.name}. ${L1.rights}`].filter(Boolean).join(' · ');
 $('#dx').textContent = L1.close; $('#nb').textContent = L1.nbrs; $('#dhint').textContent = L1.drag;
}
function render(){ chrome(); filters(); drawMap(); if (st.open) detail(PROJECTS.find(x => x.id === st.open)); else list() }

document.querySelector('.lang').onclick = e => { const b = e.target.closest('button'); if (!b) return; lang = b.dataset.l; try { localStorage.setItem('lang', lang) } catch (e) {} render() };
$('#filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; st[b.dataset.k] = b.dataset.v;
 if (st.open && !units(PROJECTS.find(x => x.id === st.open)).length) st.open = null; render() });
$('#filters').addEventListener('change', e => { if (e.target.id === 'budget') { st.budget = +e.target.value; st.open = null; render() } });
$('#panel').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
 if (b.id === 'all') { st.area = null; render(); fitTo(vis()) }
 else if (b.dataset.area) { st.area = b.dataset.area; st.open = null; render(); fitTo(vis().filter(p => p.area === st.area)) }
 else if (b.id === 'bk') { st.open = null; render() }
 else if (b.dataset.p) { st.open = b.dataset.p; render(); const p = PROJECTS.find(x => x.id === st.open); map.flyTo({ center:[p.ll[1],p.ll[0]], zoom:Math.max(map.getZoom(),13.5), duration:600 }); $('aside').scrollTop = 0; if (innerWidth <= 860) $('#panel').scrollIntoView({ behavior:'smooth' }) }
 else if (b.dataset['3d'] != null) { const p = PROJECTS.find(x => x.id === st.open); open3d(p, p.u[+b.dataset['3d']]) }
});

/* ---------- 3D ---------- */
const dlg = $('#dlg'), stage = $('#stage'); let R = null;
let cur = null, inside = true;
function open3d(p,u){ cur = [p,u]; inside = !!PLANS[u[5]]; draw3d() }
function draw3d(){ const [p,u] = cur;
 const [w,d] = u[0].split('x').map(Number);
 const semi = /Semi/.test(u[4]||'') || (p.k==='semid' && !u[4]), cluster = /Cluster/.test(u[4]||''), corner = /Corner/.test(u[4]||'');
 const floors = p.t==='double' ? 2 : 1;
 const plan = PLANS[u[5]] || null;
 $('#dt').textContent = `${p.name} · ${u[0]}`;
 $('#md').hidden = !plan; $('#md').textContent = inside ? t().outside : t().inside;
 if (!dlg.open) dlg.showModal();
 if (!window.THREE) { stage.textContent = '3D failed to load.'; return }
 build({ w, d, floors, sqft:u[1], semi, cluster, corner, ceil:p.ceil||11, plan, inside:inside && !!plan });
 $('#dinfo').textContent = t().info(w, d, R.hw, Math.round(R.hd), floors);
}
function build(o){
 if (R) { R.stop(); stage.innerHTML = '' }
 const L1 = t(), scene = new THREE.Scene(), W = stage.clientWidth, H = stage.clientHeight;
 const ren = new THREE.WebGLRenderer({ antialias:true, alpha:true }); ren.setPixelRatio(Math.min(devicePixelRatio,2)); ren.setSize(W,H);
 ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; stage.appendChild(ren.domElement);
 const cam = new THREE.PerspectiveCamera(40, W/H, 1, 3000);
 scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b2a6, .55));
 const sun = new THREE.DirectionalLight(0xfff3e0, .75); sun.position.set(-80,140,90); sun.castShadow = true; sun.shadow.mapSize.set(2048,2048);
 Object.assign(sun.shadow.camera, { left:-150, right:150, top:150, bottom:-150, far:500 }); scene.add(sun);
 const M = c => new THREE.MeshStandardMaterial({ color:c, roughness:.85 });
 const box = (w,h,d,m,x,y,z,g=scene) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), m); b.position.set(x,y,z); b.castShadow = b.receiveShadow = true; g.add(b); return b };
 const { w, d, floors } = o, fh = o.ceil+1, front = o.plan ? Math.max(8, d - o.plan.d) : 20;
 const hw = o.plan ? Math.min(o.plan.w, w) : o.semi||o.corner ? w-10 : o.cluster ? w-6 : w;
 const fp = o.sqft ? o.sqft/floors*(floors===2?1.08:1) : (d-front-12)*hw*.9;
 const hd = o.plan ? o.plan.d : Math.max(26, Math.min(fp/hw, d-front-8));
 const hx = o.semi||o.corner ? (w-hw)/2 : 0;
 const ground = new THREE.Mesh(new THREE.PlaneGeometry(3000,3000), M(0xe9e6df)); ground.rotation.x = -Math.PI/2; ground.receiveShadow = true; scene.add(ground);
 const z0 = -d/2;
 box(w,.6,d,M(0x86ad74),0,.3,0);
 box(w,.7,front,M(0xcfcac2),0,.35,z0+front/2);
 const wallC = 0xf6f3ee, roofC = 0xa94a37, house = new THREE.Group(); scene.add(house);
 const bodyH = fh*floors;
 const glass = new THREE.MeshStandardMaterial({ color:0x456b80, roughness:.2, metalness:.3 });
 const rlabs = [];
 if (o.inside) {
  const col = { living:0xe9dcc6, dining:0xe9dcc6, master:0xcfb48f, bed:0xd8c2a0, kitchen:0xdde1e4, bath:0xb9c3cb, yard:0xc6ccd1, utility:0xc6ccd1 };
  const wm = M(wallC), wh = 8, hz = z0+front;
  for (const [k,x,z,rw,rd] of o.plan.rooms) { const cx = hx + hw/2 - x - rw/2, cz = hz + z + rd/2;
   box(rw-.2,.3,rd-.2,M(col[k]||0xdddddd),cx,.75,cz,house);
   box(rw,wh,.35,wm,cx,wh/2+.6,hz+z,house); box(rw,wh,.35,wm,cx,wh/2+.6,hz+z+rd,house);
   box(.35,wh,rd,wm,cx-rw/2,wh/2+.6,cz,house); box(.35,wh,rd,wm,cx+rw/2,wh/2+.6,cz,house);
   rlabs.push([L1.rm[k]||k, new THREE.Vector3(cx,1.5,cz)]) }
 } else {
 box(hw,bodyH,hd,M(wallC),hx,bodyH/2+.6,z0+front+hd/2,house);
 const sh = new THREE.Shape(); sh.moveTo(-hw/2-1,0); sh.lineTo(hw/2+1,0); sh.lineTo(0,9); sh.lineTo(-hw/2-1,0);
 const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{ depth:hd+3, bevelEnabled:false }), M(roofC)); roof.position.set(hx,bodyH+.6,z0+front-1.5); roof.castShadow = true; house.add(roof);
 box(hw,.8,front-4,M(roofC),hx,fh+.6,z0+front-(front-4)/2);
 for (let f = 0; f < floors; f++) { const y = f*fh+fh*.55+.6;
  if (f===0) { box(3.5,7.5,.3,M(0x6b4a33),hx-hw/4,4.4,z0+front-.1); box(hw*.35,4.5,.3,glass,hx+hw/5,y,z0+front-.1) }
  else box(hw*.6,4.5,.3,glass,hx,y,z0+front-.1) }
 }
 [-1,1].forEach(s => box(.8,fh,.8,M(wallC),hx+s*(hw/2-1),fh/2+.6,z0+5));
 const car = new THREE.Group(); scene.add(car);
 box(6,3,13,M(0x2f3a44),0,2.2,0,car); box(5.4,2.4,7,glass,0,4.8,-.5,car); car.position.set(hx,0,z0+front/2+1);
 const fm = M(0x6f747b); box(w,3,.4,fm,0,2,z0); box(w,4,.4,fm,0,2.5,-z0);
 const ghost = new THREE.MeshStandardMaterial({ color:wallC, transparent:true, opacity:.35, roughness:1 });
 const nbs = new THREE.Group(); scene.add(nbs);
 const sides = o.semi||o.corner ? [1] : [-1,1];
 sides.forEach(s => { box(w,.6,d,M(0xa3bf93),s*w,.3,0,nbs);
  box(o.semi?hw:w,bodyH,hd,ghost,s*w-(o.semi?(w-hw)/2:0),bodyH/2+.6,z0+front+hd/2,nbs) });
 if (!o.semi && !o.cluster && !o.corner) [-2,2].forEach(s => box(w,bodyH,hd,ghost,s*w,bodyH/2+.6,z0+front+hd/2,nbs));
 nbs.traverse(m => { if (m.isMesh && m.material.transparent) m.castShadow = false });
 if (o.inside) $('#nb').setAttribute('aria-pressed', false);
 nbs.visible = $('#nb').getAttribute('aria-pressed') === 'true';
 const backLen = d-front-hd;
 const Ls = [...rlabs, [L1.porch, new THREE.Vector3(hx,o.inside?2:fh+4,z0+front/2)], [L1.back2(Math.round(backLen)), new THREE.Vector3(0,2,d/2-backLen/2)], [L1.wide(w), new THREE.Vector3(0,1,z0-3)]];
 if (backLen < 6) Ls.splice(rlabs.length+1,1);
 const labs = Ls.map(([s]) => { const e = document.createElement('div'); e.className = 'lbl'; e.textContent = s; stage.appendChild(e); return e });
 let th = -0.75, ph = o.inside ? .6 : .95, dist = Math.max(w,d)*(o.inside?.9:1.35)+(o.inside?20:30), auto = !matchMedia('(prefers-reduced-motion: reduce)').matches;
 const ptr = new Map(); let pinch = 0; const el = ren.domElement;
 el.onpointerdown = e => { el.setPointerCapture(e.pointerId); ptr.set(e.pointerId,[e.clientX,e.clientY]); auto = false; stage.style.cursor = 'grabbing' };
 el.onpointermove = e => { if (!ptr.has(e.pointerId)) return; const [px,py] = ptr.get(e.pointerId); ptr.set(e.pointerId,[e.clientX,e.clientY]);
  if (ptr.size===2) { const [a,b] = [...ptr.values()]; const dd = Math.hypot(a[0]-b[0],a[1]-b[1]); if (pinch) dist = Math.min(400,Math.max(40,dist*pinch/dd)); pinch = dd; return }
  th -= (e.clientX-px)*.008; ph = Math.min(1.45, Math.max(.25, ph-(e.clientY-py)*.006)) };
 const up = e => { ptr.delete(e.pointerId); pinch = 0; stage.style.cursor = '' }; el.onpointerup = up; el.onpointercancel = up;
 el.onwheel = e => { e.preventDefault(); dist = Math.min(400, Math.max(40, dist*(1+Math.sign(e.deltaY)*.1))) };
 let raf; const tgt = new THREE.Vector3(0,bodyH/3,0), v = new THREE.Vector3();
 const loop = () => { if (auto) th += .0025;
  cam.position.set(tgt.x+dist*Math.sin(ph)*Math.sin(th), tgt.y+dist*Math.cos(ph), tgt.z-dist*Math.sin(ph)*Math.cos(th)); cam.lookAt(tgt);
  ren.render(scene,cam); const cw = stage.clientWidth, ch = stage.clientHeight;
  Ls.forEach(([,p],i) => { v.copy(p).project(cam); labs[i].style.left = (v.x+1)/2*cw+'px'; labs[i].style.top = (1-v.y)/2*ch+'px'; labs[i].hidden = v.z>1 });
  raf = requestAnimationFrame(loop) }; loop();
 const ro = new ResizeObserver(() => { const a = stage.clientWidth, b = stage.clientHeight; if (!a||!b) return; ren.setSize(a,b); cam.aspect = a/b; cam.updateProjectionMatrix() }); ro.observe(stage);
 R = { hw, hd, nbs, stop(){ cancelAnimationFrame(raf); ro.disconnect(); ren.dispose() } };
}
$('#md').onclick = () => { inside = !inside; draw3d() };
$('#nb').onclick = () => { const on = $('#nb').getAttribute('aria-pressed') !== 'true'; $('#nb').setAttribute('aria-pressed', on); if (R) R.nbs.visible = on };
$('#dx').onclick = () => dlg.close();
dlg.addEventListener('close', () => { if (R) { R.stop(); R = null; stage.innerHTML = '' } });

render();
})();
