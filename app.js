const tripStart=new Date('2026-12-07T06:45:00+08:00');
function countdown(){const diff=Math.max(0,tripStart-new Date());const value=Math.ceil(diff/86400000);const node=document.querySelector('#days-left');if(node.textContent!==String(value)){node.textContent=value;node.style.animation='none';requestAnimationFrame(()=>node.style.animation='flipIn .5s ease')}}
function clock(){document.querySelector('#board-clock').textContent=new Intl.DateTimeFormat('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Shanghai'}).format(new Date())}
countdown();clock();setInterval(()=>{countdown();clock()},60000);

const XINJIANG_MAP={
 width:735.822,
 height:628.992,
 // 自治区统计局公布的地理范围；与官方轮廓的四个方向极值对齐。
 bounds:{west:73+32/60,east:96+21/60,south:34+22/60,north:49+33/60}
};
const mapPlaces=[
 {id:'hemu',name:'禾木',fullName:'禾木吉克普林国际滑雪度假区',region:'阿勒泰 · 禾木',lon:87.44,lat:48.58,labelSide:'left',labelDy:-8,summary:'位于禾木村附近，是这次北疆行程最重要的粉雪与风景拍摄地点。',official:'https://www.yujiankanasi.com/',officialLabel:'喀纳斯官方服务入口',amap:'禾木吉克普林国际滑雪度假区',wechat:'大喀',wechatType:'微信小程序'},
 {id:'altay',name:'阿勒泰',fullName:'阿勒泰市',region:'阿勒泰 · 城市落脚点',lon:88.1318,lat:47.8273,labelSide:'left',labelDy:16,summary:'航班抵达、补给和市区住宿的主要落脚点，也是前往将军山与禾木的交通节点。',official:'https://www.alt.gov.cn/',officialLabel:'阿勒泰市政府入口',amap:'阿勒泰市',wechat:'雪都一码游',wechatType:'微信小程序'},
 {id:'jiangjun',name:'将军山',fullName:'将军山国际滑雪度假区',region:'阿勒泰 · 市区雪场',lon:88.08,lat:47.87,labelSide:'right',labelDy:34,summary:'紧邻阿勒泰市区，适合落地后快速开滑，也方便安排夜滑和城市补给。',official:'https://wlt.xinjiang.gov.cn/wlt/5sjhxc/202104/af85431243384a7ca7f245fce718bda4.shtml',officialLabel:'新疆文旅官方介绍',amap:'阿勒泰将军山国际滑雪度假区',wechat:'大喀',wechatType:'微信小程序'},
 {id:'koktokay',name:'可可托海',fullName:'可可托海国际滑雪度假区',region:'富蕴 · 高山雪场',lon:89.73,lat:47.21,labelSide:'right',labelDy:0,summary:'雪季长、落差大，适合进阶滑行；天气和索道运营容易受高山环境影响，出发前需看官方公告。',official:'https://wlt.xinjiang.gov.cn/wlt/tzgg/202105/c43f73cb5a0a4f2c96858d2ef15328b7.shtml',officialLabel:'新疆文旅官方介绍',amap:'可可托海国际滑雪度假区',wechat:'大喀',wechatType:'微信小程序'},
 {id:'silkroad',name:'丝绸之路',fullName:'丝绸之路国际度假区',region:'乌鲁木齐 · 天山',lon:87.18,lat:43.44,labelSide:'right',labelDy:0,summary:'位于乌鲁木齐南山，是地图里唯一的天山雪场，适合作为南北疆雪场位置关系的参照。',official:'https://wlt.xinjiang.gov.cn/wlt/5sjhxc/202506/9d14f10ff11c46a1b261adaa791ae3f5.shtml',officialLabel:'新疆文旅官方介绍',amap:'丝绸之路国际滑雪场',wechat:'丝绸之路国际度假区',wechatType:'微信公众号'}
];
function projectToXinjiang(lon,lat){
 const {width,height,bounds}=XINJIANG_MAP;
 return {
  x:(lon-bounds.west)/(bounds.east-bounds.west)*width,
  y:(bounds.north-lat)/(bounds.north-bounds.south)*height
 };
}
function svgNode(name,attrs={}){const node=document.createElementNS('http://www.w3.org/2000/svg',name);Object.entries(attrs).forEach(([key,value])=>node.setAttribute(key,value));return node}
let selectedMapPlace='hemu';
function renderGeoMap(){
 const layer=document.querySelector('#map-marker-layer');if(!layer)return;
 layer.replaceChildren();
 mapPlaces.forEach(place=>{
  const point=projectToXinjiang(place.lon,place.lat);
  const labelWidth=20+place.name.length*13,labelY=point.y+place.labelDy;
  const labelX=place.labelSide==='left'?point.x-14-labelWidth:point.x+14;
  const edgeX=place.labelSide==='left'?labelX+labelWidth:labelX;
  const marker=svgNode('g',{class:'geo-name-marker'+(place.id===selectedMapPlace?' active':''),'data-place':place.id,role:'button',tabindex:'0','aria-label':place.fullName});
  marker.append(svgNode('path',{class:'marker-leader',d:`M ${point.x.toFixed(2)} ${point.y.toFixed(2)} L ${edgeX.toFixed(2)} ${labelY.toFixed(2)}`}));
  marker.append(svgNode('circle',{class:'marker-hit',cx:point.x.toFixed(2),cy:point.y.toFixed(2),r:'14'}));
  marker.append(svgNode('circle',{class:'marker-point',cx:point.x.toFixed(2),cy:point.y.toFixed(2),r:'4.1'}));
  marker.append(svgNode('rect',{class:'marker-name-bg',x:labelX.toFixed(2),y:(labelY-11).toFixed(2),width:labelWidth.toFixed(2),height:'22',rx:'3'}));
  const text=svgNode('text',{class:'marker-name-text',x:(labelX+10).toFixed(2),y:(labelY+.4).toFixed(2)});text.textContent=place.name;marker.append(text);
  const title=svgNode('title');title.textContent=place.fullName;marker.append(title);
  marker.addEventListener('click',()=>selectMapPlace(place.id));
  marker.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();selectMapPlace(place.id)}});
  layer.append(marker);
 });
}
function amapPlaceLink(place){return 'https://uri.amap.com/search?keyword='+encodeURIComponent(place.amap)+'&src=altay-travel-book&callnative=1'}
function renderResortTabs(){
 const tabs=document.querySelector('#resort-tabs');
 tabs.innerHTML=mapPlaces.map(place=>'<button type="button" role="tab" aria-selected="'+(place.id===selectedMapPlace)+'" class="'+(place.id===selectedMapPlace?'active':'')+'" data-place="'+place.id+'">'+h(place.name)+'</button>').join('');
 tabs.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>selectMapPlace(button.dataset.place)));
}
function renderResortDetail(animate=false){
 const place=mapPlaces.find(item=>item.id===selectedMapPlace)||mapPlaces[0];
 const card=document.querySelector('#resort-detail');
 if(animate)card.classList.remove('card-in');
 card.innerHTML='<div class="resort-detail-copy"><p>'+h(place.region)+'</p><h3>'+h(place.fullName)+'</h3><span>'+h(place.summary)+'</span></div><div class="resort-detail-actions"><a href="'+a(place.official)+'" target="_blank" rel="noopener">官方入口</a><a href="'+a(amapPlaceLink(place))+'" target="_blank" rel="noopener">高德地图</a><button type="button" class="copy-wechat" data-copy="'+a(place.wechat)+'"><small>'+h(place.wechatType)+'</small><b>'+h(place.wechat)+'</b><i>复制</i></button></div>';
 card.querySelector('.copy-wechat').addEventListener('click',async event=>{const button=event.currentTarget;try{await navigator.clipboard.writeText(button.dataset.copy)}catch{const helper=document.createElement('textarea');helper.value=button.dataset.copy;document.body.append(helper);helper.select();document.execCommand('copy');helper.remove()}button.querySelector('i').textContent='已复制';setTimeout(()=>{if(button.isConnected)button.querySelector('i').textContent='复制'},1400)});
 if(animate)requestAnimationFrame(()=>card.classList.add('card-in'));else card.classList.add('card-in');
}
function selectMapPlace(id){
 if(!mapPlaces.some(place=>place.id===id))return;
 const changed=selectedMapPlace!==id;selectedMapPlace=id;
 document.querySelectorAll('.geo-name-marker').forEach(marker=>marker.classList.toggle('active',marker.dataset.place===id));
 renderResortTabs();renderResortDetail(changed);
}
renderGeoMap();renderResortTabs();renderResortDetail();

