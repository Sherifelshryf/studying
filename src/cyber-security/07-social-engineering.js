/* Cyber Security · Lecture 7 · Social engineering. Source: Lec 7 Social engineering.pdf. */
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
const PH=UMB(620,190,"Phishing family",[["p",225,8,170,"Phishing|anyone",42],["s",20,90,170,"Spear phishing|a specific person",42],["v",430,90,170,"Vishing|by voice call",42],["w",20,145,170,"Whaling|top management",42]],[["p","s","tailored","",-10,-2],["p","v","voice","",14,-2]]);
const FLOW=UMB(640,60,"Phishing with a spoofed site",[["a",5,12,130,"Spoof website"],["b",168,12,145,"Email with alarm"],["c",346,12,130,"Disguised link"],["d",510,12,125,"Login captured"]],[["a","b",""],["b","c",""],["c","d",""]]);
const AR=[
{id:"p1",title:"Social engineering: hacking the human",
idea:"[[Social engineering]] = تطلع معلومة من حد، أو تخليه يعمل حاجة لصالح المهاجم. اسمها كمان [[hacking the human]].",
body:`<ul><li>هجمات كتير محتاجة الأول [[information about the network and security system]].</li><li>التعريف: [[means of either eliciting information from someone or getting them to perform some action for the threat actor]].</li><li>[[one of the most common and successful malicious techniques]]، [[because it exploits basic human trust]].</li></ul><p>خد بالك من الجزئين: <strong>معلومة</strong> (قولي الباسورد) أو <strong>فعل</strong> (افتح الباب، نزّل الملف).</p>`,
example:"واحد لابس يونيفورم شركة النت بيقولك \"محتاج أشوف الراوتر\". ماكسرش حاجة، انت اللي فتحتله.",
mistake:"\"محتاجة مهارة تقنية عالية\". بالعكس، بتستغل الثقة مش الكود.",
linkback:"[[Human vulnerability]] من محاضرة 5 هو نقطة الضعف، وده الهجوم اللي بيستغلها.",
q:{text:"ليه الـ social engineering ناجحة جداً؟",opts:["بتكسر التشفير","بتستغل ثقة الناس الطبيعية","بتحتاج جهاز قوي","بتشتغل على Windows بس"],correct:1,why:"[[exploits basic human trust]]."}},
{id:"p2",title:"1. Impersonation",
idea:"[[Impersonation]] = [[pretending to be someone else]].",
body:`<p>من أبسط التقنيات. بتنجح لما الضحية [[cannot verify the attacker's identity easily]]، زي [[over the phone]] أو [[via an email message]].</p><p>وهي جزء من تقنيات تانية: الـ [[phishing]] والـ [[vishing]] فيهم انتحال، بس ليهم اسم أدق.</p>`,
example:"\"معاك أحمد من الـ [[IT]]، محتاج الـ [[username]] عشان نحدث جهازك\". مش هتعرف تتأكد من صوته.",
mistake:"تجاوب [[impersonation]] على كل سيناريو فيه كدب. لو جه بإيميل فيه لينك = [[phishing]]، لو بمكالمة = [[vishing]].",
linkback:"أول طريقة لاستغلال الثقة اللي في الجزء 1.",
q:{text:"أحسن دفاع ضد حد بيتصل ويقول إنه من الـ IT؟",opts:["تديله اللي عايزه بسرعة","تغير الراوتر","تقفل وتتصل بالـ IT على الرقم الرسمي","تعمل ping لرقمه"],correct:2,why:"المشكلة إنك مش قادر تتأكد من هويته، فبتتأكد من قناة موثوقة."}},
{id:"p3",title:"2. Dumpster diving",
idea:"[[Dumpster diving]] = يدور في <strong>الزبالة</strong> على مستندات مفيدة أو [[files on discarded removable media]].",
body:`<p>من رسمة السلايد، الحاجات اللي بتترمي وليها قيمة: [[calendars, organizational charts, network diagrams, access codes, passwords, credit card receipts, expense reports, phone numbers, printed emails, memos]].</p><p>الحل (إضافي): [[shredder]] للورق، ومسح أو تكسير الهارد قبل ما يترمي.</p>`,
example:"كشف بأسماء الموظفين وتليفوناتهم في الزبالة: بقى عند المهاجم كل اللي محتاجه لمكالمة مقنعة.",
mistake:"\"ورقة مفيهاش باسورد يبقى عادي\". [[organizational chart]] بيقول مين المدير، وده أساس الـ [[whaling]].",
linkback:"المعلومات اللي بتطلع هنا بتقوي الـ [[impersonation]] والـ [[spear phishing]].",
q:{text:"مهاجم لقى هارد قديم مرمي وطلع منه ملفات. دي:",opts:["Dumpster diving","Shoulder surfing","Whaling","Tailgating"],correct:0,why:"[[files stored on discarded removable media]]."}},
{id:"p4",title:"الفرق بين Tailgating و Piggybacking",
idea:"[[Tailgating]] = يدخل ورا الموظف <strong>من غير علمه</strong>. [[Piggybacking]] = يدخل <strong>بموافقة الموظف</strong>.",
body:TB(["","[[Tailgating]]","[[Piggybacking]]"],[["الموظف عارف؟","لأ","أيوه، [[with an employee's permission]]"],["بيحصل إزاي","[[following close behind]] الشخص اللي فتح الباب","يقوله \"نسيت الكارت، ممكن تفتحلي؟\""],["استخدام تاني","","[[insider]] يدخّل حد من غير تسجيل في [[entry log]]"]])+`<p>السلايد راسم الاتنين جنب بعض: واحد ماشي ورا من غير ما الموظف ياخد باله، وواحد الموظف فاتحله الباب.</p>`,
example:"المترو: واحد عدى لازق فيك من غير ما تحس = [[tailgating]]. واحد طلب تعديه معاك بتذكرتك ووافقت = [[piggybacking]].",
mistake:"الكلمة اللي بتفرق في السؤال هي [[permission / held the door / asked]]. لو موجودة = [[piggybacking]].",
linkback:"نوع من دخول المكان، يعني بيكسر الـ [[physical controls]] من محاضرة 2.",
q:{text:"واحد شايل كراتين طلب من موظف يمسكله الباب المقفول بالكارت، والموظف فتحله:",opts:["Tailgating","Shoulder surfing","Dumpster diving","Piggybacking"],correct:3,why:"الموظف عارف ووافق."}},
{id:"p5",title:"هجمتين على جهازك: Shoulder surfing و Lunchtime",
idea:"[[Shoulder surfing]] = يتفرج عليك وانت بتكتب. [[Lunchtime attack]] = جهازك مفتوح وانت مش موجود.",
body:`<ul><li><strong>[[Shoulder surfing]]</strong>: يعرف [[password or PIN]] [[by watching the user type it]]. ورغم الاسم، مش لازم يكون قريب: ممكن [[CCTV]] من بعيد.</li><li><strong>[[Lunchtime attacks]]</strong> (السلايد كاتبها [[Launchtime]]): سايب الجهاز [[unattended while logged on]]، والمهاجم [[physically gain access]].</li></ul><p>الدفاع: [[password-protected screen saver]] بعد فترة، وتدريب المستخدم إنه [[lock or log off]] كل ما يقوم.</p>`,
example:"في الـ [[ATM]] حد بيبص على الرقم = [[shoulder surfing]]. قمت تجيب شاي والإيميل مفتوح = [[lunchtime]].",
mistake:"\"كاميرا بتصور لوحة الأرقام مش [[shoulder surfing]] لأن مفيش حد ورايا\". السلايد نص على الـ [[CCTV]].",
linkback:"الـ [[lunchtime]] هو نفس [[unlocked workstation]] في [[direct access]] من محاضرة 3.",
q:{text:"أنسب حماية من lunchtime attack:",opts:["تقطيع الورق","قفل الشاشة تلقائي وتدريب على القفل","رسايل خطأ عامة","تغيير الـ public IP"],correct:1,why:"المشكلة جهاز مفتوح من غير صاحبه."}},
{id:"p6",title:"7. Phishing",
idea:"[[Phishing]] = [[a combination of social engineering and spoofing]].",
body:`<p>شكلين:</p><ul><li>رسالة تقنعك تعمل فعل: تنزّل [[disguised malware]] أو تسمح بـ [[remote access connection]].</li><li>موقع مزيف بيقلد بنك أو متجر.</li></ul>`+FG(FLOW,"خطوات الموقع المزيف: يقلد الموقع، يبعت إنذار، لينك متنكر، وتسجل دخولك عنده")+`<p>الإنذار بيبقى \"حسابك لازم يتحدث\" أو [[hoax alert]]، عشان تتصرف بسرعة من غير تفكير.</p><p>علامة مهمة (من [[Cyber Revision]]): الدومين. ${'<code dir="ltr">company-secure.com</code>'} مش هو ${'<code dir="ltr">company.com</code>'}.</p>`,
example:"\"حسابك في البنك هيتقفل خلال ساعتين، اضغط هنا\". الموقع نسخة طبق الأصل، والباسورد راح للمهاجم.",
mistake:"\"الموقع شكله زي الأصلي يبقى هو\". الشكل بيتنسخ في دقيقة. بص على العنوان.",
linkback:"[[Email vector]] من محاضرة 3 + [[impersonation]] من الجزء 2.",
q:{text:"الـ spoofing في تعريف الـ phishing معناها:",opts:["كسر الباسورد بالتجربة","البحث في الزبالة","تقليد مصدر موثوق زي موقع أو مرسل","تشفير الملفات"],correct:2,why:"تزييف المصدر. الجزء التاني هو إقناع الضحية."}},
{id:"p7",title:"Spear phishing و Whaling و Vishing",
idea:"[[Spear]] = شخص محدد بمعلومات عنه. [[Whaling]] = الإدارة العليا. [[Vishing]] = بالصوت.",
body:FG(PH,"عيلة الـ [[phishing]]: [[whaling]] نوع من [[spear phishing]]")+TB(["النوع","الفرق","ليه بينجح"],[["[[Spear phishing]]","[[tailored to address a specific target user]]","عارف اسمك ووظيفتك وتليفونك، أو اسم ملف بتشتغل عليه"],["[[Whaling]]","[[spear phishing]] ضد [[upper levels of management]] = [[big fish]]","الإدارة عندها [[reluctance to learn basic security procedures]]"],["[[Vishing]]","عن طريق [[voice channel]]: تليفون أو [[VoIP]]","أصعب ترفض طلب في مكالمة من إيميل"]])+`<h3>أنهي تقنية؟</h3><div class="drill" data-drill="se"></div>`,
example:"إيميل لكل الناس \"كسبت آيفون\" = [[phishing]]. إيميل \"يا دكتور سامي، تعديلات على ملف الميزانية اللي بعته امبارح\" = [[spear]]. نفسه لرئيس مجلس الإدارة = [[whaling]]. مكالمة من \"البنك\" = [[vishing]].",
mistake:"تكتب [[spear phishing]] لما الهدف مدير كبير. هي صح جزئياً، بس الإجابة الأدق [[whaling]].",
linkback:"نفس الـ [[phishing]]، والفرق في الهدف أو القناة.",
q:{text:"رسالة مزيفة متفصلة للمدير التنفيذي وفيها تفاصيل صفقة حقيقية:",opts:["Whaling","Vishing","Dumpster diving","Phishing عادي"],correct:0,why:"[[spear phishing]] موجه لـ [[upper management]]."}}
];
const EN=[
{id:"p1",title:"Social engineering: hacking the human",
idea:"Social engineering means eliciting information from someone or getting them to act for the threat actor. It is also called \"hacking the human\".",
body:`<ul><li>Many attacks first need information about the network and security system.</li><li>Definition: means of either eliciting information from someone or getting them to perform some action for the threat actor.</li><li>One of the most common and successful malicious techniques, because it exploits basic human trust.</li></ul><p>Note the two halves: <strong>information</strong> (tell me the password) or <strong>action</strong> (open the door, run the file).</p>`,
example:"Someone in an internet company uniform says \"I need to see the router\". They broke nothing; you let them in.",
mistake:"\"It needs high technical skill.\" The opposite: it exploits trust, not code.",
linkback:"The human vulnerability of Lecture 5 is the weak point; this is the attack that uses it.",
q:{text:"Why is social engineering so successful?",opts:["It breaks encryption","It exploits people's natural trust","It needs a powerful computer","It works only on Windows"],correct:1,why:"Exploits basic human trust."}},
{id:"p2",title:"1. Impersonation",
idea:"Impersonation means pretending to be someone else.",
body:`<p>One of the basic techniques. It works when the target cannot verify the attacker's identity easily, such as over the phone or via an email message.</p><p>It is part of others too: phishing and vishing include impersonation but have more precise names.</p>`,
example:"\"This is Ahmed from IT, I need your username to update your machine.\" You cannot check the voice.",
mistake:"Answering impersonation for every scenario with a lie. An email with a link is phishing; a call is vishing.",
linkback:"The first way of using the trust in part 1.",
q:{text:"The best defence against someone who calls claiming to be from IT?",opts:["Give them what they want quickly","Replace the router","Hang up and call IT on the official number","Ping their number"],correct:2,why:"The problem is that you cannot verify them, so verify through a trusted channel."}},
{id:"p3",title:"2. Dumpster diving",
idea:"Dumpster diving is combing through <strong>garbage</strong> for useful documents or files on discarded removable media.",
body:`<p>From the slide's picture, thrown-away items with value: calendars, organizational charts, network diagrams, access codes, passwords, credit card receipts, expense reports, phone numbers, printed emails, memos.</p><p>The fix (extra): shred paper, and wipe or destroy drives before disposal.</p>`,
example:"A list of staff names and phones in the bin gives the attacker everything needed for a convincing call.",
mistake:"\"No password on the paper, so it is fine.\" An organizational chart shows who the manager is, the basis of whaling.",
linkback:"What is found here strengthens impersonation and spear phishing.",
q:{text:"An attacker finds an old thrown-away hard disk and recovers files. This is:",opts:["Dumpster diving","Shoulder surfing","Whaling","Tailgating"],correct:0,why:"Files stored on discarded removable media."}},
{id:"p4",title:"3 and 4. Tailgating and piggybacking",
idea:"Tailgating: entering behind an employee <strong>without their knowledge</strong>. Piggybacking: entering <strong>with their permission</strong>.",
body:TB(["","Tailgating","Piggybacking"],[["Does the employee know?","No","Yes, with an employee's permission"],["How","Following close behind the person who opened the door","\"I forgot my card, could you open?\""],["Other use","","An insider lets someone in without recording it in the entry log"]])+`<p>The slide draws both side by side: one follows unnoticed, the other has the door held open.</p>`,
example:"In the metro, someone slips through behind you unnoticed = tailgating. Someone asks to go through on your ticket and you agree = piggybacking.",
mistake:"The deciding words are permission, held the door, asked. If present, it is piggybacking.",
linkback:"A way into the premises, so it defeats the physical controls of Lecture 2.",
q:{text:"Someone carrying boxes asks an employee to hold a card-locked door, and the employee does:",opts:["Tailgating","Shoulder surfing","Dumpster diving","Piggybacking"],correct:3,why:"The employee knew and agreed."}},
{id:"p5",title:"5 and 6. Shoulder surfing and lunchtime attack",
idea:"Shoulder surfing: watching you type. Lunchtime attack: your machine is open and you are away.",
body:`<ul><li><strong>Shoulder surfing</strong>: learning a password or PIN by watching the user type it. Despite the name, the attacker need not be close: CCTV works from afar.</li><li><strong>Lunchtime attacks</strong> (the slide spells it Launchtime): a workstation left unattended while logged on lets an attacker physically gain access.</li></ul><p>Defence: a password-protected screen saver after a set time, and training users to lock or log off whenever they leave.</p>`,
example:"Someone looks at your PIN at the ATM = shoulder surfing. You get tea with your email open = lunchtime.",
mistake:"\"A camera filming the keypad is not shoulder surfing because nobody is behind me.\" The slide names CCTV.",
linkback:"Lunchtime is the unlocked workstation of direct access in Lecture 3.",
q:{text:"The best protection against a lunchtime attack:",opts:["Shredding paper","Automatic screen lock and training to lock","Generic error messages","Changing the public IP"],correct:1,why:"The problem is an open machine without its owner."}},
{id:"p6",title:"7. Phishing",
idea:"Phishing is a combination of social engineering and spoofing.",
body:`<p>Two forms:</p><ul><li>A message that convinces you to act: install disguised malware or allow a remote access connection.</li><li>A spoof website that imitates a bank or shop.</li></ul>`+FG(FLOW,"Steps of the spoofed site: imitate the site, send an alarm, a disguised link, and you log in to theirs")+`<p>The alarm says \"your account must be updated\" or is a hoax alert, so that you act fast without thinking.</p><p>An important clue (from Cyber Revision): the domain. <code>company-secure.com</code> is not <code>company.com</code>.</p>`,
example:"\"Your bank account closes in two hours, click here.\" The site is an exact copy, and your password goes to the attacker.",
mistake:"\"It looks like the original, so it is.\" Looks are copied in a minute. Read the address.",
linkback:"The email vector of Lecture 3 plus impersonation from part 2.",
q:{text:"Spoofing in the definition of phishing means:",opts:["Guessing the password","Searching garbage","Imitating a trusted source such as a site or sender","Encrypting files"],correct:2,why:"Faking the source. The other half is persuading the victim."}},
{id:"p7",title:"Spear phishing, whaling and vishing",
idea:"Spear: a specific person, using information about them. Whaling: top management. Vishing: by voice.",
body:FG(PH,"The phishing family: whaling is a kind of spear phishing")+TB(["Type","Difference","Why it works"],[["Spear phishing","Tailored to address a specific target user","Knows your name, job and phone, or a document you are editing"],["Whaling","Spear phishing against upper levels of management, the \"big fish\"","Their reluctance to learn basic security procedures"],["Vishing","Through a voice channel: telephone or VoIP","A request in a call is harder to refuse than one in an email"]])+`<h3>Which technique?</h3><div class="drill" data-drill="se"></div>`,
example:"\"You won an iPhone\" to everyone = phishing. \"Dr Samy, changes to the budget file you sent yesterday\" = spear. The same to the chairperson = whaling. A call from \"the bank\" = vishing.",
mistake:"Writing spear phishing when the target is a top manager. Partly right, but whaling is the precise answer.",
linkback:"The same phishing; the target or the channel changes.",
q:{text:"A fake message tailored to the CEO with details of a real deal:",opts:["Whaling","Vishing","Dumpster diving","Ordinary phishing"],correct:0,why:"Spear phishing aimed at upper management."}}
];
const LECTURE=EX({key:"cyber-security/07",title:"Cyber Security - Lecture 7",course:CRS,number:7,
meta:META("Lecture 7","Social Engineering","Lec 7 Social engineering"),parts:{ar:AR,en:EN},
drills:{se:{choices:[{v:"I",label:"Impersonation"},{v:"D",label:"Dumpster diving"},{v:"T",label:"Tailgating"},{v:"B",label:"Piggybacking"},{v:"S",label:"Shoulder surfing"},{v:"L",label:"Lunchtime"},{v:"P",label:"Phishing"},{v:"R",label:"Spear phishing"},{v:"W",label:"Whaling"},{v:"V",label:"Vishing"}],
ar:[{t:"إيميل لآلاف الناس: حدّث حسابك في البنك من اللينك",a:"P",why:"عام ومش متفصل لحد."},{t:"مكالمة من \"البنك\" بتطلب بيانات الكارت",a:"V",why:"[[voice channel]]."},{t:"دخل ورا موظف من غير ما ياخد باله",a:"T",why:"من غير علمه."},{t:"كاميرا فوق ماكينة ATM بتصور الأرقام",a:"S",why:"[[CCTV]] مذكور."},{t:"رسالة للمدير المالي فيها اسم صفقة حقيقية",a:"W",why:"إدارة عليا."},{t:"استخدم جهاز موظف راح يتغدى",a:"L",why:"[[unattended while logged on]]."},{t:"إيميل لمبرمج باسمه وعن ملف بيشتغل عليه",a:"R",why:"شخص محدد مش إدارة عليا."},{t:"لقى كشف تليفونات في زبالة الشركة",a:"D",why:"[[garbage]]."},{t:"موظف مسك الباب لواحد قال نسيت الكارت",a:"B",why:"بموافقته."},{t:"واحد دخل المكتب وقال أنا مفتش من التأمينات",a:"I",why:"انتحال وجهاً لوجه."}],
en:[{t:"An email to thousands: update your bank account through this link",a:"P",why:"General, not tailored."},{t:"A call from \"the bank\" asking for card details",a:"V",why:"A voice channel."},{t:"Enters behind an employee who does not notice",a:"T",why:"Without their knowledge."},{t:"A camera above an ATM films the PIN",a:"S",why:"CCTV is named in the slide."},{t:"A message to the finance director naming a real deal",a:"W",why:"Top management."},{t:"Uses the machine of an employee who went to eat",a:"L",why:"Unattended while logged on."},{t:"An email to a programmer by name about a file they are editing",a:"R",why:"A specific person, not top management."},{t:"Finds a phone list in the company's bin",a:"D",why:"Garbage."},{t:"An employee holds the door for someone who \"forgot their card\"",a:"B",why:"With permission."},{t:"Someone walks in and says they are an insurance inspector",a:"I",why:"Face-to-face pretending."}]}},
final:{ar:[
{text:"hacking the human اسم تاني لـ:",opts:["Malware","Social engineering","Cryptanalysis","Reconnaissance"],correct:1,part:"p1",why:"نص السلايد."},
{text:"الـ social engineering هدفها:",opts:["معلومة بس","فعل بس","معلومة أو فعل","تشفير"],correct:2,part:"p1",why:"[[eliciting information or getting them to perform some action]]."},
{text:"Impersonation أسهل لما:",opts:["الضحية مش قادرة تتأكد من الهوية","فيه حارس","الشبكة مشفرة","الجهاز حديث"],correct:0,part:"p2",why:"زي التليفون والإيميل."},
{text:"أنهي تقنية معتمدة على الزبالة؟",opts:["Vishing","Whaling","Tailgating","Dumpster diving"],correct:3,part:"p3",why:"[[garbage]]."},
{text:"الفرق الأساسي بين tailgating و piggybacking:",opts:["السرعة","موافقة الموظف","نوع الباب","وقت اليوم"],correct:1,part:"p4",why:"[[with an employee's permission]]."},
{text:"Insider بيدخّل حد من غير ما يتسجل في الـ entry log:",opts:["Shoulder surfing","Phishing","Piggybacking","Lunchtime"],correct:2,part:"p4",why:"الاستخدام التاني في السلايد."},
{text:"Shoulder surfing ممكن تحصل من بعيد عن طريق:",opts:["CCTV","DHCP","USB","Backup"],correct:0,part:"p5",why:"[[directly observe the target remotely]]."},
{text:"Password-protected screen saver بيحمي من:",opts:["Dumpster diving","Vishing","Whaling","Lunchtime attack"],correct:3,part:"p5",why:"بيقفل الجهاز لما تسيبه."},
{text:"Phishing = social engineering +",opts:["Encryption","Spoofing","Hashing","Patching"],correct:1,part:"p6",why:"نص السلايد."},
{text:"الـ whaling هو نوع من:",opts:["Vishing","Tailgating","Spear phishing","Worm"],correct:2,part:"p7",why:"موجه للإدارة العليا."},
{text:"ليه الـ vishing أصعب في الرفض؟",opts:["طلب في مكالمة أصعب ترفضه من إيميل","الصوت مشفر","بييجي من رقم دولي","لازم ترد"],correct:0,part:"p7",why:"نص السلايد."}],
en:[
{text:"\"Hacking the human\" is another name for:",opts:["Malware","Social engineering","Cryptanalysis","Reconnaissance"],correct:1,part:"p1",why:"The slide's text."},
{text:"Social engineering aims at:",opts:["Information only","Action only","Information or an action","Encryption"],correct:2,part:"p1",why:"Eliciting information or getting them to perform some action."},
{text:"Impersonation is easier when:",opts:["The target cannot verify the identity","There is a guard","The network is encrypted","The machine is new"],correct:0,part:"p2",why:"As on the phone or by email."},
{text:"Which technique depends on garbage?",opts:["Vishing","Whaling","Tailgating","Dumpster diving"],correct:3,part:"p3",why:"Combing through garbage."},
{text:"The main difference between tailgating and piggybacking:",opts:["Speed","The employee's permission","The type of door","The time of day"],correct:1,part:"p4",why:"With an employee's permission."},
{text:"An insider lets someone in without recording it in the entry log:",opts:["Shoulder surfing","Phishing","Piggybacking","Lunchtime"],correct:2,part:"p4",why:"The second use in the slide."},
{text:"Shoulder surfing can be done from a distance with:",opts:["CCTV","DHCP","USB","Backup"],correct:0,part:"p5",why:"Directly observe the target remotely."},
{text:"A password-protected screen saver protects against:",opts:["Dumpster diving","Vishing","Whaling","Lunchtime attack"],correct:3,part:"p5",why:"It locks the machine you left."},
{text:"Phishing = social engineering +",opts:["Encryption","Spoofing","Hashing","Patching"],correct:1,part:"p6",why:"The slide's text."},
{text:"Whaling is a kind of:",opts:["Vishing","Tailgating","Spear phishing","Worm"],correct:2,part:"p7",why:"Aimed at upper management."},
{text:"Why is vishing harder to refuse?",opts:["A request in a call is harder to refuse than one in an email","The voice is encrypted","It comes from abroad","You must answer"],correct:0,part:"p7",why:"The slide's text."}]},
keyPoints:{ar:["[[Social engineering]] = معلومة أو فعل عن طريق الثقة.","[[Impersonation]] انتحال · [[dumpster diving]] زبالة.","[[Tailgating]] من غير علمه · [[piggybacking]] بموافقته.","[[Shoulder surfing]] يتفرج (حتى [[CCTV]]) · [[lunchtime]] جهاز مفتوح.","[[Phishing]] = [[social engineering + spoofing]].","[[Spear]] شخص محدد · [[whaling]] إدارة عليا · [[vishing]] صوت."],
en:["Social engineering = information or action, through trust.","Impersonation: pretending. Dumpster diving: garbage.","Tailgating: without knowledge. Piggybacking: with permission.","Shoulder surfing: watching (even CCTV). Lunchtime: an open machine.","Phishing = social engineering + spoofing.","Spear: a specific person. Whaling: top management. Vishing: voice."]},
glossary:[["Social engineering","استغلال الناس بدل الأجهزة","Hacking the human"],["Impersonation","انتحال شخصية","Pretending to be someone else"],["Dumpster diving","التفتيش في الزبالة","Searching garbage"],["Tailgating","دخول ورا حد من غير علمه","Following without knowledge"],["Piggybacking","دخول بموافقة الموظف","Entering with permission"],["Shoulder surfing","مشاهدة الباسورد وهو بيتكتب","Watching someone type"],["Lunchtime attack","استغلال جهاز متساب مفتوح","Using an unattended machine"],["Spoofing","تزييف المصدر","Faking a source"],["Phishing","رسالة أو موقع مزيف","Social engineering + spoofing"],["Spear phishing","لشخص محدد","Tailored to one target"],["Whaling","للإدارة العليا","Against top management"],["Vishing","بالمكالمات","By voice"],["VoIP","مكالمات عبر النت","Voice over IP"]]
});
