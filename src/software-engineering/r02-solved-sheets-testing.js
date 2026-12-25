/* Software Engineering · Solved sheets: Architecture and Design Patterns sheet, Sheet 4 (testing techniques), testing section examples.
   Source: "architecture & design Patterns sheet.pdf", "Sheet 4.pdf", "Software Testing Unit Testing Section.pdf". The sheets come without answers: the solutions are ours. */
const EX=o=>typeof o==="string"?o.replace(/\[\[(.+?)\]\]/g,'<span class="en">$1</span>'):Array.isArray(o)?o.map(EX):o&&typeof o==="object"?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,EX(v)])):o;
const FG=(s,c)=>`<figure class="fig">${s}<figcaption>${c}</figcaption></figure>`;
const IG=(s,c)=>FG(`<img ${s} alt="${c.replace(/<[^>]+>|\[\[|\]\]|"/g,"")}">`,c);
const TB=(h,r)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${r.map(q=>`<tr>${q.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
/* small UML drawing helpers (inline SVG, theme-aware) */
let umN=0;
const UMH='font-size="11" stroke="var(--surface)" stroke-width="3.5" paint-order="stroke"';
const umE=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const umS=(w,h,label,f)=>{const k="um"+(++umN),q=`url(#${k}a)`,o=`url(#${k}o)`,t=`url(#${k}t)`;return `<div style="overflow-x:auto"><svg viewBox="0 0 ${w} ${h}" width="${w}" style="min-width:${Math.min(w,600)}px;max-width:100%;height:auto" role="img" aria-label="${umE(label)}" direction="ltr"><defs><marker id="${k}a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="currentColor"/></marker><marker id="${k}o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0 9 5 0 10" fill="none" stroke="currentColor" stroke-width="1.5"/></marker><marker id="${k}t" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M1 1 11 6 1 11z" fill="var(--surface)" stroke="currentColor"/></marker></defs><g font-family="system-ui" font-size="12" fill="currentColor" stroke-width="1.3">${f(q,o,t)}</g></svg></div>`};
const umT=(x,y,s,a,e)=>`<text x="${x}" y="${y}" text-anchor="${a||"middle"}" ${e||""}>${umE(s)}</text>`;
/* class diagram: boxes [id,x,y,w,name,[attrs],[ops]], links [a,b,multA,multB,label,type] (type: t=generalization to b, d=aggregation at a, c=composition at a) */
const UMC=(w,h,label,bs,ls)=>umS(w,h,label,(q,o,t)=>{const B={};let s="";
 bs.forEach(([id,x,y,W,n,A=[],O=[]])=>{const hh=26+A.length*16+(A.length?8:0)+O.length*16+(O.length?8:0);B[id]={x,y,w:W,h:hh};});
 ls.forEach(([a,b,ma,mb,lab,ty])=>{const p=B[a],r=B[b];const ox1=Math.max(p.x,r.x),ox2=Math.min(p.x+p.w,r.x+r.w),oy1=Math.max(p.y,r.y),oy2=Math.min(p.y+p.h,r.y+r.h);let x1,y1,x2,y2,v;
  if(ox2-ox1>12){v=1;x1=x2=(ox1+ox2)/2;if(p.y<r.y){y1=p.y+p.h;y2=r.y}else{y1=p.y;y2=r.y+r.h}}else{v=0;const m=oy2>oy1?(oy1+oy2)/2:null;y1=m??p.y+p.h/2;y2=m??r.y+r.h/2;if(p.x<r.x){x1=p.x+p.w;x2=r.x}else{x1=p.x;x2=r.x+r.w}}
  const dx=Math.sign(x2-x1),dy=Math.sign(y2-y1);let X1=x1,Y1=y1;
  if(ty==="d"||ty==="c"){const l=16;s+=v?`<path d="M${x1} ${y1}l6 ${dy*l/2}l-6 ${dy*l/2}l-6 ${-dy*l/2}z" fill="${ty==="c"?"currentColor":"none"}" stroke="currentColor"/>`:`<path d="M${x1} ${y1}l${dx*l/2} 6l${dx*l/2} -6l${-dx*l/2} -6z" fill="${ty==="c"?"currentColor":"none"}" stroke="currentColor"/>`;if(v)Y1+=dy*l;else X1+=dx*l;}
  s+=`<path d="M${X1} ${Y1}L${x2} ${y2}" stroke="currentColor" fill="none" ${ty==="t"||ty==="r"?`marker-end="${t}"`:""} ${ty==="r"?'stroke-dasharray="5 4"':""}/>`;
  const g=(ty==="d"||ty==="c")?18:0;
  if(v){if(ma)s+=umT(x1+8,y1+dy*(12+g)+4,ma,"start");if(mb)s+=umT(x2+8,y2-dy*10+4,mb,"start");if(lab)s+=umT(x1-8,(y1+y2)/2+4,lab,"end",'font-style="italic"');}
  else{if(ma)s+=umT(x1+dx*(8+g),y1-6,ma,dx>0?"start":"end");if(mb)s+=umT(x2-dx*8,y2-6,mb,dx>0?"end":"start");if(lab)s+=umT((x1+x2)/2,(y1+y2)/2+16,lab,"middle",'font-style="italic"');}});
 bs.forEach(([id,x,y,W,n,A=[],O=[]])=>{const b=B[id];s+=`<rect x="${x}" y="${y}" width="${W}" height="${b.h}" rx="3" fill="var(--surface)" stroke="var(--accent)"/><rect x="${x}" y="${y}" width="${W}" height="26" rx="3" fill="var(--accent-soft)" stroke="var(--accent)"/>`+umT(x+W/2,y+17,n,"middle",'font-weight="700"'+(/^\{abstract\}|abstract/.test(n)?' font-style="italic"':""));let yy=y+26;
  if(A.length){A.forEach((l,i)=>s+=umT(x+7,yy+17+i*16,l,"start",'font-size="11"'));yy+=A.length*16+8;}
  if(O.length){s+=`<path d="M${x} ${yy}h${W}" stroke="var(--accent)"/>`;O.forEach((l,i)=>s+=umT(x+7,yy+17+i*16,l,"start",'font-size="11"'));}});
 return s;});
/* sequence: parts ["*Actor",":Obj"], msgs [from,to,text,kind] kind: "" call, "r" return, "n" create; ["alt",text],["else",text],["end"] */
const UMQ=(w,label,ps,ms)=>{const n=ps.length,cw=w/n,cx=i=>cw*i+cw/2,top=46,rh=31;let y=top+22,s2="",f0={},f1={},born={},st=[];
 const H=top+40+ms.length*rh+14;return umS(w,H,label,(q,o)=>{
  ms.forEach(m=>{const[a,b,tx,k]=m;
   if(a==="alt"||a==="loop"){st.push(y-14);s2+=`<rect x="6" y="${y-14}" width="38" height="17" fill="var(--accent-soft)" stroke="var(--accent)"/>`+umT(25,y-1,a,"middle",'font-weight="700" font-size="11"')+umT(50,y-1,b,"start",UMH);y+=rh;return;}
   if(a==="else"){s2+=`<path d="M6 ${y-14}H${w-6}" stroke="var(--accent)" stroke-dasharray="5 4"/>`+umT(12,y,b,"start",UMH);y+=rh;return;}
   if(a==="end"){const y0=st.pop();s2+=`<rect x="6" y="${y0}" width="${w-12}" height="${y-12-y0}" fill="none" stroke="var(--accent)"/>`;y+=10;return;}
   if(k==="n"){born[b]=y;}
   [a,b].forEach(i=>{if(f0[i]===undefined)f0[i]=y;f1[i]=y+4;});
   if(a===b){const x=cx(a)+5;s2+=`<path d="M${x} ${y-4}h26v13h-24" fill="none" stroke="currentColor" marker-end="${q}"/>`+(a===n-1?umT(x-14,y+6,tx,"end",UMH):umT(x+32,y+6,tx,"start",UMH));f1[a]=y+12;}
   else{const d=b>a?1:-1,x1=cx(a)+d*5,x2=k==="n"?cx(b)-d*(cw/2-8):cx(b)-d*6;s2+=`<path d="M${x1} ${y}H${x2}" fill="none" stroke="currentColor" ${k?'stroke-dasharray="5 4"':""} marker-end="${k?o:q}"/>`+umT((x1+x2)/2,y-6,tx,"middle",UMH);}
   y+=rh;});
  let s="";ps.forEach((p,i)=>{const act=p[0]==="*",nm=act?p.slice(1):p,y0=born[i]?born[i]-13:14,x=cx(i);
   if(act)s+=`<circle cx="${x}" cy="8" r="5" fill="none" stroke="currentColor"/><path d="M${x} 13v11M${x-8} 17h16M${x-6} 32l6-8 6 8" fill="none" stroke="currentColor"/>`+umT(x,44,nm,"middle",'font-weight="600"');
   else s+=`<rect x="${x-cw/2+8}" y="${y0}" width="${cw-16}" height="26" fill="var(--accent-soft)" stroke="var(--accent)"/>`+umT(x,y0+17,nm,"middle",'text-decoration="underline" font-size="11.5"');
   const b0=act?48:y0+26;s+=`<path d="M${x} ${b0}V${H-4}" stroke="currentColor" stroke-dasharray="4 4" opacity=".6"/>`;
   if(f0[i]!==undefined){const a0=Math.max(f0[i]-4,b0+2);s+=`<rect x="${x-5}" y="${a0}" width="10" height="${Math.max(8,f1[i]-a0+4)}" fill="var(--surface)" stroke="var(--accent)"/>`;}});
  return s+s2;});};
/* communication: nodes [id,x,y,w,text], links [a,b,[lines],tx,ty,anchor,rev] with a direction arrow in each line text */
const UMM=(w,h,label,ns,ls)=>umS(w,h,label,q=>{const N={};ns.forEach(n=>N[n[0]]=n);let s="";ls.forEach(([a,b,L,x,y,an])=>{const p=N[a],r=N[b];if(a===b){s+=`<path d="M${p[1]+p[3]-26} ${p[2]}v-16h18v16" fill="none" stroke="currentColor"/>`;}else s+=`<path d="M${p[1]+p[3]/2} ${p[2]+15}L${r[1]+r[3]/2} ${r[2]+15}" stroke="currentColor"/>`;L.forEach((l,i)=>s+=umT(x,y+i*15,l,an||"middle",'font-size="11.5"'));});ns.forEach(([id,x,y,W,t])=>{const act=t[0]==="*";s+=`<rect x="${x}" y="${y}" width="${W}" height="30" rx="${act?15:2}" fill="${act?"var(--surface)":"var(--accent-soft)"}" stroke="var(--accent)"/>`+(act?"":`<rect x="${x}" y="${y}" width="${W}" height="30" fill="none" stroke="none"/>`)+umT(x+W/2,y+19,act?t.slice(1):t,"middle",act?'font-weight="600"':'text-decoration="underline"')});return s;});
/* use cases: actors [name,x,y], ovals [id,x,y,w,text], links [actorIndex,id], deps [a,b,"include"|"extend"], frame [x,y,w,h,title] */
const UMU=(w,h,label,fr,as,os,ls,ds)=>umS(w,h,label,(q,o)=>{const O={};os.forEach(v=>O[v[0]]=v);let s=`<rect x="${fr[0]}" y="${fr[1]}" width="${fr[2]}" height="${fr[3]}" fill="none" stroke="var(--accent)"/>`+umT(fr[0]+fr[2]/2,fr[1]+16,fr[4],"middle",'font-weight="700"');
 ls.forEach(([i,id])=>{const a=as[i],v=O[id],r=a[1]<v[1];s+=`<path d="M${a[1]+(r?14:-14)} ${a[2]+16}L${r?v[1]-v[3]/2:v[1]+v[3]/2} ${v[2]}" stroke="currentColor" opacity=".75"/>`;});
 (ds||[]).forEach(([a,b,k])=>{const p=O[a],r=O[b];let x1=p[1],y1=p[2],x2=r[1],y2=r[2];if(Math.abs(x1-x2)<20){const d=Math.sign(y2-y1);y1+=d*15;y2-=d*15;}else{const d=Math.sign(x2-x1);x1+=d*p[3]/2;x2-=d*r[3]/2;}s+=`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="currentColor" stroke-dasharray="5 4" fill="none" marker-end="${o}"/>`+umT((x1+x2)/2+(Math.abs(x1-x2)<20?6:0),(y1+y2)/2+(Math.abs(x1-x2)<20?4:-5),"«"+k+"»",Math.abs(x1-x2)<20?"start":"middle",'font-size="10.5"');});
 os.forEach(([id,x,y,W,t])=>s+=`<ellipse cx="${x}" cy="${y}" rx="${W/2}" ry="15" fill="var(--accent-soft)" stroke="var(--accent)"/>`+umT(x,y+4,t,"middle",'font-size="11"'));
 as.forEach(([n,x,y])=>s+=`<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="currentColor"/><path d="M${x} ${y+6}v14M${x-9} ${y+11}h18M${x-7} ${y+30}l7-10 7 10" fill="none" stroke="currentColor"/>`+umT(x,y+44,n,"middle",'font-size="11.5" font-weight="600"'));return s;});
/* activity: nodes [id,type,x,y,w,text] type s=start e=end a=action d=decision; edges [[points...],label,lx,ly] or ["a","b",label] straight */
const UMA=(w,h,label,ns,es)=>umS(w,h,label,q=>{const N={};ns.forEach(n=>N[n[0]]=n);const hh=n=>({s:7,e:9,a:15,d:16})[n[1]],hw=n=>({s:7,e:9,a:n[4]/2,d:n[4]/2})[n[1]];let s="";
 es.forEach(e=>{if(Array.isArray(e[0])){s+=`<path d="M${e[0].map(p=>p.join(" ")).join("L")}" fill="none" stroke="currentColor" marker-end="${q}"/>`;if(e[1])s+=umT(e[2],e[3],e[1],"start",'font-size="11"');return;}
  const a=N[e[0]],b=N[e[1]];let x1=a[2],y1=a[3],x2=b[2],y2=b[3],v=Math.abs(x1-x2)<4;if(v){const d=Math.sign(y2-y1);y1+=d*hh(a);y2-=d*hh(b);}else if(Math.abs(y1-y2)<4){const d=Math.sign(x2-x1);x1+=d*hw(a);x2-=d*hw(b);}
  s+=`<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="currentColor" marker-end="${q}"/>`;if(e[2])s+=v?umT(x1+7,(y1+y2)/2+4,e[2],"start",'font-size="11"'):umT((x1+x2)/2,y1-6,e[2],"middle",'font-size="11"');});
 ns.forEach(([id,t,x,y,W,tx])=>{if(t==="s")s+=`<circle cx="${x}" cy="${y}" r="7" fill="currentColor"/>`;else if(t==="e")s+=`<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="currentColor"/><circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>`;else if(t==="a")s+=`<rect x="${x-W/2}" y="${y-15}" width="${W}" height="30" rx="13" fill="var(--accent-soft)" stroke="var(--accent)"/>`+umT(x,y+4,tx,"middle",'font-size="11.5"');else s+=`<path d="M${x-W/2} ${y}L${x} ${y-16}L${x+W/2} ${y}L${x} ${y+16}z" fill="var(--surface)" stroke="var(--accent)"/>`+umT(x,y+4,tx||"","middle",'font-size="11"');});return s;});
/* boxes and arrows: boxes [id,x,y,w,text,h?], arrows [a,b,label,kind,dx,dy] kind: "" one-way, "2" two-way, "r" dashed */
const UMB=(w,h,label,bs,as)=>umS(w,h,label,q=>{const B={};bs.forEach(b=>B[b[0]]=[b[1],b[2],b[3],b[5]||34]);let s="";
 const edge=(b,tx,ty)=>{const cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,dx=tx-cx,dy=ty-cy,k=Math.min(dx?(b[2]/2+2)/Math.abs(dx):1e9,dy?(b[3]/2+2)/Math.abs(dy):1e9);return[cx+dx*k,cy+dy*k];};
 as.forEach(([a,b,l,k,ox,oy])=>{const p=B[a],r=B[b],[x1,y1]=edge(p,r[0]+r[2]/2,r[1]+r[3]/2),[x2,y2]=edge(r,p[0]+p[2]/2,p[1]+p[3]/2);s+=`<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="currentColor" ${k==="r"?'stroke-dasharray="5 4"':""} marker-end="${q}" ${k==="2"?`marker-start="${q}"`:""}/>`;if(l)s+=umT((x1+x2)/2+(ox||0),(y1+y2)/2+(oy===undefined?-6:oy),l,"middle",UMH);});
 bs.forEach(([id,x,y,W,t,H=34])=>s+=`<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="6" fill="var(--accent-soft)" stroke="var(--accent)"/>`+t.split("|").map((l,i,a)=>umT(x+W/2,y+H/2+4+(i-(a.length-1)/2)*15,l,"middle",i?'font-size="11"':'font-weight="600"')).join(""));return s;});
const CSV=(l,a,b,c,srv,db)=>UMB(560,150,l,[["a",10,8,130,a],["b",10,58,130,b],["c",10,108,130,c],["s",245,50,140,srv,50],["d",450,50,100,db,50]],[["a","s"],["b","s","request",""],["c","s"],["s","d","","2"]]);
const PSB=(l,p,e,s1,s2,s3)=>UMB(560,150,l,[["p",10,50,130,p,50],["b",225,50,130,e,50],["a",420,8,130,s1],["c",420,58,130,s2],["d",420,108,130,s3]],[["p","b","publish"],["b","a","","r"],["b","c","notify","r"],["b","d","","r"]]);
const REP=(l,a,b,c,d)=>UMB(560,150,l,[["r",210,90,140,d,52],["a",10,8,150,a],["b",205,8,150,b],["c",400,8,150,c]],[["a","r","read / update","2",-50,2],["b","r","","2"],["c","r","read / update","2",50,2]]);
const MVS=(l,m,v,c)=>UMB(560,170,l,[["c",10,60,150,"Controller|"+c,44],["m",395,10,155,"Model|"+m,44],["v",395,115,155,"View|"+v,44]],[["c","m","1. update",""],["m","v","2. changed","r",45,4],["v","c","user event",""]]);
const P2P=(l,n)=>UMB(560,170,l,[["a",210,8,140,n+" A"],["b",400,68,140,n+" B"],["c",300,128,140,n+" C"],["d",90,128,140,n+" D"],["e",20,68,140,n+" E"]],[["a","b","","2"],["b","c","","2"],["c","d","","2"],["d","e","","2"],["e","a","","2"],["a","c","","2"],["a","d","","2"]]);
const D1=CSV("Client-server for a payment app","Phone app","Web browser","Tablet app","Payment server|login, balance, transfer","Accounts|database");
const D2=MVS("MVC for a calculator","numbers + rules","result screen","button taps");
const D3=P2P("Peer to peer network for a cryptocurrency","Node");
const D4=PSB("Publish-subscribe for video upload","Upload service|publisher","Event bus|VideoUploaded","Notifications","Thumbnails","Search index");
const D5=REP("Data-centred hospital system","Registration desk","Pharmacy","Billing office","Patient records|shared repository");
const D8=P2P("Peer to peer game update","Player");
const D10=PSB("Publish-subscribe for a doorbell","Doorbell|publisher","Event bus|BellPressed","Phone alert","Save video clip","Porch light");
const K1=UMC(420,170,"Singleton class diagram",[["s",110,20,220,"Configuration",["- instance : Configuration {static}","- settings : Map"],["- Configuration()","+ getInstance() {static}","+ get(key) : String"]]],[]);
const K2=UMC(640,250,"Delegation class diagram for Car and Engine",[["c",10,30,170,"Car",["- engine : Engine"],["+ start()","+ setEngine(e : Engine)"]],["e",300,30,170,"«interface» Engine",[],["+ start()"]],["p",200,165,120,"PetrolEngine",[],["+ start()"]],["l",335,165,120,"ElectricEngine",[],["+ start()"]],["h",470,165,120,"HybridEngine",[],["+ start()"]]],[["c","e","1","1","delegates","d"],["l","e","","","","r"]]).replace("</g></svg>",'<path d="M260 165V128H395M530 165V128H395" fill="none" stroke="currentColor" stroke-dasharray="5 4"/></g></svg>');
const K3=UMC(640,290,"Observer class diagram for a news agency",[["s",10,20,215,"«abstract» Subject",["- observers : List<Observer>"],["+ attach(o : Observer)","+ detach(o : Observer)","+ notifyObservers()"]],["o",390,20,190,"«interface» Observer",[],["+ update(news)"]],["n",25,195,185,"NewsAgency",["- news : String"],["+ setNews(n)"]],["a",290,195,105,"Newspaper",[],["+ update(n)"]],["b",410,195,105,"Website",[],["+ update(n)"]],["c",530,195,105,"MobileApp",[],["+ update(n)"]]],[["s","o","1","*","notifies"],["n","s","","","","t"],["b","o","","","","r"]]).replace("</g></svg>",'<path d="M342 195V145H462M582 195V145H462" fill="none" stroke="currentColor" stroke-dasharray="5 4"/></g></svg>');
const ATM=UMB(640,300,"ATM state transition diagram",[["w",10,20,130,"Waiting for card"],["t1",10,130,130,"1st attempt"],["t2",180,130,130,"2nd attempt"],["t3",350,130,130,"3rd attempt"],["k",520,130,110,"Card kept"],["a",180,240,130,"Access account"]],[["w","t1","insert card","",44,4],["t1","t2","wrong"],["t2","t3","wrong"],["t3","k","wrong"],["t1","a","correct","",-22,8],["t2","a","correct","",30,4],["t3","a","correct","",34,10]]).replace("</g></svg>",'<circle cx="190" cy="37" r="7" fill="currentColor"/><path d="M183 37H144" stroke="currentColor" fill="none"/><path d="M144 37l9-5v10z" fill="currentColor"/></g></svg>');
const CA=`<pre><code>a: IF (A &gt; 10 AND B == 5) THEN
b:    X = X + A;
c: ENDIF
d: IF (A == 12 OR X &gt; 50) THEN
e:    X = X * 2;
f: ENDIF</code></pre>`;
const CB2=`<pre><code>a: IF (P &lt; 0 OR Q &gt; 100) THEN
b:    R = 0;
c: ENDIF
d: IF (R &gt; 20 AND P != 7) THEN
e:    R = R - 5;
f: ENDIF</code></pre>`;
const SG=`<pre><code>public class Configuration {
  private static Configuration instance;
  private Configuration() { }          // no new from outside
  public static Configuration getInstance() {
    if (instance == null) instance = new Configuration();
    return instance;
  }
}</code></pre>`;
const DG=`<pre><code>class Car {
  private Engine engine;
  void setEngine(Engine e) { engine = e; }
  void start() { engine.start(); }     // forwards the work
}</code></pre>`;
const OB=`<pre><code>void setNews(String n) { news = n; notifyObservers(); }
void notifyObservers() {
  for (Observer o : observers) o.update(news);
}</code></pre>`;
const LQ=r=>r.map(x=>x.map(c=>`<span dir="ltr" style="unicode-bidi:isolate">${c}</span>`));
const E1=LQ([["482913","Accepted","Valid: digits, length 6, no space"],["12A456","Rejected","Contains a letter"],["12#456","Rejected","Contains a special character"],["12345","Rejected","Shorter than 6"],["1234567","Rejected","Longer than 6"],["123 56","Rejected","Contains a space"]]);
const E2=LQ([["ABCDE","Accepted","Valid: A–Z, length 5, no space"],["ABcDE","Rejected","Contains a lowercase letter"],["AB3DE","Rejected","Contains a digit"],["AB#DE","Rejected","Contains a special character"],["ABCD","Rejected","Shorter than 5"],["ABCDEF","Rejected","Longer than 5"],["AB DE","Rejected","Contains a space"]]);
const BV=LQ([["min − 1","−1","Invalid","1","Invalid"],["min","0","Valid","2","Valid"],["min + 1","1","Valid","3","Valid"],["max − 1","99","Valid","7","Valid"],["max","100","Valid","8","Valid"],["max + 1","101","Invalid","9","Invalid"]]);
const ST1=LQ([["12","5","0","IF1 true → X = 12; A = 12 → IF2 true → X = 24. Lines a b c d e f"]]);
const BR1=LQ([["12","5","0","T","T"],["1","0","0","F","F"]]);
const ST2=LQ([["−1","0","30","IF1 true → R = 0, so IF2 false. Covers b"],["1","0","30","IF1 false; 30 > 20 and P ≠ 7 → R = 25. Covers e"]]);
const BR2=LQ([["−1","0","30","T","F"],["1","0","30","F","T"]]);
const CO1=LQ([["12","0","60","T","F","T","T"],["5","5","0","F","T","F","F"]]);
const PT1=LQ([["12","5","0","T","T","a b c d e f"],["11","5","0","T","F","a b c d f"],["12","0","0","F","T","a c d e f"],["1","0","0","F","F","a c d f"]]);
const DT=[["Employed?","T","T","T","T","F","F","F","F"],["Salary ≥ 10,000?","T","T","F","F","T","T","F","F"],["Guarantor?","T","F","T","F","T","F","T","F"],["<b>Approve?</b>","<b>Y</b>","<b>Y</b>","<b>Y</b>","N","N","N","N","N"]];
const DC=[["Employed?","T","T","T","F"],["Salary ≥ 10,000?","T","F","F","–"],["Guarantor?","–","T","F","–"],["<b>Approve?</b>","<b>Y</b>","<b>Y</b>","N","N"]];
const DTC=LQ([["Yes","15,000","No","Approved"],["Yes","6,000","Yes","Approved"],["Yes","6,000","No","Rejected"],["No","20,000","Yes","Rejected"]]);
const AT=LQ([["insert, correct","Waiting → 1st → Access","Account opens"],["insert, wrong, correct","Waiting → 1st → 2nd → Access","Account opens"],["insert, wrong, wrong, correct","Waiting → 1st → 2nd → 3rd → Access","Account opens"],["insert, wrong, wrong, wrong","Waiting → 1st → 2nd → 3rd → Card kept","ATM keeps the card"]]);
const UC=LQ([["Main","Customer A, correct PIN, 500","500 EGP, receipt, card returned"],["3a","Customer A, 120","\"Amount must be a multiple of 50\""],["4a","Customer A (balance 3,000), 3,500","\"Insufficient balance\""],["4b","Customer B (9,000 withdrawn), 1,500","\"Daily limit exceeded\""]]);
const EG=LQ([["30/02/2005","A date that does not exist","Rejected: invalid date"],["(empty)","Required field","Rejected: date is required"],["01/01/2035","A future date","Rejected"],["2005-13-40 / abc","Wrong format or letters","Rejected: use dd/mm/yyyy"],["birthday 16 is tomorrow","Age boundary","Rejected: under 16"]]);
const TBT=(h,r)=>`<div dir="ltr">${TB(h,r)}</div>`;

const AR=[
{id:"p1",title:"شيت المعمارية · A1 لـ A5",
 idea:"دوّر على الجملة المفتاح: [[one secure central place]] ولا [[directly with each other]] ولا [[notify]] ولا [[same database]].",
 body:`<h3>1. [[PayPal]] → [[Client-Server]]</h3><p>المفتاح: [[one secure central place]]. كل المعاملات بيتأكد منها سيرفر واحد.</p>`+FG(D1,"[[Clients]] بتطلب والسيرفر بيرد")+`<h3>2. [[Calculator]] → [[MVC]]</h3><p>المفتاح: فصل <strong>الحساب، الشاشة، الأزرار</strong> جوه نفس التطبيق.</p>`+FG(D2,"تلات مسؤوليات")+`<h3>3. [[Bitcoin]] → [[Peer-to-Peer]]</h3><p>المفتاح: [[no central server]] و[[directly with each other]].</p>`+FG(D3,"كل [[node]] عميل وسيرفر")+`<h3>4. [[YouTube upload]] → [[Publish-Subscribe]]</h3><p>المفتاح: حدث واحد، ردود فعل مستقلة، وممكن نزود.</p>`+FG(D4,"[[Publisher]] مش عارف مين بيسمع")+`<h3>5. [[Hospital]] → [[Data-Centred (Repository)]]</h3><p>المفتاح: [[all read and update the same database]].</p>`+FG(D5,"الأقسام بتتقابل في الداتا بس"),
 example:"المستشفى: الصيدلية مش بتكلم الحسابات، الاتنين بيبصوا في نفس الملف.",
 mistake:"تختار [[Client-Server]] لكل حاجة فيها سيرفر. اسأل: إيه المشكلة اللي السيناريو بيركز عليها؟",
 linkback:"الأنماط من Lecture 8.",
 q:{text:"\"Each action must work independently, and new ones may be added later\" بتشاور على:",opts:["MVC","Publish-Subscribe","Client-Server","Peer-to-Peer"],correct:1,why:"إضافة [[subscriber]] من غير تعديل الـ [[publisher]]."}},
{id:"p2",title:"شيت المعمارية · A6 لـ A10",
 idea:"نفس الخمسة، بترتيب تاني.",
 body:TB(["السيناريو","الإجابة","المفتاح"],[["6. [[Coursera]]","[[Client-Server]]","[[kept and protected in one central place]]"],["7. [[Supermarket]]","[[Data-Centred]]","[[all read and update the same product and stock database]]"],["8. [[Game update]]","[[Peer-to-Peer]]","[[download parts from each other while sharing]]"],["9. [[Spotify player]]","[[MVC]]","[[kept in separate parts of the code]]"],["10. [[Ring doorbell]]","[[Publish-Subscribe]]","[[each action independent, new ones may be added]]"]])+FG(D8,"8: اللاعبين بيبدلوا أجزاء التحديث")+FG(D10,"10: ضغطة الجرس = حدث واحد")+`<p>رسومات 6 و7 و9 نفس شكل 1 و5 و2 بأسماء جديدة.</p><h3>درّب نفسك</h3><div class="drill" data-drill="arch"></div>`,
 example:"6 و7 شبه بعض. في 7 التركيز على <strong>أنظمة</strong> كتير حوالين داتا واحدة. في 6 التركيز على <strong>مستخدمين</strong> بيطلبوا خدمة.",
 mistake:"تجاوب [[Spotify]] بـ [[Client-Server]] عشان بيشغل من النت. السؤال عن <strong>فصل الكود</strong> جوه التطبيق.",
 linkback:"[[p1]] فيه الرسومات الأصلية.",
 q:{text:"الفرق اللي يخلي السوبر ماركت Data-Centred مش Pub-Sub:",opts:["مفيش سيرفر","كل البرامج بتقرا وتكتب في مخزن مشترك واحد","فيه أحداث كتير","فيه view"],correct:1,why:"المشاركة بتتم عن طريق [[repository]]."}},
{id:"p3",title:"شيت الأنماط · B1 لـ B3: Singleton",
 idea:"[[Exactly one object, reachable from anywhere]] = [[Singleton]].",
 body:`<p><strong>[[Intent]]</strong>: يضمن [[instance]] واحد بس ونقطة وصول عامة ليه.</p>`+FG(K1,"السؤال 2: [[Configuration]]")+SG+`<h3>المكونات</h3><ul><li>[[− static instance]]</li><li>[[− constructor]]</li><li>[[+ static getInstance()]]</li></ul>`+TB(["السؤال","الكلاس","ليه"],[["1","أي [[class]]","[[no outside code may use new]] = [[private constructor]]"],["2","[[Configuration]]","كل الـ [[modules]] تشوف نفس القيم"],["3","[[Logger]]","ملف واحد، فـ [[object]] واحد بيكتب"]]),
 example:"رئيس الجامعة: واحد بس، والكل يوصله من نفس المكتب.",
 mistake:"تنسى [[static]] على [[getInstance()]]. من غيرها محتاج [[object]] عشان تجيب الـ [[object]].",
 linkback:"[[Singleton]] من Lecture 9.",
 q:{text:"إيه اللي بيمنع الكود الخارجي من new؟",opts:["static instance","private constructor","public getInstance","final"],correct:1,why:"[[new]] محتاج [[constructor]] مرئي."}},
{id:"p4",title:"شيت الأنماط · B4 لـ B6: Delegation",
 idea:"محتاج شغل [[class]] تانية وهي مش [[is-a]]؟ خد [[object]] منها وابعتله الطلب.",
 body:`<p><strong>[[Intent]]</strong>: إعادة استخدام سلوك [[object]] تاني من غير وراثة.</p>`+FG(K2,"السؤال 4: المحرك بيتغير وقت التشغيل")+DG+TB(["السؤال","[[Delegator]]","[[Delegate]]","الملاحظة"],[["4","[[Car]]","[[Engine]]","[[interface]] عشان تبدله في الـ [[runtime]]"],["5","[[Document]]","[[Saver: PdfSaver, WordSaver, TextSaver]]","العميل يكلم [[Document]] بس"],["6","[[Manager]]","[[Worker]]","[[Manager is not a kind of Worker]]"]]),
 example:"المدير بيقول \"حاضر\" للعميل ويبعت الورق للموظف. الشغل بيعمله التاني.",
 mistake:"[[Manager extends Worker]] عشان تاخد كام [[method]]. هتورث كل حاجة، حتى اللي مش ليك.",
 linkback:"[[Delegation]] من Lecture 9.",
 q:{text:"ليه Engine تبقى interface؟",opts:["أسرع","Car تعتمد على نوع عام، فتبدل بترول بكهربا وقت التشغيل","عشان Singleton","UML بيلزم"],correct:1,why:"[[setEngine()]] تقبل أي تنفيذ."}},
{id:"p5",title:"شيت الأنماط · B7 لـ B10: Observer",
 idea:"واحد بيتغير وكتير لازم يعرفوا، ويقدروا يدخلوا ويخرجوا = [[Observer]].",
 body:`<p><strong>[[Intent]]</strong>: علاقة [[one-to-many]]: لما الـ [[subject]] يتغير كل الـ [[observers]] تتبلغ أوتوماتيك.</p>`+FG(K3,"السؤال 7")+OB+TB(["السؤال","[[Subject]]","[[Observers]]","المفتاح"],[["7","[[NewsAgency]]","[[Newspaper, Website, MobileApp]]","[[join or leave at any time]] = [[attach / detach]]"],["8","[[Student]]","[[Transcript, EmailNotifier, Dashboard]]","[[without knowing concrete types]]"],["9","[[Thermostat]]","[[AC, Fan, Display]]","بدل [[polling]]"],["10","[[AuctionItem]]","[[Bidder]]","[[withdraw]] = [[detach]]"]]),
 example:"جروب واتساب: اللي بيبعت مش محتاج يعرف مين موجود.",
 mistake:"[[Student]] عندها [[fields]] من نوع [[EmailNotifier]] و[[Dashboard]]. لازم [[List&lt;Observer&gt;]] بس.",
 linkback:"[[Observer]] من Lecture 9، وشبه [[Pub-Sub]] في p1 بس على مستوى الكود.",
 q:{text:"في السؤال 9 الـ observers كانت بتسأل في loop. ده اسمه:",opts:["Notification","Polling","Delegation","Attach"],correct:1,why:"[[Observer]] بيقلبها: الـ [[subject]] هو اللي بيبلغ."}},
{id:"p6",title:"Sheet 4 · Q1: Equivalence Partitioning",
 idea:"حالة صح واحدة، وكل حالة غلط بتكسر <strong>قاعدة واحدة بس</strong>.",
 body:`<h3>(A) [[PIN]]: أرقام، 6 بالظبط، من غير مسافات</h3>`+TBT(["Input","Expected","Equivalence class"],E1)+`<h3>(B) [[Product code]]: A–Z، 5 بالظبط، من غير مسافات</h3>`+TBT(["Input","Expected","Equivalence class"],E2)+`<p>لاحظ [[123 56]]: طولها 6 بالمسافة، فالغلطة الوحيدة هي المسافة.</p><h3>من السكشن: [[Student ID]] = حرف S + أرقام، الطول 8</h3>`+TBT(["Input","Expected","Rule broken"],LQ([["S1234567","Accepted","none"],["S123456","Rejected","too short"],["S12345678","Rejected","too long"],["X1234567","Rejected","does not start with S"],["S12A4567","Rejected","letter among the digits"],["S123 567","Rejected","contains a space"]])),
 example:"لو كسرت قاعدتين واترفض، مش هتعرف أنهي قاعدة اشتغلت.",
 mistake:"[[12a]] كحالة \"فيها حرف\": دي كمان قصيرة.",
 linkback:"Lecture 11: [[Equivalence Partitioning]].",
 q:{text:"أنهي input يختبر \"فيه حرف small\" بس في كود المنتج؟",opts:["abc","ABcDE","ab de","ABCDe1"],correct:1,why:"طوله 5 ومن غير مسافة، والغلطة واحدة."}},
{id:"p7",title:"Sheet 4 · Q2: Boundary Value Analysis",
 idea:"الشيت والسكشن بيستخدموا <strong>ست قيم</strong>: [[min−1, min, min+1, max−1, max, max+1]].",
 body:TBT(["Value","(A) Score 0–100","Expected","(B) Guests 2–8","Expected"],BV)+`<h3>من السكشن: تحويل من 100 لـ 50,000</h3><p>[[99, 100, 101, 49,999, 50,000, 50,001]].</p><p>سلايدات المحاضرة في مثالها استخدمت <strong>أربع</strong> بس (من غير [[min+1]] و[[max−1]]). في الامتحان امشي مع المطلوب في السؤال، ولو مش محدد اكتب الستة: بيغطوا الأربعة.</p>`,
 example:"المبرمج بيغلط بين [[>]] و[[>=]]. الغلطة دي بتبان عند الحد بس.",
 mistake:"تختبر 50 في النص وتقول غطيت الحدود.",
 linkback:"Lecture 11: [[BVA]]، والقيم في النص من [[EP]].",
 q:{text:"عمر مسموح 18 لـ 60. الست قيم:",opts:["18, 60, 39, 0, 100, 61","17, 18, 19, 59, 60, 61","18, 19, 20, 58, 59, 60","17, 60"],correct:1,why:"قبل، على، وبعد كل حد."}},
{id:"p8",title:"Sheet 4 · Q3-A: Statement و Branch",
 idea:"[[Statement]]: كل سطر يتنفذ. [[Branch]]: كل [[IF]] تطلع [[true]] مرة و[[false]] مرة.",
 body:CA+`<h3>[[Statement coverage]]: اختبار واحد</h3>`+TBT(["A","B","X","Explanation"],ST1)+`<h3>[[Branch coverage]]: اتنين</h3>`+TBT(["A","B","X","IF1","IF2"],BR1)+`<p>الحل بالترتيب: خلّي الشرطين [[true]]، وبعدين الاتنين [[false]].</p>`,
 example:"[[Statement]]: زرت كل أوضة. [[Branch]]: جربت كل باب مفتوح ومقفول.",
 mistake:"تقول 100% [[statement]] تعني 100% [[branch]]. هنا اختبار واحد كفى الأولى ومكفاش التانية.",
 linkback:"Lecture 11: [[white-box]].",
 q:{text:"A=12, B=0, X=0. النتيجة:",opts:["IF1 T, IF2 T","IF1 F, IF2 T","IF1 T, IF2 F","IF1 F, IF2 F"],correct:1,why:"B مش 5، بس A == 12."}},
{id:"p9",title:"Sheet 4 · Q3-B: الفخ",
 idea:"سطر b بيخلي [[R = 0]]، فـ [[R > 20]] مستحيل بعده. يبقى <strong>اختبارين حتى للـ statement</strong>.",
 body:CB2+`<h3>[[Statement]]: 2</h3>`+TBT(["P","Q","R","Explanation"],ST2)+`<h3>[[Branch]]: نفس الاتنين</h3>`+TBT(["P","Q","R","IF1","IF2"],BR2)+`<p>مسار [[IF1 true + IF2 true]] <strong>مستحيل</strong> ([[infeasible path]])، فالمسارات الممكنة 3 مش 4.</p>`,
 example:"زي ما تفضّي محفظتك وبعدين تسأل \"معايا أكتر من 20؟\".",
 mistake:"تجاوب \"اختبار واحد\" زي (A) من غير ما تمشي على قيمة R.",
 linkback:"قارن بـ p8.",
 q:{text:"ليه P=−1, Q=0, R=500 مش بينفذ e؟",opts:["P سالب","b خلّى R = 0 قبل d","P = 7","Q صغير"],correct:1,why:"القيمة وقت الوصول لـ d هي اللي بتتحسب."}},
{id:"p10",title:"Sheet 4 · Q3-C: Condition و Path",
 idea:"[[Condition]]: كل شرط صغير T وF. [[Path]]: كل طريق كامل. قرارين = لحد 4 طرق.",
 body:CA+`<h3>[[Condition coverage]]: 2</h3>`+TBT(["A","B","X","C1 A>10","C2 B==5","C3 A==12","C4 X>50"],CO1)+`<p>في الاتنين [[IF1]] طلعت [[false]]! يعني [[condition coverage]] <strong>مضمنتش</strong> [[branch coverage]].</p><h3>[[Path coverage]]: 4</h3>`+TBT(["A","B","X","IF1","IF2","Lines"],PT1),
 example:"من السكشن: [[IF (X>0 AND Y==1) Z=Z+X; IF (X==4 OR Z>30) Z=Z−1]]. المسارات: (4,1,0) (2,1,0) (4,0,0) (−1,0,5).",
 mistake:"تحسب C4 من X الأصلية. الشيت قال: [[the value of X when line d is reached]].",
 linkback:"Lecture 11: قوة أنواع الـ [[coverage]].",
 q:{text:"3 قرارات ورا بعض من غير loops. أقصى عدد مسارات:",opts:["3","6","8","9"],correct:2,why:"2³ = 8."}},
{id:"p11",title:"Sheet 4 · Q4: Decision Table",
 idea:"3 شروط = 2³ = 8 [[rules]]. ادمج اللي الشرط فيه مش بيفرق بعلامة –.",
 body:`<p>القاعدة: [[Employed AND (Salary ≥ 10,000 OR Guarantor)]].</p><h3>(A) الجدول الكامل</h3>`+TBT(["","R1","R2","R3","R4","R5","R6","R7","R8"],DT)+`<h3>(B) بعد الدمج: 4</h3>`+TBT(["","R1+R2","R3","R4","R5–R8"],DC)+TBT(["Employed","Salary","Guarantor","Expected"],DTC)+`<p>من السكشن، [[login]]: مستخدم غلط → [[Unknown user]] مهما كانت الباسورد، فالأربعة بقوا 3.</p>`,
 example:"مش موظف؟ البنك مش هيسأل عن المرتب أصلاً.",
 mistake:"تدمج [[rules]] ناتجها مختلف. لازم نفس الـ [[action]] وفرق في شرط واحد.",
 linkback:"Lecture 11: [[Decision table]].",
 q:{text:"ليه R1 و R2 اندمجوا؟",opts:["جنب بعض","نفس الناتج والفرق في الضامن بس","الاتنين N","المرتب مختلف"],correct:1,why:"المرتب كافي، فالضامن –."}},
{id:"p12",title:"Sheet 4 · Q5: State Transition",
 idea:"كل محاولة [[state]]. 7 انتقالات بيتغطوا بـ 4 اختبارات.",
 body:FG(ATM,"[[Correct]] من أي محاولة يفتح الحساب")+TBT(["Events","States visited","Expected"],AT)+`<p>ليه 4 أقل عدد؟ في 4 انتقالات نهائية (3 [[correct]] و1 [[card kept]])، وكل اختبار بينتهي بواحد.</p><h3>من السكشن: [[Order]]</h3><p>[[Placed → Paid → Shipped → Delivered]]، والإلغاء قبل [[Shipped]] بس. 3 اختبارات صح: الطريق الكامل، إلغاء من [[Placed]]، إلغاء من [[Paid]]. وواحد غلط: إلغاء بعد [[Shipped]] → يفضل [[Shipped]].</p>`,
 example:"الموبايل بيعدّ محاولات الباسورد بنفس الطريقة.",
 mistake:"[[state]] واحدة اسمها [[Entering PIN]] وعليها [[wrong]] راجع لنفسه. كده النظام مش عارف دي المحاولة الكام.",
 linkback:"Lecture 7 p19 و Lecture 11.",
 q:{text:"كام transition في رسمة الـ ATM؟",opts:["4","6","7","8"],correct:2,why:"1 [[insert]] + 3 [[correct]] + 3 [[wrong]]."}},
{id:"p13",title:"Sheet 4 · Q6 و Q7",
 idea:"شكل المشكلة بيقولك التقنية.",
 body:`<h3>Q6</h3>`+TB(["الموقف","التقنية","المفتاح"],[["a خصم على 3 حقايق [[yes/no]]","[[Decision table]]","توليفات شروط"],["b [[Placed → Paid → Shipped]]","[[State transition]]","حالات وأحداث"],["c [[flow]] كامل مع موظفة الاستقبال","[[Use case testing]]","رحلة مستخدم"],["d مفيش [[specification]] والوقت ضيق وفيه خبير","[[Exploratory (experience-based)]]","خبرة"]])+`<h3>Q7: [[Withdraw cash]]</h3>`+TBT(["Flow","Input / situation","Expected"],UC)+`<p>في 4b: 9,000 + 1,500 = 10,500 أكبر من 10,000، والرصيد 50,000 كافي، فالغلطة الوحيدة هي الحد اليومي. و3,500 و1,500 من مضاعفات 50.</p>`,
 example:"من السكشن، استعارة كتاب: [[main]]، 1a كارت منتهي، 3a الكتاب مستعار، 3b وصل لحد 3 كتب.",
 mistake:"في 4a تختار [[Customer A]] يسحب 3,520: دي هتقف عند 3a الأول.",
 linkback:"Lecture 11: [[use case testing]].",
 q:{text:"أحسن input لـ 4a؟",opts:["A يسحب 3,020","A يسحب 3,050","B يسحب 3,050","A يسحب 3,000"],correct:1,why:"مضاعف 50، أكبر من رصيده، وتحت الحد اليومي."}},
{id:"p14",title:"Sheet 4 · Q8: Experience-Based",
 idea:"[[Error guessing]] = قايمة تخمينات. [[Exploratory]] = [[charter]] ووقت محدد.",
 body:`<h3>(A) [[Date of birth]]</h3>`+TBT(["Input","Why it may fail","Expected"],EG)+`<p>اختار أي أربعة.</p><h3>(B) [[Test charter]]</h3><ul><li><strong>[[Target]]</strong>: [[Explore the course registration page]].</li><li><strong>[[To find]]</strong>: [[errors with full courses, clashes and duplicate registration]].</li><li><strong>[[Time box]]</strong>: 45 دقيقة.</li></ul><p>فكرتين: اضغط [[Register]] مرتين بسرعة، وافتح تابين وسجّل آخر مكان في الاتنين.</p>`,
 example:"السكشن: [[explore checkout]] في 30 دقيقة، جرّب [[Back]] بعد الدفع.",
 mistake:"تفتكر [[exploratory]] عشوائي. ليها هدف ووقت وملاحظات.",
 linkback:"Lecture 11: [[experience-based]].",
 q:{text:"الفرق الأساسي في exploratory:",opts:["آلي بالكامل","التعلم والتصميم والتنفيذ مع بعض","محتاج الكود","بيتعمل قبل الـ specification"],correct:1,why:"الفكرة الجاية بتيجي من نتيجة اللي قبلها."}},
{id:"p15",title:"السكشن: unittest",
 idea:"كل اختبار: [[Arrange → Act → Assert]].",
 body:`<pre><code>import unittest
from grades import letter_grade

class TestLetterGrade(unittest.TestCase):
    def test_boundaries(self):
        for score, expected in [(85,"A"), (84,"B"), (65,"B"), (64,"C"), (50,"C"), (49,"F")]:
            with self.subTest(score=score):
                self.assertEqual(letter_grade(score), expected)

    def test_negative_score(self):
        with self.assertRaises(ValueError):
            letter_grade(-1)

if __name__ == "__main__":
    unittest.main()</code></pre><p>الحروف في المثال ده للتوضيح. حدود السكشن: 85، 65، 50.</p>`+TB(["الأداة","بتعمل إيه"],[["[[assertEqual(a, b)]]","متساويين"],["[[assertTrue(x)]]","صح"],["[[assertIn(a, b)]]","موجود جوه"],["[[assertRaises(E)]]","لازم يرمي [[exception]]"],["[[setUp()]]","بيشتغل قبل <strong>كل</strong> اختبار ويعمل [[object]] جديد"],["[[subTest()]]","حالات كتير، ولو واحدة فشلت الباقي يكمل"],["[[python -m unittest discover -v]]","يلاقي ويشغل كل الاختبارات"]]),
 example:"[[setUp]] زي ما تمسح السبورة قبل كل سؤال.",
 mistake:"اسم [[method]] من غير [[test_]] في الأول. [[unittest]] مش هيشغلها ومش هيقولك.",
 linkback:"[[Unit testing]] من Lecture 10، والقيم من [[BVA]] في p7.",
 q:{text:"setUp() فيه cart = Cart()، وعندك 3 tests. كام Cart اتعمل؟",opts:["1","3","0","4"],correct:1,why:"قبل كل اختبار، فالاختبارات مستقلة."}}
];

const EN=[
{id:"p1",title:"Architecture sheet · A1 to A5",
 idea:"Look for the key phrase: one secure central place, directly with each other, notify, or same database.",
 body:`<h3>1. PayPal → Client-Server</h3><p>Key: one secure central place. One server verifies every transaction.</p>`+FG(D1,"Clients request, the server responds")+`<h3>2. Calculator → MVC</h3><p>Key: separate <strong>calculation, screen, buttons</strong> inside one app.</p>`+FG(D2,"Three responsibilities")+`<h3>3. Bitcoin → Peer-to-Peer</h3><p>Key: no central server, directly with each other.</p>`+FG(D3,"Each node is both client and server")+`<h3>4. YouTube upload → Publish-Subscribe</h3><p>Key: one event, independent reactions, more may be added.</p>`+FG(D4,"The publisher does not know who listens")+`<h3>5. Hospital → Data-Centred (Repository)</h3><p>Key: all read and update the same database.</p>`+FG(D5,"Departments meet only at the data"),
 example:"In the hospital, the pharmacy does not talk to billing; both look at the same file.",
 mistake:"Choosing Client-Server for anything with a server. Ask which problem the scenario stresses.",
 linkback:"The patterns from Lecture 8.",
 q:{text:"\"Each action must work independently, and new ones may be added later\" points to:",opts:["MVC","Publish-Subscribe","Client-Server","Peer-to-Peer"],correct:1,why:"Add a subscriber without changing the publisher."}},
{id:"p2",title:"Architecture sheet · A6 to A10",
 idea:"The same five, in another order.",
 body:TB(["Scenario","Answer","Key"],[["6. Coursera","Client-Server","kept and protected in one central place"],["7. Supermarket","Data-Centred","all read and update the same product and stock database"],["8. Game update","Peer-to-Peer","download parts from each other while sharing"],["9. Spotify player","MVC","kept in separate parts of the code"],["10. Ring doorbell","Publish-Subscribe","each action independent, new ones may be added"]])+FG(D8,"8: players exchange parts of the update")+FG(D10,"10: pressing the bell = one event")+`<p>Diagrams for 6, 7 and 9 have the shape of 1, 5 and 2 with new names.</p><h3>Practise</h3><div class="drill" data-drill="arch"></div>`,
 example:"6 and 7 look alike. 7 stresses several <strong>systems</strong> around one data store; 6 stresses <strong>users</strong> asking for a service.",
 mistake:"Answering Spotify with Client-Server because it streams. The question is about <strong>separating the code</strong> inside the app.",
 linkback:"p1 has the original diagrams.",
 q:{text:"What makes the supermarket Data-Centred and not Pub-Sub?",opts:["There is no server","All programs read and write one shared store","There are many events","There is a view"],correct:1,why:"Sharing happens through the repository."}},
{id:"p3",title:"Patterns sheet · B1 to B3: Singleton",
 idea:"Exactly one object, reachable from anywhere = Singleton.",
 body:`<p><strong>Intent</strong>: ensure a class has only one instance and give a global access point to it.</p>`+FG(K1,"Question 2: Configuration")+SG+`<h3>Components</h3><ul><li>− static instance</li><li>− constructor</li><li>+ static getInstance()</li></ul>`+TB(["Question","Class","Why"],[["1","any class","no outside code may use new = private constructor"],["2","Configuration","all modules see the same values"],["3","Logger","one file, so one object writes"]]),
 example:"A university president: only one, and everybody reaches them through the same office.",
 mistake:"Forgetting static on getInstance(). Without it you need an object to get the object.",
 linkback:"Singleton from Lecture 9.",
 q:{text:"What stops outside code from using new?",opts:["static instance","private constructor","public getInstance","final"],correct:1,why:"new needs a visible constructor."}},
{id:"p4",title:"Patterns sheet · B4 to B6: Delegation",
 idea:"Need another class's work but it is not is-a? Hold an object of it and forward the request.",
 body:`<p><strong>Intent</strong>: reuse another object's behaviour without inheritance.</p>`+FG(K2,"Question 4: the engine can be replaced at runtime")+DG+TB(["Question","Delegator","Delegate","Note"],[["4","Car","Engine","an interface, so it can be swapped at runtime"],["5","Document","Saver: PdfSaver, WordSaver, TextSaver","the client talks only to Document"],["6","Manager","Worker","Manager is not a kind of Worker"]]),
 example:"A manager says \"done\" to the customer and hands the papers to an employee, who does the work.",
 mistake:"Manager extends Worker to get a few methods. You inherit everything, even what does not fit.",
 linkback:"Delegation from Lecture 9.",
 q:{text:"Why make Engine an interface?",opts:["It is faster","Car depends on a general type, so petrol can be swapped for electric at runtime","For Singleton","UML requires it"],correct:1,why:"setEngine() accepts any implementation."}},
{id:"p5",title:"Patterns sheet · B7 to B10: Observer",
 idea:"One thing changes and many must know, joining and leaving freely = Observer.",
 body:`<p><strong>Intent</strong>: a one-to-many dependency: when the subject changes, all observers are notified automatically.</p>`+FG(K3,"Question 7")+OB+TB(["Question","Subject","Observers","Key"],[["7","NewsAgency","Newspaper, Website, MobileApp","join or leave at any time = attach / detach"],["8","Student","Transcript, EmailNotifier, Dashboard","without knowing concrete types"],["9","Thermostat","AC, Fan, Display","replaces polling"],["10","AuctionItem","Bidder","withdraw = detach"]]),
 example:"A WhatsApp group: the sender does not need to know who is in it.",
 mistake:"Giving Student fields of type EmailNotifier and Dashboard. It should hold only List&lt;Observer&gt;.",
 linkback:"Observer from Lecture 9; similar to Pub-Sub in p1 but at code level.",
 q:{text:"In question 9 the devices were asking in a loop. This is called:",opts:["Notification","Polling","Delegation","Attach"],correct:1,why:"Observer reverses it: the subject tells them."}},
{id:"p6",title:"Sheet 4 · Q1: Equivalence Partitioning",
 idea:"One valid case, and each invalid case breaks <strong>only one rule</strong>.",
 body:`<h3>(A) PIN: digits, exactly 6, no spaces</h3>`+TBT(["Input","Expected","Equivalence class"],E1)+`<h3>(B) Product code: A–Z, exactly 5, no spaces</h3>`+TBT(["Input","Expected","Equivalence class"],E2)+`<p>Note 123 56: its length is 6 with the space, so the space is the only error.</p><h3>From the section: Student ID = S + digits, length 8</h3>`+TBT(["Input","Expected","Rule broken"],LQ([["S1234567","Accepted","none"],["S123456","Rejected","too short"],["S12345678","Rejected","too long"],["X1234567","Rejected","does not start with S"],["S12A4567","Rejected","letter among the digits"],["S123 567","Rejected","contains a space"]])),
 example:"If you break two rules and it is rejected, you do not know which rule worked.",
 mistake:"Using 12a as the \"has a letter\" case: it is also too short.",
 linkback:"Lecture 11: Equivalence Partitioning.",
 q:{text:"Which input tests only \"has a lowercase letter\" for the product code?",opts:["abc","ABcDE","ab de","ABCDe1"],correct:1,why:"Length 5, no space, a single error."}},
{id:"p7",title:"Sheet 4 · Q2: Boundary Value Analysis",
 idea:"The sheet and the section use <strong>six values</strong>: min−1, min, min+1, max−1, max, max+1.",
 body:TBT(["Value","(A) Score 0–100","Expected","(B) Guests 2–8","Expected"],BV)+`<h3>From the section: transfer 100 to 50,000</h3><p>99, 100, 101, 49,999, 50,000, 50,001.</p><p>The lecture slides' example used only <strong>four</strong> (without min+1 and max−1). In the exam follow what the question asks; if unspecified, write all six: they include the four.</p>`,
 example:"Programmers confuse > with >=. That error shows only at the limit.",
 mistake:"Testing 50 in the middle and claiming the boundaries are covered.",
 linkback:"Lecture 11: BVA; mid-range values come from EP.",
 q:{text:"Allowed age 18 to 60. The six values:",opts:["18, 60, 39, 0, 100, 61","17, 18, 19, 59, 60, 61","18, 19, 20, 58, 59, 60","17, 60"],correct:1,why:"Below, on and above each limit."}},
{id:"p8",title:"Sheet 4 · Q3-A: Statement and Branch",
 idea:"Statement: every line runs. Branch: every IF is true once and false once.",
 body:CA+`<h3>Statement coverage: one test</h3>`+TBT(["A","B","X","Explanation"],ST1)+`<h3>Branch coverage: two</h3>`+TBT(["A","B","X","IF1","IF2"],BR1)+`<p>Method: make both conditions true, then both false.</p>`,
 example:"Statement: you visited every room. Branch: you tried every door open and closed.",
 mistake:"Saying 100% statement means 100% branch. Here one test met the first and not the second.",
 linkback:"Lecture 11: white-box.",
 q:{text:"A=12, B=0, X=0. The result:",opts:["IF1 T, IF2 T","IF1 F, IF2 T","IF1 T, IF2 F","IF1 F, IF2 F"],correct:1,why:"B is not 5, but A == 12."}},
{id:"p9",title:"Sheet 4 · Q3-B: the trap",
 idea:"Line b sets R = 0, so R > 20 is impossible after it. So <strong>two tests even for statement coverage</strong>.",
 body:CB2+`<h3>Statement: 2</h3>`+TBT(["P","Q","R","Explanation"],ST2)+`<h3>Branch: the same two</h3>`+TBT(["P","Q","R","IF1","IF2"],BR2)+`<p>The path IF1 true + IF2 true is <strong>infeasible</strong>, so there are 3 possible paths, not 4.</p>`,
 example:"Like emptying your wallet and then asking \"do I have more than 20?\".",
 mistake:"Answering \"one test\" as in (A) without following the value of R.",
 linkback:"Compare with p8.",
 q:{text:"Why does P=−1, Q=0, R=500 not run e?",opts:["P is negative","b set R = 0 before d","P = 7","Q is small"],correct:1,why:"The value on reaching d is what counts."}},
{id:"p10",title:"Sheet 4 · Q3-C: Condition and Path",
 idea:"Condition: each small condition T and F. Path: each complete route. Two decisions = up to 4 routes.",
 body:CA+`<h3>Condition coverage: 2</h3>`+TBT(["A","B","X","C1 A>10","C2 B==5","C3 A==12","C4 X>50"],CO1)+`<p>In both tests IF1 came out false! So condition coverage did <strong>not guarantee</strong> branch coverage.</p><h3>Path coverage: 4</h3>`+TBT(["A","B","X","IF1","IF2","Lines"],PT1),
 example:"From the section: IF (X>0 AND Y==1) Z=Z+X; IF (X==4 OR Z>30) Z=Z−1. Paths: (4,1,0) (2,1,0) (4,0,0) (−1,0,5).",
 mistake:"Evaluating C4 with the original X. The sheet says: the value of X when line d is reached.",
 linkback:"Lecture 11: strength of coverage types.",
 q:{text:"3 decisions in a row, no loops. Maximum number of paths:",opts:["3","6","8","9"],correct:2,why:"2³ = 8."}},
{id:"p11",title:"Sheet 4 · Q4: Decision Table",
 idea:"3 conditions = 2³ = 8 rules. Merge those where a condition does not matter, using –.",
 body:`<p>Rule: Employed AND (Salary ≥ 10,000 OR Guarantor).</p><h3>(A) Full table</h3>`+TBT(["","R1","R2","R3","R4","R5","R6","R7","R8"],DT)+`<h3>(B) Collapsed: 4</h3>`+TBT(["","R1+R2","R3","R4","R5–R8"],DC)+TBT(["Employed","Salary","Guarantor","Expected"],DTC)+`<p>From the section, login: a wrong user → Unknown user whatever the password, so 4 rules became 3.</p>`,
 example:"Not employed? The bank will not even ask about the salary.",
 mistake:"Merging rules with different results. They need the same action and to differ in one condition.",
 linkback:"Lecture 11: Decision table.",
 q:{text:"Why were R1 and R2 merged?",opts:["They are adjacent","Same result, and they differ only in the guarantor","Both are N","The salary differs"],correct:1,why:"The salary is enough, so guarantor is –."}},
{id:"p12",title:"Sheet 4 · Q5: State Transition",
 idea:"Each attempt is a state. 7 transitions are covered by 4 tests.",
 body:FG(ATM,"Correct from any attempt opens the account")+TBT(["Events","States visited","Expected"],AT)+`<p>Why is 4 the minimum? There are 4 final transitions (3 correct and 1 card kept), and each test ends with one.</p><h3>From the section: Order</h3><p>Placed → Paid → Shipped → Delivered, cancel only before Shipped. 3 valid tests: the full route, cancel from Placed, cancel from Paid. And one invalid: cancel after Shipped → stays Shipped.</p>`,
 example:"A phone counts passcode attempts in the same way.",
 mistake:"One state Entering PIN with wrong looping to itself. The system then cannot tell which attempt it is.",
 linkback:"Lecture 7 p19 and Lecture 11.",
 q:{text:"How many transitions are in the ATM diagram?",opts:["4","6","7","8"],correct:2,why:"1 insert + 3 correct + 3 wrong."}},
{id:"p13",title:"Sheet 4 · Q6 and Q7",
 idea:"The shape of the problem tells you the technique.",
 body:`<h3>Q6</h3>`+TB(["Situation","Technique","Key"],[["a Discount on 3 yes/no facts","Decision table","combinations of conditions"],["b Placed → Paid → Shipped","State transition","states and events"],["c The whole flow with the receptionist","Use case testing","a user journey"],["d No specification, little time, an expert","Exploratory (experience-based)","experience"]])+`<h3>Q7: Withdraw cash</h3>`+TBT(["Flow","Input / situation","Expected"],UC)+`<p>In 4b: 9,000 + 1,500 = 10,500, above 10,000, and the 50,000 balance is enough, so the daily limit is the only error. 3,500 and 1,500 are multiples of 50.</p>`,
 example:"From the section, borrowing a book: main, 1a expired card, 3a book on loan, 3b limit of 3 books reached.",
 mistake:"For 4a, letting Customer A withdraw 3,520: it stops at 3a first.",
 linkback:"Lecture 11: use case testing.",
 q:{text:"The best input for 4a?",opts:["A withdraws 3,020","A withdraws 3,050","B withdraws 3,050","A withdraws 3,000"],correct:1,why:"A multiple of 50, above the balance and under the daily limit."}},
{id:"p14",title:"Sheet 4 · Q8: Experience-Based",
 idea:"Error guessing = a list of guesses. Exploratory = a charter and a time box.",
 body:`<h3>(A) Date of birth</h3>`+TBT(["Input","Why it may fail","Expected"],EG)+`<p>Choose any four.</p><h3>(B) Test charter</h3><ul><li><strong>Target</strong>: Explore the course registration page.</li><li><strong>To find</strong>: errors with full courses, clashes and duplicate registration.</li><li><strong>Time box</strong>: 45 minutes.</li></ul><p>Two ideas: press Register twice quickly, and open two tabs and take the last seat in both.</p>`,
 example:"The section: explore checkout in 30 minutes, try Back after paying.",
 mistake:"Thinking exploratory is random. It has a target, a time and notes.",
 linkback:"Lecture 11: experience-based.",
 q:{text:"The main feature of exploratory testing:",opts:["Fully automated","Learning, design and execution at the same time","Needs the code","Done before the specification"],correct:1,why:"The next idea comes from the last result."}},
{id:"p15",title:"The section: unittest",
 idea:"Every test: Arrange → Act → Assert.",
 body:`<pre><code>import unittest
from grades import letter_grade

class TestLetterGrade(unittest.TestCase):
    def test_boundaries(self):
        for score, expected in [(85,"A"), (84,"B"), (65,"B"), (64,"C"), (50,"C"), (49,"F")]:
            with self.subTest(score=score):
                self.assertEqual(letter_grade(score), expected)

    def test_negative_score(self):
        with self.assertRaises(ValueError):
            letter_grade(-1)

if __name__ == "__main__":
    unittest.main()</code></pre><p>The letters in this example are for illustration. The section's boundaries: 85, 65, 50.</p>`+TB(["Tool","What it does"],[["assertEqual(a, b)","they are equal"],["assertTrue(x)","it is true"],["assertIn(a, b)","a is inside b"],["assertRaises(E)","must raise the exception"],["setUp()","runs before <strong>every</strong> test and makes a fresh object"],["subTest()","many cases; if one fails the rest continue"],["python -m unittest discover -v","finds and runs all tests"]]),
 example:"setUp is like wiping the board before each question.",
 mistake:"A method name that does not start with test_. unittest will not run it and will not tell you.",
 linkback:"Unit testing from Lecture 10, values from BVA in p7.",
 q:{text:"setUp() has cart = Cart() and you have 3 tests. How many Carts are created?",opts:["1","3","0","4"],correct:1,why:"Before each test, so tests are independent."}}
];

const LECTURE=EX({
key:"software-engineering/r02",
title:"Software Engineering - Patterns sheet and Sheet 4 solved",
course:{ar:"Software Engineering",en:"Software Engineering"},
number:2,
kind:"review",
meta:{
 ar:{title:"شيت الـ Patterns و Sheet 4 محلولين",sub:"Architecture · Design patterns · Testing techniques · unittest · CSC3201",foot:'الأسئلة من [[Architecture & Design Patterns sheet, Sheet 4]] وسكشن [[Software Testing]]. الشيتات من غير إجابات، فالحلول حلولنا.'},
 en:{title:"Patterns sheet and Sheet 4 solved",sub:"Architecture · Design patterns · Testing techniques · unittest · CSC3201",foot:"Questions from the Architecture & Design Patterns sheet, Sheet 4 and the Software Testing section. The sheets have no answers; the solutions are ours."}
},
parts:{ar:AR,en:EN},
drills:{arch:{choices:[{v:"C",label:"Client-Server"},{v:"P",label:"Peer-to-Peer"},{v:"D",label:"Data-Centred"},{v:"S",label:"Pub-Sub"},{v:"M",label:"MVC"}],
 ar:[{t:"BitTorrent: كل جهاز بينزل ويرفع أجزاء",a:"P",why:"[[Peers]] متساوية."},{t:"بنك أونلاين: كل حاجة تتأكد في مكان واحد",a:"C",why:"سيرفر مركزي."},{t:"طلب اتعمل: المخزن والشحن والإيميل كل واحد يتحرك لوحده",a:"S",why:"حدث واحد وكذا مستمع."},{t:"أدوات تصميم كلها بتقرا وتكتب في نفس ملف المشروع",a:"D",why:"[[Shared repository]]."},{t:"نفس الداتا بتتعرض جدول ورسم، والتحكم منفصل",a:"M",why:"[[Model]] واحد و[[views]] كتير."}],
 en:[{t:"BitTorrent: each device downloads and uploads parts",a:"P",why:"Equal peers."},{t:"Online bank: everything verified in one place",a:"C",why:"A central server."},{t:"Order created: stock, shipping and email each react on their own",a:"S",why:"One event, several listeners."},{t:"Design tools all read and write one project file",a:"D",why:"Shared repository."},{t:"The same data shown as table and chart, with separate control",a:"M",why:"One model, many views."}]}},
final:{ar:[
 {text:"مكان واحد آمن بيتأكد من كل معاملة:",opts:["MVC","Client-Server","Peer-to-Peer","Observer"],correct:1,part:"p1",why:"السؤال 1 و6."},
 {text:"تلات أقسام بتقرا وتعدل نفس الداتابيز:",opts:["Data-Centred","Pub-Sub","MVC","P2P"],correct:0,part:"p1",why:"السؤال 5 و7."},
 {text:"Document بتسلّم الحفظ لـ helper object:",opts:["Singleton","Delegation","Observer","Generalization"],correct:1,part:"p4",why:"السؤال 5."},
 {text:"المزايد ينسحب من المزاد. الـ method:",opts:["attach()","detach()","notify()","getInstance()"],correct:1,part:"p5",why:"يخرج من القايمة."},
 {text:"PIN لازم 6 أرقام. \"12 45\" حالة وحشة عشان:",opts:["صح","بتكسر الطول والمسافة مع بعض","مفيهاش مسافة","طولها 6"],correct:1,part:"p6",why:"5 رموز ومسافة."},
 {text:"min=2, max=8. أنهي قيمة مش من الستة؟",opts:["1","5","7","9"],correct:1,part:"p7",why:"5 في النص."},
 {text:"Q3-B محتاج كام test للـ statement؟",opts:["1","2","3","4"],correct:1,part:"p9",why:"b بيمنع e."},
 {text:"Condition coverage اتحقق. هل branch مضمون؟",opts:["أيوه دايماً","لأ","أيوه لو AND","بس في loops"],correct:1,part:"p10",why:"مثال Q3-C."},
 {text:"4 شروط yes/no. كام rule في الجدول الكامل؟",opts:["8","12","16","4"],correct:2,part:"p11",why:"2⁴."},
 {text:"أقل عدد tests لكل transitions الـ ATM:",opts:["3","4","7","2"],correct:1,part:"p12",why:"4 نهايات."},
 {text:"B سحب 9,000 وطلب 1,000. الحد 10,000. النتيجة:",opts:["Daily limit exceeded","ينجح","Insufficient balance","Multiple of 50"],correct:1,part:"p13",why:"المجموع 10,000 بالظبط، مش فوق الحد."},
 {text:"Test charter فيه:",opts:["الكود","Target وهدف ووقت","Expected لكل خطوة","Class diagram"],correct:1,part:"p14",why:"مش خطوات تفصيلية."},
 {text:"عشان تتأكد إن الكود بيرمي ValueError:",opts:["assertEqual","assertRaises","assertIn","setUp"],correct:1,part:"p15",why:"[[with self.assertRaises(ValueError):]]"}],
 en:[
 {text:"One secure place that verifies every transaction:",opts:["MVC","Client-Server","Peer-to-Peer","Observer"],correct:1,part:"p1",why:"Questions 1 and 6."},
 {text:"Three departments read and update the same database:",opts:["Data-Centred","Pub-Sub","MVC","P2P"],correct:0,part:"p1",why:"Questions 5 and 7."},
 {text:"Document hands saving to a helper object:",opts:["Singleton","Delegation","Observer","Generalization"],correct:1,part:"p4",why:"Question 5."},
 {text:"A bidder withdraws from the auction. The method:",opts:["attach()","detach()","notify()","getInstance()"],correct:1,part:"p5",why:"Leaves the list."},
 {text:"PIN must be 6 digits. \"12 45\" is a poor case because:",opts:["It is valid","It breaks length and space together","It has no space","Its length is 6"],correct:1,part:"p6",why:"5 characters and a space."},
 {text:"min=2, max=8. Which is not among the six values?",opts:["1","5","7","9"],correct:1,part:"p7",why:"5 is in the middle."},
 {text:"How many tests does Q3-B need for statement coverage?",opts:["1","2","3","4"],correct:1,part:"p9",why:"b prevents e."},
 {text:"Condition coverage is achieved. Is branch guaranteed?",opts:["Yes, always","No","Yes with AND","Only in loops"],correct:1,part:"p10",why:"The Q3-C example."},
 {text:"4 yes/no conditions. Rules in the full table?",opts:["8","12","16","4"],correct:2,part:"p11",why:"2⁴."},
 {text:"Minimum tests for all ATM transitions:",opts:["3","4","7","2"],correct:1,part:"p12",why:"4 endings."},
 {text:"B has withdrawn 9,000 and asks for 1,000. The limit is 10,000. Result:",opts:["Daily limit exceeded","It succeeds","Insufficient balance","Multiple of 50"],correct:1,part:"p13",why:"The total is exactly 10,000, not above the limit."},
 {text:"A test charter contains:",opts:["The code","A target, a goal and a time box","An expected result per step","A class diagram"],correct:1,part:"p14",why:"Not detailed steps."},
 {text:"To check that code raises ValueError:",opts:["assertEqual","assertRaises","assertIn","setUp"],correct:1,part:"p15",why:"with self.assertRaises(ValueError):"}]},
keyPoints:{ar:["[[Central place]] → [[Client-Server]]. [[Same database]] → [[Data-Centred]]. [[Each other]] → [[P2P]]. [[Independent actions]] → [[Pub-Sub]]. [[Separate code]] → [[MVC]].","[[One object]] → [[Singleton]]. [[Forward work]] → [[Delegation]]. [[Notify many]] → [[Observer]].","[[EP]]: كل غلط يكسر قاعدة واحدة.","[[BVA]]: ست قيم في الشيت.","امشي على قيمة المتغير سطر سطر (فخ R = 0).","[[Condition]] مش بتضمن [[branch]].","[[Decision table]]: 2ⁿ وبعدين ادمج.","أقل عدد [[tests]] للـ [[state diagram]] = عدد النهايات غالباً."],
 en:["Central place → Client-Server. Same database → Data-Centred. Each other → P2P. Independent actions → Pub-Sub. Separate code → MVC.","One object → Singleton. Forward work → Delegation. Notify many → Observer.","EP: each invalid case breaks one rule.","BVA: six values in the sheet.","Follow the variable's value line by line (the R = 0 trap).","Condition does not guarantee branch.","Decision table: 2ⁿ, then collapse.","Minimum tests for a state diagram: often the number of endings."]},
glossary:[["Polling","تسأل كل شوية هل اتغير","Asking repeatedly whether it changed"],["Infeasible path","مسار مستحيل يتنفذ","A path that can never run"],["Don't care (–)","الشرط مش بيفرق في الـ rule","The condition does not affect the rule"],["Test charter","هدف ونطاق ووقت جلسة استكشاف","Target, goal and time of an exploratory session"],["subTest","حالات كتير في test واحد","Many cases inside one test"]],
tables:[{title:{ar:"أقل عدد tests في Q3",en:"Minimum tests in Q3"},head:{ar:["الكود","Statement","Branch","Condition","Path"],en:["Code","Statement","Branch","Condition","Path"]},en:[1,2,3,4],rows:[["(A) / (C)","1","2","2","4"],["(B)","2","2",{ar:"مش مطلوب",en:"not asked"},{ar:"3 ممكنة",en:"3 feasible"}]]}]
});