const geoMap=document.querySelector('#xinjiang-geo-map');
const MAP_FULL_VIEW={x:0,y:0,w:XINJIANG_MAP.width,h:XINJIANG_MAP.height};
const MAP_TRIP_VIEW={x:170,y:0,w:550,h:400};
let mapView={...MAP_TRIP_VIEW};
let mapDrag=null;
function clampMapView(view){
 const w=Math.min(MAP_FULL_VIEW.w,Math.max(185,view.w));
 const h=Math.min(MAP_FULL_VIEW.h,Math.max(135,view.h));
 return {x:Math.max(0,Math.min(MAP_FULL_VIEW.w-w,view.x)),y:Math.max(0,Math.min(MAP_FULL_VIEW.h-h,view.y)),w,h};
}
function applyMapView(next=mapView){mapView=clampMapView(next);geoMap.setAttribute('viewBox',`${mapView.x.toFixed(2)} ${mapView.y.toFixed(2)} ${mapView.w.toFixed(2)} ${mapView.h.toFixed(2)}`)}
function zoomGeoMap(factor,clientX,clientY){
 const rect=geoMap.getBoundingClientRect();
 const rx=Number.isFinite(clientX)?Math.max(0,Math.min(1,(clientX-rect.left)/rect.width)):.5;
 const ry=Number.isFinite(clientY)?Math.max(0,Math.min(1,(clientY-rect.top)/rect.height)):.5;
 const w=mapView.w*factor,h=mapView.h*factor;
 applyMapView({x:mapView.x+(mapView.w-w)*rx,y:mapView.y+(mapView.h-h)*ry,w,h});
}
document.querySelector('#map-zoom-in').addEventListener('click',()=>zoomGeoMap(.8));
document.querySelector('#map-zoom-out').addEventListener('click',()=>zoomGeoMap(1.25));
document.querySelector('#map-focus-trip').addEventListener('click',()=>applyMapView({...MAP_TRIP_VIEW}));
document.querySelector('#map-show-all').addEventListener('click',()=>applyMapView({...MAP_FULL_VIEW}));
geoMap.addEventListener('pointerdown',event=>{if(event.target.closest('.geo-name-marker'))return;mapDrag={x:event.clientX,y:event.clientY,view:{...mapView}};geoMap.setPointerCapture(event.pointerId);geoMap.classList.add('dragging')});
geoMap.addEventListener('pointermove',event=>{if(!mapDrag)return;const rect=geoMap.getBoundingClientRect();applyMapView({...mapDrag.view,x:mapDrag.view.x-(event.clientX-mapDrag.x)*mapDrag.view.w/rect.width,y:mapDrag.view.y-(event.clientY-mapDrag.y)*mapDrag.view.h/rect.height})});
function endMapDrag(){mapDrag=null;geoMap.classList.remove('dragging')}
geoMap.addEventListener('pointerup',endMapDrag);geoMap.addEventListener('pointercancel',endMapDrag);
applyMapView();

