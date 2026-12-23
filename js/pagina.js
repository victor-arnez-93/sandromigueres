(function(){
var D=document,R=D.documentElement,$=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return[].slice.call((c||D).querySelectorAll(s))};
var calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,uid=0;
R.classList.add('js');

/* cadarço: sombra, fio e trama, revelados por uma máscara que acompanha o desenho */
function cadarco(svg,d,t,w,h){
  var id='c'+(uid++);if(w)svg.setAttribute('viewBox','0 0 '+w+' '+h);
  svg.innerHTML='<defs><mask id="'+id+'" maskUnits="userSpaceOnUse" x="-200" y="-200" width="4000" height="9000"><path pathLength="1" stroke-width="'+(t+10)+'" d="'+d+'"/></mask></defs><g mask="url(#'+id+')"><path class="so" transform="translate(0 '+t*.42+')" stroke-width="'+t+'" d="'+d+'"/><path class="fi" stroke-width="'+t+'" d="'+d+'"/><path class="tr" stroke-width="'+t*.62+'" stroke-dasharray="1.6 '+t*.62+'" d="'+d+'"/></g>';
}
$$('[data-cad]').forEach(function(s){cadarco(s,s.dataset.cad,+s.dataset.t||12)});

function ilhos(x,y){return '<g><circle cx="'+x+'" cy="'+y+'" r="13" fill="#0f1a21" stroke="#aebbc3" stroke-width="5"/></g>'}
/* lista de etapas amarrada nos ilhós */
function amarra(){
  $$('.amarra').forEach(function(ul){
    var s=$('.cad',ul),w=s.clientWidth||84,h=ul.clientHeight,li=$$('li',ul),a=15,b=w-15,p=[],e='';
    li.forEach(function(l,i){var y=l.offsetTop+17;p.push([i%2?b:a,y]);e+=ilhos(a,y)+ilhos(b,y)});
    var d='M'+(b)+' '+p[0][1]+'L'+p[0].join(' ');
    for(var i=1;i<p.length;i++){var m=(p[i-1][1]+p[i][1])/2;d+='C'+p[i-1][0]+' '+(p[i-1][1]+60)+' '+p[i][0]+' '+(p[i][1]-60)+' '+p[i].join(' ')}
    var u=p[p.length-1];d+='L'+(u[0]==a?b:a)+' '+u[1];
    cadarco(s,d,w<70?9:12,w,h);s.insertAdjacentHTML('afterbegin',e);
  });
  /* bio: o cadarço cruza entre os botões */
  $$('.links').forEach(function(n){
    var s=$('.cad',n),w=n.clientWidth,h=n.clientHeight,bt=$$('a',n),a=13,b=w-13,Y=bt.map(function(x){return x.offsetTop+x.offsetHeight/2}),e='',d1='M'+a+' '+Y[0],d2='M'+b+' '+Y[0];
    Y.forEach(function(y,i){e+=ilhos(a,y)+ilhos(b,y);if(i){var de=i%2?a:b,pa=i%2?b:a;
      d1+='C'+de+' '+(Y[i-1]+46)+' '+pa+' '+(y-46)+' '+pa+' '+y;d2+='C'+pa+' '+(Y[i-1]+46)+' '+de+' '+(y-46)+' '+de+' '+y}});
    cadarco(s,d1+d2,w<420?8:10,w,h);s.insertAdjacentHTML('afterbegin',e);
  });
}
amarra();

/* a passada: ele pisa em cima da tela */
var abre=$('.abre'),cor=$('.corre'),pisa=$('.pisa'),ceu=$('.ceu'),tx=$('.abre .tx'),sx=0,sy=0,alt=0,flt=$(".bio~.flt"),topo=$('.topo'),cima=$('.cima');
function mede(){
  if(abre){
    if(innerWidth<=860){var b=$('.abre .bts').getBoundingClientRect(),t=tx.getBoundingClientRect();cor.style.setProperty('--tx',Math.round(b.bottom-t.top+26)+'px')}
    cor.style.transform='none';var c=cor.getBoundingClientRect(),q=$('.cena').getBoundingClientRect();
    alt=c.height;sx=q.width/2-(c.left-q.left+c.width*.2);sy=q.height*.5-(c.top-q.top+c.height*.86);
  }
  rola();
}
function rola(){
  var y=scrollY;
  if(abre&&!calmo){
    var p=Math.min(1,Math.max(0,y/(abre.offsetHeight-innerHeight))),e=Math.pow(p,1.9);
    if(p<1||!cor.dataset.f){cor.dataset.f=p<1?'':'1';
      var z=1+e*8;
      /* a base do recorte nunca sobe acima da borda da tela */
      cor.style.transform='translate('+sx*Math.min(1,e*1.5)+'px,'+Math.max(sy*Math.min(1,e*1.5),-.12*alt*(z-1))+'px) scale('+z+')';
      ceu.style.transform='scale('+(1+p*.16)+')';
      var k=Math.min(1,p*2.6);tx.style.opacity=1-k;tx.style.transform='translateX('+-k*70+'px)';tx.style.visibility=k>=1?'hidden':'';
      pisa.style.opacity=Math.min(1,Math.max(0,(p-.66)/.24));}
  }
  topo&&topo.classList.toggle('f',y>(abre?abre.offsetHeight-innerHeight*1.42:60));
  cima&&cima.classList.toggle('v',y>(flt?100:500));flt&&flt.classList.toggle('v',y>100);
}
addEventListener('scroll',rola,{passive:true});

/* aparecer ao rolar */
var o=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('on');o.unobserve(e.target)}})},{rootMargin:'0px 0px -9% 0px'});
$$('.rv,.cad,.amarra,.links').forEach(function(e){o.observe(e)});

