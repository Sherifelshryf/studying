/* Cyber Security · Lecture 3 · Threat actors and attack vectors. Source: Lec 3 threat actors and attack vectore.pdf. */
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
const REL=UMB(620,190,"Threat actor uses an attack vector to exploit a vulnerability in an asset",[["a",10,20,130,"Threat actor|who"],["v",175,20,130,"Attack vector|how"],["u",340,20,130,"Vulnerability|weak point"],["s",500,20,110,"Asset|what"],["r",215,125,210,"Risk = likelihood × impact|of all this happening",44]],[["a","v",""],["v","u",""],["u","s",""],["u","r","","r"]]);
const AR=[
{id:"p1",title:"Asset و Vulnerability",
idea:"[[Asset]] = الحاجة اللي بنحميها. [[Vulnerability]] = نقطة ضعف فيها.",
body:`<p>[[Assets include people, property, and information]].</p><p>[[Vulnerability]]: [[a weak point, flaw, error, or gap in the security environment of an asset]]. الـ [[threat]] بيستغلها عشان يدخل من غير تصريح.</p><p>أمثلة السلايد:</p><ul><li>[[Improperly configured or installed hardware or software]]</li><li>[[Delays in applying and testing patches]]</li><li>[[Untested software and firmware patches]]</li><li>[[Unsecure communication protocols]]</li><li>[[Poorly designed network architecture]]</li><li>[[Insecure password usage]]</li></ul>`,
example:"الشقة = [[asset]]. شباك المطبخ اللي مش بيقفل = [[vulnerability]]. لسه محدش دخل، بس الضعف موجود.",
mistake:"\"مفيش حد هاجمنا يبقى مفيش [[vulnerability]]\". الضعف موجود سواء اتستغل ولا لأ. وكمان الـ [[patch]] نفسه لو متجربش ممكن يبقى مشكلة.",
linkback:"الـ [[controls]] في المحاضرة اللي فاتت معمولة عشان تقفل نقط الضعف دي.",
q:{text:"أنهي واحدة vulnerability؟",opts:["هاكر عايز يسرق بيانات","خسارة نص مليون جنيه","شركة سايبة الـ patches متأخرة 3 شهور","رسالة phishing"],correct:2,why:"نقطة ضعف جوانا. الهاكر [[threat actor]]، والخسارة [[impact]]، والرسالة [[vector]]."}},
{id:"p2",title:"Threat",
idea:"[[Threat]] = أي حاجة عندها [[potential to harm an asset]].",
body:`<ul><li>هي احتمال إن حد أو حاجة تستغل [[vulnerability]] وتكسر الأمن.</li><li>ممكن تكون [[intentional or unintentional]].</li><li>الشخص أو الحاجة اللي وراها = [[threat actor]].</li><li>الطريقة أو الأداة = [[attack vector]].</li></ul>`+FG(REL,"العلاقة كلها في سطر: مين، إزاي، من أنهي ضعف، على إيه"),
example:"موظف غلط ومسح فولدر العملاء: مفيش هاكر، بس ده [[unintentional threat]].",
mistake:"\"أي [[threat]] وراها مجرم\". لأ: موظف مصرح له غلط من غير قصد = [[threat]] برضه. سؤال [[midterm]].",
linkback:"الـ [[vulnerability]] جوانا، والـ [[threat]] جاية عليها.",
q:{text:"موظف مصرح له مسح ملفات مهمة بالغلط. ده بيثبت إن:",opts:["الـ threat ممكن تكون unintentional","لازم يكون فيه malware","ده zero-day","كل threat actor مجرم"],correct:0,why:"[[intentional or unintentional]]."}},
{id:"p3",title:"Risk",
idea:"[[Risk]] = [[likelihood and impact]] بتوع إن [[threat actor]] يستغل [[vulnerability]].",
body:`<p>عشان تقيّم الـ [[risk]]: حدد الـ [[vulnerability]]، وبعدين قدّر احتمال استغلالها، وبعدين الأثر لو نجح. الـ [[revision]] كتبها: [[Likelihood × Impact]].</p>`+TB(["[[Likelihood]]","[[Impact]]","النتيجة"],[["عالي","عالي","خطر كبير، ابدأ بيه"],["عالي","قليل","متوسط"],["قليل","عالي","متوسط، ماتتجاهلوش"],["قليل","قليل","خطر قليل"]])+`<p>(الجدول إضافي للتوضيح، والسلايد راسم عداد من [[low]] لـ [[high]].)</p><h3>[[Vulnerability]] ولا [[Threat]] ولا [[Risk]]؟</h3><div class="drill" data-drill="vtr"></div>`,
example:"سيرفر تجارب فيه ثغرة، بس بياناته وهمية ومش على النت: [[vulnerability]] موجودة و [[risk]] قليل.",
mistake:"تكتب في السيناريو \"الخطر هو كلمة السر الضعيفة\". دي [[vulnerability]]. الـ [[risk]] لازم يبقى فيه خسارة: \"فقد [[integrity]] و [[availability]] لبيانات المرضى\".",
linkback:"3 كلمات بترتيب: ضعف، ومين ممكن يستغله، وإيه اللي هيحصل.",
q:{text:"ثغرة معروفة في نظام بياناته قليلة القيمة واحتمال استغلالها ضعيف. الـ risk:",opts:["عالي لأن الثغرة موجودة","صفر","بيتحدد بهوية المهاجم بس","قليل لأن الاحتمال والأثر قليلين"],correct:3,why:"بيعتمد على الاتنين مع بعض. وجود الثغرة لوحده مش كفاية."}},
{id:"p4",title:"Internal و External",
idea:"الفرق هو الصلاحية: [[internal (insider)]] عنده [[permissions]] على النظام، و [[external]] مالوش حساب ولا تصريح.",
body:`<ul><li><strong>[[Insider]]</strong>: غالباً موظف، وممكن [[contractors and business partners]]. السلايد راسم 3 أنواع: [[Negligent, Malicious, Compromised]].</li><li><strong>[[External]]</strong>: لازم يتسلل بـ [[malware]] و/أو [[social engineering]]. وممكن يهاجم [[remotely]] أو [[on-premises]] (يقتحم المقر).</li></ul><p>[[It is the threat actor that is defined as external, rather than the attack method]].</p>`,
example:"حرامي كسر باب الشركة وقعد على كمبيوتر جوه: هو [[external]] مع إنه جوه المبنى. فني الصيانة اللي معاه حساب: [[insider]] مع إنه مش موظف.",
mistake:"تصنف بالمكان. المكان مش مهم؛ اسأل: معاه [[authorized access]] ولا لأ؟",
linkback:"أول صفة من صفات الـ [[threat actor]] اللي عرفناه في الجزء 2.",
q:{text:"فني شركة خارجية معاه حساب على السيستم وأساء استخدامه. ده:",opts:["External لأنه مش موظف","Insider threat لأن معاه permissions","Script kiddie","State actor"],correct:1,why:"[[Contractors and business partners]] ممكن يبقوا [[insider]]. سؤال من كويز 5."}},
{id:"p5",title:"Intent و Motivation",
idea:"[[Intent]] = عايز يحقق إيه من الهجوم. [[Motivation]] = ليه بيعمله أصلاً.",
body:TB(["","السؤال","مثال"],[["[[Intent]]","هدف الهجوم إيه؟","ينسخ قاعدة بيانات العملاء"],["[[Motivation]]","السبب؟","[[financial gain]]"]])+`<p>السلايد راسم 3 دواير متقاطعة حوالين [[Threat Actor]]: [[Motivation, Intent, Capability]]. يعني عشان تفهم المهاجم: ليه، وعايز إيه، ويقدر على إيه.</p>`,
example:"واحد وقّع موقع شركة ([[intent]]: يوقف الخدمة) عشان رافض سياستها ([[motivation]]: قضية).",
mistake:"تقلبهم. افتكر: [[Motivation]] زي [[motive]] في التحقيق = الدافع.",
linkback:"[[Internal / external]] صفة، و [[intent / motivation / capability]] صفات تانية لنفس الشخص.",
q:{text:"شخص بيخترق الأنظمة ويسرق بيانات عشان يكسب فلوس. \"عشان يكسب فلوس\" هي:",opts:["Intent","Capability","Motivation","Attack vector"],correct:2,why:"السبب. سرقة البيانات هي الـ [[intent]]."}},
{id:"p6",title:"Hackers: أسود وأبيض ورمادي",
idea:"الفرق بين الهاكرز هو <strong>التصريح</strong>: [[white]] معاه، [[black]] مامعاهوش، [[gray]] بيدور من غير ما يستأذن بس مابيستغلش.",
body:`<p>[[Hacker]]: [[has the skills to gain access to computer systems through unauthorized or unapproved means]].</p>`+TB(["النوع","التصريح","بيعمل إيه"],[["[[Black hat]]","[[unauthorized]]","بيخترق لمصلحته"],["[[White hat]]","[[authorized]]","[[always seeks authorization]] ويعمل [[penetration testing]]"],["[[Gray hat]]","[[semi-authorized]]","يدور على ثغرات [[without seeking approval]]، [[might not try to exploit]]، ممكن يطلب [[bug bounty]] بس مش ابتزاز ([[extortion]])"]])+`<p>السلايد عارض صفحات [[bug bounty]] حقيقية: [[Microsoft, Apple, Meta]].</p>`,
example:"واحد جرب شبابيك العمارة، ولقى واحد مفتوح، وخبط على صاحب الشقة قاله. من غير إذن، بس ماسرقش: [[gray]].",
mistake:"\"[[Gray hat]] بيبتز الشركة\". لأ: لو هدد يبقى [[black]]. الـ [[gray]] [[will not use an exploit as extortion]].",
linkback:"نفس [[intent]] و [[motivation]] بيفرقوا هنا: المهارة واحدة والنية مختلفة.",
q:{text:"باحث لقى ثغرة في موقع من غير ما يستأذن، وبلغ الشركة وطلب مكافأة اختيارية. ده:",opts:["White hat","Black hat","Hacktivist","Gray hat"],correct:3,why:"من غير تصريح (مش [[white]]) ومن غير استغلال أو ابتزاز (مش [[black]])."}},
{id:"p7",title:"Script kiddies و Hacktivists و State actors",
idea:"[[Script kiddie]] بيستخدم أدوات جاهزة، [[hacktivist]] عنده قضية، [[state actor / APT]] دولة ونفَس طويل.",
body:TB(["النوع","الوصف","الهدف"],[["[[Script kiddie]]","[[uses hacker tools without necessarily understanding how they work]]","لفت نظر أو إثبات مهارة، وممكن مفيش هدف محدد"],["[[Hacker teams]]","شغل جماعي، فبيطوروا [[sophisticated tools and novel strategies]]","حسب الفريق"],["[[Hacktivists]]","ينشروا معلومات سرية ([[release confidential information]]) أو [[DoS attacks]]","قضية سياسية أو اجتماعية (من كويز 1)"],["[[State actors]]","دول عندها خبرة وأسلحة سيبرانية","[[espionage and strategic advantage]]"]])+`<h3>[[Advanced Persistent Threat (APT)]]</h3><p>مش "جهاز اتصاب بفيروس"، دي [[the ongoing ability of an adversary to compromise network security, to obtain and maintain access, using a variety of tools and techniques]].</p><p>الـ [[state actors]] مرتبطين بهجمات على [[energy and health]]. و [[North Korea]] مثال لدولة استهدفت شركات عشان مكسب تجاري بحت.</p><h3>مين المهاجم؟</h3><div class="drill" data-drill="act"></div>`,
example:"طالب نزّل برنامج وضغط [[Attack]] على موقع المدرسة = [[script kiddie]]. مجموعة قعدت سنة جوه شبكة كهرباء = [[APT]].",
mistake:"كلمة [[persistent]] هي المفتاح: [[obtain <strong>and maintain</strong> access]]. هجمة سريعة وخلصت مش [[APT]].",
linkback:"كملنا جدول المهاجمين: صفات (الجزء 4 و 5) وأنواع (6 و 7).",
q:{text:"مجموعة وقعت موقع شركة ونشرت إيميلاتها احتجاجاً على سياستها البيئية:",opts:["Hacktivists","Script kiddies","State actors","White hats"],correct:0,why:"نشر معلومات و [[DoS]] عشان قضية."}},
{id:"p8",title:"Attack vectors (1): مباشر، USB، إيميل",
idea:"[[Attack vector]] = الطريق اللي الـ [[threat actor]] بيدخل منه لنظام آمن.",
body:TB(["الـ [[vector]]","شكله"],[["[[Direct access]]","[[physical or local]]: جهاز سايبه صاحبه مفتوح، [[boot disk]]، سرقة جهاز"],["[[Removable media]]","[[malware]] على [[USB]] أو [[memory card]] ويخدع الموظف يوصلها. أحياناً التوصيل كفاية، وغالباً محتاج يفتح ملف"],["[[Email]]","مرفق خبيث، ومحتاج [[social engineering]] عشان الضحية تفتحه"]]),
example:"فلاشة مكتوب عليها \"مرتبات الموظفين\" ومرمية في الجراج. الفضول هو اللي بيشغلها.",
mistake:"سيناريو كويز 6: جهاز مفتوح وفيه [[USB boot disk]] = <strong>[[direct access]]</strong> لأن الـ [[boot disk]] مذكور تحتها، مش [[removable media]]. الـ [[removable media]] هي خداع الموظف إنه يوصلها.",
linkback:"في الرسمة في الجزء 2 دي خانة \"إزاي\".",
q:{text:"مهاجم ساب USB مصابة في معمل ومستني طالب يوصلها:",opts:["Email","Cloud","Removable media","Direct access"],correct:2,why:"بيخدع حد يوصلها. سؤال [[midterm]]."}},
{id:"p9",title:"Attack vectors (2): Remote و Web و Cloud",
idea:"باقي الطرق: شبكة بعيدة أو [[wireless]]، مواقع وسوشيال، والـ [[cloud]].",
body:TB(["الـ [[vector]]","شكله"],[["[[Remote and wireless]]","يجيب [[credentials]] أو يكسر بروتوكول الـ [[authentication]]، أو يعمل [[access point]] مزيف ويعمل [[credential harvesting]]"],["[[Web and social media]]","[[malware]] في ملفات أو تحميلات، أو موقع مخترق بيصيب المتصفح أوتوماتيك = [[drive-by download]]"],["[[Cloud]]","محتاج حساب أو خدمة واحدة كلمة سرها ضعيفة. بيستهدف حسابات اللي بيطوروا أو يديروا الـ [[cloud]]، أو يهاجم الـ [[cloud service provider (CSP)]] نفسه"]])+`<p>آخر سلايد بيعرض [[VirusTotal]]: ترفع ملف أو لينك ويتفحص بمحركات كتير.</p><h3>أنهي [[vector]]؟</h3><div class="drill" data-drill="vec"></div>`,
example:"شبكة اسمها [[Free_Cafe_WiFi]] من موبايل المهاجم. دخلت عليها وطلبت إيميلك وباسوردك.",
mistake:"\"لازم أحمّل حاجة عشان أتصاب\". في الـ [[drive-by download]] كفاية تفتح الموقع بمتصفح فيه ثغرة.",
linkback:"كده 6 [[vectors]]: 3 هنا و 3 في الجزء اللي فات.",
q:{text:"موظف فتح موقع أخبار مخترق، ومتصفحه القديم اتصاب من غير ما يضغط على حاجة:",opts:["Credential harvesting","Drive-by download","Direct access","Removable media"],correct:1,why:"[[automatically infects vulnerable browser software]]."}}
];
const EN=[
{id:"p1",title:"Asset and vulnerability",
idea:"An asset is what you protect. A vulnerability is a weak point in it.",
body:`<p>Assets include people, property and information.</p><p>Vulnerability: a weak point, flaw, error or gap in the security environment of an asset. A threat exploits it to gain unauthorized access.</p><p>Slide examples:</p><ul><li>Improperly configured or installed hardware or software</li><li>Delays in applying and testing patches</li><li>Untested software and firmware patches</li><li>Unsecure communication protocols</li><li>Poorly designed network architecture</li><li>Insecure password usage</li></ul>`,
example:"The flat is the asset. The kitchen window that does not close is the vulnerability. Nobody has entered yet, but the weakness is there.",
mistake:"\"Nobody attacked us, so we have no vulnerability.\" The weakness exists whether or not it is used. An untested patch can be a problem too.",
linkback:"The controls of the last lecture exist to close these weak points.",
q:{text:"Which one is a vulnerability?",opts:["A hacker who wants to steal data","A loss of half a million pounds","A company three months late with patches","A phishing message"],correct:2,why:"A weakness inside. The hacker is a threat actor, the loss is impact, the message is a vector."}},
{id:"p2",title:"Threat",
idea:"A threat is anything with the potential to harm an asset.",
body:`<ul><li>It is the potential for someone or something to exploit a vulnerability and breach security.</li><li>It may be intentional or unintentional.</li><li>The person or thing behind it is the threat actor.</li><li>The way or tool used is the attack vector.</li></ul>`+FG(REL,"The whole relationship in one line: who, how, through which weakness, on what"),
example:"An employee deletes the customer folder by mistake. No hacker, but an unintentional threat.",
mistake:"\"Every threat has a criminal behind it.\" No: an authorized employee's accident is a threat too. A midterm question.",
linkback:"The vulnerability is inside us; the threat comes at it.",
q:{text:"An authorized employee deletes important files by accident. This shows that:",opts:["A threat may be unintentional","There must be malware","It is a zero-day","Every threat actor is a criminal"],correct:0,why:"Intentional or unintentional."}},
{id:"p3",title:"Risk",
idea:"Risk is the likelihood and impact of a threat actor exploiting a vulnerability.",
body:`<p>To assess risk: identify the vulnerability, estimate the likelihood of exploitation, then the impact if it succeeds. The revision writes it as Likelihood × Impact.</p>`+TB(["Likelihood","Impact","Result"],[["High","High","Large risk, start here"],["High","Low","Medium"],["Low","High","Medium, do not ignore"],["Low","Low","Small risk"]])+`<p>(The table is an extra illustration; the slide draws a gauge from low to high.)</p><h3>Vulnerability, threat or risk?</h3><div class="drill" data-drill="vtr"></div>`,
example:"A test server has a hole, but its data is fake and it is not online: the vulnerability exists and the risk is small.",
mistake:"Writing \"the risk is the weak password\" in a scenario. That is the vulnerability. A risk must name a loss: \"loss of integrity and availability of patient data\".",
linkback:"Three words in order: the weakness, who may use it, and what would happen.",
q:{text:"A known hole in a system with low-value data and little chance of exploitation. The risk is:",opts:["High because the hole exists","Zero","Decided only by the attacker's identity","Low because likelihood and impact are low"],correct:3,why:"It depends on both. A hole alone is not enough."}},
{id:"p4",title:"Internal and external",
idea:"The difference is permission: an internal (insider) actor has permissions on the system; an external one has no account or authorization.",
body:`<ul><li><strong>Insider</strong>: usually an employee, possibly contractors and business partners. The slide draws three kinds: negligent, malicious, compromised.</li><li><strong>External</strong>: must infiltrate using malware and/or social engineering, remotely or on-premises (breaking into the headquarters).</li></ul><p>It is the threat actor that is defined as external, rather than the attack method.</p>`,
example:"A burglar breaks in and sits at an office computer: external, though inside the building. A maintenance technician with an account: insider, though not an employee.",
mistake:"Classifying by place. Place does not matter; ask whether they have authorized access.",
linkback:"The first attribute of the threat actor from part 2.",
q:{text:"A technician from another company has an account on the system and misuses it. This is:",opts:["External, because they are not an employee","An insider threat, because they have permissions","A script kiddie","A state actor"],correct:1,why:"Contractors and business partners can be insiders. A Quiz 5 question."}},
{id:"p5",title:"Intent and motivation",
idea:"Intent is what the attacker hopes to achieve. Motivation is the reason for doing it.",
body:TB(["","Question","Example"],[["Intent","What is the goal of the attack?","Copy the customer database"],["Motivation","Why?","Financial gain"]])+`<p>The slide draws three overlapping circles around Threat Actor: motivation, intent, capability. To understand an attacker: why, what, and what they are able to do.</p>`,
example:"Someone takes down a company's site (intent: stop the service) because they reject its policy (motivation: a cause).",
mistake:"Swapping them. Motivation is like the motive in a police case: the reason.",
linkback:"Internal / external is one attribute; intent, motivation and capability are others.",
q:{text:"A person breaks into systems and steals data to make money. \"To make money\" is the:",opts:["Intent","Capability","Motivation","Attack vector"],correct:2,why:"The reason. Stealing the data is the intent."}},
{id:"p6",title:"Hackers: black, white and gray",
idea:"The difference is <strong>authorization</strong>: white hats have it, black hats do not, gray hats search without asking but do not exploit.",
body:`<p>Hacker: has the skills to gain access to computer systems through unauthorized or unapproved means.</p>`+TB(["Type","Authorization","What they do"],[["Black hat","Unauthorized","Breaks in for their own benefit"],["White hat","Authorized","Always seeks authorization; performs penetration testing"],["Gray hat","Semi-authorized","Looks for vulnerabilities without approval, might not exploit them, may seek a bug bounty but not extortion"]])+`<p>The slide shows real bug bounty pages: Microsoft, Apple, Meta.</p>`,
example:"Someone tries the building's windows, finds one open and knocks to tell the owner. No permission, no theft: gray.",
mistake:"\"A gray hat blackmails the company.\" With a threat it becomes black. A gray hat will not use an exploit as extortion.",
linkback:"Intent and motivation make the difference: same skill, different purpose.",
q:{text:"A researcher finds a hole in a site without permission, reports it and asks for a voluntary reward. This is a:",opts:["White hat","Black hat","Hacktivist","Gray hat"],correct:3,why:"No authorization (not white) and no exploitation or extortion (not black)."}},
{id:"p7",title:"Script kiddies, hacktivists and state actors",
idea:"A script kiddie uses ready tools, a hacktivist has a cause, a state actor / APT is a nation with long patience.",
body:TB(["Type","Description","Goal"],[["Script kiddie","Uses hacker tools without necessarily understanding how they work","Attention or proving ability; may have no specific target"],["Hacker teams","Work together, so they develop sophisticated tools and novel strategies","Depends on the team"],["Hacktivists","Release confidential information or perform DoS attacks","A political or social cause (from Quiz 1)"],["State actors","Nations with cyber expertise and weapons","Espionage and strategic advantage"]])+`<h3>Advanced Persistent Threat (APT)</h3><p>Not \"a machine infected with a virus\" but the ongoing ability of an adversary to compromise network security, to obtain and maintain access, using a variety of tools and techniques.</p><p>State actors have been implicated in attacks on energy and health systems. North Korea is the example of a country targeting companies purely for commercial gain.</p><h3>Who is the attacker?</h3><div class="drill" data-drill="act"></div>`,
example:"A pupil downloads a program and presses Attack on the school site = script kiddie. A group stays a year inside a power network = APT.",
mistake:"Persistent is the key word: obtain <strong>and maintain</strong> access. A quick hit is not an APT.",
linkback:"The attacker table is complete: attributes (parts 4 and 5) and types (6 and 7).",
q:{text:"A group takes down a company's site and publishes its emails to protest its environmental policy:",opts:["Hacktivists","Script kiddies","State actors","White hats"],correct:0,why:"Leaks and DoS for a cause."}},
{id:"p8",title:"Attack vectors (1): direct, removable, email",
idea:"An attack vector is the way a threat actor gains access to a secure system.",
body:TB(["Vector","What it looks like"],[["Direct access","Physical or local: an unlocked workstation, a boot disk, a stolen device"],["Removable media","Malware on a USB drive or memory card, tricking an employee to connect it. Sometimes connecting is enough; often a file must be opened"],["Email","A malicious attachment; needs social engineering to persuade the user to open it"]]),
example:"A USB stick labelled \"staff salaries\" dropped in the garage. Curiosity runs it.",
mistake:"Quiz 6 scenario: an unlocked machine with a USB boot disk = <strong>direct access</strong>, because the boot disk is listed there, not removable media. Removable media is tricking an employee into connecting it.",
linkback:"In the picture of part 2 this is the \"how\" box.",
q:{text:"An attacker leaves an infected USB in a lab and waits for a student to plug it in:",opts:["Email","Cloud","Removable media","Direct access"],correct:2,why:"Someone is tricked into connecting it. A midterm question."}},
{id:"p9",title:"Attack vectors (2): remote, web, cloud",
idea:"The other routes: remote or wireless networks, websites and social media, and the cloud.",
body:TB(["Vector","What it looks like"],[["Remote and wireless","Obtains credentials or cracks the authentication protocol, or spoofs an access point for credential harvesting"],["Web and social media","Malware in files or downloads, or a compromised site that infects the browser automatically = drive-by download"],["Cloud","Needs one account, service or host with weak credentials. Targets accounts used to develop or manage cloud systems, or the cloud service provider (CSP) itself"]])+`<p>The last slide shows VirusTotal: upload a file or link and many engines check it.</p><h3>Which vector?</h3><div class="drill" data-drill="vec"></div>`,
example:"A network called Free_Cafe_WiFi run from the attacker's phone. You join and it asks for your email and password.",
mistake:"\"I must download something to be infected.\" In a drive-by download, opening the site with a vulnerable browser is enough.",
linkback:"That makes six vectors: three here and three in the last part.",
q:{text:"An employee opens a hacked news site and the old browser is infected without a click:",opts:["Credential harvesting","Drive-by download","Direct access","Removable media"],correct:1,why:"Automatically infects vulnerable browser software."}}
];
const LECTURE=EX({key:"cyber-security/03",title:"Cyber Security - Lecture 3",course:CRS,number:3,
meta:META("Lecture 3","Vulnerability, Threat, Risk, Threat Actors & Attack Vectors","Lec 3 threat actors and attack vectors"),parts:{ar:AR,en:EN},
drills:{
vtr:{choices:[{v:"V",label:"Vulnerability"},{v:"T",label:"Threat"},{v:"R",label:"Risk"}],
ar:[{t:"كلمات سر ضعيفة عند الموظفين",a:"V",why:"نقطة ضعف."},{t:"هاكر بيبعت phishing",a:"T",why:"حد ممكن يستغل الضعف."},{t:"احتمال ضياع بيانات العملاء وغرامة",a:"R",why:"احتمال + أثر."},{t:"Firmware الراوتر قديم",a:"V",why:"ضعف في الجهاز."},{t:"موظف زعلان معاه صلاحيات",a:"T",why:"[[insider threat]]."},{t:"احتمال توقف الخدمة يومين وخسارة المبيعات",a:"R",why:"فيه خسارة متوقعة."}],
en:[{t:"Weak employee passwords",a:"V",why:"A weak point."},{t:"A hacker sending phishing",a:"T",why:"Someone who may exploit the weakness."},{t:"Likely loss of customer data and a fine",a:"R",why:"Likelihood + impact."},{t:"Outdated router firmware",a:"V",why:"A weakness in the device."},{t:"An angry employee with permissions",a:"T",why:"Insider threat."},{t:"A likely two-day outage with lost sales",a:"R",why:"It names an expected loss."}]},
act:{choices:[{v:"S",label:"Script kiddie"},{v:"H",label:"Hacktivist"},{v:"A",label:"State actor / APT"},{v:"I",label:"Insider"},{v:"W",label:"White hat"}],
ar:[{t:"نزّل tool من يوتيوب وجربها على موقع عشوائي",a:"S",why:"من غير فهم أو هدف."},{t:"فضلوا جوه شبكة وزارة سنة كاملة للتجسس",a:"A",why:"[[maintain access]] و [[espionage]]."},{t:"موظف نسخ ملفات سرية وبعتها لمنافس",a:"I",why:"معاه [[permissions]]."},{t:"نشروا مستندات شركة عشان قضية اجتماعية",a:"H",why:"قضية."},{t:"اتعاقد مع البنك يختبر أمان السيستم",a:"W",why:"[[authorized penetration testing]]."}],
en:[{t:"Downloads a tool from YouTube and tries it on a random site",a:"S",why:"No understanding, no target."},{t:"Stays inside a ministry network for a year to spy",a:"A",why:"Maintains access; espionage."},{t:"An employee copies secret files to a competitor",a:"I",why:"Has permissions."},{t:"Publishes company documents for a social cause",a:"H",why:"A cause."},{t:"Contracted by the bank to test its security",a:"W",why:"Authorized penetration testing."}]},
vec:{choices:[{v:"D",label:"Direct access"},{v:"U",label:"Removable media"},{v:"E",label:"Email"},{v:"R",label:"Remote / wireless"},{v:"W",label:"Web / social"},{v:"C",label:"Cloud"}],
ar:[{t:"جهاز مفتوح ومحدش قاعد عليه",a:"D",why:"[[unlocked workstation]]."},{t:"Access point مزيف في كافيه",a:"R",why:"[[spoofs a trusted access point]]."},{t:"مرفق فاتورة.pdf خبيث",a:"E",why:"مرفق ومعاه [[social engineering]]."},{t:"حساب إدارة AWS بباسورد 123456",a:"C",why:"حساب واحد ضعيف كفاية."},{t:"تحميل كراك من بوست على فيسبوك",a:"W",why:"ملفات في [[posts]]."},{t:"Memory card هدية في مؤتمر",a:"U",why:"بيخدعك توصلها."}],
en:[{t:"An unlocked computer with nobody at it",a:"D",why:"Unlocked workstation."},{t:"A fake access point in a café",a:"R",why:"Spoofs a trusted access point."},{t:"A malicious invoice.pdf attachment",a:"E",why:"An attachment plus social engineering."},{t:"A cloud admin account with password 123456",a:"C",why:"One weak account is enough."},{t:"A cracked program downloaded from a Facebook post",a:"W",why:"Files attached to posts."},{t:"A free memory card at a conference",a:"U",why:"It tricks you into connecting it."}]}},
final:{ar:[
{text:"الـ assets في السلايد:",opts:["أجهزة بس","people, property, information","برامج بس","الفلوس بس"],correct:1,part:"p1",why:"3 حاجات والناس منهم."},
{text:"الـ risk بيعتمد على:",opts:["عدد الموظفين","نوع الـ firewall","likelihood و impact","سن المهاجم"],correct:2,part:"p3",why:"الاتنين مع بعض."},
{text:"الـ way or tool اللي بيستخدمه المهاجم:",opts:["Attack vector","Asset","Threat","Risk"],correct:0,part:"p2",why:"تعريف السلايد."},
{text:"External threat actor معناه:",opts:["بيهاجم من بره المبنى دايماً","أجنبي","بيستخدم malware بس","مالوش حساب ولا تصريح على النظام"],correct:3,part:"p4",why:"المكان مش الفيصل."},
{text:"الـ 3 insider types اللي في رسمة السلايد:",opts:["Black, white, gray","Negligent, malicious, compromised","Low, medium, high","Technical, operational, managerial"],correct:1,part:"p4",why:"مهمل، خبيث، حسابه مخترق."},
{text:"\"عايز يعطل الموقع يوم الانتخابات\" دي:",opts:["Motivation","Capability","Intent","Vulnerability"],correct:2,part:"p5",why:"اللي عايز يحققه. الدافع حاجة تانية."},
{text:"مين always seeks authorization؟",opts:["White hat","Gray hat","Black hat","Script kiddie"],correct:0,part:"p6",why:"الفرق كله في التصريح."},
{text:"أهداف الـ state actors الأساسية:",opts:["لفت النظر","تعلم المهارات","bug bounty","Espionage و strategic advantage"],correct:3,part:"p7",why:"والمكسب التجاري استثناء زي [[North Korea]]."},
{text:"APT معناها:",opts:["فيروس متطور","قدرة مستمرة على الوصول والاحتفاظ بيه","هجمة يوم واحد","برنامج حماية"],correct:1,part:"p7",why:"[[obtain and maintain access]]."},
{text:"الـ email vector محتاج إيه عشان ينجح؟",opts:["Boot disk","حساب cloud","Social engineering يقنع الضحية","كسر بروتوكول Wi-Fi"],correct:2,part:"p8",why:"لازم الضحية تفتح المرفق."},
{text:"المهاجم في الـ cloud بيستهدف غالباً:",opts:["حسابات المطورين والمديرين","الطابعات","شاشة الاستقبال","كابلات الشبكة"],correct:0,part:"p9",why:"[[accounts used to develop services or manage cloud systems]]."}],
en:[
{text:"Assets in the slide are:",opts:["Devices only","People, property, information","Software only","Money only"],correct:1,part:"p1",why:"Three things, people included."},
{text:"Risk depends on:",opts:["Number of employees","Type of firewall","Likelihood and impact","The attacker's age"],correct:2,part:"p3",why:"Both together."},
{text:"The way or tool the attacker uses is the:",opts:["Attack vector","Asset","Threat","Risk"],correct:0,part:"p2",why:"The slide's definition."},
{text:"An external threat actor:",opts:["Always attacks from outside the building","Is a foreigner","Uses only malware","Has no account or authorization on the system"],correct:3,part:"p4",why:"Place does not decide."},
{text:"The three insider types in the slide's picture:",opts:["Black, white, gray","Negligent, malicious, compromised","Low, medium, high","Technical, operational, managerial"],correct:1,part:"p4",why:"Careless, hostile, or with a hijacked account."},
{text:"\"Wants to take the site down on election day\" is:",opts:["Motivation","Capability","Intent","Vulnerability"],correct:2,part:"p5",why:"What they hope to achieve. The reason is separate."},
{text:"Who always seeks authorization?",opts:["White hat","Gray hat","Black hat","Script kiddie"],correct:0,part:"p6",why:"Authorization is the whole difference."},
{text:"The main goals of state actors:",opts:["Attention","Learning skills","Bug bounty","Espionage and strategic advantage"],correct:3,part:"p7",why:"Commercial gain is the exception, such as North Korea."},
{text:"An APT is:",opts:["An advanced virus","An ongoing ability to obtain and keep access","A one-day attack","Protection software"],correct:1,part:"p7",why:"Obtain and maintain access."},
{text:"What does the email vector need to succeed?",opts:["A boot disk","A cloud account","Social engineering that persuades the victim","Cracking the Wi-Fi protocol"],correct:2,part:"p8",why:"The victim must open the attachment."},
{text:"In the cloud, the attacker mostly targets:",opts:["Developer and administrator accounts","Printers","The reception screen","Network cables"],correct:0,part:"p9",why:"Accounts used to develop services or manage cloud systems."}]},
keyPoints:{ar:["[[Vulnerability]] ضعف · [[threat]] حد أو حاجة ممكن تستغله · [[risk]] احتمال × أثر.","في السيناريو الـ [[risk]] لازم يذكر خسارة.","[[Insider]] = معاه [[permissions]] (حتى لو مقاول). المكان مش مهم.","[[Intent]] عايز إيه · [[motivation]] ليه.","[[White]] بتصريح · [[black]] من غير · [[gray]] من غير إذن بس مايستغلش ومايبتزش.","[[Script kiddie]] أدوات جاهزة · [[hacktivist]] قضية · [[APT]] دولة ووصول مستمر.","6 [[vectors]]: [[direct, removable, email, remote/wireless, web/social, cloud]].","[[Boot disk]] على جهاز مفتوح = [[direct access]]."],
en:["Vulnerability = weakness, threat = who or what may exploit it, risk = likelihood × impact.","In a scenario, the risk must name a loss.","Insider = has permissions, even a contractor. Place does not matter.","Intent = what, motivation = why.","White: authorized. Black: not. Gray: no permission, but no exploitation or extortion.","Script kiddie: ready tools. Hacktivist: a cause. APT: a nation with ongoing access.","Six vectors: direct, removable, email, remote/wireless, web/social, cloud.","A boot disk in an unlocked machine = direct access."]},
glossary:[["Asset","اللي بنحميه: ناس وممتلكات ومعلومات","People, property, information"],["Vulnerability","نقطة ضعف","A weak point"],["Threat","حاجة ممكن تضر","Anything with potential to harm"],["Risk","احتمال × أثر","Likelihood × impact"],["Threat actor","اللي ورا التهديد","Who poses the threat"],["Attack vector","طريق الدخول","The way in"],["Insider","معاه صلاحيات","Has permissions"],["APT","وصول مستمر ومنظم","Ongoing, organized access"],["Bug bounty","مكافأة على التبليغ عن ثغرة","Reward for reporting a flaw"],["Drive-by download","إصابة بمجرد فتح الموقع","Infection by visiting a site"],["Credential harvesting","جمع بيانات الدخول","Collecting login details"],["CSP","مزود الـ cloud","Cloud service provider"]]
});