let dayMap;const toggle=document.querySelector('#day-map-toggle');
toggle.addEventListener('click',()=>{const wrap=document.querySelector('#day-map-wrap');const open=wrap.classList.toggle('open');toggle.textContent=open?'收起当天路线':'🗺️ 查看当天路线';toggle.setAttribute('aria-expanded',open);if(open&&!dayMap){dayMap=L.map('day-map',{scrollWheelZoom:false}).setView([36,100],4);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(dayMap);const route=[[22.6393,113.8107],[47.7499,88.0858]];L.polyline(route,{color:'#cf4d3d',weight:3,dashArray:'8 8'}).addTo(dayMap);['深圳宝安机场','阿勒泰雪都机场'].forEach((x,i)=>L.marker(route[i]).addTo(dayMap).bindPopup(x));dayMap.fitBounds(route,{padding:[28,28]})}else if(open){setTimeout(()=>dayMap.invalidateSize(),0)}});

const defaultPlaces=[
 {id:'szx',time:'06:45',name:'深圳宝安机场 T3',note:'川航 3U8176 起飞',cost:'',link:'https://uri.amap.com/search?keyword=%E6%B7%B1%E5%9C%B3%E5%AE%9D%E5%AE%89%E5%9B%BD%E9%99%85%E6%9C%BA%E5%9C%BA%20T3&src=altay-travel-book&callnative=1'},
 {id:'aat',time:'14:45',name:'阿勒泰雪都机场',note:'接送和首晚住宿待确认',cost:'',link:'https://uri.amap.com/search?keyword=%E9%98%BF%E5%8B%92%E6%B3%B0%E9%9B%AA%E9%83%BD%E6%9C%BA%E5%9C%BA&src=altay-travel-book&callnative=1'}
];
let itinerary=(JSON.parse(localStorage.getItem('altay-itinerary')||'null')||defaultPlaces).filter(item=>item.id!=='ckg');localStorage.setItem('altay-itinerary',JSON.stringify(itinerary));
const timeline=document.querySelector('#timeline');const dialog=document.querySelector('#place-dialog');const placeForm=document.querySelector('#place-form');
function amapLink(item){return item.link||'https://uri.amap.com/search?keyword='+encodeURIComponent(item.name)+'&src=altay-travel-book&callnative=1'}
function renderItinerary(){timeline.innerHTML=itinerary.map(item=>'<div class="timeline-item"><time>'+h(item.time)+'</time><div class="timeline-content"><a class="place-link" href="'+a(amapLink(item))+'" target="_blank" rel="noopener">'+h(item.name)+' ↗</a><span>'+h(item.note||'')+'</span><div class="place-meta">'+(item.cost?'<small>💰 '+h(item.cost)+'</small>':'')+'</div></div><button class="edit-place" data-id="'+a(item.id)+'">编辑</button></div>').join('');timeline.querySelectorAll('.edit-place').forEach(btn=>btn.addEventListener('click',()=>openPlace(btn.dataset.id)))}
function openPlace(id=''){const item=itinerary.find(x=>x.id===id)||{id:'',time:'',name:'',note:'',cost:'',link:''};['id','time','name','note','cost','link'].forEach(k=>document.querySelector('#place-'+k).value=item[k]||'');dialog.showModal()}
document.querySelector('#add-place').addEventListener('click',()=>openPlace());
document.querySelectorAll('[data-close-place]').forEach(btn=>btn.addEventListener('click',()=>{placeForm.reset();dialog.close()}));
dialog.addEventListener('cancel',()=>placeForm.reset());
document.querySelector('#save-place').addEventListener('click',e=>{e.preventDefault();if(!placeForm.reportValidity())return;const item={id:document.querySelector('#place-id').value||'place-'+Date.now(),time:document.querySelector('#place-time').value,name:document.querySelector('#place-name').value.trim(),note:document.querySelector('#place-note').value.trim(),cost:document.querySelector('#place-cost').value.trim(),link:document.querySelector('#place-link').value.trim()};const at=itinerary.findIndex(x=>x.id===item.id);if(at>=0)itinerary[at]=item;else itinerary.push(item);localStorage.setItem('altay-itinerary',JSON.stringify(itinerary));renderItinerary();dialog.close()});
renderItinerary();