/* vídeo: roda quando aparece e tenta de novo no primeiro toque */
$$('video').forEach(function(v){v.muted=true;var vai=function(){var p=v.play();p&&p.catch(function(){})};
  new IntersectionObserver(function(l){l[0].isIntersecting?vai():v.pause()},{threshold:.15}).observe(v);
  addEventListener('touchstart',function(){var b=v.getBoundingClientRect();if(v.paused&&b.top<innerHeight&&b.bottom>0)vai()},{passive:true})});

/* tipos de treino: o cadarço vira o desenho do ritmo */
var g=$('.graf');
if(g){
  var N=260,T={
   rodagem:{n:.66,f:function(x){return .34+.02*Math.sin(x*30)},t:'Ritmo tranquilo, em que dá para conversar. Constrói a sua base.',e:'Intensidade baixa, sem pressa de chegar.'},
   intervalado:{n:.92,f:function(x){return onda(x*6,.5,.27,.66)},t:'Alterna esforço e recuperação. Trabalha o fôlego e a velocidade.',e:'Um exemplo do Sandro: 2 minutos de trote leve e 1 minuto de caminhada.'},
   fartlek:{n:.86,f:function(x){var a=[.3,.62,.42,.88,.3,.55,.8,.36,.7,.3],i=x*9.99,k=Math.floor(i),u=i-k;u=u*u*(3-2*u);return a[k]*(1-u)+(a[k+1]===undefined?a[k]:a[k+1])*u},t:'Muda o ritmo no caminho: leve, moderado e rápido.',e:'Muitas variações, sem repetir o mesmo desenho.'},
   longao:{n:1,f:function(x){return .46+.015*Math.sin(x*22)},t:'Mais tempo em ritmo constante. Desenvolve a resistência.',e:'A linha mais comprida da semana.'},
   tiro:{n:.9,f:function(x){return onda(x*7,.3,.1,.95)},t:'Todo treino de tiro é intervalado, mas nem todo intervalado tem tiros.',e:'Um exemplo do Sandro: 200 metros fortes e 1 minuto e 30 de descanso.'}};
  function onda(v,duty,lo,hi){var u=v-Math.floor(v),r=.09,s=function(z){z=Math.min(1,Math.max(0,z));return z*z*(3-2*z)};return lo+(hi-lo)*(s((u-.18)/r)-s((u-.18-duty)/r))}
  var at={n:0,y:[]},alvo,raf,sv=$('svg',g);for(var i=0;i<=N;i++)at.y.push(.34);
  function pinta(){
    var w=g.clientWidth,h=g.clientHeight,l=w>860?Math.max(20,Math.min(104,w*.06)):20,d='',m=26;
    for(var i=0;i<=N;i++){d+=(i?'L':'M')+(l*0-20+(w-l+20)*at.n*i/N).toFixed(1)+' '+(h-m-(h-2*m)*at.y[i]).toFixed(1)}
    var t=w>860?15:11,gr='';[.12,.5,.92].forEach(function(k){var y=h-m-(h-2*m)*k;gr+='<path class="gr" d="M0 '+y+'H'+w+'"/>'});
    var fx=-20+(w-l+20)*at.n,fy=h-m-(h-2*m)*at.y[N];
    sv.setAttribute('viewBox','0 0 '+w+' '+h);
    sv.innerHTML=gr+'<path stroke="#0009" stroke-width="'+t+'" transform="translate(0 8)" d="'+d+'"/><path stroke="#d3f02a" stroke-width="'+t+'" d="'+d+'"/><path stroke="#8ea80c" stroke-linecap="butt" stroke-width="'+t*.62+'" stroke-dasharray="1.6 '+t*.62+'" d="'+d+'"/><path stroke="#fff" stroke-width="'+t*1.05+'" d="M'+(fx-3)+' '+fy+'h20"/>';
  }
  function troca(k,ja){
    alvo=T[k];$$('.abas button').forEach(function(b){var s=b.dataset.k===k;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1});
    $('.dito strong').textContent=alvo.t;$('.dito p').textContent=alvo.e;
    var y0=at.y.slice(),n0=at.n,t0=performance.now();cancelAnimationFrame(raf);
    (function f(t){var u=ja||calmo?1:Math.min(1,Math.max(0,(t-t0)/850));u=1-Math.pow(1-u,3);
      for(var i=0;i<=N;i++)at.y[i]=y0[i]+(alvo.f(i/N)-y0[i])*u;at.n=n0+(alvo.n-n0)*u;pinta();if(u<1)raf=requestAnimationFrame(f)})(t0);
  }
  $$('.abas button').forEach(function(b,i,l){b.onclick=function(){troca(b.dataset.k)};
    b.onkeydown=function(e){var q=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(q){var n=l[(i+q+l.length)%l.length];n.focus();n.click()}}});
  var viu=new IntersectionObserver(function(l){if(l[0].isIntersecting){viu.disconnect();troca('intervalado')}},{threshold:.3});
  $('.dito strong').textContent=T.intervalado.t;$('.dito p').textContent=T.intervalado.e;pinta();viu.observe(g);
}

