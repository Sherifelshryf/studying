/* Cyber Security · Final review of Lectures 1-11: the pairs the exam confuses. */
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
const ROAD=UMB(640,150,"Course map",[["a",5,10,140,"Lec 1–2|CIA, roles, controls",44],["b",170,10,140,"Lec 3|actors, vectors",44],["c",335,10,140,"Lec 4–5|recon, vulnerabilities",44],["d",500,10,135,"Lec 7–9|people, malware",44],["e",250,95,150,"Lec 10–11|crypto, authentication",44]],[["a","b",""],["b","c",""],["c","d",""],["d","e","defences"]]);
const LC=s=>`<code dir="ltr" style="unicode-bidi:isolate">${s}</code>`;
const AR=[
{id:"p1",title:"المادة كلها في صورة",
idea:"بنحمي [[CIA]]، من [[threat actors]]، بيدخلوا من [[vulnerabilities]]، عن طريق ناس أو [[malware]]، وبندافع بـ [[controls, cryptography, authentication]].",
body:FG(ROAD,"ترتيب المحاضرات")+TB(["السؤال","الإجابة بتيجي من"],[["إيه اللي اتأثر؟","[[C / I / A / non-repudiation]]"],["مين عملها؟","[[threat actor]]"],["دخل منين؟","[[attack vector]]"],["استغل إيه؟","[[vulnerability type]]"],["خسرنا إيه؟","[[risk / impact]]"],["نعمل إيه؟","[[control type]]"]])+`<p>خطة الليلة: صفحات محاضرات 7 و 8 و 10 و 11 الأول (مفيش عليهم [[midterm]] ولا كويزات في الملفات)، بعدين صفحة الـ [[midterm]]، بعدين السيناريوهات، وآخر حاجة الـ [[cheat sheet]].</p>`,
example:"موظف ضغط على لينك، الملفات اتشفرت. اتأثر: [[availability]]. المهاجم: [[external]]. دخل: [[email]]. استغل: [[human]]. خسرنا: ملفات. الحل: تدريب قبل، و [[backup]] بعد.",
mistake:"تذاكر محاضرات 1 لـ 5 بس عشان عندك عليها كويزات. الـ [[final]] على الكل.",
linkback:"كل المحاضرات.",
q:{text:"\"الإيميل اللي فيه المرفق\" بيجاوب على أنهي سؤال؟",opts:["مين عملها","دخل منين","خسرنا إيه","نعمل إيه"],correct:1,why:"[[attack vector]]."}},
{id:"p2",title:"CIA والـ Controls: الأزواج اللي بتتلخبط",
idea:"[[CIA]] بيتحدد بالفعل اللي حصل. الـ [[control]] بيتحدد بالتوقيت (وظيفة) وباللي بينفذه (نوع).",
body:TB(["الزوج","الفرق"],[["[[Confidentiality / Integrity]]","اتشاف / اتغير"],["[[Integrity / Non-repudiation]]","البيانات اتغيرت / الشخص أنكر"],["[[Preventive / Detective]]","بيمنع / بيسجل ويبلغ"],["[[Detective / Corrective]]","أثناء / بعد"],["[[Preventive / Deterrent]]","بيمنع فعلاً / بيخوف بس (يافطة)"],["[[Technical / Operational]]","نظام بينفذه / شخص بينفذه"],["[[Policy / Control]]","المطلوب / اللي بينفذه"],["[[SOC / CIRT]]","مكان بيراقب / فريق بيستجيب"]]),
example:"كاميرا المحل: بتسجل ([[detective]]). يافطة \"المكان مراقب\": بتخوف ([[deterrent]]). الباب الحديد: بيمنع ([[preventive]]).",
mistake:"نفس الحاجة ليها تصنيفين: الـ [[firewall]] = [[technical]] (بينفذه نظام) و [[preventive]] (قبل). شوف السؤال عايز أنهي.",
linkback:"محاضرات 1 و 2.",
q:{text:"Log files: التصنيف بالتنفيذ وبالوظيفة:",opts:["Operational, preventive","Managerial, corrective","Technical, detective","Physical, deterrent"],correct:2,why:"نظام بيسجل، والسلايد حاطط [[logs]] مثال على [[detective]]."}},
{id:"p3",title:"Actors و Vectors",
idea:"الـ [[actor]] بيتحدد بالصلاحية والدافع. الـ [[vector]] هو الطريق.",
body:TB(["الزوج","الفرق"],[["[[Insider / External]]","عنده صلاحية / معندوش (مش المكان)"],["[[Intent / Motivation]]","عايز إيه / ليه"],["[[White / Gray / Black]]","بتصريح / من غير تصريح ومابيستغلش / من غير تصريح ولمصلحته"],["[[Script kiddie / APT]]","أدوات جاهزة / دولة، صبر، وصول مستمر"],["[[Threat / Risk]]","اللي ممكن يضر / احتمال وأثر"],["[[Direct access / Removable media]]","جهاز مفتوح أو [[boot disk]] / يخدع موظف يركب [[USB]]"],["[[Drive-by download]]","[[web]]: فتح الموقع كفاية"]]),
example:"مقاول معاه [[VPN]] وسرق بيانات من بيته: [[insider]] رغم إنه بره المبنى.",
mistake:"[[Unintentional]] برضه [[threat]]. الموظف اللي مسح ملف بالغلط [[threat actor]].",
linkback:"محاضرة 3.",
q:{text:"باحث لقى ثغرة من غير إذن، بلغ الشركة وطلب bug bounty من غير تهديد:",opts:["Gray hat","Black hat","White hat","State actor"],correct:0,why:"من غير [[authorization]]، بس مااستغلهاش ولا ابتز."}},
{id:"p4",title:"الأوامر",
idea:"اسأل: نظام إيه؟ وعايز إيه؟ والأمر هييجي لوحده.",
body:TB(["عايز","الأمر"],[["إعدادات الشبكة [[Windows]]",LC("ipconfig")],["إعدادات الشبكة [[Linux]]",LC("ifconfig")+" أو "+LC("ip addr")],["جهاز بيرد؟",LC("ping IP")],["المسارات",LC("ip route")+" أو "+LC("route -n")],["أجهزة الـ [[LAN]] بـ [[ARP]]",LC("netdiscover -r range")],["أجهزة من غير بورتات",LC("nmap -sn range")],["بورتات جهاز مانع [[ping]]",LC("nmap -Pn IP")],["هادي",LC("nmap -sS IP")],["الإصدارات",LC("nmap -sV IP")],["كل البورتات",LC("nmap -p- IP")]]),
example:"\"أعرف عنواني، مين حواليا، أبوابهم إيه، وراها إيه\" = [[ipconfig, -sn, scan, -sV]].",
mistake:"[[route -n]] و [[ifconfig]] في اختيارات سؤال [[Windows]]. دول [[Linux]].",
linkback:"محاضرة 4 والسيناريوهات 21 لـ 25.",
q:{text:"جدول طالع فيه IP و MAC و vendor. ده ناتج:",opts:["ping","ip route","nmap -sV","netdiscover"],correct:3,why:"[[nmap -sV]] بيطلع [[port, state, service, version]]."}},
{id:"p5",title:"أنواع الثغرات",
idea:"[[Human]] تصرف · [[software]] كود · [[hardware]] جهاز · [[configuration]] ظبط.",
body:TB(["الزوج","الفرق"],[["[[Zero-day / Legacy]]","الـ [[patch]] لسه / الـ [[patch]] مش جاي أبداً"],["[[Default settings / Unsecured root]]","إعدادات المصنع / حساب بصلاحية كاملة من غير حماية"],["[[Open permissions / Open ports]]","ملفات / خدمات شبكة"],["[[Unsecure protocol / Weak encryption]]","مفيش تشفير أصلاً / فيه بس ضعيف"],["[[Breach / Exfiltration]]","وصول من غير تصريح / نقل لبره"],["[[Vulnerability / Exploit]]","الضعف / الطريقة اللي بتستغله"]])+`<p>الحلول: [[human]] تدريب · [[zero-day mitigations]] · [[legacy]] عزل · [[permissions least privilege]] · [[ports disable + restrict IP]] · [[cleartext]] بروتوكول مشفر.</p>`,
example:"[[HTTP]] = جواب من غير ظرف. [[WEP]] = ظرف بيتفتح بالبخار.",
mistake:"[[Legacy]] = [[software]] في الـ [[midterm]]. وراوتر قديم فيه عيب [[hardware/firmware]] = [[hardware]] في السيناريوهات.",
linkback:"محاضرة 5.",
q:{text:"بيانات اتشفرت بطريقة قديمة سهلة الكسر:",opts:["Unsecure protocol","Weak encryption","Open ports","Legacy hardware"],correct:1,why:"فيه تشفير، بس ضعيف."}},
{id:"p6",title:"Social engineering",
idea:"اسأل: القناة إيه، ومين الهدف، والموظف كان عارف؟",
body:TB(["الزوج","الفرق"],[["[[Tailgating / Piggybacking]]","من غير علمه / بموافقته"],["[[Shoulder surfing / Lunchtime]]","بيتفرج / بيستخدم جهازك المفتوح"],["[[Phishing / Spear phishing]]","للكل / لشخص بمعلوماته"],["[[Spear / Whaling]]","أي شخص محدد / إدارة عليا"],["[[Phishing / Vishing]]","إيميل وموقع / صوت"],["[[Impersonation / Phishing]]","انتحال مباشر / انتحال + [[spoofing]]"]]),
example:"نفس النصاب: بعت لألف ([[phishing]])، بعتلك باسمك ([[spear]])، بعت لمديرك ([[whaling]])، اتصل ([[vishing]]).",
mistake:"[[Cyber Revision]] سيناريو 9 قابل الاتنين [[tailgating (or piggybacking)]] لأن الموقف مش محدد. لو السؤال ذكر [[permission]] لازم تختار [[piggybacking]].",
linkback:"محاضرة 7.",
q:{text:"مكالمة VoIP من \"الدعم الفني\" بتطلب الكود:",opts:["Whaling","Dumpster diving","Vishing","Shoulder surfing"],correct:2,why:"قناة صوتية."}},
{id:"p7",title:"Malware",
idea:"اسم الدخول ([[virus, worm, Trojan]]) غير اسم الفعل ([[spyware, ransomware, rootkit]]).",
body:TB(["الزوج","الفرق"],[["[[Virus / Worm]]","محتاج ملف مضيف / لوحده على الشبكة"],["[[Trojan / PUP]]","خبيث مستخبي / مزعج ومش أكيد خبيث"],["[[Non-resident / Memory resident]]","بيقف مع البرنامج / بيفضل في الذاكرة"],["[[Backdoor / RAT]]","أي دخول من غير [[authentication]] / [[malware]] بيعمل كده"],["[[Bot / Botnet]]","جهاز / مجموعة بأمر واحد"],["[[Trojan / Rootkit]]","بيبان كـ [[process]] / [[SYSTEM]] فيستخبى"],["[[Ransomware / Crypto-malware]]","تخويف سهل الحل / تشفير فعلي محتاج [[backup]]"],["[[Signature / UEBA]]","شكل معروف / سلوك غريب"]]),
example:"[[Cryptolocker]] = [[Trojan]] في الدخول و [[crypto-malware]] في الفعل.",
mistake:"\"[[CPU]] عالي = [[malware]]\". سبب للتحقيق مش دليل.",
linkback:"محاضرات 8 و 9.",
q:{text:"أنهي وصف لـ worm؟",opts:["ماكرو في ملف Excel","بينتقل عبر الشبكة باستغلال ثغرة من غير مستخدم","toolbar نزل مع برنامج","بيسجل الكيبورد"],correct:1,why:"[[without user intervention]]."}},
{id:"p8",title:"Cryptography",
idea:"[[Hash]] = اتغير ولا لأ. [[Symmetric]] = سر بسرعة. [[Asymmetric]] = سر + هوية.",
body:TB(["","[[Hash]]","[[Symmetric]]","[[Asymmetric]]"],[["مفاتيح","0","1","2"],["بيرجع؟","لأ","أيوه","أيوه"],["بيحقق","[[integrity]]","[[confidentiality]]","[[confidentiality + identity]]"],["سرعة","سريع","سريع جداً","بطيء"],["مثال","[[SHA-256, MD5]]","(السلايد مذكرش اسم)","[[RSA]]"],["مشكلة","[[collision]] نادر","توصيل المفتاح","[[overhead]]"]])+`<p>سر لـ [[Bob]]: شفر بالـ [[public]] بتاع [[Bob]]، ويفك بالـ [[private]] بتاعه.</p>`,
example:"ملف حملته: [[hash]]. هارد كامل: [[symmetric]]. أول مرة تكلم حد غريب بسرية: [[asymmetric]].",
mistake:"[[Symmetric]] مابيثبتش هوية ولا [[integrity]] حسب السلايد، لأن الاتنين معاهم نفس المفتاح.",
linkback:"محاضرة 10.",
q:{text:"أنهي خاصية مشتركة بين symmetric و asymmetric ومش في الـ hash؟",opts:["مفتاحين","طول ثابت","ممكن ترجع للـ plaintext","مابتحتاجش مفتاح"],correct:2,why:"الـ [[hash]] [[one-way]]."}},
{id:"p9",title:"Authentication",
idea:"مين؟ اثبت. مسموحلك؟ اتسجل. والـ [[MFA]] بتتعد بالأنواع.",
body:TB(["الزوج","الفرق"],[["[[Identification / Authentication]]","حساب باسمك / إثبات إنه انت"],["[[Authentication / Authorization]]","دخلت / مسموح تعمل إيه"],["[[Authorization / Accounting]]","حقوق / تسجيل"],["[[Subject / Object]]","بيطلب / المورد"],["[[Know / Have]]","باسورد حافظه / كود جاي على موبايلك"],["[[Physiological / Behavioral]]","بصمة / مشية"],["[[2-step / 2FA]]","خطوتين ممكن نفس النوع / نوعين مختلفين"]]),
example:"رقم الجلوس ([[identification]])، البطاقة ([[authentication]])، لجنة 5 بس ([[authorization]])، كشف الإمضا ([[accounting]]).",
mistake:"باسورد و [[PIN]] مش [[2FA]]. كارت و [[PIN]] هي.",
linkback:"محاضرة 11.",
q:{text:"الـ ACL بتخدم أنهي عملية؟",opts:["Authorization","Identification","Hashing","Accounting"],correct:0,why:"[[READ]] مسموح و [[WRITE]] ممنوع."}},
{id:"p10",title:"صنف بسرعة",
idea:"20 كلمة من المادة كلها. كل واحدة تبع أنهي موضوع؟",
body:`<h3>[[Attack, weakness, defence]]?</h3><div class="drill" data-drill="mix"></div>`,
example:"لو خلصتهم صح في دقيقتين، انت جاهز.",
mistake:"[[Backdoor]] ممكن تيجي [[malware]] أو ضعف في الظبط. اقرا السياق.",
linkback:"كل اللي فات.",
q:{text:"أنهي واحد مش defence؟",opts:["Sandbox","MFA","Patch management","Dumpster diving"],correct:3,why:"تقنية هجوم."}}
];
const EN=[
{id:"p1",title:"The whole course in one picture",
idea:"We protect CIA from threat actors, who enter through vulnerabilities, by people or malware, and we defend with controls, cryptography and authentication.",
body:FG(ROAD,"The order of the lectures")+TB(["Question","The answer comes from"],[["What was affected?","C / I / A / non-repudiation"],["Who did it?","Threat actor"],["How did they get in?","Attack vector"],["What did they use?","Vulnerability type"],["What did we lose?","Risk / impact"],["What do we do?","Control type"]])+`<p>Tonight's plan: the pages of Lectures 7, 8, 10 and 11 first (no midterm or quizzes on them in the files), then the midterm page, then the scenarios, and the cheat sheet last.</p>`,
example:"An employee clicked a link and files were encrypted. Affected: availability. Attacker: external. Way in: email. Used: human. Lost: files. Fix: training before, backup after.",
mistake:"Studying only Lectures 1 to 5 because you have quizzes on them. The final covers everything.",
linkback:"All lectures.",
q:{text:"\"The email with the attachment\" answers which question?",opts:["Who did it","How did they get in","What did we lose","What do we do"],correct:1,why:"The attack vector."}},
{id:"p2",title:"CIA and controls: the confusing pairs",
idea:"CIA is decided by what happened. A control is decided by timing (function) and by who carries it out (category).",
body:TB(["Pair","Difference"],[["Confidentiality / Integrity","Seen / changed"],["Integrity / Non-repudiation","Data changed / a person denies"],["Preventive / Detective","Blocks / records and reports"],["Detective / Corrective","During / after"],["Preventive / Deterrent","Really blocks / only discourages (a sign)"],["Technical / Operational","A system does it / a person does it"],["Policy / Control","What is required / what enforces it"],["SOC / CIRT","A place that monitors / a team that responds"]]),
example:"A shop camera records (detective). A \"camera in use\" sign discourages (deterrent). The steel door blocks (preventive).",
mistake:"One thing has two labels: a firewall is technical (a system does it) and preventive (before). See which one the question wants.",
linkback:"Lectures 1 and 2.",
q:{text:"Log files, by implementation and by function:",opts:["Operational, preventive","Managerial, corrective","Technical, detective","Physical, deterrent"],correct:2,why:"A system records, and the slide gives logs as the detective example."}},
{id:"p3",title:"Actors and vectors",
idea:"The actor is decided by permission and motive. The vector is the route.",
body:TB(["Pair","Difference"],[["Insider / External","Has permission / does not (not the place)"],["Intent / Motivation","What they want / why"],["White / Gray / Black","Authorized / not authorized but does not exploit / not authorized, for own benefit"],["Script kiddie / APT","Ready tools / a nation, patience, continuing access"],["Threat / Risk","What could harm / likelihood and impact"],["Direct access / Removable media","Open machine or boot disk / tricking an employee into connecting a USB"],["Drive-by download","Web: opening the site is enough"]]),
example:"A contractor with VPN access who steals data from home is an insider, though outside the building.",
mistake:"Unintentional still counts as a threat. The employee who deletes a file by mistake is a threat actor.",
linkback:"Lecture 3.",
q:{text:"A researcher finds a flaw without permission, reports it and asks for a bug bounty without threats:",opts:["Gray hat","Black hat","White hat","State actor"],correct:0,why:"No authorization, but no exploitation or extortion."}},
{id:"p4",title:"The commands",
idea:"Ask: which system, and what do I want? The command follows.",
body:TB(["You want","Command"],[["Network configuration, Windows",LC("ipconfig")],["Network configuration, Linux",LC("ifconfig")+" or "+LC("ip addr")],["Does a host answer?",LC("ping IP")],["Routes",LC("ip route")+" or "+LC("route -n")],["LAN devices by ARP",LC("netdiscover -r range")],["Hosts without ports",LC("nmap -sn range")],["Ports of a host that blocks ping",LC("nmap -Pn IP")],["Quiet",LC("nmap -sS IP")],["Versions",LC("nmap -sV IP")],["All ports",LC("nmap -p- IP")]]),
example:"\"My address, who is around, which doors, what is behind them\" = ipconfig, -sn, scan, -sV.",
mistake:"route -n and ifconfig among the options of a Windows question. They are Linux.",
linkback:"Lecture 4 and scenarios 21 to 25.",
q:{text:"A table shows IP, MAC and vendor. It is the output of:",opts:["ping","ip route","nmap -sV","netdiscover"],correct:3,why:"nmap -sV shows port, state, service, version."}},
{id:"p5",title:"Vulnerability types",
idea:"Human = behaviour, software = code, hardware = device, configuration = setup.",
body:TB(["Pair","Difference"],[["Zero-day / Legacy","Patch not yet / patch never"],["Default settings / Unsecured root","Factory settings / full-rights account without protection"],["Open permissions / Open ports","Files / network services"],["Unsecure protocol / Weak encryption","No encryption at all / there is, but weak"],["Breach / Exfiltration","Unauthorized access / moved outside"],["Vulnerability / Exploit","The weakness / the technique that uses it"]])+`<p>Fixes: human = training · zero-day = mitigations · legacy = isolate · permissions = least privilege · ports = disable + restrict by IP · cleartext = encrypted protocol.</p>`,
example:"HTTP is a letter without an envelope. WEP is an envelope that opens with steam.",
mistake:"Legacy = software in the midterm. An old router with a hardware/firmware flaw = hardware in the scenarios.",
linkback:"Lecture 5.",
q:{text:"Data is encrypted with an old method that is easy to break:",opts:["Unsecure protocol","Weak encryption","Open ports","Legacy hardware"],correct:1,why:"There is encryption, but it is weak."}},
{id:"p6",title:"Social engineering",
idea:"Ask: which channel, who is the target, and did the employee know?",
body:TB(["Pair","Difference"],[["Tailgating / Piggybacking","Without knowledge / with permission"],["Shoulder surfing / Lunchtime","Watches / uses your open machine"],["Phishing / Spear phishing","Everyone / one person, with their details"],["Spear / Whaling","Any specific person / top management"],["Phishing / Vishing","Email and site / voice"],["Impersonation / Phishing","Direct pretending / pretending + spoofing"]]),
example:"One fraudster: messages a thousand (phishing), messages you by name (spear), messages your director (whaling), calls (vishing).",
mistake:"Cyber Revision scenario 9 accepts tailgating (or piggybacking) because the case is not specific. If permission is mentioned, choose piggybacking.",
linkback:"Lecture 7.",
q:{text:"A VoIP call from \"technical support\" asks for the code:",opts:["Whaling","Dumpster diving","Vishing","Shoulder surfing"],correct:2,why:"A voice channel."}},
{id:"p7",title:"Malware",
idea:"The name of the entry (virus, worm, Trojan) differs from the name of the action (spyware, ransomware, rootkit).",
body:TB(["Pair","Difference"],[["Virus / Worm","Needs a host file / alone on the network"],["Trojan / PUP","Hidden and malicious / annoying, not surely malicious"],["Non-resident / Memory resident","Stops with the program / stays in memory"],["Backdoor / RAT","Any access around authentication / malware that does it"],["Bot / Botnet","One / a group under one control"],["Trojan / Rootkit","Shows as a process / SYSTEM, so it hides"],["Ransomware / Crypto-malware","Scare, easy to fix / real encryption, needs a backup"],["Signature / UEBA","A known shape / odd behaviour"]]),
example:"Cryptolocker is a Trojan by entry and crypto-malware by action.",
mistake:"\"High CPU = malware.\" A reason to investigate, not proof.",
linkback:"Lectures 8 and 9.",
q:{text:"Which describes a worm?",opts:["A macro in an Excel file","Moves over the network through a vulnerability, without a user","A toolbar installed with a program","Records the keyboard"],correct:1,why:"Without user intervention."}},
{id:"p8",title:"Cryptography",
idea:"Hash = changed or not. Symmetric = a secret, fast. Asymmetric = a secret + identity.",
body:TB(["","Hash","Symmetric","Asymmetric"],[["Keys","0","1","2"],["Reversible?","No","Yes","Yes"],["Gives","Integrity","Confidentiality","Confidentiality + identity"],["Speed","Fast","Very fast","Slow"],["Example","SHA-256, MD5","(none named in the slides)","RSA"],["Problem","Rare collision","Delivering the key","Overhead"]])+`<p>A secret for Bob: encrypt with Bob's public key; Bob decrypts with his private key.</p>`,
example:"A downloaded file: hash. A whole disk: symmetric. First private contact with a stranger: asymmetric.",
mistake:"By the slide, symmetric proves neither identity nor integrity, because both hold the same key.",
linkback:"Lecture 10.",
q:{text:"Which property is shared by symmetric and asymmetric but not by a hash?",opts:["Two keys","Fixed length","The plaintext can be recovered","No key needed"],correct:2,why:"A hash is one-way."}},
{id:"p9",title:"Authentication",
idea:"Who? Prove it. Allowed? Logged. And MFA is counted by types.",
body:TB(["Pair","Difference"],[["Identification / Authentication","An account in your name / proof that it is you"],["Authentication / Authorization","You are in / what you may do"],["Authorization / Accounting","Rights / log"],["Subject / Object","Requests / the resource"],["Know / Have","A memorized password / a code sent to your phone"],["Physiological / Behavioral","Fingerprint / gait"],["2-step / 2FA","Two steps, maybe one type / two different types"]]),
example:"Seat number (identification), ID card (authentication), hall 5 only (authorization), signature sheet (accounting).",
mistake:"Password + PIN is not 2FA. Card + PIN is.",
linkback:"Lecture 11.",
q:{text:"The ACL serves which process?",opts:["Authorization","Identification","Hashing","Accounting"],correct:0,why:"READ allowed and WRITE denied."}},
{id:"p10",title:"Classify quickly",
idea:"Twenty words from the whole course. What is each one?",
body:`<h3>Attack, weakness or defence?</h3><div class="drill" data-drill="mix"></div>`,
example:"All correct in two minutes means you are ready.",
mistake:"A backdoor can come from malware or from a configuration weakness. Read the context.",
linkback:"Everything so far.",
q:{text:"Which one is not a defence?",opts:["Sandbox","MFA","Patch management","Dumpster diving"],correct:3,why:"It is an attack technique."}}
];
const MX=[["Whaling","A"],["Default password","W"],["SHA-256 check","D"],["Keylogger","A"],["Open permissions","W"],["Least privilege","D"],["Man-in-the-middle","A"],["Legacy platform","W"],["Smart card + PIN","D"],["Botnet DDoS","A"],["Cleartext protocol","W"],["Network isolation","D"],["Tailgating","A"],["Untrained staff","W"],["Up to date backups","D"],["Rootkit","A"],["Zero-day flaw","W"],["UEBA","D"],["Drive-by download","A"],["Audit log","D"]].map(([t,a])=>({t,a}));
const LECTURE=EX({key:"cyber-security/r03",title:"Cyber Security - Final review",course:CRS,number:3,
meta:META("مراجعة الـ Final","All lectures 1–11: what the exam confuses","all the lectures"),parts:{ar:AR,en:EN},
drills:{mix:{choices:[{v:"A",label:"Attack"},{v:"W",label:"Weakness"},{v:"D",label:"Defence"}],ar:MX,en:MX}},
final:{ar:[
{text:"إشارة تحذير بعقوبة قانونية على الباب:",opts:["Preventive","Deterrent","Corrective","Compensating"],correct:1,part:"p2",why:"بتخوف بس."},
{text:"عزل جهاز قديم بدل الـ patch:",opts:["Detective","Deterrent","Compensating","Managerial"],correct:2,part:"p2",why:"بديل بنفس الحماية."},
{text:"جماعة سربت مستندات شركة عشان قضية بيئية:",opts:["Hacktivists","APT","Script kiddies","White hats"],correct:0,part:"p3",why:"قضية."},
{text:"Nmap قال 443 open. الخطوة الجاية لمعرفة إصدار السيرفر:",opts:["ping","netdiscover -h","nmap -sn","nmap -sV"],correct:3,part:"p4",why:"[[service discovery]]."},
{text:"أنهي زوج صح؟",opts:["Legacy: انتظر patch","Zero-day: mitigations","Open ports: تدريب","Human: firmware update"],correct:1,part:"p5",why:"الـ [[patch]] لسه مانزلش."},
{text:"واحد بص على شاشة موظف في المترو وعرف الـ PIN:",opts:["Lunchtime","Vishing","Shoulder surfing","Piggybacking"],correct:2,part:"p6",why:"بيتفرج."},
{text:"رسالة: \"حدث بياناتك\" وصلت لكل عملاء البنك ولينكها موقع مزيف:",opts:["Phishing","Whaling","Spear phishing","Dumpster diving"],correct:0,part:"p6",why:"عام + [[spoofing]]."},
{text:"أي حاجة بتخلي malware يعيش بعد restart اسمها:",opts:["Collision","Escalation","Exfiltration","Persistence"],correct:3,part:"p7",why:"عن طريق [[registry]] أو [[service]]."},
{text:"DDoS محتاج غالباً:",opts:["Keylogger","Botnet","Macro","Fob"],correct:1,part:"p7",why:"أجهزة كتير."},
{text:"Alice عايزة سرعة وبيانات كتير، ومشكلتها توصيل المفتاح. بتستخدم:",opts:["Hash","Asymmetric","Symmetric","Obscurity"],correct:2,part:"p8",why:"سريع، والعيب [[key distribution]]."},
{text:"مين يقدر يفك رسالة اتشفرت بـ private key بتاع Bob؟",opts:["أي حد معاه public key بتاع Bob","Bob بس","محدش","Mallory بس"],correct:0,part:"p8",why:"كل مفتاح بيعكس التاني، عشان كده دي بتثبت هوية [[Bob]] مش سرية."},
{text:"تنبيه إن حد حاول يفتح ملف ممنوع:",opts:["Identification","Authentication","Authorization","Accounting"],correct:3,part:"p9",why:"[[alerting when unauthorized use is attempted]]."},
{text:"Fob + smart card:",opts:["2FA","عامل واحد","3FA","Biometric"],correct:1,part:"p9",why:"الاتنين [[something you have]]."},
{text:"باسورد متخزن hash. موظف سرق الملف. ليه أحسن من plaintext؟",opts:["الملف مابيتسرقش","الـ hash أقصر","مايقدرش يرجع الـ hash للباسورد","الـ hash سري"],correct:2,part:"p8",why:"[[one-way]]."}],
en:[
{text:"A sign on the door warning of legal penalties:",opts:["Preventive","Deterrent","Corrective","Compensating"],correct:1,part:"p2",why:"It only discourages."},
{text:"Isolating an old machine instead of patching it:",opts:["Detective","Deterrent","Compensating","Managerial"],correct:2,part:"p2",why:"A substitute with the same protection."},
{text:"A group leaks a company's documents for an environmental cause:",opts:["Hacktivists","APT","Script kiddies","White hats"],correct:0,part:"p3",why:"A cause."},
{text:"Nmap says 443 is open. The next step to learn the server's version:",opts:["ping","netdiscover -h","nmap -sn","nmap -sV"],correct:3,part:"p4",why:"Service discovery."},
{text:"Which pair is right?",opts:["Legacy: wait for a patch","Zero-day: mitigations","Open ports: training","Human: firmware update"],correct:1,part:"p5",why:"The patch is not out yet."},
{text:"Someone looks at an employee's screen in the metro and learns the PIN:",opts:["Lunchtime","Vishing","Shoulder surfing","Piggybacking"],correct:2,part:"p6",why:"Watching."},
{text:"\"Update your details\" goes to all bank customers with a link to a fake site:",opts:["Phishing","Whaling","Spear phishing","Dumpster diving"],correct:0,part:"p6",why:"General + spoofing."},
{text:"What lets malware survive a restart is called:",opts:["Collision","Escalation","Exfiltration","Persistence"],correct:3,part:"p7",why:"Through the registry or a service."},
{text:"A DDoS usually needs a:",opts:["Keylogger","Botnet","Macro","Fob"],correct:1,part:"p7",why:"Many machines."},
{text:"Alice wants speed for much data, and her problem is delivering the key. She uses:",opts:["Hash","Asymmetric","Symmetric","Obscurity"],correct:2,part:"p8",why:"Fast; its drawback is key distribution."},
{text:"Who can decrypt a message encrypted with Bob's private key?",opts:["Anyone with Bob's public key","Bob only","Nobody","Mallory only"],correct:0,part:"p8",why:"Each key reverses the other, so this proves it is Bob but gives no secrecy."},
{text:"An alert that someone tried to open a forbidden file:",opts:["Identification","Authentication","Authorization","Accounting"],correct:3,part:"p9",why:"Alerting when unauthorized use is attempted."},
{text:"Fob + smart card:",opts:["2FA","One factor","3FA","Biometric"],correct:1,part:"p9",why:"Both are something you have."},
{text:"Passwords are stored as hashes and an employee steals the file. Why is it better than plaintext?",opts:["The file cannot be stolen","A hash is shorter","The hash cannot be turned back into the password","The hash is secret"],correct:2,part:"p8",why:"One-way."}]},
keyPoints:{ar:["اتأثر إيه؟ مين؟ منين؟ استغل إيه؟ خسرنا إيه؟ الحل؟","اتشاف [[C]] · اتغير [[I]] · مش واصل [[A]] · أنكر [[NR]].","قبل [[preventive]] · أثناء [[detective]] · بعد [[corrective]].","[[Worm]] لوحده · [[virus]] محتاج ملف · [[rootkit]] بصلاحية [[SYSTEM]].","[[Hash]] 0 مفاتيح · [[symmetric]] 1 · [[asymmetric]] 2.","[[MFA]] = أنواع مختلفة."],
en:["What was affected? Who? How? What weakness? What loss? What fix?","Seen C · changed I · unreachable A · denied NR.","Preventive before · detective during · corrective after.","Worm alone · virus needs a file · rootkit has SYSTEM rights.","Hash 0 keys · symmetric 1 · asymmetric 2.","MFA = different types."]},
glossary:[["CIA","السرية والسلامة والإتاحة","Confidentiality, integrity, availability"],["NR","عدم الإنكار","Non-repudiation"],["APT","تهديد متقدم مستمر","Advanced persistent threat"],["MITM","مهاجم في النص","Man-in-the-middle"],["RAT","تحكم عن بعد خبيث","Remote access trojan"],["MFA","أكتر من نوع عامل","Multi-factor authentication"]]
});
