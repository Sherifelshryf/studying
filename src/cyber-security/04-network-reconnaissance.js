/* Cyber Security · Lecture 4 · Network reconnaissance. Source: Lec 4 Network Reconnaissance Tools.pdf (and the nmap table in Cyber Revision.pdf). */
const EX=o=>typeof o==="string"?o.replace(/\[\[(.+?)\]\]/g,'<span class="en">$1</span>'):Array.isArray(o)?o.map(EX):o&&typeof o==="object"?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,EX(v)])):o;
const FG=(s,c)=>`<figure class="fig">${s}<figcaption>${c}</figcaption></figure>`;
const IG=(s,c)=>FG(`<img ${s} alt="${c.replace(/<[^>]+>|\[\[|\]\]|"/g,"")}">`,c);
const TB=(h,r)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${r.map(q=>`<tr>${q.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
const META=(n,topic,src)=>({
 ar:{title:"مذاكرة Cyber Security · "+n,sub:topic+" · CSC3104 · شرح بالعامية والمصطلحات بالإنجليزي",foot:'المحتوى مأخوذ من [['+src+']]، والإضافات مكتوب جنبها إنها إضافية.'},
 en:{title:"Cyber Security · "+n,sub:topic+" · CSC3104 · study guide",foot:"Content comes from "+src+"; anything extra is marked."}});
const CRS={ar:"Cyber Security",en:"Cyber Security"};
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
const NET=UMB(640,270,"Home network: internet, modem, router and devices",[["i",10,115,110,"Internet"],["m",165,105,130,"Modem|67.166.214.148",44],["r",345,105,130,"Router|192.168.0.1",44],["d",515,10,120,"Desktop|192.168.1.101",42],["l",515,65,120,"Laptop|192.168.1.102",42],["t",515,140,120,"Smart TV|192.168.1.103",42],["g",515,210,120,"Console|192.168.1.104",42]],[["i","m","","2"],["m","r","","2"],["r","d",""],["r","l",""],["r","t",""],["r","g",""]]);
const STEP=UMB(640,60,"Order of reconnaissance",[["a",5,12,140,"My own address"],["b",175,12,130,"Live hosts"],["c",335,12,130,"Open ports"],["d",495,12,140,"Services & OS"]],[["a","b",""],["b","c",""],["c","d",""]]);
const CODE=s=>`<div dir="ltr"><pre><code>${s}</code></pre></div>`;
const LT=s=>`<code dir="ltr" style="unicode-bidi:isolate">${s}</code>`;
const AR=[
{id:"p1",title:"Reconnaissance يعني إيه؟",
idea:"[[Network reconnaissance and discovery]] = [[the process of mapping out the attack surface]]: تعرف الشبكة فيها إيه قبل أي حاجة تانية.",
body:`<p>بيستخدمها [[threat actors]]، وبيستخدمها كمان [[security professionals]] عشان يختبروا أنظمتهم ضمن [[security assessment]] و [[ongoing monitoring]].</p><p>[[Topology discovery]] (أو [[footprinting]]) = تدور على [[hosts, IP ranges, and routes between networks]] عشان ترسم شكل الشبكة.</p><p>وفوايدها الدفاعية:</p><ul><li>تبني [[asset database]].</li><li>تلاقي [[non-authorized hosts]] = [[rogue system detection]].</li><li>تلاقي [[network configuration errors]].</li></ul>`,
example:"حد بيلف حوالين العمارة يعد الشبابيك والأبواب. الحرامي بيعمل كده، والبواب بيعمل كده برضه عشان يتأكد كله مقفول.",
mistake:"\"[[Reconnaissance]] = هجوم\". هي جمع معلومات، ونفس الأداة دفاعية لو معاك تصريح. ولما تلاقي جهاز غريب: <strong>اتأكد من هويته الأول</strong>، ماتمسحوش على طول (سؤال [[midterm]]).",
linkback:"المحاضرة اللي فاتت: المهاجم محتاج [[vulnerability]]. هنا بيدور عليها فين.",
q:{text:"فريق الأمن عمل scan لشبكته ولقى جهاز مش مسجل. الاستخدام ده اسمه:",opts:["Data exfiltration","Rogue system detection","Privilege escalation","Penetration بدون تصريح"],correct:1,why:"[[identify non-authorized hosts]]. فايدة دفاعية من الـ [[topology discovery]]."}},
{id:"p2",title:"شكل الشبكة: Public و Local",
idea:"بره البيت ليك [[public IP]] واحد من الـ [[ISP]]، وجوه البيت كل جهاز ليه [[local IP]] من الـ [[router]] عن طريق [[DHCP]].",
body:FG(NET,"رسمة السلايد: [[Public network]] على الشمال، [[Local network]] على اليمين. (في السلايد عنوان الراوتر 192.168.0.1 والأجهزة 192.168.1.x)")+`<ul><li>[[Public IP]]: بييجي من الـ [[ISP]] ([[Internet Service Provider]]).</li><li>[[Local IP]]: بييجي من الـ [[router]]، والخدمة اللي بتوزع العناوين هي [[DHCP]].</li></ul><p>إضافي للفهم: ${LT("192.168.1.0/24")} معناها أول 3 أرقام ثابتين والأخير بيتغير، يعني 256 عنوان.</p>`,
example:"العمارة ليها عنوان واحد في الشارع ([[public]])، وكل شقة ليها رقم جوه ([[local]]). البوسطجي بيعرف العمارة، والبواب بيوصل للشقة.",
mistake:"تعمل [[scan]] للـ [[public IP]] وانت عايز أجهزة البيت. الأجهزة على الـ [[local range]].",
linkback:"[[Topology discovery]] بتدور على [[hosts]] و [[IP ranges]]. دي هي.",
q:{text:"مين بيوزع الـ local IPs على أجهزة البيت؟",opts:["الـ ISP مباشرة","الـ modem","الـ router عن طريق DHCP","كل جهاز بيختار لنفسه"],correct:2,why:"الـ [[ISP]] بيدي العنوان الـ [[public]] بس."}},
{id:"p3",title:"أوامر الأساس: ipconfig و ifconfig و ping",
idea:"[[ipconfig]] للـ [[Windows]]، [[ifconfig]] للـ [[Linux]]، و [[ping]] تسأل جهاز: انت موجود؟",
body:TB(["الأمر","بيعمل إيه"],[[LT("ipconfig"),"إعدادات الـ [[network interfaces]] في [[Windows]]"],[LT("ifconfig"),"نفس الحاجة في [[Linux]] (والحديث "+LT("ip addr")+")"],[LT("ping &lt;host&gt;"),"[[probe a host]] بعنوان أو اسم باستخدام [[ICMP]]"],[LT("ip route"),"جدول المسارات وعنوان الـ [[router]] في [[Linux]]"],[LT("route -n"),"نفس الـ [[route table]] بشكل قديم"]])+`<p>[[ping]] بـ [[script]] بسيط يعمل [[sweep]] لكل عناوين الـ [[subnet]].</p><p>السلايد عارض حالتين:</p>`+CODE(`ping 192.168.1.1     → 64 bytes from 192.168.1.1: ttl=64 time=3.14 ms
ping 192.168.1.122   → Destination Host Unreachable, 100% packet loss`)+`<p>و ${LT("ip route")} طلّع:</p>`+CODE(`default via 192.168.1.1 dev eth0    ← router
192.168.1.0/24 dev eth0 src 192.168.1.6    ← my address`),
example:"[[ping]] زي ما تنادي على حد من الشباك. رد؟ موجود. مردش؟ يمكن مش موجود، ويمكن نايم.",
mistake:"\"مردش على الـ [[ping]] يبقى مش موجود\". السلايد والـ [[midterm]]: [[the host <strong>may</strong> be unreachable]]. ممكن يكون مانع [[ICMP]]. والغلطة التانية: قلب [[ipconfig]] مع [[ifconfig]].",
linkback:"العناوين اللي شفتها في رسمة الشبكة، دي الأوامر اللي بتطلعها.",
q:{text:"عايز تشوف إعدادات الشبكة على جهاز Windows. تكتب:",opts:["ipconfig","ifconfig","route -n","netdiscover"],correct:0,why:"[[ifconfig]] و [[route -n]] للـ [[Linux]]. جه في الـ [[midterm]] والكويزات."}},
{id:"p4",title:"IP scanners",
idea:"[[IP scanner]] = أداة متخصصة بتعمل [[host discovery]] وبتعرف الأجهزة متوصلة ببعض إزاي.",
body:`<p>الأدوات اللي في السلايد:</p>`+TB(["الأداة","المعلومة"],[["[[Netdiscover]]","للـ [[LAN]]، بتشتغل بـ [[ARP]]"],["[[nmap]]","الأشهر، [[hosts + ports + services]]"],["[[Zenmap]]","[[GUI]] بتاعة [[nmap]]"],["[[masscan]]","سريعة جداً على مدى كبير (من كويز 1)"],["[[rustscan]]","مذكورة بالاسم بس"]])+FG(STEP,"الترتيب المنطقي: أعرف عنواني، الأجهزة الشغالة، البورتات المفتوحة، وبعدين الخدمات"),
example:"بدل ما تنادي على كل شقة بنفسك ([[ping]])، معاك مندوب بيخبط على الأدوار كلها ويرجعلك بكشف.",
mistake:"تختار [[CyberChef]] أو [[VirusTotal]] أو [[Bitwarden]] في سؤال عن اكتشاف الأجهزة. دول للتشفير وفحص الملفات والباسوردات.",
linkback:"[[ping sweep]] كان يدوي، وهنا الأداة المتخصصة.",
q:{text:"الـ Zenmap هي:",opts:["بديل لـ ARP","أداة تشفير","نسخة أسرع من masscan","واجهة رسومية لـ nmap"],correct:3,why:"[[via a GUI (Zenmap)]]."}},
{id:"p5",title:"Netdiscover",
idea:"[[Netdiscover]] = أداة لاكتشاف الأجهزة جوه الـ [[LAN]]. الأمر المهم: "+LT("netdiscover -r range"),
body:CODE(`sudo apt install netdiscover        # install on Linux
netdiscover -h                      # help
netdiscover -r 192.168.1.1/24       # scan a range`)+`<p>(السلايد كاتب ${LT("sudo apt-install netdiscover")}؛ الأمر الصحيح بمسافة.)</p><p>ناتج السلايد جدول فيه: [[IP, MAC address, count, length, MAC vendor / hostname]]. طلع 4 أجهزة، منهم [[TP-LINK]] على 192.168.1.1 (الراوتر) و [[LG Innotek]] على 192.168.1.13.</p><p>بيشتغل بـ [[ARP]]: "مين عنده العنوان ده؟" والجهاز بيرد بالـ [[MAC]]. عشان كده على الشبكة المحلية بس.</p>`,
example:"النت بطيء وشاكك إن الجيران داخلين: [[netdiscover]] على شبكتك وشوف الـ [[vendor]] بتاع كل جهاز.",
mistake:"\"[[Netdiscover]] بيطلع البورتات المفتوحة\". لأ، ده [[nmap]]. [[Netdiscover]] = أجهزة بس.",
linkback:"أول أداة من جدول الـ [[IP scanners]].",
q:{text:"شبكتك 192.168.10.0/24 وعايز كل الأجهزة اللي عليها بـ ARP:",opts:["nmap -sV 192.168.10.0/24","netdiscover -r 192.168.10.0/24","ping 192.168.10.0","ipconfig /24"],correct:1,why:"[[-r]] = [[range]]. وهيطلع [[IP, MAC, vendor]]."}},
{id:"p6",title:"nmap: الأوامر الأربعة",
idea:"[[-sn]] أجهزة من غير بورتات، [[-Pn]] بورتات من غير [[ping]]، [[-sS]] بهدوء، ومن غير حاجة = عادي.",
body:`<p>[[Nmap Security Scanner]]: [[one of the most popular open-source IP scanners]]. على [[Windows, Linux, macOS]]، بـ [[command line]] أو [[Zenmap]]. وبعض طرقه [[operate stealthily]] وتعدي [[firewalls and intrusion detection]].</p>`+CODE(`nmap 172.16.151.2/24         # normal: hosts + open ports
nmap -sn 172.16.151.2/24     # hosts only, NO port scan
nmap -Pn 172.16.151.2/24     # ports, skip host discovery (ping)
nmap -sS 172.16.151.2/24     # stealth scan`)+TB(["الاختيار","افتكره","إمتى"],[[LT("-sn"),"[[<strong>n</strong>o ports]]","تعرف مين شغال بس"],[LT("-Pn"),"[[<strong>P</strong>ing <strong>n</strong>o]]","الجهاز مانع الـ [[ping]] وعايز بورتاته"],[LT("-sS"),"[[<strong>S</strong>tealth]]","من غير لفت نظر"],[LT("-sV"),"[[<strong>V</strong>ersion]]","الخدمة وإصدارها"]])+`<p>السلايد كاتب على [[-Pn]]: "[[to discover open ports]]"، و [[Scenario Practice]] بيوضح: بيعتبر الجهاز [[online]] وينزل على البورتات على طول.</p><h3>أنهي أمر؟</h3><div class="drill" data-drill="nm"></div>`,
example:"[[-sn]] تعد الشقق المنورة. [[-Pn]] تخبط على باب شقة ضلمة لأنك متأكد إن فيها حد.",
mistake:"تقلب [[-sn]] و [[-Pn]]. الحرف [[n]] = [[no]]: [[-s<strong>n</strong>]] مفيش [[port scan]]، [[-P<strong>n</strong>]] مفيش [[ping]].",
linkback:"[[Netdiscover]] وقف عند الأجهزة. [[nmap]] بيكمل للبورتات.",
q:{text:"جهاز مش بيرد على ping وعايز تفحص بورتاته:",opts:["nmap -sn","ping -t","nmap -Pn","netdiscover -h"],correct:2,why:"بيتخطى الـ [[host discovery]]. نفس سيناريو كويز 3."}},
{id:"p7",title:"Service discovery",
idea:"بعد ما عرفت الأجهزة: [[service discovery]] = أنهي [[OS]]، وأنهي [[services]]، وأنهي [[application software]] وراها.",
body:`<p>ليه؟ لأن اسم الخدمة وإصدارها هو اللي بيقول فيها ثغرة ولا لأ. ودفاعياً: تلاقي [[rogue systems]] و [[unauthorized network service ports]].</p><p>مثال ناتج السلايد (192.168.19.12):</p>`+CODE(`PORT      STATE  SERVICE
22/tcp    open   ssh
80/tcp    open   http
135/tcp   open   msrpc
139/tcp   open   netbios-ssn
445/tcp   open   microsoft-ds
3389/tcp  open   ms-wbt-server      (Remote Desktop)`)+`<p>وآخر سلايد جدول [[Host Discovery]] من [[stationx]]: ${LT("-sL")} يعرض الأهداف من غير فحص، ${LT("-sn")}، ${LT("-Pn")}، ${LT("-PS")} [[TCP SYN]]، ${LT("-PA")} [[TCP ACK]]، ${LT("-PU")} [[UDP]]، ${LT("-PR")} [[ARP]]، ${LT("-n")} من غير [[DNS]].</p>`,
example:"عرفت إن فيه محل مفتوح ([[port]])، دلوقتي بتقرا اليافطة: صيدلية ولا بقالة، وماركة القفل إيه.",
mistake:"\"البورت مفتوح يبقى الجهاز مخترق\". البورت المفتوح خدمة شغالة. الخطر لو مش محتاجها أو إصدارها قديم.",
linkback:"آخر خطوة في الترتيب من الجزء 4.",
q:{text:"لقيت بورتات مفتوحة وعايز تعرف إصدار كل خدمة:",opts:["nmap -sn","nmap -h","netdiscover -r","nmap -sV"],correct:3,why:"[[service/version detection]]. اتسأل في كويز 1 و 5 و 6."}},
{id:"p8",title:"جدول nmap الكامل (من ملف الـ Revision)",
idea:"الـ [[Cyber Revision]] فيه أوامر زيادة عن المحاضرة. احفظ الأساسي، والباقي تعرف شكله.",
body:TB(["الأمر","المعنى"],[[LT("nmap -p 80 IP"),"بورت معين"],[LT("nmap -p- IP"),"كل الـ 65,535 بورت"],[LT("nmap -p 1-1000 IP"),"مدى"],[LT("nmap -F IP"),"أشهر 100 بورت"],[LT("nmap -sT IP"),"[[TCP connect]] كامل"],[LT("nmap -sU IP"),"[[UDP]]"],[LT("nmap -A IP"),"[[aggressive]]: [[OS, version, scripts, traceroute]]"],[LT("nmap -T0 … -T5"),"السرعة: 0 أبطأ وأخفى، 5 أسرع وممكن يفوّت"],[LT("nmap --exclude IP"),"استثني جهاز"],[LT("nmap -oN file IP"),"احفظ الناتج"],[LT("nmap --script vuln IP"),"[[scripts]] للثغرات"]])+`<p>[[-sS]] اسمه [[TCP SYN scan]]: مش بيكمل الـ [[handshake]]، عشان كده [[stealth]]. و ${LT("nmap IP")} لوحده بيفحص أشهر 1000 بورت.</p>`,
example:"زي مفاتيح الغسالة: بتستخدم 3 برامج كل يوم، والباقي تعرف موجود ليه.",
mistake:"[[-p-]] و [[-Pn]] شبه بعض في الشكل: الأول كل البورتات، والتاني من غير [[ping]].",
linkback:"كله امتداد للأوامر الأربعة في الجزء 6.",
q:{text:"عايز تفحص كل البورتات على سيرفر واحد:",opts:["nmap -F IP","nmap -p- IP","nmap -sn IP","nmap -Pn IP"],correct:1,why:"[[-p-]] = الـ 65,535 كلهم. [[-F]] أشهر 100 بس."}}
];
const EN=[
{id:"p1",title:"What is reconnaissance?",
idea:"Network reconnaissance and discovery is the process of mapping out the attack surface: learning what is on the network before anything else.",
body:`<p>Threat actors use it, and so do security professionals to test their own systems, as part of security assessment and ongoing monitoring.</p><p>Topology discovery (or footprinting) means scanning for hosts, IP ranges and routes between networks to map the structure.</p><p>Its defensive uses:</p><ul><li>Build an asset database.</li><li>Identify non-authorized hosts = rogue system detection.</li><li>Find network configuration errors.</li></ul>`,
example:"Someone walks around a building counting windows and doors. A burglar does it, and the doorman does it too, to check everything is locked.",
mistake:"\"Reconnaissance is an attack.\" It is information gathering, and with authorization the same tool is defensive. When you find an unknown device, <strong>verify its identity first</strong>; do not just delete it (a midterm question).",
linkback:"Last lecture: the attacker needs a vulnerability. Here is where they look for it.",
q:{text:"A security team scans its own network and finds an unregistered device. This use is:",opts:["Data exfiltration","Rogue system detection","Privilege escalation","Unauthorized penetration"],correct:1,why:"Identifying non-authorized hosts, a defensive use of topology discovery."}},
{id:"p2",title:"The shape of a network: public and local",
idea:"Outside, you have one public IP from your ISP. Inside, each device has a local IP from the router through DHCP.",
body:FG(NET,"The slide's picture: public network on the left, local on the right. (The slide shows the router as 192.168.0.1 and the devices as 192.168.1.x)")+`<ul><li>Public IP: assigned by your Internet Service Provider.</li><li>Local IP: assigned by your router; the service that hands them out is DHCP.</li></ul><p>Extra: ${LT("192.168.1.0/24")} means the first three numbers are fixed and the last changes, so 256 addresses.</p>`,
example:"A building has one street address (public) and each flat a number inside (local). The postman knows the building, the doorman finds the flat.",
mistake:"Scanning the public IP when you want the devices at home. They are on the local range.",
linkback:"Topology discovery looks for hosts and IP ranges. These are they.",
q:{text:"Who gives local IPs to home devices?",opts:["The ISP directly","The modem","The router, through DHCP","Each device picks its own"],correct:2,why:"The ISP gives only the public address."}},
{id:"p3",title:"Basic commands: ipconfig, ifconfig, ping",
idea:"ipconfig is for Windows, ifconfig for Linux, and ping asks a host: are you there?",
body:TB(["Command","What it does"],[[LT("ipconfig"),"Network interface configuration in Windows"],[LT("ifconfig"),"The same in Linux (modern form "+LT("ip addr")+")"],[LT("ping &lt;host&gt;"),"Probes a host by address or name using ICMP"],[LT("ip route"),"Route table and router address in Linux"],[LT("route -n"),"The same route table, older form"]])+`<p>With a simple script, ping can sweep all addresses in a subnet.</p><p>The slides show two cases:</p>`+CODE(`ping 192.168.1.1     → 64 bytes from 192.168.1.1: ttl=64 time=3.14 ms
ping 192.168.1.122   → Destination Host Unreachable, 100% packet loss`)+`<p>And ${LT("ip route")} gave:</p>`+CODE(`default via 192.168.1.1 dev eth0    ← router
192.168.1.0/24 dev eth0 src 192.168.1.6    ← my address`),
example:"Ping is calling someone from the window. An answer means they are there. No answer: maybe out, maybe asleep.",
mistake:"\"No ping reply means it does not exist.\" In the midterm: the host <strong>may</strong> be unreachable. It might block ICMP. The other mistake is swapping ipconfig and ifconfig.",
linkback:"These commands reveal the addresses you saw in the network picture.",
q:{text:"You want the network configuration on a Windows computer. You type:",opts:["ipconfig","ifconfig","route -n","netdiscover"],correct:0,why:"ifconfig and route -n are for Linux. Asked in the midterm and the quizzes."}},
{id:"p4",title:"IP scanners",
idea:"An IP scanner is a dedicated tool that performs host discovery and identifies how hosts are connected.",
body:`<p>The tools in the slide:</p>`+TB(["Tool","Note"],[["Netdiscover","For the LAN, works with ARP"],["nmap","The best known: hosts, ports and services"],["Zenmap","The GUI for nmap"],["masscan","Very fast on large ranges (from Quiz 1)"],["rustscan","Named only"]])+FG(STEP,"The logical order: my address, live hosts, open ports, then services"),
example:"Instead of calling each flat yourself (ping), you send someone to knock on every floor and bring back a list.",
mistake:"Choosing CyberChef, VirusTotal or Bitwarden for finding devices. Those are for cryptography, file checking and passwords.",
linkback:"The ping sweep was manual; this is the dedicated tool.",
q:{text:"Zenmap is:",opts:["A replacement for ARP","An encryption tool","A faster masscan","The graphical interface for nmap"],correct:3,why:"Via a GUI (Zenmap)."}},
{id:"p5",title:"Netdiscover",
idea:"Netdiscover finds devices inside the LAN. The command that matters: "+LT("netdiscover -r range"),
body:CODE(`sudo apt install netdiscover        # install on Linux
netdiscover -h                      # help
netdiscover -r 192.168.1.1/24       # scan a range`)+`<p>(The slide writes ${LT("sudo apt-install netdiscover")}; the working command has a space.)</p><p>The slide's output is a table: IP, MAC address, count, length, MAC vendor / hostname. It found four hosts, including TP-LINK at 192.168.1.1 (the router) and LG Innotek at 192.168.1.13.</p><p>It uses ARP: \"who has this address?\" and the device replies with its MAC. That is why it works only on the local network.</p>`,
example:"The internet is slow and you suspect the neighbours: run netdiscover on your network and read each device's vendor.",
mistake:"\"Netdiscover shows open ports.\" No, that is nmap. Netdiscover shows devices only.",
linkback:"The first tool of the IP scanners table.",
q:{text:"Your network is 192.168.10.0/24 and you want all devices on it by ARP:",opts:["nmap -sV 192.168.10.0/24","netdiscover -r 192.168.10.0/24","ping 192.168.10.0","ipconfig /24"],correct:1,why:"-r means range. It shows IP, MAC and vendor."}},
{id:"p6",title:"nmap: the four commands",
idea:"-sn gives hosts without ports, -Pn gives ports without ping, -sS is quiet, and no option is the normal scan.",
body:`<p>The Nmap Security Scanner is one of the most popular open-source IP scanners. It runs on Windows, Linux and macOS, by command line or Zenmap. Some of its methods operate stealthily and defeat firewalls and intrusion detection.</p>`+CODE(`nmap 172.16.151.2/24         # normal: hosts + open ports
nmap -sn 172.16.151.2/24     # hosts only, NO port scan
nmap -Pn 172.16.151.2/24     # ports, skip host discovery (ping)
nmap -sS 172.16.151.2/24     # stealth scan`)+TB(["Option","Remember","When"],[[LT("-sn"),"<strong>n</strong>o ports","You only want who is up"],[LT("-Pn"),"<strong>P</strong>ing <strong>n</strong>o","The host blocks ping and you want its ports"],[LT("-sS"),"<strong>S</strong>tealth","Without attracting attention"],[LT("-sV"),"<strong>V</strong>ersion","The service and its version"]])+`<p>The slide labels -Pn "to discover open ports"; the Scenario Practice explains it: treat the host as online and go straight to the ports.</p><h3>Which command?</h3><div class="drill" data-drill="nm"></div>`,
example:"-sn counts the lit flats. -Pn knocks on a dark flat because you are sure someone is in.",
mistake:"Swapping -sn and -Pn. The n is \"no\": -s<strong>n</strong> has no port scan, -P<strong>n</strong> has no ping.",
linkback:"Netdiscover stopped at devices. nmap goes on to ports.",
q:{text:"A host does not answer ping and you want to scan its ports:",opts:["nmap -sn","ping -t","nmap -Pn","netdiscover -h"],correct:2,why:"It skips host discovery. The Quiz 3 scenario."}},
{id:"p7",title:"Service discovery",
idea:"After finding hosts, service discovery works out which OS, which services and which application software are running.",
body:`<p>Why? The service name and version tell you whether it has a known hole. Defensively, it finds rogue systems and unauthorized network service ports.</p><p>The slide's output example (192.168.19.12):</p>`+CODE(`PORT      STATE  SERVICE
22/tcp    open   ssh
80/tcp    open   http
135/tcp   open   msrpc
139/tcp   open   netbios-ssn
445/tcp   open   microsoft-ds
3389/tcp  open   ms-wbt-server      (Remote Desktop)`)+`<p>The last slide is a Host Discovery table from stationx: ${LT("-sL")} lists targets without scanning, ${LT("-sn")}, ${LT("-Pn")}, ${LT("-PS")} TCP SYN, ${LT("-PA")} TCP ACK, ${LT("-PU")} UDP, ${LT("-PR")} ARP, ${LT("-n")} no DNS.</p>`,
example:"You know a shop is open (port). Now you read the sign: pharmacy or grocery, and which brand of lock.",
mistake:"\"An open port means the machine is hacked.\" An open port is a running service. It is a danger if you do not need it or it is outdated.",
linkback:"The last step in the order of part 4.",
q:{text:"You found open ports and want each service's version:",opts:["nmap -sn","nmap -h","netdiscover -r","nmap -sV"],correct:3,why:"Service/version detection. Asked in Quizzes 1, 5 and 6."}},
{id:"p8",title:"The full nmap table (from the Revision file)",
idea:"The Cyber Revision file has more commands than the lecture. Memorize the basics and recognize the rest.",
body:TB(["Command","Meaning"],[[LT("nmap -p 80 IP"),"A specific port"],[LT("nmap -p- IP"),"All 65,535 ports"],[LT("nmap -p 1-1000 IP"),"A range"],[LT("nmap -F IP"),"The 100 most common ports"],[LT("nmap -sT IP"),"Full TCP connect"],[LT("nmap -sU IP"),"UDP"],[LT("nmap -A IP"),"Aggressive: OS, version, scripts, traceroute"],[LT("nmap -T0 … -T5"),"Speed: 0 slowest and quietest, 5 fastest and may miss results"],[LT("nmap --exclude IP"),"Exclude a host"],[LT("nmap -oN file IP"),"Save the output"],[LT("nmap --script vuln IP"),"Vulnerability scripts"]])+`<p>-sS is the TCP SYN scan: it does not complete the handshake, which is why it is called stealth. ${LT("nmap IP")} alone scans the top 1000 ports.</p>`,
example:"Like a washing machine: you use three programs every day and just know what the others are for.",
mistake:"-p- and -Pn look alike: the first is all ports, the second is no ping.",
linkback:"All an extension of the four commands in part 6.",
q:{text:"You want to scan every port on one server:",opts:["nmap -F IP","nmap -p- IP","nmap -sn IP","nmap -Pn IP"],correct:1,why:"-p- is all 65,535. -F is only the top 100."}}
];
const LECTURE=EX({key:"cyber-security/04",title:"Cyber Security - Lecture 4",course:CRS,number:4,
meta:META("Lecture 4","Network Reconnaissance: ping, netdiscover, nmap","Lec 4 Network Reconnaissance Tools, plus the nmap table in the Cyber Revision file"),parts:{ar:AR,en:EN},
drills:{nm:{choices:[{v:"sn",label:"nmap -sn"},{v:"pn",label:"nmap -Pn"},{v:"ss",label:"nmap -sS"},{v:"sv",label:"nmap -sV"},{v:"nd",label:"netdiscover -r"}],
ar:[{t:"الأجهزة الشغالة من غير فحص بورتات",a:"sn",why:"[[no port scan]]."},{t:"فحص هادي من غير لفت نظر",a:"ss",why:"[[stealth]]."},{t:"إصدارات الخدمات على سيرفر",a:"sv",why:"[[version]]."},{t:"اكتشاف سريع بـ ARP على الـ LAN",a:"nd",why:"أداة الـ [[LAN]]."},{t:"بورتات جهاز مانع الـ ping",a:"pn",why:"[[skip host discovery]]."},{t:"جدول فيه MAC و vendor لكل جهاز",a:"nd",why:"ناتج [[netdiscover]]."}],
en:[{t:"Live hosts without scanning ports",a:"sn",why:"No port scan."},{t:"A quiet scan that avoids attention",a:"ss",why:"Stealth."},{t:"Service versions on a server",a:"sv",why:"Version."},{t:"Quick ARP discovery on the LAN",a:"nd",why:"The LAN tool."},{t:"Ports of a host that blocks ping",a:"pn",why:"Skips host discovery."},{t:"A table with the MAC and vendor of each device",a:"nd",why:"netdiscover's output."}]}},
final:{ar:[
{text:"Footprinting اسم تاني لـ:",opts:["Service discovery","Topology discovery","Encryption","Port forwarding"],correct:1,part:"p1",why:"نص السلايد."},
{text:"أنهي مش فايدة دفاعية للـ topology discovery؟",opts:["بناء asset database","اكتشاف rogue hosts","تشفير الاتصالات","اكتشاف أخطاء الإعدادات"],correct:2,part:"p1",why:"الـ [[scan]] بيكتشف، مابيشفرش."},
{text:"الـ public IP بيجي من:",opts:["الـ ISP","الـ router","الـ DHCP server في البيت","الـ netdiscover"],correct:0,part:"p2",why:"[[assigned by your ISP]]."},
{text:"ping بيستخدم بروتوكول:",opts:["ARP","TCP","DNS","ICMP"],correct:3,part:"p3",why:"[[Internet Control Message Protocol]]."},
{text:"مضيف مردش على ping. الاستنتاج الصحيح:",opts:["مش موجود أكيد","ممكن يكون غير متاح","كل بورتاته مقفولة","اتخترق"],correct:1,part:"p3",why:"سؤال [[midterm]]: ممكن، مش أكيد."},
{text:"عايز الـ route table على Linux:",opts:["ipconfig","netdiscover -h","ip route","ping"],correct:2,part:"p3",why:"أو [[route -n]]."},
{text:"netdiscover مناسب لـ:",opts:["شبكة محلية LAN","الإنترنت كله","فحص إصدارات الخدمات","كسر الباسوردات"],correct:0,part:"p5",why:"بـ [[ARP]] على الشبكة المحلية."},
{text:"nmap -sn بيعمل:",opts:["فحص كل البورتات","فحص الإصدارات","فحص UDP","host discovery من غير port scan"],correct:3,part:"p6",why:"[[to discover without open port scan]]."},
{text:"أنهي أمر stealth؟",opts:["nmap -sn","nmap -sS","nmap -sV","nmap -A"],correct:1,part:"p6",why:"[[-A]] بالعكس، [[aggressive]]."},
{text:"تحديد الـ OS والخدمات بعد ما عرفنا الأجهزة اسمه:",opts:["Footprinting","DHCP","Service discovery","Tailgating"],correct:2,part:"p7",why:"الخطوة اللي بعد [[host discovery]]."},
{text:"كتبوا في إجابة الـ midterm أمر لاكتشاف الأجهزة على شبكة الجامعة. أنهي صح؟",opts:["netdiscover -r 198.168.16.1/24","netdiscover -sS 198.168.16.1","ipconfig -r 198.168.16.1/24","ping -sn 198.168.16.1/24"],correct:0,part:"p5",why:"[[-r]] مع [[netdiscover]]، أو [[nmap]] مع نفس المدى."}],
en:[
{text:"Footprinting is another name for:",opts:["Service discovery","Topology discovery","Encryption","Port forwarding"],correct:1,part:"p1",why:"The slide's text."},
{text:"Which is NOT a defensive use of topology discovery?",opts:["Building an asset database","Finding rogue hosts","Encrypting communication","Finding configuration errors"],correct:2,part:"p1",why:"A scan discovers; it does not encrypt."},
{text:"The public IP comes from:",opts:["The ISP","The router","The home DHCP server","netdiscover"],correct:0,part:"p2",why:"Assigned by your ISP."},
{text:"ping uses the protocol:",opts:["ARP","TCP","DNS","ICMP"],correct:3,part:"p3",why:"Internet Control Message Protocol."},
{text:"A host did not answer ping. The justified conclusion:",opts:["It certainly does not exist","It may be unreachable","All its ports are closed","It was hacked"],correct:1,part:"p3",why:"A midterm question: may, not certainly."},
{text:"You want the route table on Linux:",opts:["ipconfig","netdiscover -h","ip route","ping"],correct:2,part:"p3",why:"Or route -n."},
{text:"netdiscover is suited to:",opts:["A local network (LAN)","The whole internet","Checking service versions","Cracking passwords"],correct:0,part:"p5",why:"ARP on the local network."},
{text:"nmap -sn performs:",opts:["A scan of all ports","Version detection","A UDP scan","Host discovery without a port scan"],correct:3,part:"p6",why:"To discover without open port scan."},
{text:"Which one is the stealth command?",opts:["nmap -sn","nmap -sS","nmap -sV","nmap -A"],correct:1,part:"p6",why:"-A is the opposite, aggressive."},
{text:"Finding the OS and services after finding the hosts is:",opts:["Footprinting","DHCP","Service discovery","Tailgating"],correct:2,part:"p7",why:"The step after host discovery."},
{text:"The midterm answer needs a command to find devices on the university network. Which is right?",opts:["netdiscover -r 198.168.16.1/24","netdiscover -sS 198.168.16.1","ipconfig -r 198.168.16.1/24","ping -sn 198.168.16.1/24"],correct:0,part:"p5",why:"-r with netdiscover, or nmap with the same range."}]},
keyPoints:{ar:["[[Reconnaissance]] = [[mapping the attack surface]]، هجوم أو دفاع حسب التصريح.","[[Windows: ipconfig]] · [[Linux: ifconfig / ip addr]] · [[routes: ip route / route -n]].","[[ping]] = [[ICMP]]، وعدم الرد مش دليل إنه مش موجود.","[[netdiscover -r]] = أجهزة الـ [[LAN]] بـ [[ARP]] (IP, MAC, vendor).","[[-sn]] مفيش بورتات · [[-Pn]] مفيش [[ping]] · [[-sS]] هادي · [[-sV]] إصدارات · [[-p-]] كل البورتات.","جهاز غريب؟ اتأكد من هويته الأول."],
en:["Reconnaissance = mapping the attack surface; attack or defence depends on authorization.","Windows: ipconfig. Linux: ifconfig / ip addr. Routes: ip route / route -n.","ping = ICMP; no reply is not proof that the host is absent.","netdiscover -r = LAN devices by ARP (IP, MAC, vendor).","-sn no ports · -Pn no ping · -sS stealth · -sV versions · -p- all ports.","Unknown device? Verify its identity first."]},
glossary:[["Reconnaissance","استطلاع الشبكة","Mapping out the attack surface"],["Topology discovery / footprinting","رسم شكل الشبكة","Scanning for hosts, ranges, routes"],["Attack surface","كل النقط اللي ممكن يتدخل منها","All points that could be attacked"],["Rogue system","جهاز غير مصرح","Non-authorized host"],["DHCP","بيوزع الـ IPs","Assigns IP addresses"],["ICMP","بروتوكول ping","Protocol used by ping"],["ARP","بيربط الـ IP بالـ MAC","Maps IP to MAC on a LAN"],["Port","رقم الخدمة على الجهاز","Service number on a host"],["Service discovery","معرفة الخدمات والـ OS","Finding services, OS and software"],["Zenmap","واجهة nmap","GUI for nmap"]]
});
