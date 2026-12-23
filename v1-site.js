
const serviceIcons={"truck": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 5h12v12H2zM14 9h4l4 4v4h-8\"/><circle cx=\"6\" cy=\"18\" r=\"2\"/><circle cx=\"18\" cy=\"18\" r=\"2\"/></svg>", "home": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m3 11 9-8 9 8M5 10v11h14V10M10 21v-7h4v7\"/></svg>", "wifi": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M9 16a5 5 0 0 1 6 0\"/><circle cx=\"12\" cy=\"20\" r=\"1\"/></svg>", "rental": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"2\" width=\"14\" height=\"20\" rx=\"2\"/><path d=\"M5 9h14M8 5v2M8 12v4\"/></svg>", "clean": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5zM20 2v4M18 4h4\"/></svg>", "curtain": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 3h20M4 3v18h6L8 14l3-11M20 3v18h-6l2-7-3-11M3 14h6M15 14h6\"/></svg>", "calendar": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 3v4M17 3v4M3 10h18m4 5 2 2 4-4\"/></svg>", "box": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m3 7 9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10M8 5l9 4\"/></svg>", "chair": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6M5 12H3v7h18v-7h-2v4H5zM5 19v3M19 19v3\"/></svg>", "student": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7\"/></svg>", "plus": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v10M7 12h10\"/></svg>"};

const moving=[['home','원룸·투룸 이사','자취방과 소규모 이사'],['truck','용달이사','필요한 짐을 운송'],['chair','가구·가전 운송','가구와 생활가전 운송'],['student','대학생 이사','기숙사·자취방 이동'],['box','중고거래 물품 운송','구매한 물품 운송'],['plus','기타 운송 상담','필요한 작업을 직접 협의']];const living=[['wifi','인터넷·TV','신규 가입 및 상담'],['rental','가전·렌탈','정수기·생활가전'],['clean','입주·이사청소 서비스','나가는 집 / 들어가는 집'],['curtain','커튼·블라인드','맞춤 제작·시공 상담']];
const mt=document.getElementById('moveType');
if(mt){moving.forEach(([icon,name])=>mt.add(new Option(name,name)));const type=new URLSearchParams(location.hash.slice(1)).get('type');if(moving.some(x=>x[1]===type))mt.value=type;}
const grid=document.getElementById('movingTiles');if(grid)moving.forEach(([icon,name,desc],i)=>{if(grid.classList.contains('short')&&[3,5].includes(i))return;
let a=document.createElement('a');a.className='tile';a.href='request.html?v=20261223-v1#type='+encodeURIComponent(name);a.innerHTML=`<img src="${[0,1,2,0,3,5][i]}.webp" alt=""><span class="ico">${serviceIcons[icon]}</span><strong>${i===4?'중고거래 운송':name}</strong><small>${desc}</small>`;grid.append(a)});
const lg=document.getElementById('livingTiles');if(lg)living.forEach(([icon,name,desc],i)=>{let a=document.createElement('a');a.className='tile';a.href=['internet.html','rental.html','cleaning.html','curtain.html'][i]+'?v=20261223-v1';a.innerHTML=`<span class="ico">${serviceIcons[icon]}</span><strong>${name}</strong><small>${desc}</small><em>준비 중</em>`;lg.append(a)});
if(document.getElementById("moveForm")){const form=document.getElementById('moveForm');form.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(form));document.getElementById('orderText').textContent=`[라곰운수 개발 검수 · 예시 상담]\n────────────────\n고객명: ${d.name}\n연락처: ${d.phone}\n운송 종류: ${d.type}\n희망 일정: ${d.date} / ${d.time}\n출발지: ${d.from} / ${d.fromFloor||"층수 미정"} / 엘리베이터 ${d.fromLift}\n도착지: ${d.to} / ${d.toFloor||"층수 미정"} / 엘리베이터 ${d.toLift}\n포장 방식: ${d.packing}\n기타 요청: ${d.notes||'없음'}\n────────────────\n가상 미리보기입니다. 실제 고객이나 기사님에게 전송되지 않았습니다.`;document.getElementById('copyStatus').textContent='';document.getElementById('preview').showModal()});document.getElementById('copyOrder').onclick=async()=>{let t=document.getElementById('orderText').textContent;try{await navigator.clipboard.writeText(t);document.getElementById('copyStatus').textContent='예시 내용을 복사했습니다. 실제 상담은 접수되지 않았습니다.'}catch(e){let r=document.createRange();r.selectNodeContents(document.getElementById('orderText'));let s=window.getSelection();s.removeAllRanges();s.addRange(r);document.getElementById('copyStatus').textContent='문자 내용이 선택되었습니다. 복사 메뉴를 이용해 주세요.'}};}


const params=new URLSearchParams(location.hash.slice(1));
const bookingForm=document.getElementById('moveForm');
if(bookingForm){
 for(const key of ['date','from','to']){
  const el=bookingForm.elements[key],val=params.get(key);
  if(val&&[...el.options].some(o=>o.value===val))el.value=val;
 }
 bookingForm.querySelector('[type=submit]').disabled=false;
 const preview=document.getElementById('preview');
 for(const b of preview.querySelectorAll('[data-close-preview]'))b.onclick=()=>{preview.close();document.getElementById('orderText').textContent='';document.getElementById('copyStatus').textContent='';};
 preview.addEventListener('close',()=>{document.getElementById('orderText').textContent='';document.getElementById('copyStatus').textContent='';});
}
const quick=document.getElementById('quickForm');
if(quick){
 quick.querySelector('[type=submit]').disabled=false;
 quick.addEventListener('submit',e=>{
  e.preventDefault();
  const fragment=new URLSearchParams();
  for(const key of ['type','date','from','to']){
   const el=quick.elements[key];
   if(el.value&&[...el.options].some(o=>o.value===el.value))fragment.set(key,el.value);
  }
  location.href='request.html?v=20261223-v1#'+fragment.toString();
 });
}
const menu=document.querySelector('nav'),toggle=document.querySelector('#toggle');
if(menu&&toggle){
 function expand(on){menu.classList.toggle('open',on);toggle.setAttribute('aria-expanded',on);toggle.textContent=on?'×':'☰'}
 toggle.onclick=()=>expand(!menu.classList.contains('open'));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
}
window.addEventListener('pagehide',()=>{
 for(const f of [bookingForm,quick]){if(f)f.reset();}
 if(bookingForm){
  const p=document.getElementById('preview');if(p.open)p.close();
  document.getElementById('orderText').textContent='';
  document.getElementById('copyStatus').textContent='';
 }
});
