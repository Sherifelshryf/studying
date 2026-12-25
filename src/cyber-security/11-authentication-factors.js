/* Cyber Security · Lecture 11 · Authentication factors. Source: Lec 11 Authentication factors.pdf. */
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
const IAM=UMB(640,70,"IAM order",[["a",5,12,140,"Identification|who are you?",44],["b",170,12,140,"Authentication|prove it",44],["c",335,12,140,"Authorization|what may you do?",44],["d",500,12,135,"Accounting|what did you do?",44]],[["a","b",""],["b","c",""],["c","d",""]]);
const AR=[
{id:"p1",title:"Access control: Subject و Object",
idea:"[[Access control system]] = [[technical controls]] بتحدد إزاي [[subjects]] يتعاملوا مع [[objects]].",
body:TB(["","مين","أمثلة"],[["[[Subject]]","اللي <strong>يطلب</strong> وياخد وصول","[[users, devices, software processes]]"],["[[Object]]","<strong>المورد</strong> نفسه","[[networks, servers, databases, files]]"]]),
example:"كارنيه الجامعة: انت [[subject]]، والمعمل [[object]]، والبوابة هي الـ [[access control]].",
mistake:"\"[[Subject]] = بني آدم بس\". برنامج بيفتح قاعدة بيانات برضه [[subject]].",
linkback:"[[ACL]] من محاضرة 2 كانت مثال على [[technical preventive control]].",
q:{text:"برنامج backup بيقرا ملفات من السيرفر. البرنامج هنا:",opts:["Object","Factor","Subject","Template"],correct:2,why:"هو اللي طالب الوصول. الملفات هي الـ [[object]]."}},
{id:"p2",title:"IAM: الأربع عمليات",
idea:"[[Identification]] انت مين، [[Authentication]] اثبت، [[Authorization]] مسموحلك بإيه، [[Accounting]] عملت إيه.",
body:FG(IAM,"الترتيب دايماً كده")+TB(["العملية","نص السلايد"],[["[[Identification]]","[[creating an account or ID that uniquely represents the user, device, or process]]"],["[[Authentication]]","[[proving that a subject is who or what it claims to be]]"],["[[Authorization]]","[[determining what rights subjects should have on each resource, and enforcing those rights]]"],["[[Accounting]]","[[tracking authorized usage and alerting when unauthorized use is detected or attempted]]"]])+`<p>رسمة السلايد: المستخدم ليه [[SID: 101]] وباسورد متخزن [[hash]]. بيدخل الباسورد فيتقارن بالـ [[hashed credential]]. بعدها الـ [[ACL]] بتقول [[READ]] مسموح و [[WRITE]] ممنوع. وكله بيتسجل في [[audit log]]، و [[the user cannot prevent this auditing]].</p><h3>أنهي عملية؟</h3><div class="drill" data-drill="iam"></div>`,
example:"الفندق: حجزت باسمك ([[identification]])، وريت البطاقة ([[authentication]])، الكارت بيفتح أوضتك والجيم بس ([[authorization]])، والسيستم مسجل كل فتحة ([[accounting]]).",
mistake:"أشهر لخبطة: [[authentication]] و [[authorization]]. دخلت بنجاح ومش قادر تفتح ملف = [[authorization]]. مش قادر تدخل أصلاً = [[authentication]].",
linkback:"[[Accounting]] هو اللي بيدي [[non-repudiation]] من محاضرة 2.",
q:{text:"سجلت دخولك صح، بس السيستم رفض تعديل الدرجات. أنهي عملية رفضت؟",opts:["Identification","Authorization","Authentication","Accounting"],correct:1,why:"هويتك اتأكدت، والحقوق هي اللي ناقصة."}},
{id:"p3",title:"Authentication بتشتغل إزاي",
idea:"بتقدم [[credentials]]، وبتتقارن باللي متخزن. متطابقين؟ دخلت.",
body:`<p>الـ [[authentication]] بتأكد إن صاحب الحساب بس هو اللي بيستخدمه. وده بيفترض إن الحساب اتعمل [[securely]] من الأول.</p><p>الـ [[credentials]] (أو [[authenticators]]) بتتقسم لـ <strong>[[factors]]</strong>:</p>`+TB(["الـ [[Factor]]","الاسم التاني","مثال"],[["[[Something you know]]","[[knowledge]]","[[password, PIN, swipe pattern]]"],["[[Something you have]]","[[ownership]]","[[smart card, fob, wristband, smartphone token]]"],["[[Something you are / do]]","[[biometric]]","[[fingerprint, gait]]"]]),
example:"كلمة سر الشلة = تعرف. تذكرة السينما = معاك. الأمن عارف وشك = انت.",
mistake:"\"لو الـ [[authentication]] قوي يبقى الحساب آمن\". لو حد عمل حساب باسمك من الأول، هيدخل بـ [[authentication]] سليم. الأول التأكد من الهوية.",
linkback:"تاني عملية في الـ [[IAM]]، بالتفصيل. والمقارنة بالـ [[hash]] من محاضرة 10.",
q:{text:"المقارنة بين اللي دخلته واللي متخزن بتحصل في:",opts:["Accounting","Authorization","Dumpster diving","Authentication"],correct:3,why:"[[compared to the credentials stored on the system]]."}},
{id:"p4",title:"Something you know",
idea:"[[Knowledge factor]]: [[username + password]]، [[PIN]]، [[swipe pattern]].",
body:`<ul><li>الـ [[username]] [[typically not a secret]] (بس ماتنشرهوش)، والـ [[password]] سر.</li><li>[[PIN]]: الطويل صعب يتحفظ، والقصير [[too vulnerable]] لمعظم الأنظمة.</li><li>[[Swipe patterns]] لأجهزة اللمس.</li></ul>`,
example:"[[PIN]] الـ [[ATM]] أربع أرقام بس. عادي لأن معاه الكارت (عامل تاني) والماكينة بتبلعه بعد 3 محاولات.",
mistake:"\"[[username]] و [[password]] = عاملين\". الاتنين حاجة تعرفها = عامل <strong>واحد</strong>.",
linkback:"أول [[factor]] من التلاتة. وهو اللي الـ [[phishing]] والـ [[keylogger]] بيسرقوه.",
q:{text:"Swipe pattern على الموبايل تبع:",opts:["Something you know","Something you have","Something you are","Location"],correct:0,why:"رسمة حافظها. الإصبع بيرسمها بس مش بيتقاس."}},
{id:"p5",title:"Something you have",
idea:"[[Ownership factor]]: حاجة معاك ومش مع حد غيرك.",
body:`<ul><li>[[smart card, fob, wristband]] متبرمجة بـ [[unique identity certificate or account number]].</li><li>الموبايل بيستقبل كود = [[soft token]].</li><li>الكود بعكس الباسورد: [[valid for only one use, within a brief time window]].</li></ul>`,
example:"كود [[InstaPay]] اللي بييجي على خطك: لو حد عرفه بعد دقيقتين مالوش فايدة.",
mistake:"\"الكود رقم بكتبه يبقى حاجة أعرفها\". لأ، انت ماحفظتوش. الكود بيثبت إن الموبايل <strong>معاك</strong>.",
linkback:"تاني [[factor]]. وبيقلل خطر [[shoulder surfing]] لأن الكود بيموت بسرعة.",
q:{text:"كود من 6 أرقام على الموبايل، صالح 30 ثانية ومرة واحدة. تبع:",opts:["Knowledge","Biometric","Ownership","Accounting"],correct:2,why:"[[soft token]] على جهاز معاك."}},
{id:"p6",title:"Something you are / do",
idea:"[[Biometric factor]]: جسمك ([[physiological]]) أو سلوكك ([[behavioral]]).",
body:TB(["النوع","أمثلة"],[["[[Physiological]]","[[fingerprint]]، ومن رسمة السلايد: [[iris, DNA, vein print]]"],["[[Behavioral]]","[[gait]] (طريقة المشي)، ومن الرسمة: [[voice]]"]])+`<p>الخطوات:</p><ol><li>[[scan]] ويتسجل كـ [[template]].</li><li>كل مرة [[scan]] جديد يتقارن بالـ [[template]].</li></ol>`,
example:"الموبايل بيخليك تحط صباعك كذا مرة في الأول: بيبني الـ [[template]].",
mistake:"\"الـ [[biometric]] مستحيل يتخدع\". السلايد: [[high error rates or spoofing]]. وكمان ماينفعش تغير بصمتك لو اتسرقت.",
linkback:"كملنا الـ 3 [[factors]].",
q:{text:"نظام بيتعرف عليك من طريقة مشيك. ده:",opts:["Physiological","Behavioral biometric","Ownership","Knowledge"],correct:1,why:"[[gait]] = سلوك. البصمة هي الـ [[physiological]]."}},
{id:"p7",title:"Authentication design بالـ CIA",
idea:"تختار التكنولوجيا اللي تحقق [[CIA]] للـ [[authentication]] نفسه.",
body:TB(["","معناها هنا"],[["[[Confidentiality]]","[[credentials]] ماتتسربش، وإلا المهاجم [[impersonate the account holder]] بكل صلاحياته"],["[[Integrity]]","الآلية [[reliable]] وصعب تتخطى أو تتخدع بـ [[counterfeit credentials]]"],["[[Availability]]","الوقت [[does not impede workflows]] وسهلة"]]),
example:"بصمة بتاخد 40 ثانية على باب المصنع الساعة 8 الصبح: آمنة، بس الطابور بقى للشارع = [[availability]] فاشلة.",
mistake:"\"الأصعب أحسن\". لو صعبة، الناس هتلف حواليها وتكتب الباسورد على ورقة.",
linkback:"نفس الـ [[CIA]] من محاضرة 1 على موضوع جديد.",
q:{text:"نظام بصمة اتخدع بصورة مطبوعة. أنهي متطلب فشل؟",opts:["Availability","Accounting","Non-repudiation","Integrity"],correct:3,why:"[[not easy to bypass or trick with counterfeit credentials]]."}},
{id:"p8",title:"MFA و 2FA و 3FA",
idea:"[[MFA]] = أكتر من <strong>نوع</strong> من الـ [[factors]]. اعدّ الأنواع مش الخطوات.",
body:`<p>[[Single-factor]] سهل يتكسر: الباسورد يتكتب أو يتشارك، الكارت يضيع أو يتسرق، والـ [[biometric]] فيه أخطاء أو [[spoofing]].</p>`+TB(["","يعني إيه","مثال السلايد"],[["[[MFA]]","[[strong: combines more than one type]]",""],["[[2FA]]","[[smart card]] أو [[biometric]] + حاجة تعرفها","باسورد وبعدين كود على الموبايل"],["[[3FA]]","الـ 3 كلهم، أو عامل إضافي زي [[location]]","[[smart card with integrated fingerprint reader]] + [[PIN]]"]])+`<h3>كام عامل؟</h3><div class="drill" data-drill="mf"></div>`,
example:"الـ [[ATM]]: كارت (معاك) + [[PIN]] (تعرفه) = [[2FA]]. انت بتستخدمها من زمان.",
mistake:"باسورد + سؤال سري + [[PIN]] = 3 خطوات بس عامل <strong>واحد</strong>. دي أشهر خدعة في الموضوع.",
linkback:"[[MFA]] هي الـ [[preventive control]] اللي اتكتبت في إجابات السيناريوهات كلها.",
q:{text:"أنهي واحدة MFA فعلاً؟",opts:["بصمة + كارت","باسورد و PIN","باسورد + سؤال سري","كارت و fob"],correct:0,why:"نوعين مختلفين. الباقي نفس النوع مرتين."}}
];
const EN=[
{id:"p1",title:"Access control: subject and object",
idea:"An access control system is the set of technical controls that govern how subjects may interact with objects.",
body:TB(["","Who","Examples"],[["Subject","The one that <strong>requests</strong> and is granted access","Users, devices, software processes"],["Object","The <strong>resource</strong> itself","Networks, servers, databases, files"]]),
example:"A university card: you are the subject, the lab is the object, the gate is the access control.",
mistake:"\"A subject is only a person.\" A program opening a database is also a subject.",
linkback:"The ACL from Lecture 2 was an example of a technical preventive control.",
q:{text:"A backup program reads files from a server. The program is the:",opts:["Object","Factor","Subject","Template"],correct:2,why:"It requests access. The files are the object."}},
{id:"p2",title:"IAM: the four processes",
idea:"Identification: who are you. Authentication: prove it. Authorization: what may you do. Accounting: what did you do.",
body:FG(IAM,"Always in this order")+TB(["Process","Slide text"],[["Identification","Creating an account or ID that uniquely represents the user, device or process"],["Authentication","Proving that a subject is who or what it claims to be"],["Authorization","Determining what rights subjects should have on each resource, and enforcing those rights"],["Accounting","Tracking authorized usage and alerting when unauthorized use is detected or attempted"]])+`<p>The slide's picture: the user has SID: 101 and a password stored as a hash. The typed password is compared to the hashed credential. Then the ACL says READ is allowed and WRITE is denied. Everything goes to an audit log, and the user cannot prevent this auditing.</p><h3>Which process?</h3><div class="drill" data-drill="iam"></div>`,
example:"A hotel: you booked by name (identification), showed your ID (authentication), the card opens your room and the gym only (authorization), and the system logs every opening (accounting).",
mistake:"The classic mix-up: authentication and authorization. Logged in but cannot open a file = authorization. Cannot log in at all = authentication.",
linkback:"Accounting is what gives the non-repudiation of Lecture 2.",
q:{text:"You logged in correctly, but the system refused to let you edit grades. Which process refused?",opts:["Identification","Authorization","Authentication","Accounting"],correct:1,why:"Your identity was confirmed; the rights are missing."}},
{id:"p3",title:"How authentication works",
idea:"You supply credentials and they are compared to what is stored. A match lets you in.",
body:`<p>Authentication verifies that only the account holder uses the account. It assumes the account was created securely in the first place.</p><p>Credentials (or authenticators) are categorized as <strong>factors</strong>:</p>`+TB(["Factor","Other name","Example"],[["Something you know","Knowledge","Password, PIN, swipe pattern"],["Something you have","Ownership","Smart card, fob, wristband, smartphone token"],["Something you are / do","Biometric","Fingerprint, gait"]]),
example:"The group's secret word = you know. A cinema ticket = you have. The guard knows your face = you are.",
mistake:"\"Strong authentication means a safe account.\" If someone created an account in your name, they authenticate correctly. Verifying the identity comes first.",
linkback:"The second IAM process in detail. The hash comparison is from Lecture 10.",
q:{text:"Comparing what you typed with what is stored happens in:",opts:["Accounting","Authorization","Dumpster diving","Authentication"],correct:3,why:"Compared to the credentials stored on the system."}},
{id:"p4",title:"Something you know",
idea:"The knowledge factor: username + password, PIN, swipe pattern.",
body:`<ul><li>The username is typically not a secret (though do not publish it); the password is.</li><li>PIN: a long one is hard to remember, a short one is too vulnerable for most systems.</li><li>Swipe patterns are for touch devices.</li></ul>`,
example:"An ATM PIN has only four digits. That is fine because the card is a second factor and the machine keeps the card after three tries.",
mistake:"\"Username and password are two factors.\" Both are something you know = <strong>one</strong> factor.",
linkback:"The first of the three factors, and the one phishing and keyloggers steal.",
q:{text:"A swipe pattern on a phone is:",opts:["Something you know","Something you have","Something you are","Location"],correct:0,why:"A drawing you memorized. The finger draws it but is not measured."}},
{id:"p5",title:"Something you have",
idea:"The ownership factor: something you possess that no one else does.",
body:`<ul><li>A smart card, fob or wristband programmed with a unique identity certificate or account number.</li><li>A smartphone receiving a code acts as a soft token.</li><li>Unlike a password, the code is valid for only one use, within a brief time window.</li></ul>`,
example:"The bank code sent to your phone: useless to anyone two minutes later.",
mistake:"\"The code is a number I type, so it is something I know.\" You did not memorize it. It proves the phone is <strong>with you</strong>.",
linkback:"The second factor. It also weakens shoulder surfing, because the code dies quickly.",
q:{text:"A 6-digit code on your phone, valid 30 seconds and once. It belongs to:",opts:["Knowledge","Biometric","Ownership","Accounting"],correct:2,why:"A soft token on a device you hold."}},
{id:"p6",title:"Something you are / do",
idea:"The biometric factor: your body (physiological) or your behaviour (behavioral).",
body:TB(["Kind","Examples"],[["Physiological","Fingerprint; from the slide's picture: iris, DNA, vein print"],["Behavioral","Gait (the way you walk); from the picture: voice"]])+`<p>Steps:</p><ol><li>A scan is recorded as a template.</li><li>Each time, a new scan is compared to the template.</li></ol>`,
example:"A phone asks for your finger several times at first: it is building the template.",
mistake:"\"Biometrics cannot be fooled.\" The slide: high error rates or spoofing. And you cannot change your fingerprint if it is stolen.",
linkback:"That completes the three factors.",
q:{text:"A system recognizes you by the way you walk. This is:",opts:["Physiological","A behavioral biometric","Ownership","Knowledge"],correct:1,why:"Gait is behaviour. A fingerprint is physiological."}},
{id:"p7",title:"Authentication design with CIA",
idea:"Choose a technology that meets CIA for the authentication itself.",
body:TB(["","Meaning here"],[["Confidentiality","Credentials must not leak, or the attacker can impersonate the account holder with all their rights"],["Integrity","The mechanism is reliable and not easy to bypass or trick with counterfeit credentials"],["Availability","The time taken does not impede workflows and it is easy to use"]]),
example:"A fingerprint scan that takes 40 seconds at the factory gate at 8 am is secure, but the queue reaches the street: availability failed.",
mistake:"\"The harder, the better.\" If it is too hard, people work around it and write passwords on paper.",
linkback:"The same CIA from Lecture 1 applied to a new subject.",
q:{text:"A fingerprint system was fooled by a printed image. Which requirement failed?",opts:["Availability","Accounting","Non-repudiation","Integrity"],correct:3,why:"Not easy to bypass or trick with counterfeit credentials."}},
{id:"p8",title:"MFA, 2FA and 3FA",
idea:"MFA means more than one <strong>type</strong> of factor. Count types, not steps.",
body:`<p>Single-factor is easily compromised: a password is written down or shared, a card lost or stolen, a biometric subject to errors or spoofing.</p>`+TB(["","Meaning","Slide example"],[["MFA","Strong: combines more than one type",""],["2FA","Smart card or biometric + something you know","Password, then a code on the phone"],["3FA","All three, or an extra attribute such as location","Smart card with integrated fingerprint reader + PIN"]])+`<h3>How many factors?</h3><div class="drill" data-drill="mf"></div>`,
example:"The ATM: card (have) + PIN (know) = 2FA. You have used it for years.",
mistake:"Password + secret question + PIN is three steps but <strong>one</strong> factor. The most common trick on this topic.",
linkback:"MFA is the preventive control written in the scenario answers again and again.",
q:{text:"Which one is really MFA?",opts:["Fingerprint + card","Password + PIN","Password + secret question","Card + fob"],correct:0,why:"Two different types. The others repeat one type."}}
];
const LECTURE=EX({key:"cyber-security/11",title:"Cyber Security - Lecture 11",course:CRS,number:11,
meta:META("Lecture 11","Authentication Factors & MFA","Lec 11 Authentication factors"),parts:{ar:AR,en:EN},
drills:{
iam:{choices:[{v:"I",label:"Identification"},{v:"N",label:"Authentication"},{v:"Z",label:"Authorization"},{v:"C",label:"Accounting"}],
ar:[{t:"عملوا حساب للموظف الجديد",a:"I",why:"[[creating an account]]."},{t:"كتبت الباسورد واتقبل",a:"N",why:"إثبات."},{t:"الطالب يقدر يقرا الدرجات ومايعدلش",a:"Z",why:"حقوق."},{t:"السيستم سجل مين فتح الملف وإمتى",a:"C",why:"[[audit log]]."},{t:"تنبيه إن حد حاول يدخل ملف ممنوع",a:"C",why:"[[alerting when unauthorized use is attempted]]."},{t:"الـ ACL منعت WRITE",a:"Z",why:"[[enforcing those rights]]."}],
en:[{t:"An account is created for a new employee",a:"I",why:"Creating an account."},{t:"You typed the password and it was accepted",a:"N",why:"Proof."},{t:"A student can read grades but not edit them",a:"Z",why:"Rights."},{t:"The system logs who opened the file and when",a:"C",why:"Audit log."},{t:"An alert that someone tried a forbidden file",a:"C",why:"Alerting when unauthorized use is attempted."},{t:"The ACL denied WRITE",a:"Z",why:"Enforcing those rights."}]},
mf:{choices:[{v:"1",label:{ar:"عامل واحد",en:"1 factor"}},{v:"2",label:"2FA"},{v:"3",label:"3FA"}],
ar:[{t:"باسورد و PIN",a:"1",why:"الاتنين تعرفهم."},{t:"كارت بنك و PIN",a:"2",why:"معاك + تعرفه."},{t:"كارت وبصمة و PIN",a:"3",why:"الأنواع التلاتة."},{t:"باسورد + كود على الموبايل",a:"2",why:"تعرف + معاك."},{t:"بصمة + قزحية العين",a:"1",why:"الاتنين [[biometric]]."},{t:"username + password",a:"1",why:"معرفة بس."}],
en:[{t:"Password + PIN",a:"1",why:"Both are things you know."},{t:"Bank card + PIN",a:"2",why:"Have + know."},{t:"Card + fingerprint + PIN",a:"3",why:"All three types."},{t:"Password + code on the phone",a:"2",why:"Know + have."},{t:"Fingerprint + iris",a:"1",why:"Both biometric."},{t:"Username + password",a:"1",why:"Knowledge only."}]}},
final:{ar:[
{text:"الـ objects هي:",opts:["المستخدمين","الموارد زي الملفات والسيرفرات","الباسوردات","المهاجمين"],correct:1,part:"p1",why:"[[Objects are the resources]]."},
{text:"proving that a subject is who it claims to be:",opts:["Identification","Accounting","Authentication","Authorization"],correct:2,part:"p2",why:"الإثبات."},
{text:"أول عملية في IAM:",opts:["Identification","Authentication","Authorization","Accounting"],correct:0,part:"p2",why:"لازم حساب الأول."},
{text:"في رسمة السلايد الباسورد متخزن إزاي؟",opts:["Plaintext","صورة","على كارت","Hash"],correct:3,part:"p2",why:"[[hashed credential]]."},
{text:"الـ username:",opts:["سر زي الباسورد","عادة مش سر بس ماينتشرش","عامل تاني","Biometric"],correct:1,part:"p4",why:"[[typically not a secret]]."},
{text:"مشكلة الـ PIN القصير:",opts:["صعب يتحفظ","بيحتاج كارت","ضعيف لمعظم الأنظمة","بيتغير كل مرة"],correct:2,part:"p4",why:"[[too vulnerable]]."},
{text:"اللي بيميز الـ token عن الباسورد:",opts:["صالح مرة واحدة ولوقت قصير","أطول","لازم يتحفظ","مابيتسرقش أبداً"],correct:0,part:"p5",why:"[[one use, brief time window]]."},
{text:"النسخة الأولى من البصمة المتخزنة اسمها:",opts:["Token","Digest","Fob","Template"],correct:3,part:"p6",why:"كل [[scan]] جديد بيتقارن بيها."},
{text:"Authentication بياخد وقت طويل وبيعطل الشغل. ده فشل في:",opts:["Integrity","Availability","Confidentiality","Accounting"],correct:1,part:"p7",why:"[[does not impede workflows]]."},
{text:"مثال السلايد على 3FA:",opts:["باسورد و PIN وسؤال","كود + كود + كود","Smart card ببصمة ومعاه PIN","username + password + captcha"],correct:2,part:"p8",why:"الأنواع التلاتة في جهاز واحد + معرفة."},
{text:"Location ممكن تدخل في:",opts:["3-factor authentication","Hashing","Identification بس","Symmetric key"],correct:0,part:"p8",why:"[[an additional attribute, such as location]]."}],
en:[
{text:"Objects are:",opts:["Users","Resources such as files and servers","Passwords","Attackers"],correct:1,part:"p1",why:"Objects are the resources."},
{text:"\"Proving that a subject is who it claims to be\":",opts:["Identification","Accounting","Authentication","Authorization"],correct:2,part:"p2",why:"The proof."},
{text:"The first IAM process:",opts:["Identification","Authentication","Authorization","Accounting"],correct:0,part:"p2",why:"An account must exist first."},
{text:"How is the password stored in the slide's picture?",opts:["Plaintext","As an image","On a card","As a hash"],correct:3,part:"p2",why:"Hashed credential."},
{text:"The username is:",opts:["A secret like the password","Typically not secret, but not to be published","A second factor","Biometric"],correct:1,part:"p4",why:"Typically not a secret."},
{text:"The problem with a short PIN:",opts:["Hard to remember","Needs a card","Too vulnerable for most systems","Changes every time"],correct:2,part:"p4",why:"Too vulnerable."},
{text:"What separates a token from a password?",opts:["Valid once and for a short time","It is longer","It must be memorized","It can never be stolen"],correct:0,part:"p5",why:"One use, brief time window."},
{text:"The first stored version of a fingerprint is the:",opts:["Token","Digest","Fob","Template"],correct:3,part:"p6",why:"Each new scan is compared to it."},
{text:"Authentication is so slow that it holds up work. This fails:",opts:["Integrity","Availability","Confidentiality","Accounting"],correct:1,part:"p7",why:"It should not impede workflows."},
{text:"The slide's example of 3FA:",opts:["Password + PIN + question","Code + code + code","Fingerprint smart card + PIN","Username + password + captcha"],correct:2,part:"p8",why:"Have + are in one device, plus know."},
{text:"Location can be part of:",opts:["Three-factor authentication","Hashing","Identification only","A symmetric key"],correct:0,part:"p8",why:"An additional attribute, such as location."}]},
keyPoints:{ar:["[[Subject]] بيطلب · [[object]] المورد.","[[Identification]] حساب · [[authentication]] إثبات · [[authorization]] حقوق · [[accounting]] تسجيل.","[[Know]] باسورد/[[PIN]] · [[have]] كارت/كود · [[are/do]] بصمة/مشية.","الـ [[token]] مرة واحدة ووقت قصير.","[[MFA]] = أكتر من <strong>نوع</strong>، مش أكتر من خطوة.","[[ATM]] = [[2FA]]. كارت ببصمة + [[PIN]] = [[3FA]]."],
en:["The subject requests; the object is the resource.","Identification = account, authentication = proof, authorization = rights, accounting = log.","Know: password/PIN. Have: card/code. Are/do: fingerprint/gait.","A token works once and briefly.","MFA = more than one <strong>type</strong>, not more than one step.","ATM = 2FA. Fingerprint card + PIN = 3FA."]},
glossary:[["IAM","إدارة الهوية والوصول","Identity and access management"],["Subject","اللي بيطلب الوصول","Requests access"],["Object","المورد","The resource"],["Identification","عمل حساب مميز","Creating a unique account"],["Authentication","إثبات الهوية","Proving identity"],["Authorization","تحديد الحقوق","Determining rights"],["Accounting","تسجيل الاستخدام","Tracking use"],["Soft token","كود على الموبايل","Code on a smartphone"],["Biometric","بصمة أو سلوك","Body or behaviour"],["Template","النسخة المتخزنة للبصمة","Stored biometric record"],["Gait","طريقة المشي","The way someone walks"],["MFA / 2FA","أكتر من نوع عامل","Multi / two-factor authentication"]]
});