const defaultPrep=['雪票','头盔','雪镜','护具','速干层','保暖中层','雪服','雪袜','相机','常用药'];
const savedPrep=JSON.parse(localStorage.getItem('altay-prep-items')||'null');
const prepVersion=localStorage.getItem('altay-prep-version');
let prepItems=prepVersion==='2'&&savedPrep?savedPrep:defaultPrep.map((name,i)=>({id:'base-'+i,name,custom:false}));
if(prepVersion!=='2')localStorage.setItem('altay-prep-version','2');
let prepChecked=JSON.parse(localStorage.getItem('altay-prep-checked')||'{}');localStorage.setItem('altay-prep-items',JSON.stringify(prepItems));const prepList=document.querySelector('#prep-list');
function renderPrep(){prepList.innerHTML=prepItems.map(item=>'<label><input type="checkbox" data-id="'+item.id+'" '+(prepChecked[item.id]?'checked':'')+'><span>'+h(item.name)+'</span>'+(item.custom?'<button class="remove-prep" type="button" data-id="'+item.id+'" aria-label="删除 '+a(item.name)+'">×</button>':'')+'</label>').join('');prepList.querySelectorAll('input').forEach(x=>x.addEventListener('change',()=>{prepChecked[x.dataset.id]=x.checked;localStorage.setItem('altay-prep-checked',JSON.stringify(prepChecked));updatePrepCount()}));prepList.querySelectorAll('.remove-prep').forEach(x=>x.addEventListener('click',()=>{prepItems=prepItems.filter(y=>y.id!==x.dataset.id);delete prepChecked[x.dataset.id];savePrep();renderPrep()}));updatePrepCount()}
function updatePrepCount(){document.querySelector('#prep-count').textContent=prepItems.filter(x=>prepChecked[x.id]).length+' / '+prepItems.length}
function savePrep(){localStorage.setItem('altay-prep-items',JSON.stringify(prepItems));localStorage.setItem('altay-prep-checked',JSON.stringify(prepChecked))}
document.querySelector('#prep-form').addEventListener('submit',e=>{e.preventDefault();const input=document.querySelector('#prep-input');const name=input.value.trim();if(!name)return;prepItems.push({id:'custom-'+Date.now(),name,custom:true});input.value='';savePrep();renderPrep()});renderPrep();

