const tripStart=new Date('2026-12-07T06:45:00+08:00');
function countdown(){const diff=Math.max(0,tripStart-new Date());const value=Math.ceil(diff/86400000);const node=document.querySelector('#days-left');if(node.textContent!==String(value)){node.textContent=value;node.style.animation='none';requestAnimationFrame(()=>node.style.animation='flipIn .5s ease')}}
function clock(){document.querySelector('#board-clock').textContent=new Intl.DateTimeFormat('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Shanghai'}).format(new Date())}
countdown();clock();setInterval(()=>{countdown();clock()},60000);

const placeData={
 阿勒泰:{note:'落地城市，也是将军山所在地',official:'https://xjyxw.com/col.jsp?id=103',amap:'https://uri.amap.com/search?keyword=%E9%98%BF%E5%8B%92%E6%B3%B0&src=altay-travel-book&callnative=1',mini:'雪都一码游'},
 禾木:{note:'雪村、木屋晨雾与吉克普林雪场',official:'https://www.yujiankanasi.com/',amap:'https://uri.amap.com/search?keyword=%E7%A6%BE%E6%9C%A8%E6%9D%91&src=altay-travel-book&callnative=1',mini:'大喀'},
 将军山:{note:'离阿勒泰市区很近的城市5S级雪场',official:'https://wlt.xinjiang.gov.cn/wlt/5sjhxc/202104/af85431243384a7ca7f245fce718bda4.shtml',amap:'https://uri.amap.com/search?keyword=%E5%B0%86%E5%86%9B%E5%B1%B1%E5%9B%BD%E9%99%85%E6%BB%91%E9%9B%AA%E5%BA%A6%E5%81%87%E5%8C%BA&src=altay-travel-book&callnative=1',mini:'大喀'},
 可可托海:{note:'长雪季、大落差与高山粉雪',official:'https://wlt.xinjiang.gov.cn/wlt/tzgg/202105/c43f73cb5a0a4f2c96858d2ef15328b7.shtml',amap:'https://uri.amap.com/search?keyword=%E5%8F%AF%E5%8F%AF%E6%89%98%E6%B5%B7%E5%9B%BD%E9%99%85%E6%BB%91%E9%9B%AA%E5%BA%A6%E5%81%87%E5%8C%BA&src=altay-travel-book&callnative=1',mini:'大喀'},
 丝绸之路:{note:'乌鲁木齐南山的天山5S级雪场',official:'https://wlt.xinjiang.gov.cn/wlt/5sjhxc/202506/9d14f10ff11c46a1b261adaa791ae3f5.shtml',amap:'https://uri.amap.com/search?keyword=%E4%B8%9D%E7%BB%B8%E4%B9%8B%E8%B7%AF%E5%9B%BD%E9%99%85%E6%BB%91%E9%9B%AA%E5%9C%BA&src=altay-travel-book&callnative=1',mini:'游新疆'}
};
function selectPlace(name){const p=placeData[name];document.querySelectorAll('.map-pin').forEach(x=>x.classList.toggle('active',x.dataset.place===name));document.querySelector('#map-place-name').textContent=name;document.querySelector('#map-place-note').textContent=p.note;document.querySelector('#map-official').href=p.official;document.querySelector('#map-amap').href=p.amap;document.querySelector('#map-mini').dataset.mini=p.mini;document.querySelector('#map-mini-hint').textContent='微信搜索「'+p.mini+'」'}
document.querySelectorAll('.map-pin').forEach(btn=>btn.addEventListener('click',()=>selectPlace(btn.dataset.place)));
document.querySelector('#map-mini').addEventListener('click',async e=>{const name=e.currentTarget.dataset.mini;try{await navigator.clipboard.writeText(name);document.querySelector('#map-mini-hint').textContent='已复制「'+name+'」，请到微信搜索'}catch{document.querySelector('#map-mini-hint').textContent='请到微信搜索「'+name+'」'}});

let dayMap;const toggle=document.querySelector('#day-map-toggle');
toggle.addEventListener('click',()=>{const wrap=document.querySelector('#day-map-wrap');const open=wrap.classList.toggle('open');toggle.textContent=open?'收起今日地图':'🗺️ 展开今日地图';toggle.setAttribute('aria-expanded',open);if(open&&!dayMap){dayMap=L.map('day-map',{scrollWheelZoom:false}).setView([36,100],4);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(dayMap);const route=[[22.6393,113.8107],[47.7499,88.0858]];L.polyline(route,{color:'#cf4d3d',weight:3,dashArray:'8 8'}).addTo(dayMap);['深圳宝安机场','阿勒泰雪都机场'].forEach((x,i)=>L.marker(route[i]).addTo(dayMap).bindPopup(x));dayMap.fitBounds(route,{padding:[28,28]})}else if(open){setTimeout(()=>dayMap.invalidateSize(),0)}});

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

