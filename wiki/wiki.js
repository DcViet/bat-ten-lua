
(function(){
  var side=document.getElementById('side'), btn=document.querySelector('.menu');
  btn.addEventListener('click',function(){var o=side.classList.toggle('open');btn.setAttribute('aria-expanded',String(o));});
  var form=document.querySelector('.search'), input=form.querySelector('input'), box=form.querySelector('.results');
  var idx=window.WIKI_INDEX||[], sel=-1;
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');}
  function run(){
    var q=norm(input.value.trim()); sel=-1;
    if(!q){box.hidden=true;box.innerHTML='';return;}
    var words=q.split(/\s+/), hits=[];
    idx.forEach(function(p){
      var t=norm(p.t), x=norm(p.x), score=0, ok=true;
      words.forEach(function(w){
        if(t.indexOf(w)>=0) score+=10; else if(x.indexOf(w)>=0) score+=1; else ok=false;
      });
      if(ok) hits.push([score,p]);
    });
    hits.sort(function(a,b){return b[0]-a[0];});
    box.innerHTML=hits.slice(0,8).map(function(h){return '<a href="'+h[1].u+'">'+h[1].t+'<small>'+h[1].c+'</small></a>';}).join('')||'<a href="#" onclick="return false">Không có kết quả</a>';
    box.hidden=false;
  }
  input.addEventListener('input',run);
  input.addEventListener('keydown',function(e){
    var items=box.querySelectorAll('a[href$=".html"]');
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault(); if(!items.length)return;
      sel=(sel+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
      items.forEach(function(a,i){a.classList.toggle('sel',i===sel);});}
    else if(e.key==='Enter'){e.preventDefault(); var t=items[sel>=0?sel:0]; if(t) location.href=t.getAttribute('href');}
    else if(e.key==='Escape'){box.hidden=true;}
  });
  form.addEventListener('submit',function(e){e.preventDefault();});
  document.addEventListener('click',function(e){if(!form.contains(e.target))box.hidden=true;});
})();