const wilsonReferenceUrl='https://v.douyin.com/ZWN_5hChJUI/';
const offlineReferences={
 wilson:{video:'assets/wilson-flatground-reference.mp4',poster:'assets/wilson-flatground-poster.webp',duration:'01:03'},
 seasonPart:{video:'assets/wilson-season-part.mp4',poster:'assets/wilson-season-part.webp',duration:'02:44'},
 spread:{video:'assets/wilson-spread-reference.mp4',poster:'assets/wilson-spread-reference.webp',duration:'01:06'},
 summer:{video:'assets/wilson-summer-friends.mp4',poster:'assets/wilson-summer-friends.webp',duration:'01:03'},
 instagram:{video:'assets/instagram-reference.mp4',poster:'assets/instagram-reference.webp',duration:'00:09'}
};
const extractedAudioAssets={
 wilson:'assets/wilson-flatground-audio.mp3',
 seasonPart:'assets/wilson-season-part-audio.mp3',
 spread:'assets/wilson-spread-reference-audio.mp3',
 summer:'assets/wilson-summer-friends-audio.mp3',
 instagram:'assets/instagram-reference-audio.mp3'
};
const requestedShotReferences={
 one:[
  'https://www.instagram.com/reel/DfuGdXFS83f/?hvrq=MW55cGw4cXZjMWd1NQ==',
  'https://v.douyin.com/wLChjvZ1Ut4/',
  'https://v.douyin.com/YhzMMDTM9rY/',
  'https://v.douyin.com/W_FljGs0MOI/',
  'https://v.douyin.com/sEDIFT8uSgA/',
  'https://v.douyin.com/CxWn1-bqksg/',
  'https://v.douyin.com/C8Bl0R15nvk/',
  'https://v.douyin.com/ABojHOmTyG8/'
 ],
 two:[
  'https://v.douyin.com/c369wY19YME/',
  'https://v.douyin.com/ZClrZaQcXzo/',
  'https://v.douyin.com/N6ni32Anopo/'
 ]
};
function blankShots(person){return [{id:'shot-'+person+'-'+Date.now()+'-1',title:'拍摄 1',theme:'',outfit:'',scene:'',referenceUrl:'',musicUrl:''},{id:'shot-'+person+'-'+Date.now()+'-2',title:'拍摄 2',theme:'',outfit:'',scene:'',referenceUrl:'',musicUrl:''}]}
const legacyShots=JSON.parse(localStorage.getItem('altay-shots')||'null');
let shotGroups=JSON.parse(localStorage.getItem('altay-shots-by-person')||'null')||{one:legacyShots||blankShots('one'),two:blankShots('two')};
if(!Array.isArray(shotGroups.one))shotGroups.one=legacyShots||blankShots('one');
if(!Array.isArray(shotGroups.two))shotGroups.two=blankShots('two');
if(localStorage.getItem('altay-wilson-reference-version')!=='2'){
 shotGroups.two=shotGroups.two.filter(shot=>shot.id!=='seed-two-wilson-flatground');
 let target=shotGroups.two.find(shot=>shot.title==='拍摄 1');
 if(!target){target={id:'shot-two-reference-one',title:'拍摄 1',theme:'',outfit:'',scene:'',referenceUrl:'',musicUrl:''};shotGroups.two.unshift(target)}
 Object.assign(target,{title:'拍摄 1',theme:'',outfit:'',scene:'',referenceUrl:wilsonReferenceUrl,musicUrl:'',offlineReference:'wilson',extractedAudio:'wilson'});
 localStorage.setItem('altay-wilson-reference-version','2');
}
if(localStorage.getItem('altay-requested-shot-links-version')!=='1'){
 Object.entries(requestedShotReferences).forEach(([person,urls])=>{
  urls.forEach((referenceUrl,index)=>{
   if(shotGroups[person].some(shot=>shot.referenceUrl===referenceUrl))return;
   shotGroups[person].push({id:'seed-'+person+'-reference-'+(index+1),title:'拍摄 '+(shotGroups[person].length+1),theme:'',outfit:'',scene:'',referenceUrl,musicUrl:''});
  });
 });
 localStorage.setItem('altay-requested-shot-links-version','1');
}
if(localStorage.getItem('altay-shot-order-version')!=='2'){
 const offlineByUrl={
  'https://www.instagram.com/reel/DfuGdXFS83f/?hvrq=MW55cGw4cXZjMWd1NQ==':{offlineReference:'instagram',extractedAudio:'instagram'},
  'https://v.douyin.com/c369wY19YME/':{offlineReference:'seasonPart',extractedAudio:'seasonPart'},
  'https://v.douyin.com/ZClrZaQcXzo/':{offlineReference:'spread',extractedAudio:'spread'},
  'https://v.douyin.com/N6ni32Anopo/':{offlineReference:'summer',extractedAudio:'summer'}
 };
 Object.keys(shotGroups).forEach(person=>{
  shotGroups[person].forEach(shot=>{if(offlineByUrl[shot.referenceUrl])Object.assign(shot,offlineByUrl[shot.referenceUrl])});
  shotGroups[person]=shotGroups[person].filter(shot=>{
   const customTitle=shot.title&&!/^拍摄\s*\d+$/.test(shot.title.trim());
   return customTitle||shot.offlineReference||shot.extractedAudio||['theme','outfit','scene','referenceUrl','musicUrl'].some(field=>(shot[field]||'').trim());
  });
  shotGroups[person].forEach((shot,index)=>{shot.title='拍摄 '+(index+1)});
 });
 localStorage.setItem('altay-shot-order-version','2');
}
localStorage.setItem('altay-shots-by-person',JSON.stringify(shotGroups));
let activePerson=localStorage.getItem('altay-active-shooter')||'one';let shots=shotGroups[activePerson];const shootTable=document.querySelector('#shoot-table');
function saveShots(){shotGroups[activePerson]=shots;localStorage.setItem('altay-shots-by-person',JSON.stringify(shotGroups))}
function selectShooter(person){activePerson=person;shots=shotGroups[person];localStorage.setItem('altay-active-shooter',person);document.querySelectorAll('.shoot-person-tabs button').forEach(btn=>{const active=btn.dataset.person===person;btn.classList.toggle('active',active);btn.setAttribute('aria-selected',String(active))});renderShootTable()}
function editableCell(shot,field,placeholder){return '<div class="editable" contenteditable="true" data-id="'+shot.id+'" data-field="'+field+'" data-placeholder="'+placeholder+'">'+h(shot[field]||'')+'</div>'}
function referencePreview(shot){const ref=offlineReferences[shot.offlineReference];return ref?'<button class="offline-video-card" type="button" data-offline-video="'+ref.video+'" data-offline-poster="'+ref.poster+'" data-offline-title="'+a(shot.title+' · 参考视频')+'" data-offline-duration="'+ref.duration+'" aria-label="站内播放'+a(shot.title)+'参考视频"><img src="'+ref.poster+'" alt="'+a(shot.title)+'参考视频截图"><span><b>▶ 站内播放</b><small>'+ref.duration+' · 离线视频</small></span></button>':''}
function musicCell(shot){const audio=extractedAudioAssets[shot.extractedAudio];return audio?'<div class="extracted-audio"><audio controls preload="metadata" src="'+audio+'"></audio></div>':'<div class="upload-box"><input class="music-url" type="url" value="'+a(shot.musicUrl||'')+'" data-id="'+shot.id+'" placeholder="粘贴音乐链接"><div class="music-link" id="music-link-'+shot.id+'"></div><label class="file-label">🎵 上传音乐<input type="file" accept="audio/*" data-attach="music" data-id="'+shot.id+'"></label><div class="media-preview" id="preview-music-'+shot.id+'"></div></div>'}
function renderShootTable(){
 shootTable.innerHTML='<thead><tr><th></th>'+shots.map(s=>'<th>'+editableCell(s,'title','拍摄名称')+'<button class="delete-shoot" data-id="'+s.id+'" aria-label="删除拍摄条目">×</button></th>').join('')+'</tr></thead><tbody>'+
 '<tr class="theme"><th>拍摄主题</th>'+shots.map(s=>'<td>'+editableCell(s,'theme','点击填写')+'</td>').join('')+'</tr>'+
 '<tr class="outfit"><th>产品 / 穿搭</th>'+shots.map(s=>'<td>'+editableCell(s,'outfit','点击填写')+'</td>').join('')+'</tr>'+
 '<tr class="scene"><th>场景安排</th>'+shots.map(s=>'<td>'+editableCell(s,'scene','点击填写')+'</td>').join('')+'</tr>'+
 '<tr><th>爆款视频参考</th>'+shots.map(s=>'<td><div class="upload-box"><input class="reference-url" type="url" value="'+a(s.referenceUrl||'')+'" data-id="'+s.id+'" placeholder="粘贴视频链接"><div class="reference-link" id="reference-link-'+s.id+'"></div><label class="file-label">📎 图片 / 视频<input type="file" accept="image/*,video/*" data-attach="reference" data-id="'+s.id+'"></label><div class="media-preview" id="preview-reference-'+s.id+'">'+referencePreview(s)+'</div></div></td>').join('')+'</tr>'+
 '<tr class="music"><th>搭配音乐</th>'+shots.map(s=>'<td>'+musicCell(s)+'</td>').join('')+'</tr></tbody>';
 shootTable.querySelectorAll('.editable').forEach(el=>el.addEventListener('blur',()=>{const shot=shots.find(x=>x.id===el.dataset.id);if(shot){shot[el.dataset.field]=el.innerText.trim();saveShots()}}));
 shootTable.querySelectorAll('.delete-shoot').forEach(btn=>btn.addEventListener('click',()=>{if(shots.length===1)return;shots=shots.filter(x=>x.id!==btn.dataset.id);saveShots();renderShootTable()}));
 shootTable.querySelectorAll('.reference-url').forEach(input=>{updateReferenceLink(input.dataset.id,input.value);input.addEventListener('input',()=>{const shot=shots.find(x=>x.id===input.dataset.id);shot.referenceUrl=input.value.trim();saveShots();updateReferenceLink(input.dataset.id,input.value)})});
 shootTable.querySelectorAll('.music-url').forEach(input=>{updateMusicLink(input.dataset.id,input.value);input.addEventListener('change',()=>{const shot=shots.find(x=>x.id===input.dataset.id);shot.musicUrl=input.value.trim();saveShots();updateMusicLink(input.dataset.id,input.value)})});
 shootTable.querySelectorAll('input[type=file]').forEach(input=>input.addEventListener('change',async()=>{const file=input.files[0];if(!file)return;await putAttachment(input.dataset.id+':'+input.dataset.attach,file);showAttachment(input.dataset.id,input.dataset.attach,file)}));
 shootTable.querySelectorAll('[data-offline-video]').forEach(button=>button.addEventListener('click',()=>openOfflineVideo(button.dataset.offlineVideo,button.dataset.offlinePoster,button.dataset.offlineTitle,button.dataset.offlineDuration)));
 shots.forEach(s=>{loadAttachment(s.id,'reference');loadAttachment(s.id,'music')})
}
function updateReferenceLink(id,url){const box=document.querySelector('#reference-link-'+id);if(!box)return;const value=url.trim();if(!/^https?:\/\//i.test(value)){box.innerHTML='';return}box.innerHTML='<a href="'+a(value)+'" target="_blank" rel="noopener">打开视频链接</a>'}
function updateMusicLink(id,url){const box=document.querySelector('#music-link-'+id);if(!box)return;box.innerHTML='';if(!url)return;const audio=/\.(mp3|wav|m4a|ogg)(\?.*)?$/i.test(url);box.innerHTML=audio?'<audio controls src="'+a(url)+'"></audio>':'<a href="'+a(url)+'" target="_blank" rel="noopener">打开音乐链接 ↗</a>'}
document.querySelectorAll('.shoot-person-tabs button').forEach(btn=>btn.addEventListener('click',()=>selectShooter(btn.dataset.person)));
document.querySelector('#add-shoot').addEventListener('click',()=>{shots.push({id:'shot-'+activePerson+'-'+Date.now(),title:'拍摄 '+(shots.length+1),theme:'',outfit:'',scene:'',referenceUrl:'',musicUrl:''});saveShots();renderShootTable()});selectShooter(activePerson);

function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open('altay-travelbook',1);req.onupgradeneeded=()=>req.result.createObjectStore('attachments');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function putAttachment(key,file){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction('attachments','readwrite');tx.objectStore('attachments').put({name:file.name,type:file.type,blob:file},key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}
async function loadAttachment(id,type){try{const db=await openDB();const data=await new Promise((resolve,reject)=>{const req=db.transaction('attachments').objectStore('attachments').get(id+':'+type);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});if(data)showAttachment(id,type,new File([data.blob],data.name,{type:data.type}))}catch{}}
function showAttachment(id,type,file){const box=document.querySelector('#preview-'+type+'-'+id);if(!box)return;const url=URL.createObjectURL(file);if(file.type.startsWith('image/'))box.innerHTML='<img src="'+url+'" alt="上传的参考图片"><small>'+h(file.name)+'</small>';else if(file.type.startsWith('video/'))box.innerHTML='<video controls src="'+url+'"></video>';else if(file.type.startsWith('audio/'))box.innerHTML='<audio controls src="'+url+'"></audio>'}

const offlineVideoDialog=document.querySelector('#offline-video-dialog');
const offlineVideoPlayer=document.querySelector('#offline-video-player');
const offlineVideoTitle=document.querySelector('#offline-video-title');
const offlineVideoDuration=document.querySelector('#offline-video-duration');
function openOfflineVideo(src,poster,title,duration){offlineVideoPlayer.src=src;offlineVideoPlayer.poster=poster||'';offlineVideoTitle.textContent=title||'参考视频';offlineVideoDuration.textContent=(duration||'')+' · 站内离线视频';offlineVideoDialog.showModal();offlineVideoPlayer.play().catch(()=>{})}
function closeOfflineVideo(){offlineVideoPlayer.pause();offlineVideoDialog.close()}
document.querySelectorAll('[data-close-video]').forEach(button=>button.addEventListener('click',closeOfflineVideo));
offlineVideoDialog.addEventListener('cancel',event=>{event.preventDefault();closeOfflineVideo()});

const weatherCodes={0:'晴朗',1:'大致晴朗',2:'局部多云',3:'阴天',45:'有雾',48:'雾凇',51:'细雨',61:'小雨',71:'小雪',73:'中雪',75:'大雪',77:'雪粒',85:'阵雪',86:'强阵雪'};
const skiForecasts=[
 {id:'jiangjun',lat:47.87,lon:88.08},
 {id:'jikepulin',lat:48.58,lon:87.44},
 {id:'koktokay',lat:47.21,lon:89.73},
 {id:'silkroad',lat:43.44,lon:87.18}
];
function setSnowValue(card,key,value){const node=card.querySelector('[data-snow="'+key+'"]');if(node)node.textContent=value}
async function loadSkiForecasts(){await Promise.all(skiForecasts.map(async resort=>{const card=document.querySelector('[data-resort="'+resort.id+'"]');try{const url='https://api.open-meteo.com/v1/forecast?latitude='+resort.lat+'&longitude='+resort.lon+'&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&daily=snowfall_sum&forecast_days=1&timezone=Asia%2FShanghai';const data=await fetch(url).then(r=>r.json());const c=data.current||{};const fall=data.daily?.snowfall_sum?.[0];setSnowValue(card,'temp',Math.round(c.temperature_2m)+'°');setSnowValue(card,'feel',Math.round(c.apparent_temperature)+'°');setSnowValue(card,'wind',Math.round(c.wind_speed_10m)+' km/h');setSnowValue(card,'fall',Number.isFinite(fall)?fall.toFixed(1)+' cm':'--');setSnowValue(card,'desc',weatherCodes[c.weather_code]||'天气变化中')}catch{setSnowValue(card,'desc','暂时无法更新')}}))}
const snowTrack=document.querySelector('#snow-card-track');const snowThumb=document.querySelector('#snow-scroll-thumb');
function updateSnowProgress(){if(!snowTrack||!snowThumb)return;const visible=Math.min(1,snowTrack.clientWidth/snowTrack.scrollWidth);const max=Math.max(1,snowTrack.scrollWidth-snowTrack.clientWidth);const ratio=Math.min(1,snowTrack.scrollLeft/max);snowThumb.style.width=Math.max(18,visible*100)+'%';snowThumb.style.transform='translateX('+(ratio*(1-visible)/visible*100)+'%)'}
if(snowTrack){snowTrack.addEventListener('scroll',updateSnowProgress,{passive:true});window.addEventListener('resize',updateSnowProgress);requestAnimationFrame(updateSnowProgress)}
loadSkiForecasts();
function h(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]))}function a(value){return h(value)}
