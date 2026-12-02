(function(){
var kinds=['استفسار','طلب نسخة تجريبية','مشكلة أو دعم'];
var link=[].slice.call(document.querySelectorAll('a')).filter(function(a){return a.textContent.indexOf('ابعت التذكرة')>-1})[0];
var inputs=document.querySelectorAll('input.file-field');
var btns=[].slice.call(document.querySelectorAll('button[aria-pressed]')).filter(function(b){return kinds.indexOf(b.textContent.trim())>-1});
var kind=kinds[0];
function upd(){var t='تذكرة ربحي\nالنوع: '+kind+'\nالاسم: '+(inputs[0].value||'-')+'\n'+(inputs[1].value||'-');link.href='https://wa.me/201555262373?text='+encodeURIComponent(t);}
btns.forEach(function(b){b.addEventListener('click',function(){kind=b.textContent.trim();btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});upd();});});
[].forEach.call(inputs,function(i){i.addEventListener('input',upd)});upd();
})();
