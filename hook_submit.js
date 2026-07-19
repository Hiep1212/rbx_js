
try {
  if(!window.__rbxHookInit){ window.__rbxHookInit=true; window.__rbxSubmit=false; }
  var btns = Array.from(document.querySelectorAll('button'));
  var submit = btns.find(x => /^(Gửi|Submit|Xác nhận)$/i.test((x.innerText||'').trim()));
  if(submit && !submit.__rbxHooked){
    submit.__rbxHooked = true;
    submit.addEventListener('click', function(){ window.__rbxSubmit = true; }, true);
  }
  return 'OK';
} catch(e){ return 'ERR:'+e; }
