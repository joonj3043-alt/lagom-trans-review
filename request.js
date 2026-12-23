"use strict";
(() => {
  const $=id=>document.getElementById(id), form=$('quote');
  if(!form)return;
  const e=form.elements, labels=Object.freeze({small:'소형이사 상담',cargo:'용달 운송 상담'});
  const stages={route:'1 / 3 · 일정과 구간',cargo:'2 / 3 · 짐과 작업 조건',review:'3 / 3 · 작성 내용 확인'};
  const phone=/01[016789][ -]?\d{3,4}[ -]?\d{4}|\b0[2-6]\d?[ -]\d{3,4}[ -]\d{4}\b/;
  const privateAddress=/(?:\d{1,5}\s*호(?![가-힣\d])|(?:로|길)\s*\d{1,6}(?:-\d+)?(?:\s|$))/;
  const pii=[e.from,e.to,e.items,e.notes];
  const type=new URLSearchParams(location.search).get('type');
  const preset=Object.hasOwn(labels,type)?type:'';
  const text=el=>el.value.trim().replace(/[\r\n\u2028\u2029]+/g,' ');
  
  for (const f of form.querySelectorAll('.floor')) {
    for(let i=1;i<=19;i++) f.add(new Option(i+'층',i+'층'),i+1);
  }

  e.type.value=preset;
  let current='route', revision=0;
  function move(stage,focus=true){
    current=stage;
    for(const id of Object.keys(stages))$(id).hidden=id!==stage;
    $('step').textContent=stages[stage];
    if(focus)$(stage).querySelector('h2').focus();
  }
  function valid(section){
    for(const field of $(section).querySelectorAll('input,select,textarea')){
      field.setCustomValidity('');
      const value=text(field);
      if(field.required&&!value)field.setCustomValidity('내용을 입력해 주세요.');
      else if(pii.includes(field)&&(phone.test(value)||privateAddress.test(value)))field.setCustomValidity('전화번호나 상세주소 없이 입력해 주세요.');
      if(!field.reportValidity())return false;
    }
    return true;
  }
  function summary(){
    const v=(name)=>text(e[name])||'미정';
    return [
      '[라곰운수 개발 검수 · 예시 요약]',
      '문의 유형: '+labels[e.type.value],
      '희망 날짜: '+v('date'),
      '이동 구간: '+v('from')+' → '+v('to'),
      '옮길 짐: '+v('items'),
      '출발 층수/엘리베이터: '+v('fromFloor')+' / '+v('fromLift'),
      '도착 층수/엘리베이터: '+v('toFloor')+' / '+v('toLift'),
      '상·하차 도움: '+v('help'),
      '현장 참고 사항: '+(text(e.notes)||'없음')
    ].join('\n');
  }
  form.addEventListener('input',event=>event.target.setCustomValidity?.(''));
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(current==='route')$('next').click();
    else if(current==='cargo')$('reviewButton').click();
  });
  form.addEventListener('keydown',event=>{
    if(event.key!=='Enter'||event.isComposing||event.target.tagName!=='INPUT'||event.target.type==='date')return;
    event.preventDefault();
    if(current==='route')$('next').click();
    else if(current==='cargo')$('reviewButton').click();
  });
  $('next').onclick=()=>{if(!Object.hasOwn(labels,e.type.value)){e.type.reportValidity();return;} if(valid('route'))move('cargo');};
  $('reviewButton').onclick=()=>{
    if(!valid('cargo'))return;
    move('route',false);
    if(!valid('route'))return;
    $('summary').textContent=summary();$('feedback').textContent='';move('review');
  };
  for(const b of form.querySelectorAll('[data-stage]'))b.onclick=()=>move(b.dataset.stage);
  $('copy').onclick=async()=>{
    const value=$('summary').textContent, token=revision;
    if(!value)return;
    try{
      if(!navigator.clipboard?.writeText)throw Error();
      await navigator.clipboard.writeText(value);
      if(token===revision)$('feedback').textContent='예시 요약을 복사했습니다. 실제 상담은 접수되지 않았습니다.';
    }catch{
      if(token!==revision)return;
      const selection=window.getSelection(), range=document.createRange();
      range.selectNodeContents($('summary'));selection.removeAllRanges();selection.addRange(range);
      $('summary').focus();
      $('feedback').textContent='요약이 선택되었습니다. Ctrl+C 또는 기기의 복사 메뉴를 이용해 주세요.';
    }
  };
  function clear(focus){
    ++revision;form.reset();e.type.value=preset;
    for(const field of form.querySelectorAll('input,select,textarea'))field.setCustomValidity('');
    $('summary').textContent='';$('feedback').textContent='';window.getSelection()?.removeAllRanges();move('route',focus);
  }
  $('clear').onclick=()=>clear(true);
  window.addEventListener('pagehide',()=>clear(false));
  window.addEventListener('pageshow',ev=>{if(ev.persisted)clear(false);});
  form.hidden=false;
})();