/* relógio de prova */
var led=$('.led svg');
if(led){
  var SEG=['M10 4H50L42 14H18Z','M53 7V47L48 51L43 45V17Z','M53 57V97L43 87V59L48 53Z','M10 100H50L42 90H18Z','M7 57L12 53L17 59V87L7 97Z','M7 7L17 17V45L12 51L7 47Z','M13 52L19 47H41L47 52L41 57H19Z'],
  MAP=['012345','12','01643','01623','5612','05623','056234','012','0123456','012356'],x=0,h='';
  'd:dd:dd'.split('').forEach(function(c){if(c===':'){h+='<g class="dp" transform="translate('+x+' 0)"><rect class="seg a" x="4" y="28" width="11" height="11"/><rect class="seg a" x="4" y="65" width="11" height="11"/></g>';x+=24}
    else{h+='<g class="dg" transform="translate('+x+' 0)">'+SEG.map(function(p){return'<path class="seg" d="'+p+'"/>'}).join('')+'</g>';x+=66}});
  led.setAttribute('viewBox','0 0 '+(x-5)+' 104');led.innerHTML=h;
  var K=[[5,15,50,30],[10,32,100,60],[21.0975,70,200,130],[42.195,150,360,228]],k=1,r=$('#tempo'),z=function(n){return('0'+n).slice(-2)},
  hms=function(s){s=Math.round(s);var H=Math.floor(s/3600),m=Math.floor(s%3600/60);return H?H+'h'+z(m):m+' min'+(s%60?' '+z(s%60)+' s':'')};
  function calc(){
    var min=+r.value,s=min*60,H=Math.floor(min/60),km=K[k][0],p=Math.round(s/km),str=H+z(min%60)+'00';
    $$('.dg',led).forEach(function(d,i){$$('.seg',d).forEach(function(q,j){q.classList.toggle('a',MAP[+str[i]].indexOf(j)>=0)})});
    var pc=Math.floor(p/60)+':'+z(p%60),nm=['5 km','10 km','a meia maratona','a maratona'][k];
    $('#pace').firstChild.data=pc;$('#tempo-t').textContent=hms(s);
    var pb=k===3&&min===228;
    $('#dica').textContent=(pb?'Esse é o recorde pessoal do Sandro na maratona. ':'')+'Metade da prova em '+hms(s/2)+', no mesmo ritmo do começo ao fim.';
    r.setAttribute('aria-valuetext',hms(s));
    $('#meta').href='https://wa.me/5521995751563?text='+encodeURIComponent('Olá, Sandro! Vim pelo site. Minha meta é correr '+nm+' em '+hms(s)+' (ritmo de '+pc+' por km). Quero saber da consultoria.');
  }
  function dist(i,v){k=i;r.min=K[i][1];r.max=K[i][2];r.value=v||K[i][3];$$('.op [data-d]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.d===i)});calc()}
  $$('.op [data-d]').forEach(function(b){b.onclick=function(){dist(+b.dataset.d)}});r.oninput=calc;dist(3);
}
var tm;addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(function(){amarra();mede();g&&pinta()},120)});
mede();addEventListener('load',function(){amarra();mede()});D.fonts&&D.fonts.ready.then(function(){amarra();mede()});
})();
