/* Cyber Security · Lecture 2 · Security roles and controls. Source: Lec 2 security roles and controls.pdf. */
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
const TIME=UMB(600,170,"Preventive before, detective during, corrective after the attack",[["p",20,20,150,"Preventive|before"],["d",225,20,150,"Detective|during"],["c",430,20,150,"Corrective|after"],["x",225,110,150,"Attack|happens here",40]],[["p","d",""],["d","c",""],["x","d",""]]);
const PYR=`<svg viewBox="0 0 400 180" width="400" style="max-width:100%;height:auto" role="img" aria-label="Control categories pyramid" direction="ltr"><g font-family="system-ui" font-size="13" fill="currentColor" text-anchor="middle" stroke-width="1.5"><path d="M200 8 145 62H255z" fill="var(--accent-soft)" stroke="var(--accent)"/><path d="M141 66H259L311 116H89z" fill="var(--accent-soft)" stroke="var(--accent)"/><path d="M85 120H315L371 172H29z" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="200" y="54" font-size="10.5" font-weight="700">Managerial</text><text x="200" y="96" font-weight="700">Operational</text><text x="200" y="151" font-weight="700">Technical</text></g></svg>`;
const AR=[
{id:"p1",title:"الـ CIA تاني، ومعاها Non-repudiation",
idea:"الـ [[CIA]] زي ما هي، وبنزود خاصية رابعة: [[Non-repudiation]] = [[a subject cannot deny doing something]].",
body:`<ul><li>[[Confidentiality]]: [[certain information should only be known to certain people]].</li><li>[[Integrity]]: البيانات متخزنة ومنقولة [[as intended]]، وأي تعديل [[authorized]].</li><li>[[Availability]]: [[accessible to those authorized to view or modify it]].</li></ul><p>السلايد بيقول إن فيه [[security models]] بتزود خواص تانية، وأهمها <strong>[[non-repudiation]]</strong>: اللي عمل حاجة ([[creating, modifying, sending a resource]]) مايقدرش ينكرها.</p><p>بتتحقق إزاي؟ (إضافي من إجابات الـ [[Scenario Practice]]) بـ [[digital signature]] أو [[audit log]] مربوط بالشخص.</p>`,
example:"استلمت شحنة ومضيت. بعد أسبوع قلت \"ماوصلتش\". إمضتك هي الـ [[non-repudiation]].",
mistake:"تخلطها بالـ [[integrity]]. لو السؤال فيه \"أنكر إنه بعت / وافق\" يبقى [[non-repudiation]]. لو فيه \"الرقم اتغير\" يبقى [[integrity]].",
linkback:"المثلث من المحاضرة الأولى، وهنا الخاصية الرابعة.",
q:{text:"مدير وافق على تحويل كبير بالإيميل وبعدين أنكر، ومفيش سجل. إيه الخاصية الناقصة؟",opts:["Availability","Non-repudiation","Confidentiality","Integrity"],correct:1,why:"المشكلة إن مفيش دليل على مين عملها. ده نفس سيناريو كويز 2."}},
{id:"p2",title:"Security competencies: الشغلانة فيها إيه",
idea:"اللي شغال في الـ [[security]] مش بس بيركب [[firewall]]: بيقيّم الخطر، بيركب، بيراقب، بيرد على الحوادث، وبيدرّب.",
body:`<p>الأنشطة السبعة اللي في السلايدات:</p><ol><li>يشارك في [[risk assessments]] واختبار الأنظمة ويقدم توصيات.</li><li>[[Specify, source, install, and configure]] أجهزة وبرامج آمنة.</li><li>يظبط [[document access control]] و [[user privilege profiles]].</li><li>[[Monitor audit logs]] ويراجع الصلاحيات.</li><li>يدير [[incident response and reporting]].</li><li>يعمل ويختبر [[business continuity]] و [[disaster recovery plans]].</li><li>يشارك في [[training and education programs]].</li></ol>`,
example:"يوم عادي: الصبح مراجعة [[logs]]، الضهر تركيب جهاز جديد، بعد العصر محاضرة للموظفين عن الـ [[phishing]].",
mistake:"\"[[Create]] خطة الـ [[recovery]] وخلاص\". السلايد قال [[create and <strong>test</strong>]]. خطة متجربتش ممكن ماتشتغلش يوم الحاجة.",
linkback:"الخطط دي بتخدم الـ [[availability]] من المحاضرة الأولى.",
q:{text:"شركة بتكتب إزاي الخدمات الأساسية هتكمل شغل وقت كارثة. ده تبع:",opts:["Attack vector selection","User privilege profiles","Audit log monitoring","Business continuity / recovery planning"],correct:3,why:"استمرار الشغل وقت الأزمة = [[business continuity]]. الباقي أنشطة تانية."}},
{id:"p3",title:"Security Policy",
idea:"[[Security Policy]] = [[a formalized statement that defines how security will be implemented within an organization]].",
body:`<ul><li>بتوصف الوسايل اللي المؤسسة هتحمي بيها الـ [[confidentiality, availability, integrity]] للبيانات والموارد الحساسة.</li><li>التطبيق بيختلف جداً بين مدرسة وبنك ومصنع، مع إن الهدف ([[CIA]]) واحد.</li></ul><p>ليه لازم تبقى مكتوبة؟ عشان لو مفيش نص رسمي، كل قسم هيفهم القواعد بطريقته.</p>`,
example:"مكتب محاماة كاتب: \"ملفات القضايا مايطلعوش بره على [[USB]]\". دي سياسة. البرنامج اللي بيقفل الـ [[USB]] ده [[control]] بينفذها.",
mistake:"تخلط بين الـ [[policy]] والـ [[control]]. الـ [[policy]] بتقول إيه المطلوب، والـ [[control]] هو اللي بينفذ.",
linkback:"المتخصص في الجزء اللي فات بينفذ ويراقب الـ [[policy]] دي.",
q:{text:"قسمين فاهمين قواعد الوصول بشكل مختلف لأن مفيش حاجة مكتوبة. الحل الأنسب؟",opts:["كل موظف يحط قواعده","إيقاف المراقبة","سياسة أمنية واضحة بالمتطلبات والمسؤوليات","تغيير عناوين الـ IP"],correct:2,why:"سؤال من الـ [[midterm]]: غياب النص الرسمي هو السبب، فالحل [[security policy]]."}},
{id:"p4",title:"مين مسؤول عن إيه؟",
idea:"المسؤولية موزعة: الإدارة العليا للأمن، المدير على مجاله، الفني بينفذ، والموظف العادي بيلتزم.",
body:TB(["الدور","المسؤولية"],[["[[Director of Security / CSO / CISO]]","[[overall internal responsibility]] من خلال قسم متخصص"],["[[Managers]]","مجال معين ([[domain]]) زي [[building control]] أو [[accounting]]"],["[[Technical and specialist staff]]","[[implementing, maintaining, and monitoring]] الـ [[policy]]"],["[[Non-technical staff]]","[[complying]] بالـ [[policy]] والقوانين"]])+`<p>التوزيع بيعتمد على حجم المؤسسة و [[hierarchy]] بتاعتها. ولازم كل الموظفين يبقوا [[aware of their responsibilities]].</p><h3>مين المسؤول؟</h3><div class="drill" data-drill="role"></div>`,
example:"في مول: مدير الأمن العام، مدير كل دور، فني الكاميرات، والبياع اللي بيقفل المحل كويس.",
mistake:"\"الموظف العادي مالوش مسؤولية أمنية\". عليه [[complying]]، وده السبب إن معظم الهجمات بتبدأ من عنده.",
linkback:"الـ [[policy]] من الجزء اللي فات: ناس بتكتبها وناس بتنفذها وناس بتلتزم بيها.",
q:{text:"اللي بينفذ الـ policy ويصونها ويراقبها:",opts:["Technical and specialist staff","Non-technical staff","External auditors","Customers"],correct:0,why:"[[implementing, maintaining, and monitoring]]. الـ [[non-technical]] بيلتزم بس."}},
{id:"p5",title:"SOC و CIRT",
idea:"[[SOC]] مكان بيراقب ويحمي. [[CIRT / CSIRT / CERT]] فريق بتبلغه لما تحصل حادثة.",
body:`<h3>[[Security Operations Center (SOC)]]</h3><p>[[a location where security professionals monitor and protect critical information assets across other business functions]] زي المالية والتشغيل والتسويق.</p><h3>[[Incident Response]]</h3><p>فريق متخصص كـ [[single point-of-contact for the notification of security incidents]]. ممكن الـ [[SOC]] يقوم بالدور ده، أو يبقى وحدة مستقلة.</p><p>السلايد راسم دورة الاستجابة: [[Preparation]] ثم [[Detection & Analysis]] ثم [[Containment, Eradication & Recovery]] ثم [[Post-Incident Activity]]، وترجع من الأول.</p>`,
example:"غرفة المراقبة في المترو = [[SOC]]. رقم النجدة اللي الكل بيكلمه = [[CIRT]].",
mistake:"\"[[SOC]] برنامج\". هو [[location]] فيه ناس. و [[CIRT, CSIRT, CERT]] 3 أسامي لنفس الفكرة مش 3 فرق.",
linkback:"[[Manage incident response]] كانت من الـ [[competencies]]. هنا مين بيعملها.",
q:{text:"موظف لقى رسالة غريبة على جهازه. المفروض يبلغ مين كنقطة اتصال واحدة؟",opts:["قسم التسويق","الـ CIRT / CSIRT","مدير الـ domain name","مورد الأجهزة"],correct:1,why:"[[single point-of-contact for the notification of security incidents]]."}},
{id:"p6",title:"Security control وتصنيفه حسب التنفيذ",
idea:"[[Security control]] حاجة بتدي للنظام خواص [[CIA + non-repudiation]]. وحسب <strong>طريقة التنفيذ</strong>: [[Technical, Operational, Managerial]].",
body:TB(["النوع","بيتنفذ بإيه","أمثلة السلايد"],[["[[Technical]] (أو [[logical]])","نظام: [[hardware, software, firmware]]","[[firewalls, antivirus, OS access control models]]"],["[[Operational]]","ناس مش أنظمة","[[security guards, training programs]]"],["[[Managerial]]","[[oversight]] على النظام","[[risk identification]]، وأداة بتقيّم وتختار باقي الـ [[controls]]"]])+FG(PYR,"هرم السلايد: [[Managerial]] فوق، [[Operational]] في النص، [[Technical]] القاعدة")+`<h3>صنف</h3><div class="drill" data-drill="cat"></div>`,
example:"باب العمارة: القفل الإلكتروني [[technical]]، البواب [[operational]]، اجتماع اتحاد الملاك اللي بيقيّم الخطر [[managerial]].",
mistake:"الحارس الأمني [[operational]] مش [[technical]]، حتى لو بيستخدم كاميرات. اسأل: مين اللي بينفذ، بني آدم ولا نظام؟ وفي كويز 1 اتسموا [[administrative]]، والمقصود الـ [[managerial]] زي الـ [[security policy]].",
linkback:"الـ [[policy]] بتقول المطلوب، والـ [[control]] بينفذه.",
q:{text:"برنامج تدريب الموظفين على كشف الـ phishing هو:",opts:["Technical control","Managerial control","Operational control","Logical control"],correct:2,why:"بيتنفذ بالناس. و [[logical]] اسم تاني للـ [[technical]]."}},
{id:"p7",title:"التصنيف حسب الوظيفة: قبل، أثناء، بعد",
idea:"[[Preventive]] قبل الهجوم، [[Detective]] أثناءه، [[Corrective]] بعده.",
body:FG(TIME,"خط الزمن زي السلايد: وقت الهجوم هو اللي بيفرق بين الأنواع")+TB(["النوع","بيعمل إيه","أمثلة"],[["[[Preventive]]","[[eliminate or reduce the likelihood]] إن الهجوم ينجح","[[ACL]] على الـ [[firewall]] والملفات، [[anti-malware]] بيمنع التشغيل"],["[[Detective]]","ممكن مايمنعش، بس [[identify and record]] أي محاولة","[[Logs]]"],["[[Corrective]]","[[eliminate or reduce the impact]]","[[backup system]]، [[patch management]] بيقفل الثغرة اللي استُغلت"]]),
example:"البيت: القفل [[preventive]]، الكاميرا اللي بتسجل [[detective]]، التأمين وتغيير القفل بعد السرقة [[corrective]].",
mistake:"\"الـ [[backup]] بناخده قبل الهجوم يبقى [[preventive]]\". لأ: وظيفته بتشتغل <strong>بعد</strong> الهجوم، يبقى [[corrective]]. نفس الكلام الـ [[patch]] في السلايد [[corrective]] لأنه بيقفل ثغرة استُغلت.",
linkback:"نفس الـ [[control]] ليه تصنيفين: الـ [[firewall]] = [[technical]] (تنفيذ) و [[preventive]] (وظيفة).",
q:{text:"نظام بيسجل كل محاولات الدخول الفاشلة وبيبعت تنبيه. وظيفته:",opts:["Preventive","Corrective","Compensating","Detective"],correct:3,why:"بيكتشف ويسجل، ومش بيمنع."}},
{id:"p8",title:"Physical و Deterrent و Compensating",
idea:"3 أنواع زيادة: [[Physical]] بيحمي المكان، [[Deterrent]] بيخوّف، [[Compensating]] بديل للأصلي.",
body:TB(["النوع","المعنى","أمثلة"],[["[[Physical]]","يردع ويكتشف الوصول للمبنى والأجهزة، وغالباً بيتصنف لوحده","[[alarms, gateways, locks, lighting, security cameras, guards]]"],["[[Deterrent]]","مابيمنعش فعلياً، لكن [[psychologically discourages]]","لافتات وتحذيرات بالعقوبة القانونية"],["[[Compensating]]","[[substitute for a principal control]]، بنفس مستوى الحماية أو أحسن وبطريقة مختلفة","(مثال إضافي) عزل جهاز قديم في شبكة لوحده بدل الـ [[patch]]"]])+`<h3>صنف حسب الوظيفة</h3><div class="drill" data-drill="fun"></div>`,
example:"\"احترس من الكلب\" على باب مفيش وراه كلب: [[deterrent]] صافي.",
mistake:"الـ [[compensating]] مش حل مؤقت أضعف. السلايد: [[same (or better) level of protection]]، بس بمنهج مختلف.",
linkback:"كملنا الأنواع: 3 أساسية بالزمن و 3 لحالات تانية.",
q:{text:"لافتة: \"المكان مراقب والمخالف هيتحول للنيابة\"، ومن غير أي قفل. ده:",opts:["Preventive","Deterrent","Corrective","Compensating"],correct:1,why:"بيأثر نفسياً ومش بيمنع. لو فيه قفل يبقى [[physical / preventive]]."}}
];
const EN=[
{id:"p1",title:"CIA again, plus non-repudiation",
idea:"CIA stays the same, and a fourth property is added: non-repudiation, meaning a subject cannot deny doing something.",
body:`<ul><li>Confidentiality: certain information should only be known to certain people.</li><li>Integrity: data is stored and transferred as intended and any modification is authorized.</li><li>Availability: accessible to those authorized to view or modify it.</li></ul><p>The slide says some models add other properties, the most important being <strong>non-repudiation</strong>: whoever created, modified or sent a resource cannot deny it.</p><p>How is it achieved? (Extra, from the Scenario Practice answers) A digital signature or an audit log tied to the person.</p>`,
example:"You sign for a parcel, then a week later say it never arrived. Your signature is the non-repudiation.",
mistake:"Mixing it with integrity. \"Denies sending or approving\" is non-repudiation. \"The number changed\" is integrity.",
linkback:"The triangle from Lecture 1, now with a fourth property.",
q:{text:"A manager approved a large transfer by email, then denied it, and no record exists. Which property is missing?",opts:["Availability","Non-repudiation","Confidentiality","Integrity"],correct:1,why:"There is no proof of who did it. This is the Quiz 2 scenario."}},
{id:"p2",title:"Security competencies: what the job includes",
idea:"A security role is more than installing a firewall: assess risk, install, monitor, respond to incidents and train people.",
body:`<p>The seven activities in the slides:</p><ol><li>Participate in risk assessments and testing, and make recommendations.</li><li>Specify, source, install and configure secure devices and software.</li><li>Set up document access control and user privilege profiles.</li><li>Monitor audit logs and review user privileges.</li><li>Manage incident response and reporting.</li><li>Create and test business continuity and disaster recovery plans.</li><li>Participate in security training and education programs.</li></ol>`,
example:"An ordinary day: logs in the morning, a new device at noon, a phishing talk for staff in the afternoon.",
mistake:"\"Create the recovery plan and stop.\" The slide says create <strong>and test</strong>. An untested plan may fail on the day.",
linkback:"These plans serve availability from Lecture 1.",
q:{text:"A company documents how essential services will continue during a disaster. This is:",opts:["Attack vector selection","User privilege profiles","Audit log monitoring","Business continuity / recovery planning"],correct:3,why:"Keeping work going in a crisis is business continuity."}},
{id:"p3",title:"Security policy",
idea:"A security policy is a formalized statement that defines how security will be implemented within an organization.",
body:`<ul><li>It describes the means used to protect the confidentiality, availability and integrity of sensitive data and resources.</li><li>Implementation differs greatly between a school, a bank and a manufacturer, though the goal (CIA) is the same.</li></ul><p>Why written? Without a formal text, each department reads the rules its own way.</p>`,
example:"A law office writes: \"case files must not leave on USB\". That is a policy. The software that blocks USB is a control that applies it.",
mistake:"Mixing policy and control. The policy says what is required; the control enforces it.",
linkback:"The specialist in the last part implements and monitors this policy.",
q:{text:"Two departments read the access rules differently because nothing is written. The best improvement?",opts:["Each employee sets their own rules","Stop monitoring","A clear security policy with requirements and responsibilities","Change the IP addresses"],correct:2,why:"A midterm question: the cause is the missing formal text, so the fix is a policy."}},
{id:"p4",title:"Who is responsible for what?",
idea:"Responsibility is shared: a security head overall, managers for their domain, technical staff implement, everyone else complies.",
body:TB(["Role","Responsibility"],[["Director of Security / CSO / CISO","Overall internal responsibility, through a dedicated department"],["Managers","A domain, such as building control or accounting"],["Technical and specialist staff","Implementing, maintaining and monitoring the policy"],["Non-technical staff","Complying with policy and relevant legislation"]])+`<p>The structure depends on the size and hierarchy of the organization, and all employees must be aware of their responsibilities.</p><h3>Who is responsible?</h3><div class="drill" data-drill="role"></div>`,
example:"In a mall: the head of security, each floor manager, the camera technician, and the shop assistant who locks up properly.",
mistake:"\"Ordinary staff have no security responsibility.\" They must comply, and most attacks start with them.",
linkback:"The policy from the last part: some write it, some implement it, everyone follows it.",
q:{text:"Who implements, maintains and monitors the policy?",opts:["Technical and specialist staff","Non-technical staff","External auditors","Customers"],correct:0,why:"Non-technical staff only comply."}},
{id:"p5",title:"SOC and CIRT",
idea:"A SOC is a place that monitors and protects. A CIRT / CSIRT / CERT is the team you notify about an incident.",
body:`<h3>Security Operations Center (SOC)</h3><p>A location where security professionals monitor and protect critical information assets across other business functions such as finance, operations and marketing.</p><h3>Incident response</h3><p>A dedicated team as a single point-of-contact for the notification of security incidents. The SOC may handle it, or it may be an independent unit.</p><p>The slide draws the response cycle: Preparation, then Detection & Analysis, then Containment, Eradication & Recovery, then Post-Incident Activity, and back to the start.</p>`,
example:"The metro control room is the SOC. The emergency number everyone calls is the CIRT.",
mistake:"\"SOC is a program.\" It is a location with people. CIRT, CSIRT and CERT are three names for one idea, not three teams.",
linkback:"Managing incident response was one of the competencies; here is who does it.",
q:{text:"An employee finds a strange message on their computer. Who is the single point of contact?",opts:["Marketing","The CIRT / CSIRT","The domain name manager","The hardware supplier"],correct:1,why:"Single point-of-contact for the notification of security incidents."}},
{id:"p6",title:"Security controls by how they are implemented",
idea:"A security control gives a system the properties of CIA and non-repudiation. By <strong>way of implementation</strong>: technical, operational, managerial.",
body:TB(["Category","Implemented by","Slide examples"],[["Technical (or logical)","A system: hardware, software or firmware","Firewalls, antivirus, OS access control models"],["Operational","People rather than systems","Security guards, training programs"],["Managerial","Oversight of the information system","Risk identification, a tool for evaluating and selecting other controls"]])+FG(PYR,"The slide's pyramid: managerial on top, operational in the middle, technical at the base")+`<h3>Classify</h3><div class="drill" data-drill="cat"></div>`,
example:"A building: the electronic lock is technical, the doorman operational, the owners' meeting that assesses risk managerial.",
mistake:"A guard is operational, not technical, even when using cameras. Ask who carries it out: a person or a system? Quiz 1 says administrative and means managerial, such as a security policy.",
linkback:"The policy says what is required; the control applies it.",
q:{text:"A program that trains staff to spot phishing is:",opts:["Technical control","Managerial control","Operational control","Logical control"],correct:2,why:"Carried out by people. Logical is another name for technical."}},
{id:"p7",title:"By function: before, during, after",
idea:"Preventive acts before the attack, detective during it, corrective after it.",
body:FG(TIME,"The slide's timeline: the moment of the attack separates the types")+TB(["Type","What it does","Examples"],[["Preventive","Eliminates or reduces the likelihood that an attack succeeds","ACLs on firewalls and files, anti-malware blocking execution"],["Detective","May not prevent, but identifies and records any attempt","Logs"],["Corrective","Eliminates or reduces the impact","Backup system, patch management closing the exploited hole"]]),
example:"At home: the lock is preventive, the recording camera detective, the insurance and new lock after a theft corrective.",
mistake:"\"Backups are taken before the attack, so they are preventive.\" No: they do their job <strong>after</strong> it, so corrective. The slide also calls patching corrective because it closes a hole that was exploited.",
linkback:"One control has two labels: a firewall is technical (implementation) and preventive (function).",
q:{text:"A system records failed logins and sends an alert. Its function:",opts:["Preventive","Corrective","Compensating","Detective"],correct:3,why:"It finds and records; it does not block."}},
{id:"p8",title:"Physical, deterrent and compensating",
idea:"Three more: physical protects premises, deterrent discourages, compensating substitutes for the main control.",
body:TB(["Type","Meaning","Examples"],[["Physical","Deters and detects access to premises and hardware; often classed separately","Alarms, gateways, locks, lighting, security cameras, guards"],["Deterrent","Does not actually prevent, but psychologically discourages","Signs and warnings of legal penalties"],["Compensating","A substitute for a principal control, same or better protection by a different method","(Extra example) isolating an old machine instead of patching it"]])+`<h3>Classify by function</h3><div class="drill" data-drill="fun"></div>`,
example:"\"Beware of the dog\" on a door with no dog behind it: pure deterrent.",
mistake:"Compensating is not a weaker temporary fix. The slide says the same (or better) level of protection, by a different methodology.",
linkback:"The set is complete: three by time and three for other cases.",
q:{text:"A sign says \"area monitored, trespassers will be prosecuted\", with no lock at all. This is:",opts:["Preventive","Deterrent","Corrective","Compensating"],correct:1,why:"It works on the mind and does not block. With a lock it would be physical / preventive."}}
];
const LECTURE=EX({key:"cyber-security/02",title:"Cyber Security - Lecture 2",course:CRS,number:2,
meta:META("Lecture 2","Security Roles & Controls","Lec 2 security roles and controls"),parts:{ar:AR,en:EN},
drills:{
role:{choices:[{v:"H",label:"CISO / CSO"},{v:"M",label:"Manager"},{v:"T",label:"Technical staff"},{v:"N",label:"Non-technical staff"}],
ar:[{t:"المسؤولية الكاملة عن الأمن في المؤسسة",a:"H",why:"[[overall internal responsibility]]."},{t:"مسؤول عن مجال الحسابات",a:"M",why:"[[a domain, such as accounting]]."},{t:"بيراقب تطبيق الـ policy على السيرفرات",a:"T",why:"[[implementing, maintaining, monitoring]]."},{t:"موظف استقبال بيلتزم بقفل الشاشة",a:"N",why:"[[complying with policy]]."}],
en:[{t:"Overall responsibility for security in the organization",a:"H",why:"Overall internal responsibility."},{t:"Responsible for the accounting domain",a:"M",why:"A domain, such as accounting."},{t:"Monitors how the policy is applied on servers",a:"T",why:"Implementing, maintaining, monitoring."},{t:"A receptionist who follows the screen-lock rule",a:"N",why:"Complying with policy."}]},
cat:{choices:[{v:"T",label:"Technical"},{v:"O",label:"Operational"},{v:"M",label:"Managerial"}],
ar:[{t:"Firewall",a:"T",why:"نظام."},{t:"Security guard",a:"O",why:"بني آدم."},{t:"Risk identification",a:"M",why:"[[oversight]]."},{t:"Antivirus",a:"T",why:"[[software]]."},{t:"Training program",a:"O",why:"ناس."},{t:"أداة لتقييم واختيار باقي الـ controls",a:"M",why:"مذكورة بالنص كـ [[managerial]]، مع إنها أداة."},{t:"OS access control model",a:"T",why:"جزء من النظام."}],
en:[{t:"Firewall",a:"T",why:"A system."},{t:"Security guard",a:"O",why:"A person."},{t:"Risk identification",a:"M",why:"Oversight."},{t:"Antivirus",a:"T",why:"Software."},{t:"Training program",a:"O",why:"People."},{t:"A tool for evaluating and selecting other controls",a:"M",why:"Named as managerial in the slide, although it is a tool."},{t:"OS access control model",a:"T",why:"Part of the system."}]},
fun:{choices:[{v:"P",label:"Preventive"},{v:"D",label:"Detective"},{v:"C",label:"Corrective"},{v:"R",label:"Deterrent"},{v:"S",label:"Compensating"}],
ar:[{t:"ACL على الـ firewall",a:"P",why:"بيمنع قبل ما يدخل."},{t:"Logs",a:"D",why:"أحسن مثال في السلايد."},{t:"استرجاع البيانات من backup",a:"C",why:"بعد الهجوم."},{t:"لافتة تحذير بالعقوبة",a:"R",why:"نفسي."},{t:"تقفيل ثغرة استُغلت بـ patch",a:"C",why:"السلايد حطها [[corrective]]."},{t:"عزل جهاز قديم بدل الـ patch اللي مش متاح",a:"S",why:"بديل للـ [[control]] الأصلي."},{t:"Anti-malware بيمنع برنامج من التشغيل",a:"P",why:"[[blocking processes identified as malicious]]."}],
en:[{t:"ACL on a firewall",a:"P",why:"Blocks before entry."},{t:"Logs",a:"D",why:"The slide's best example."},{t:"Restoring data from backup",a:"C",why:"After the attack."},{t:"A sign warning of legal penalties",a:"R",why:"Psychological."},{t:"Patching a hole that was exploited",a:"C",why:"The slide lists it as corrective."},{t:"Isolating an old machine because no patch exists",a:"S",why:"A substitute for the main control."},{t:"Anti-malware blocks a program from running",a:"P",why:"Blocking processes identified as malicious."}]}},
final:{ar:[
{text:"الـ non-repudiation معناها:",opts:["محدش يشوف البيانات","الشخص مايقدرش ينكر اللي عمله","النظام دايماً شغال","البيانات متشفرة"],correct:1,part:"p1",why:"[[a subject cannot deny doing something]]."},
{text:"أنهي حاجة لازم تتعمل مع خطة disaster recovery غير كتابتها؟",opts:["نشرها للعملاء","تشفيرها","اختبارها","ترجمتها"],correct:2,part:"p2",why:"[[create and test]]."},
{text:"تعريف formalized statement that defines how security will be implemented:",opts:["Security policy","Security control","SOC","Risk"],correct:0,part:"p3",why:"نص السلايد."},
{text:"مسؤولية الـ non-technical staff:",opts:["Implementing","Monitoring","Overall responsibility","Complying"],correct:3,part:"p4",why:"يلتزموا بالـ [[policy]] والقانون."},
{text:"الـ SOC هو:",opts:["بروتوكول","مكان بيراقب ويحمي الأصول المهمة","نوع virus","خطة backup"],correct:1,part:"p5",why:"[[a location where security professionals monitor and protect]]."},
{text:"Logical controls اسم تاني لـ:",opts:["Managerial","Operational","Technical","Physical"],correct:2,part:"p6",why:"نص السلايد."},
{text:"شركة بتمنع نزول أي application قبل security review. ده:",opts:["Preventive","Detective","Corrective","Deterrent"],correct:0,part:"p7",why:"قبل ما تحصل مشكلة. سؤال [[midterm]]."},
{text:"Backup بيرجع البيانات بعد ransomware:",opts:["Preventive","Deterrent","Physical","Corrective"],correct:3,part:"p7",why:"بيقلل الأثر بعد الهجوم."},
{text:"Firewall بيمنع اتصال غير مصرح. التصنيف الصحيح بالطريقتين:",opts:["Operational و detective","Technical و preventive","Managerial و corrective","Physical و deterrent"],correct:1,part:"p7",why:"نظام، وبيمنع قبل الدخول."},
{text:"حارس الأمن حسب طريقة التنفيذ:",opts:["Technical","Managerial","Operational","Logical"],correct:2,part:"p6",why:"بيتنفذ بالناس، وكمان بيتذكر مع الـ [[physical]] حسب الوظيفة."},
{text:"Compensating control بيدي مستوى حماية:",opts:["نفس المستوى أو أحسن بطريقة مختلفة","أقل دايماً","نفسي بس","بعد الهجوم بس"],correct:0,part:"p8",why:"[[same (or better) level]]."}],
en:[
{text:"Non-repudiation means:",opts:["Nobody sees the data","A person cannot deny what they did","The system is always up","The data is encrypted"],correct:1,part:"p1",why:"A subject cannot deny doing something."},
{text:"Besides writing it, what must be done with a disaster recovery plan?",opts:["Publish it to customers","Encrypt it","Test it","Translate it"],correct:2,part:"p2",why:"Create and test."},
{text:"\"A formalized statement that defines how security will be implemented\" is a:",opts:["Security policy","Security control","SOC","Risk"],correct:0,part:"p3",why:"The slide's text."},
{text:"The responsibility of non-technical staff is:",opts:["Implementing","Monitoring","Overall responsibility","Complying"],correct:3,part:"p4",why:"They follow the policy and the law."},
{text:"A SOC is:",opts:["A protocol","A location that monitors and protects critical assets","A type of virus","A backup plan"],correct:1,part:"p5",why:"A location where security professionals monitor and protect."},
{text:"Logical controls is another name for:",opts:["Managerial","Operational","Technical","Physical"],correct:2,part:"p6",why:"The slide's text."},
{text:"A company blocks every release until a security review is passed. This is:",opts:["Preventive","Detective","Corrective","Deterrent"],correct:0,part:"p7",why:"Before anything goes wrong. A midterm question."},
{text:"A backup restores data after ransomware:",opts:["Preventive","Deterrent","Physical","Corrective"],correct:3,part:"p7",why:"It reduces the impact after the attack."},
{text:"A firewall blocks an unauthorized connection. Both labels:",opts:["Operational and detective","Technical and preventive","Managerial and corrective","Physical and deterrent"],correct:1,part:"p7",why:"A system, and it blocks before access."},
{text:"By way of implementation, a security guard is:",opts:["Technical","Managerial","Operational","Logical"],correct:2,part:"p6",why:"Carried out by people; by function guards are also listed under physical."},
{text:"A compensating control gives:",opts:["The same or better protection by another method","Always less protection","A psychological effect only","Protection only after an attack"],correct:0,part:"p8",why:"Same (or better) level."}]},
keyPoints:{ar:["[[Non-repudiation]] = مايقدرش ينكر. الحل: [[digital signature / audit log]].","[[Policy]] بتقول المطلوب، [[control]] بينفذه.","[[CISO]] الكل · [[manager]] مجاله · [[technical]] ينفذ ويراقب · [[non-technical]] يلتزم.","[[SOC]] يراقب ويحمي · [[CIRT/CSIRT/CERT]] نقطة التبليغ.","حسب التنفيذ: [[technical]] نظام · [[operational]] ناس · [[managerial]] إشراف.","حسب الوظيفة: [[preventive]] قبل · [[detective]] أثناء · [[corrective]] بعد.","[[Physical]] مكان · [[deterrent]] نفسي · [[compensating]] بديل بنفس القوة."],
en:["Non-repudiation = cannot deny. Provided by a digital signature or audit log.","Policy says what is required; a control applies it.","CISO overall · manager a domain · technical implements and monitors · non-technical complies.","SOC monitors and protects · CIRT/CSIRT/CERT is the contact point.","By implementation: technical = system, operational = people, managerial = oversight.","By function: preventive before, detective during, corrective after.","Physical = premises, deterrent = psychological, compensating = equal substitute."]},
glossary:[["Non-repudiation","مايقدرش ينكر اللي عمله","Cannot deny an action"],["Security policy","نص رسمي بيحدد تطبيق الأمن","Formal statement of how security is implemented"],["CISO / CSO","المسؤول الأول عن الأمن","Head of information security"],["SOC","مركز المراقبة والحماية","Security Operations Center"],["CIRT / CSIRT / CERT","فريق الاستجابة للحوادث","Incident response team"],["Security control","حاجة بتدي النظام خواص الأمن","Something that gives a system security properties"],["ACL","قايمة مين مسموح له بإيه","Access control list"],["Audit log","سجل الأحداث","Record of actions"],["Business continuity","استمرار الشغل وقت الأزمة","Keeping services running in a disruption"]]
});
