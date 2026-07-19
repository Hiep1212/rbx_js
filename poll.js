
var out = {progress:'', instruction:'', screen:'', submitted:false, key_b64:'', ch_b64:''};
try {
  var all = Array.from(document.querySelectorAll('*'));
  var instrEl = all.find(e => /\(\s*\d\s*\/\s*\d\s*\)/.test(e.innerText||'') && e.children.length<=3);
  if (instrEl) {
    var it = (instrEl.innerText||'').trim();
    out.instruction = it.split('\n')[0].slice(0,120);
    var m = it.match(/\(\s*(\d)\s*\/\s*(\d)\s*\)/);
    if (m) out.progress = m[1]+'/'+m[2];
  }
  if (all.some(e => /Câu trả lời chưa đúng|incorrect|Try again/i.test(e.innerText||''))) out.screen='fail';
  out.submitted = !!window.__rbxSubmit;

  function blobUrl(el){
    if(!el) return '';
    var b = getComputedStyle(el).backgroundImage || '';
    var m = b.match(/blob:[^"')]+/); return m ? m[0] : '';
  }
  var keyEl = document.querySelector('[class*=key-frame]');
  var chEl  = document.querySelector('[class*=sc-7csxyx-1]') || document.querySelector('[class*=blHsFq]');
  var kurl = blobUrl(keyEl), churl = blobUrl(chEl);

  function fetchB64(url){
    if(!url) return Promise.resolve('');
    return fetch(url).then(r=>r.blob()).then(b=>new Promise(res=>{
      var fr=new FileReader(); fr.onloadend=()=>res(fr.result); fr.onerror=()=>res(''); fr.readAsDataURL(b);
    })).catch(()=>'');
  }
  return Promise.all([fetchB64(kurl), fetchB64(churl)]).then(function(arr){
    out.key_b64 = arr[0]; out.ch_b64 = arr[1];
    return JSON.stringify(out);
  });
} catch(e){ out.err=String(e); return JSON.stringify(out); }