function blankShots(person){return [{id:'shot-'+person+'-'+Date.now()+'-1',title:'拍摄 1',theme:'',outfit:'',scene:'',musicUrl:''},{id:'shot-'+person+'-'+Date.now()+'-2',title:'拍摄 2',theme:'',outfit:'',scene:'',musicUrl:''}]}
const legacyShots=JSON.parse(localStorage.getItem('altay-shots')||'null');
let shotGroups=JSON.parse(localStorage.getItem('altay-shots-by-person')||'null')||{one:legacyShots||blankShots('one'),two:blankShots('two')};
let activePerson=localStorage.getItem('altay-active-shooter')||'one';let shots=shotGroups[activePerson];const shootTable=document.querySelector('#shoot-table');
function saveShots(){shotGroups[activePerson]=shots;localStorage.setItem('altay-shots-by-person',JSON.stringify(shotGroups))}
function selectShooter(person){activePerson=person;shots=shotGroups[person];localStorage.setItem('altay-active-shooter',person);document.querySelectorAll('.shoot-person-tabs button').forEach(btn=>{const active=btn.dataset.person===person;btn.classList.toggle('active',active);btn.setAttribute('aria-selected',String(active))});renderShootTable()}
function editableCell(shot,field,placeholder){return '<div class="editable" contenteditable="true" data-id="'+shot.id+'" data-field="'+field+'" data-placeholder="'+placeholder+'">'+h(shot[field]||'')+'</div>'}
function renderShootTable(){
 shootTable.innerHTML='<thead><tr><th></th>'+shots.map(s=>'<th>'+editableCell(s,'title','拍摄名称')+'<button class="delete-shoot" data-id="'+s.id+'" aria-label="删除拍摄条目">×</button></th>').join('')+'</tr></thead><tbody>'+
 '<tr class="theme"><th>拍摄主题</th>'+shots.map(s=>'<td>'+editableCell(s,'theme','点击填写')+'</td>').join('')+'</tr>'+
 '<tr class="outfit"><th>产品 / 穿搭</th>'+shots.map(s=>'<td>'+editableCell(s,'outfit','点击填写')+'</td>').join('')+'</tr>'+
 '<tr class="scene"><th>场景安排</th>'+shots.map(s=>'<td>'+editableCell(s,'scene','点击填写')+'</td>').join('')+'</tr>'+
 '<tr><th>爆款视频参考</th>'+shots.map(s=>'<td><div class="upload-box"><label class="file-label">📎 图片 / 视频<input type="file" accept="image/*,video/*" data-attach="reference" data-id="'+s.id+'"></label><div class="media-preview" id="preview-reference-'+s.id+'"></div></div></td>').join('')+'</tr>'+
 '<tr class="music"><th>搭配音乐</th>'+shots.map(s=>'<td><div class="upload-box"><input class="music-url" type="url" value="'+a(s.musicUrl||'')+'" data-id="'+s.id+'" placeholder="粘贴音乐链接"><div class="music-link" id="music-link-'+s.id+'"></div><label class="file-label">🎵 上传音乐<input type="file" accept="audio/*" data-attach="music" data-id="'+s.id+'"></label><div class="media-preview" id="preview-music-'+s.id+'"></div></div></td>').join('')+'</tr></tbody>';
 shootTable.querySelectorAll('.editable').forEach(el=>el.addEventListener('blur',()=>{const shot=shots.find(x=>x.id===el.dataset.id);if(shot){shot[el.dataset.field]=el.innerText.trim();saveShots()}}));
 shootTable.querySelectorAll('.delete-shoot').forEach(btn=>btn.addEventListener('click',()=>{if(shots.length===1)return;shots=shots.filter(x=>x.id!==btn.dataset.id);saveShots();renderShootTable()}));
 shootTable.querySelectorAll('.music-url').forEach(input=>{updateMusicLink(input.dataset.id,input.value);input.addEventListener('change',()=>{const shot=shots.find(x=>x.id===input.dataset.id);shot.musicUrl=input.value.trim();saveShots();updateMusicLink(input.dataset.id,input.value)})});
 shootTable.querySelectorAll('input[type=file]').forEach(input=>input.addEventListener('change',async()=>{const file=input.files[0];if(!file)return;await putAttachment(input.dataset.id+':'+input.dataset.attach,file);showAttachment(input.dataset.id,input.dataset.attach,file)}));
 shots.forEach(s=>{loadAttachment(s.id,'reference');loadAttachment(s.id,'music')})
}
function updateMusicLink(id,url){const box=document.querySelector('#music-link-'+id);if(!box)return;box.innerHTML='';if(!url)return;const audio=/\.(mp3|wav|m4a|ogg)(\?.*)?$/i.test(url);box.innerHTML=audio?'<audio controls src="'+a(url)+'"></audio>':'<a href="'+a(url)+'" target="_blank" rel="noopener">打开音乐链接 ↗</a>'}
document.querySelectorAll('.shoot-person-tabs button').forEach(btn=>btn.addEventListener('click',()=>selectShooter(btn.dataset.person)));
document.querySelector('#add-shoot').addEventListener('click',()=>{shots.push({id:'shot-'+activePerson+'-'+Date.now(),title:'拍摄 '+(shots.length+1),theme:'',outfit:'',scene:'',musicUrl:''});saveShots();renderShootTable()});selectShooter(activePerson);

function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open('altay-travelbook',1);req.onupgradeneeded=()=>req.result.createObjectStore('attachments');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function putAttachment(key,file){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction('attachments','readwrite');tx.objectStore('attachments').put({name:file.name,type:file.type,blob:file},key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}
async function loadAttachment(id,type){try{const db=await openDB();const data=await new Promise((resolve,reject)=>{const req=db.transaction('attachments').objectStore('attachments').get(id+':'+type);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});if(data)showAttachment(id,type,new File([data.blob],data.name,{type:data.type}))}catch{}}
function showAttachment(id,type,file){const box=document.querySelector('#preview-'+type+'-'+id);if(!box)return;const url=URL.createObjectURL(file);if(file.type.startsWith('image/'))box.innerHTML='<img src="'+url+'" alt="上传的参考图片"><small>'+h(file.name)+'</small>';else if(file.type.startsWith('video/'))box.innerHTML='<video controls src="'+url+'"></video><small>'+h(file.name)+'</small>';else if(file.type.startsWith('audio/'))box.innerHTML='<audio controls src="'+url+'"></audio><small>'+h(file.name)+'</small>'}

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
