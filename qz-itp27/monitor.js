/* Linha de monitor embaixo dos títulos: a mesma da página aberta (site/monitor.py, aprovada pelo Matheus em 17/12),
   copiada para o quiz (18/12). A batida é a TPSV do nosso gerador. */
(function(){
  // linha de monitor: batida da TPSV do gerador, espaçada; desenha com rastro apagando
  var B=[[-19.8, -0.22], [-19.35, 0.4], [-18.9, 0.87], [-18.45, 0.73], [-18.15, 1.81], [-17.7, 1.79], [-17.1, 1.6], [-16.8, 1.56], [-16.35, 1.18], [-15.75, 1.67], [-15.3, 1.68], [-14.85, 1.68], [-14.4, 2.04], [-14.1, 2.04], [-13.5, 1.73], [-13.05, 1.32], [-12.75, 1.92], [-12.15, 1.15], [-11.7, 1.46], [-11.25, 1.87], [-10.8, 1.72], [-10.35, 1.4], [-9.9, 1.4], [-9.6, 1.38], [-9.0, 1.15], [-8.7, 1.17], [-8.1, 1.16], [-7.65, 1.76], [-7.2, 2.05], [-6.75, 1.57], [-6.45, 2.12], [-5.85, 1.92], [-5.4, 1.87], [-4.95, 1.82], [-4.5, 1.13], [-4.05, 0.73], [-3.6, -0.32], [-3.15, -3.34], [-2.7, -9.32], [-2.25, -17.48], [-1.8, -28.49], [-1.35, -39.87], [-0.9, -51.53], [-0.45, -59.86], [0.0, -63.25], [0.45, -57.93], [0.9, -47.85], [1.35, -35.2], [1.8, -24.05], [2.25, -13.84], [2.7, -5.22], [3.15, 0.45], [3.6, 3.6], [4.05, 4.96], [4.5, 4.88], [4.95, 4.19], [5.4, 4.82], [5.85, 5.03], [6.3, 5.63], [6.75, 5.89], [7.2, 6.12], [7.5, 5.83], [8.1, 5.45], [8.55, 4.13], [8.85, 3.41], [9.45, 2.8], [9.9, 2.0], [10.35, 1.52], [10.8, 0.64], [11.25, 0.19], [11.7, -0.34], [12.15, -0.88], [12.6, -0.8], [12.9, -1.49], [13.5, -1.49], [13.95, -2.16], [14.25, -2.13], [14.85, -2.05], [15.3, -2.58], [15.75, -3.82], [16.2, -4.43], [16.5, -4.85], [16.95, -5.27], [17.4, -5.93], [17.85, -6.06], [18.45, -6.62], [18.9, -7.23], [19.35, -7.99], [19.8, -8.25], [20.25, -8.73], [20.7, -9.26], [21.15, -9.4], [21.6, -9.33], [22.05, -9.44], [22.5, -10.18], [22.95, -10.56], [23.4, -10.47], [23.85, -10.46], [24.3, -9.96], [24.75, -10.14], [25.2, -9.22], [25.65, -8.95], [26.1, -7.76], [26.55, -7.48], [27.0, -6.84], [27.45, -5.68], [27.9, -4.62], [28.35, -4.31], [28.8, -3.48], [29.25, -2.21], [29.55, -1.51]],BASE=30,SX=.62,SY=.3,G=96,T=170,P=34,V=150,ns="http://www.w3.org/2000/svg";
  var parado=matchMedia("(prefers-reduced-motion: reduce)").matches,els=[],ativos=[],rodando=false,io=null;
  function pontos(W){var xs=[0],ys=[BASE];
    for(var c=G*.55;c<W+40;c+=G){for(var i=0;i<B.length;i++){xs.push(c+B[i][0]*SX);ys.push(BASE+B[i][1]*SY);}}
    xs.push(W+60);ys.push(BASE);return {xs:xs,ys:ys};}
  function svg(W,d){return '<svg xmlns="'+ns+'" width="'+(W+60)+'" height="40" viewBox="0 0 '+(W+60)+' 40"><path d="'+d+'"/></svg>';}
  // a página escala com a tela (--u): a linha é desenhada na medida base e ampliada pelo mesmo fator
  function monta(el){var k=(el.clientHeight||40)/40,W=Math.round(el.clientWidth/k);if(!W||(el._W===W&&el._k===k))return;el._W=W;el._k=k;
    var p=pontos(W),d="M";for(var i=0;i<p.xs.length;i++)d+=(i?" ":"")+p.xs[i].toFixed(1)+" "+p.ys[i].toFixed(1);el._p=p;
    var z='<span class="mz" style="width:'+W+'px;transform:scale('+el._k+')">';
    if(parado){el.innerHTML=z+'<span class="fixo">'+svg(W,d)+'</span></span>';return;}
    el.innerHTML=z+'<span class="cauda" style="width:'+T+'px"><span>'+svg(W,d)+'</span></span><span class="ponta" style="width:'+P+'px"><span>'+svg(W,d)+'</span></span><i class="cab"></i></span>';
    var m=el.firstChild;el._c=m.children[0];el._ci=el._c.firstChild;el._p2=m.children[1];el._pi=el._p2.firstChild;el._h=m.children[2];
    var j=0;el._y=function(x){var xs=p.xs;while(j>0&&xs[j]>x)j--;while(j<xs.length-2&&xs[j+1]<x)j++;var a=xs[j],b=xs[j+1],f=b>a?(x-a)/(b-a):0;return p.ys[j]+(p.ys[j+1]-p.ys[j])*Math.max(0,Math.min(1,f));};
  }
  function quadro(t){
    ativos.forEach(function(el){if(!el._c)return;if(el._t0==null)el._t0=t;
      var W=el._W,ciclo=W+T*.5,h=((t-el._t0)/1000*V)%ciclo;
      el._c.style.transform="translateX("+(h-T).toFixed(1)+"px)";el._ci.style.transform="translateX("+(T-h).toFixed(1)+"px)";
      el._p2.style.transform="translateX("+(h-P).toFixed(1)+"px)";el._pi.style.transform="translateX("+(P-h).toFixed(1)+"px)";
      el._h.style.transform="translate("+h.toFixed(1)+"px,"+el._y(h).toFixed(1)+"px)";el._h.style.opacity=h<W?1:0;});
    ativos=ativos.filter(function(el){return el.isConnected;});
    if(ativos.length)requestAnimationFrame(quadro);else rodando=false;}
  addEventListener("resize",function(){els=els.filter(function(el){return el.isConnected;});els.forEach(function(el){monta(el);el._t0=null;});});
  if(!parado&&"IntersectionObserver" in window)io=new IntersectionObserver(function(es){es.forEach(function(e){var i=ativos.indexOf(e.target);
    if(e.isIntersecting&&i<0){e.target._t0=null;ativos.push(e.target);}else if(!e.isIntersecting&&i>-1)ativos.splice(i,1);});
    if(ativos.length&&!rodando){rodando=true;requestAnimationFrame(quadro);}});
  // quiz: as telas nascem depois do carregamento, então cada tela nova chama monitorar(raiz)
  window.monitorar=function(raiz){els=els.filter(function(el){return el.isConnected;});
    [].slice.call((raiz||document).querySelectorAll(".mon")).forEach(function(el){if(el._mon)return;el._mon=1;els.push(el);monta(el);if(io)io.observe(el);});};
})();
