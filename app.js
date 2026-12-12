/* ===== CONFIG: edit only this block to switch chain / set the CA ===== */
const CONFIG = {
  chain: "sol",                 // "sol" | "eth" | "bsc" | "base"
  ca: "0xcomingsoon",           // paste the real contract address here
  ticker: "ASTEROID",
  supply: "1B",
  tax: "0%",
  socials: {                    // leave "" to hide a button
    x: "",
    telegram: "",
    community: ""
  },
  // optional overrides (leave "" to auto-build from the chain preset)
  buyLink: "", chartLink: "", explorerLink: ""
};
const CHAINS = {
  sol:  { name:"Solana", native:"SOL", dex:"Jupiter", explorerName:"Solscan", wallet:"Phantom or Solflare",
          buy:ca=>"https://jup.ag/swap/SOL-"+ca, chart:ca=>"https://dexscreener.com/solana/"+ca, explorer:ca=>"https://solscan.io/token/"+ca,
          home:{buy:"https://jup.ag",chart:"https://dexscreener.com/solana",explorer:"https://solscan.io"} },
  eth:  { name:"Ethereum", native:"ETH", dex:"Uniswap", explorerName:"Etherscan", wallet:"MetaMask or Rabby",
          buy:ca=>"https://app.uniswap.org/swap?outputCurrency="+ca+"&chain=mainnet", chart:ca=>"https://dexscreener.com/ethereum/"+ca, explorer:ca=>"https://etherscan.io/token/"+ca,
          home:{buy:"https://app.uniswap.org/swap",chart:"https://dexscreener.com/ethereum",explorer:"https://etherscan.io"} },
  bsc:  { name:"BSC", native:"BNB", dex:"PancakeSwap", explorerName:"BscScan", wallet:"MetaMask, Trust Wallet or Binance Wallet",
          buy:ca=>"https://pancakeswap.finance/swap?outputCurrency="+ca+"&chain=bsc", chart:ca=>"https://dexscreener.com/bsc/"+ca, explorer:ca=>"https://bscscan.com/token/"+ca,
          home:{buy:"https://pancakeswap.finance/swap?chain=bsc",chart:"https://dexscreener.com/bsc",explorer:"https://bscscan.com"} },
  base: { name:"Base", native:"ETH", dex:"Uniswap", explorerName:"BaseScan", wallet:"MetaMask, Rabby or Coinbase Wallet",
          buy:ca=>"https://app.uniswap.org/swap?outputCurrency="+ca+"&chain=base", chart:ca=>"https://dexscreener.com/base/"+ca, explorer:ca=>"https://basescan.org/token/"+ca,
          home:{buy:"https://app.uniswap.org/swap?chain=base",chart:"https://dexscreener.com/base",explorer:"https://basescan.org"} }
};
/* ===================================================================== */
(function(){
  const C = CHAINS[CONFIG.chain] || CHAINS.sol;
  const live = CONFIG.ca && !/comingsoon/i.test(CONFIG.ca);
  const links = {
    buy: CONFIG.buyLink || (live ? C.buy(CONFIG.ca) : C.home.buy),
    chart: CONFIG.chartLink || (live ? C.chart(CONFIG.ca) : C.home.chart),
    explorer: CONFIG.explorerLink || (live ? C.explorer(CONFIG.ca) : C.home.explorer)
  };
  const text = {chainName:C.name, native:C.native, dexName:C.dex, explorerName:C.explorerName, wallet:C.wallet, ca:CONFIG.ca, supply:CONFIG.supply, tax:CONFIG.tax, ticker:CONFIG.ticker};
  document.querySelectorAll("[data-text]").forEach(el=>{ const v=text[el.dataset.text]; if(v!=null) el.textContent=v; });
  document.querySelectorAll("[data-link]").forEach(el=>{ el.href = links[el.dataset.link]; });
  document.title = "ASTEROID PEPE ($"+CONFIG.ticker+") · The Frog Who Suited Up";

  // socials + always-on chart
  const soc = document.getElementById("socials");
  const items = [["X / Twitter",CONFIG.socials.x],["Telegram",CONFIG.socials.telegram],["Community",CONFIG.socials.community],["DexScreener",links.chart],[C.explorerName,links.explorer]];
  items.forEach(([n,u])=>{ if(!u) return; const a=document.createElement("a"); a.href=u; a.target="_blank"; a.rel="noopener"; a.textContent=n; soc.appendChild(a); });

  const toast = document.getElementById("toast");
  function say(m){ toast.textContent=m; toast.classList.add("on"); clearTimeout(say.t); say.t=setTimeout(()=>toast.classList.remove("on"),1700); }
  document.querySelectorAll(".copy").forEach(b=>b.addEventListener("click",()=>{
    const done=()=>say(live?"CA copied! 🐸🚀":"CA coming soon · placeholder copied 🐸");
    if(navigator.clipboard) navigator.clipboard.writeText(CONFIG.ca).then(done,done); else done();
  }));

  // marquee
  const words=["ASTEROID PEPE","$"+CONFIG.ticker,"FIRST FROG IN SPACE","ASTERO*D","FEELS WEIGHTLESS MAN","OK 😀","MARS OR BUST","ZERO-G ZERO TAX"];
  const mq=document.getElementById("marquee");
  const row=words.map(w=>"<span>"+w+"</span>").join("");
  mq.innerHTML=row+row+row+row;

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // clickable asteroids in hero
  const rocks=document.getElementById("rocks"), hero=document.getElementById("hero");
  let score=0; const scoreEl=document.getElementById("score");
  function spawnRock(){
    const b=document.createElement("button"); b.type="button"; b.className="rock"; b.setAttribute("aria-label","Pop asteroid");
    const sz=34+Math.random()*44, small=innerWidth<700;
    const x=Math.random()*(small?80:60)+(small?5:2), y=Math.random()*70+8;
    b.style.cssText="left:"+x+"%;top:"+y+"%;--s:"+(small?sz*.75:sz)+"px;--d:"+(14+Math.random()*16)+"s;--dx:"+(Math.random()*240-120)+"px;--dy:"+(Math.random()*160-80)+"px;animation-direction:"+(Math.random()<.5?"alternate":"alternate-reverse")+";animation-iteration-count:infinite";
    b.innerHTML='<svg viewBox="0 0 100 100"><use href="#i-rock"/></svg>';
    b.addEventListener("click",e=>{
      if(b.classList.contains("pop")) return;
      b.classList.add("pop"); score++; scoreEl.textContent=score;
      const r=hero.getBoundingClientRect(), p=document.createElement("div"); p.className="plus";
      const msgs=["+1 REKT","BONK!","CLEARED","+1 🐸","KABOOM"]; p.textContent=msgs[score%msgs.length];
      p.style.left=(e.clientX-r.left-20)+"px"; p.style.top=(e.clientY-r.top-20)+"px"; hero.appendChild(p);
      setTimeout(()=>p.remove(),900);
      setTimeout(()=>{ b.remove(); spawnRock(); },700);
      if(score===10) say("Flight path clear. Pepe is GO 🚀");
    });
    rocks.appendChild(b);
  }
  for(let i=0;i<(innerWidth<700?4:7);i++) spawnRock();

  // launch countdown
  const btn=document.getElementById("launchBtn"), cd=document.getElementById("countdown"), fly=document.getElementById("rocketFly"), heroPepe=document.getElementById("heroPepe");
  btn.addEventListener("click",()=>{
    if(btn.disabled) return; btn.disabled=true;
    const seq=["3","2","1","GO!"]; let i=0; cd.classList.add("on");
    (function tick(){
      if(i<seq.length){ cd.innerHTML="<span>"+seq[i]+"</span>"; i++; setTimeout(tick,reduce?150:750); return; }
      cd.classList.remove("on"); cd.innerHTML="";
      heroPepe.style.visibility="hidden";
      document.getElementById("hero").classList.add("shake");
      fly.classList.remove("go"); void fly.offsetWidth; fly.classList.add("go");
      setTimeout(()=>{ document.getElementById("hero").classList.remove("shake"); },1500);
      setTimeout(()=>{ fly.classList.remove("go"); heroPepe.style.visibility=""; btn.disabled=false; say("Pepe reached orbit. See you on Mars 🔴"); },2600);
    })();
  });

  // hero pepe parallax
  const art=document.querySelector(".hero-art");
  if(!reduce && matchMedia("(pointer:fine)").matches){
    hero.addEventListener("mousemove",e=>{ const x=e.clientX/innerWidth-.5, y=e.clientY/innerHeight-.5; heroPepe.style.transform="translate("+(x*24)+"px,"+(y*18)+"px)"; });
  }

  // docking: logo tiles assemble on scroll
  const N=5, tilesEl=document.getElementById("tiles"), tiles=[];
  for(let r=0;r<N;r++) for(let c=0;c<N;c++){
    const t=document.createElement("div"); t.className="tile";
    t.style.backgroundPosition=(c*25)+"% "+(r*25)+"%";
    const ang=Math.random()*Math.PI*2, dist=220+Math.random()*340;
    t._o={x:Math.cos(ang)*dist, y:Math.sin(ang)*dist, rot:Math.random()*540-270, s:.4+Math.random()*.6, delay:Math.random()*.35};
    tilesEl.appendChild(t); tiles.push(t);
  }
  const dock=document.getElementById("dock"), pctEl=document.getElementById("dockPct"), bar=document.getElementById("dockBar"), flash=document.getElementById("dockFlash");
  const ease=t=>1-Math.pow(1-t,3);
  function dockUpdate(){
    const r=dock.getBoundingClientRect(), total=r.height-innerHeight;
    let p=Math.min(1,Math.max(0,-r.top/(total*.8)));
    if(reduce) p=1;
    const scale=innerWidth<700?.55:1;
    tiles.forEach(t=>{
      const o=t._o, lp=ease(Math.min(1,Math.max(0,(p-o.delay)/(1-o.delay)))), k=1-lp;
      t.style.transform="translate("+(o.x*k*scale)+"px,"+(o.y*k*scale)+"px) rotate("+(o.rot*k)+"deg) scale("+(o.s+(1-o.s)*lp)+")";
      t.style.opacity=.25+.75*lp;
    });
    const gap=8*(1-ease(Math.max(0,(p-.85)/.15)));
    tilesEl.style.setProperty("--gap",gap+"px"); tilesEl.style.setProperty("--rad",(2+gap)+"px");
    const pc=Math.round(p*100); pctEl.textContent=pc+"%"; bar.style.width=pc+"%";
    flash.classList.toggle("on",p>=.999); tilesEl.parentElement.classList.toggle("done",p>=.999);
  }
  let ticking=false;
  addEventListener("scroll",()=>{ if(!ticking){ ticking=true; requestAnimationFrame(()=>{ dockUpdate(); ticking=false; }); } },{passive:true});
  addEventListener("resize",dockUpdate); dockUpdate();

  // reveal + gauges
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} }),{threshold:.15});
  document.querySelectorAll(".entry,.tx,.bento figure,.gauge,.steps li,.boarding-pass").forEach(el=>{ el.classList.add("reveal"); io.observe(el); });
  const gio=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.querySelectorAll(".g-fg").forEach(c=>{ c.style.strokeDashoffset=314.16*(1-parseFloat(c.dataset.fill)); }); gio.unobserve(e.target);} }),{threshold:.3});
  document.querySelectorAll(".gauge").forEach(g=>gio.observe(g));

  // lightbox
  const figs=[...document.querySelectorAll("#bento figure")], lb=document.getElementById("lightbox"), lbImg=lb.querySelector("img"), lbCap=lb.querySelector("figcaption");
  let cur=0;
  function open(i){ cur=(i+figs.length)%figs.length; const im=figs[cur].querySelector("img"); lbImg.src=im.src; lbImg.alt=im.alt; lbCap.textContent=figs[cur].querySelector("figcaption").textContent; lb.classList.add("on"); document.body.style.overflow="hidden"; }
  function close(){ lb.classList.remove("on"); document.body.style.overflow=""; }
  figs.forEach((f,i)=>f.addEventListener("click",()=>open(i)));
  lb.querySelector(".lb-x").addEventListener("click",close);
  lb.querySelector(".lb-p").addEventListener("click",e=>{e.stopPropagation();open(cur-1);});
  lb.querySelector(".lb-n").addEventListener("click",e=>{e.stopPropagation();open(cur+1);});
  lb.addEventListener("click",e=>{ if(e.target===lb) close(); });
  addEventListener("keydown",e=>{ if(!lb.classList.contains("on")) return; if(e.key==="Escape") close(); if(e.key==="ArrowLeft") open(cur-1); if(e.key==="ArrowRight") open(cur+1); });
})();
