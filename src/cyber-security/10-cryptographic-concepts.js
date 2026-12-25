/* Cyber Security · Lecture 10 · Cryptographic concepts. Source: Lec 10 Cryptographic Concepts.pdf. */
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
const HASH=UMB(620,150,"Checking a file by its hash",[["a",5,10,130,"Alice's file"],["h",200,10,160,"Published hash|on her website",42],["b",5,95,130,"Bob's download"],["g",200,91,160,"Hash Bob computes",42],["c",440,46,170,"Equal? file is intact|Different? tampered",50]],[["a","h","hash"],["b","g","hash"],["h","c",""],["g","c",""]]);
const SYM=UMB(620,120,"Symmetric encryption",[["p",5,60,120,"Plaintext"],["c",250,60,120,"Ciphertext"],["q",495,60,120,"Plaintext"],["k",235,5,150,"Same secret key"]],[["p","c","encrypt","",0,18],["c","q","decrypt","",0,18],["k","p","","r"],["k","q","","r"]]);
const ASY=UMB(620,130,"Asymmetric encryption",[["p",5,75,120,"Alice: plaintext"],["c",250,75,120,"Ciphertext"],["q",495,75,120,"Bob: plaintext"],["u",60,5,170,"Bob's PUBLIC key"],["r",395,5,170,"Bob's PRIVATE key"]],[["p","c","encrypt","",0,18],["c","q","decrypt","",0,18],["u","p","","r"],["r","q","","r"]]);
const AR=[
{id:"p1",title:"Cryptography يعني إيه؟",
idea:"[[Cryptography]] = [[secret writing]] = [[the art of making information secure by encoding it]].",
body:`<p>عكسها [[security through obscurity]]: تحمي السر بإنك تخبيه. وده [[impossible, or at least high risk]] على أي شبكة.</p><p>مع الـ [[cryptography]] مش مشكلة لو حد عرف إن فيه سر، لأنه مش هيعرف هو إيه [[without obtaining an appropriate credential]].</p>`+TB(["المصطلح","المعنى"],[["[[Plaintext / cleartext]]","رسالة [[unencrypted]]"],["[[Ciphertext]]","رسالة [[encrypted]]"],["[[Cipher]]","العملية أو الـ [[algorithm]] اللي بيشفر ويفك"],["[[Cryptanalysis]]","[[the art of cracking cryptographic systems]]"]]),
example:"تخبي الدهب تحت البلاطة = [[obscurity]]. تحطه في خزنة قدام الناس كلها = [[cryptography]].",
mistake:"تخلط [[cipher]] بـ [[ciphertext]]: الأول الطريقة، والتاني الناتج. و [[cryptanalysis]] = كسر مش تشفير.",
linkback:"[[Unsecure protocol]] في محاضرة 5 كان بيبعت [[cleartext]]. ده الحل.",
q:{text:"الـ cipher هو:",opts:["الرسالة المشفرة","المفتاح","الـ algorithm اللي بيشفر ويفك","الشخص اللي بيكسر التشفير"],correct:2,why:"الرسالة المشفرة = [[ciphertext]]."}},
{id:"p2",title:"Alice و Bob و Mallory",
idea:"[[Alice]] بتبعت، [[Bob]] بيستلم، [[Mallory]] المهاجم.",
body:TB(["الشخصية","الدور"],[["[[Alice]]","[[the sender of a genuine message]]"],["[[Bob]]","[[the intended recipient]]"],["[[Mallory]]","[[a malicious attacker attempting to subvert the message in some way]]"]])+`<p>كل أسئلة التشفير بتتكلم بيهم، فاحفظ الأدوار.</p>`,
example:"[[Mallory]] من [[malicious]]. و A تبعت لـ B.",
mistake:"تفتكر إن [[Bob]] هو المهاجم لأنه بيفك التشفير. [[Bob]] صاحب الحق.",
linkback:"[[MITM]] من محاضرة 5 هو اللي بيعمله [[Mallory]].",
q:{text:"مين اللي بيحاول يعدل الرسالة في الطريق؟",opts:["Mallory","Alice","Bob","CISO"],correct:0,why:"[[malicious attacker]]."}},
{id:"p3",title:"Hashing",
idea:"[[Hashing]] = أبسط عملية: من أي طول بيطلع [[fixed length string]]، و [[one-way]].",
body:`<p>الناتج ليه 3 أسامي: [[checksum, message digest, hash value]].</p><p>خاصيتين:</p><ul><li><strong>[[One-way]]</strong>: مستحيل ترجع للـ [[plaintext]].</li><li>مدخلات مختلفة [[unlikely to produce the same output]]. لو حصل اسمه [[collision]].</li></ul>`+TB(["","[[SHA]]","[[MD5]]"],[["القوة","[[considered the strongest]]","أقل أماناً"],["الطول","الأشهر [[SHA-256]] = 256 بت، والأطول أأمن","128 بت"],["ليه تستخدمه","الاختيار الأساسي","[[compatibility]] بين المنتجات"]]),
example:"بصمة الإصبع: طولها ثابت مهما كان حجم الشخص، ومن البصمة مش هتعرف ترسم الشخص.",
mistake:"\"الـ [[hash]] تشفير وممكن أفكه\". مفيش مفتاح ومفيش فك. وناتج ملف 1 جيجا وكلمة واحدة نفس الطول.",
linkback:"[[Cipher]] بيرجع للأصل، والـ [[hash]] لأ. ده أول فرق في المحاضرة.",
q:{text:"عملت SHA-256 لفيلم حجمه 4 جيجا. طول الناتج:",opts:["4 جيجا","بيزيد مع الحجم","128 بت","256 بت"],correct:3,why:"[[fixed length]]. 128 ده [[MD5]]."}},
{id:"p4",title:"استخدامات الـ Hash: باسورد وملف",
idea:"بتقارن الـ [[digest]] مش البيانات نفسها: تتأكد من [[password]] أو من [[integrity]] لملف.",
body:`<h3>الباسورد</h3><ol><li>[[Bob]] عنده [[digest]] لباسورد [[Alice]]، ومش قادر يرجعه للأصل.</li><li>[[Alice]] تكتب الباسورد، يتحول [[hash]]، ويتبعت لـ [[Bob]].</li><li>[[Bob]] يقارن. متطابقين؟ يبقى كتبت نفس الباسورد.</li></ol><h3>الملف</h3>`+FG(HASH,"[[setup.exe]]: [[Alice]] تنشر الـ [[hash]]، و [[Bob]] يحسبه تاني ويقارن")+`<p>لو [[Mallory]] بدّل الملف، الـ [[hash]] هيطلع مختلف، لأنه [[cannot change the reference hash]]، فـ [[Bob]] يرفض الملف.</p>`,
example:"بتنزل برنامج والموقع كاتب جنبه [[SHA-256]]. حسبته عندك وطلع مختلف: امسح الملف.",
mistake:"\"الـ [[hash]] متطابق يبقى الملف سري\". بيثبت [[integrity]] بس، مش [[confidentiality]].",
linkback:"[[Integrity]] من محاضرة 1 أخيراً ليها أداة.",
q:{text:"Bob حمّل ملف والـ hash طلع مختلف عن المنشور. معناه:",opts:["الملف سليم ومشفر","الملف اتغير أو اتلاعب فيه","الباسورد غلط","الـ hash لازم يختلف كل مرة"],correct:1,why:"نفس المدخل بيدي نفس الـ [[hash]] دايماً."}},
{id:"p5",title:"من الـ Hash للـ Encryption",
idea:"الـ [[hash]] بيثبت [[integrity]] بس [[cannot be used to store or transmit data]]. لو عايز ترجع البيانات: [[encryption]] ومفتاح.",
body:TB(["","[[Hashing]]","[[Encryption]]"],[["بيرجع للأصل؟","لأ","أيوه، [[can be recovered, or decrypted]]"],["مفتاح؟","لأ","أيوه، عشان [[only authorized persons]] يفكوا"],["الهدف","[[integrity]]","[[confidentiality]]"],["الطول","ثابت","حسب البيانات"]]),
example:"تبعت رسالة لصاحبك: لو بعتله [[hash]] مش هيفهم حاجة. لو شفرتها ومعاه المفتاح هيقراها.",
mistake:"تختار [[hashing]] في سؤال \"نبعت ملف سري\". السري والمحتاج يتقري = [[encryption]].",
linkback:"مقارنة بين الجزئين 3 و 4 واللي جاي.",
q:{text:"عايز تخزن أرقام كروت العملاء وترجع تستخدمها بعدين. تستخدم:",opts:["Encryption","Hashing بـ SHA-256","MD5","Security through obscurity"],correct:0,why:"محتاج ترجعها، والـ [[hash]] [[one-way]]."}},
{id:"p6",title:"Symmetric encryption",
idea:"[[Symmetric]] = نفس الـ [[secret key]] بيشفر ويفك. سريع، ومشكلته توصيل المفتاح.",
body:FG(SYM,"مفتاح واحد عند الطرفين")+`<p>أساميه: [[single key, private key, shared secret]].</p><ul><li>[[very fast]]، ومناسب لـ [[bulk encryption of large amounts of data]].</li><li>بيحقق [[confidentiality]].</li><li><strong>المشكلة الأساسية</strong>: [[secure distribution and storage of the key]]. إزاي [[Alice]] و [[Bob]] يتفقوا؟ لو [[Mallory]] خد المفتاح والـ [[ciphertext]]، خلص.</li><li>[[cannot be used for authentication or integrity]]، لأن الاتنين معاهم نفس المفتاح وأي واحد يقدر يعمل نفس الرسالة.</li></ul>`,
example:"قفل ليه نسختين من نفس المفتاح: سهل وسريع. بس هتوصل النسخة التانية لصاحبك في أسوان إزاي؟",
mistake:"[[Symmetric]] بيتسمى [[private key]] في السلايد. ده مش الـ [[private key]] بتاع الـ [[asymmetric]]. اقرا السياق.",
linkback:"أول نوع من الـ [[encryption]].",
q:{text:"ليه symmetric مش بيثبت مين اللي بعت؟",opts:["لأنه بطيء","لأنه مالوش مفتاح","لأن الطرفين معاهم نفس المفتاح وأي حد فيهم يقدر يعملها","لأن الناتج طوله ثابت"],correct:2,why:"[[able to create exactly the same secrets]]."}},
{id:"p7",title:"Asymmetric encryption",
idea:"[[Asymmetric]] = مفتاحين مرتبطين: [[public]] للناس كلها و [[private]] ليك لوحدك. اللي يتقفل بواحد يتفتح بالتاني بس.",
body:FG(ASY,"[[Alice]] بتشفر بالـ [[public key]] بتاع <strong>[[Bob]]</strong>، و [[Bob]] يفك بالـ [[private]] بتاعه")+`<ol><li>[[Bob]] يعمل [[key pair]] ويحتفظ بالـ [[private]].</li><li>ينشر الـ [[public]].</li><li>[[Alice]] تاخد نسخة من الـ [[public key]] بتاع [[Bob]].</li><li>تشفر بيه.</li><li>تبعت الـ [[ciphertext]].</li><li>[[Bob]] يفك بالـ [[private key]].</li><li>[[Mallory]] ممكن يمسك الرسالة والـ [[public key]].</li><li>بس مايقدرش يفك بالـ [[public]]، فالنظام آمن.</li></ol><ul><li>مستحيل تستنتج مفتاح من التاني.</li><li>بيثبت [[identity]]: صاحب الـ [[private key]] محدش يقدر ينتحله.</li><li>العيب: [[substantial computing overhead]] مقارنة بالـ [[symmetric]].</li></ul>`,
example:"صندوق بريد في الشارع: أي حد يرمي جواب ([[public]])، وانت بس معاك مفتاح تفتحه ([[private]]).",
mistake:"\"[[Alice]] بتشفر بالمفتاح بتاعها\". لو عايزة السر يوصل لـ [[Bob]]، لازم الـ [[public]] بتاع <strong>المستلم</strong>.",
linkback:"حل مشكلة توصيل المفتاح في الـ [[symmetric]]: الـ [[public]] ينفع يتنشر.",
q:{text:"Alice عايزة تبعت رسالة سرية لـ Bob. تشفر بـ:",opts:["Bob's public key","Bob's private key","Alice's private key","Alice's public key"],correct:0,why:"عشان [[Bob]] بس يفكها بالـ [[private]] بتاعه، واللي مش معاها أصلاً."}},
{id:"p8",title:"RSA والـ Trapdoor function",
idea:"[[Asymmetric]] = [[public key cryptography]]، وأشهر [[algorithm]] هو [[RSA]].",
body:`<p>[[RSA]] بيدي الخصائص الرياضية لعمل الـ [[key pairs]] والتشفير والفك.</p><p>اسمها [[trapdoor function]] لأنها [[easy to perform using the public key, but difficult to reverse without knowing the private key]].</p>`+TB(["","[[Symmetric]]","[[Asymmetric]]"],[["عدد المفاتيح","1 مشترك","2: [[public + private]]"],["السرعة","سريع جداً","بطيء ([[overhead]])"],["الاستخدام","بيانات كتير ([[bulk]])","إثبات هوية، تبادل آمن"],["المشكلة","توصيل المفتاح","حسابات كتير"],["أسامي","[[single / private key / shared secret]]","[[public key cryptography]]"],["بيثبت الهوية؟","لأ","أيوه"]])+`<h3>أنهي أداة؟</h3><div class="drill" data-drill="cr"></div>`,
example:"باب مصعد بيقفل بدفعة ويتفتح بمفتاح خاص: القفل سهل لأي حد، والفتح لصاحب المفتاح.",
mistake:"تحط [[RSA]] مع [[SHA]] و [[MD5]]. دول [[hash]]، و [[RSA]] [[asymmetric]].",
linkback:"كده 3 أدوات: [[hash]] للـ [[integrity]]، [[symmetric]] للسرعة، [[asymmetric]] للهوية.",
q:{text:"شركة عايزة تشفر 5 تيرا backup كل يوم. الأنسب:",opts:["RSA","Symmetric","MD5","Security through obscurity"],correct:1,why:"[[very fast, bulk encryption]]. [[RSA]] [[overhead]] عالي، و [[MD5]] مش تشفير."}}
];
const EN=[
{id:"p1",title:"What is cryptography?",
idea:"Cryptography, literally \"secret writing\", is the art of making information secure by encoding it.",
body:`<p>Its opposite is security through obscurity: keeping a secret by hiding it. That is impossible, or at least high risk, on any computer network.</p><p>With cryptography it does not matter if others know a secret exists, because they can never know what it is without obtaining an appropriate credential.</p>`+TB(["Term","Meaning"],[["Plaintext / cleartext","An unencrypted message"],["Ciphertext","An encrypted message"],["Cipher","The process or algorithm that encrypts and decrypts"],["Cryptanalysis","The art of cracking cryptographic systems"]]),
example:"Gold hidden under a tile = obscurity. Gold in a safe in front of everybody = cryptography.",
mistake:"Mixing cipher and ciphertext: the first is the method, the second the result. And cryptanalysis is breaking, not encrypting.",
linkback:"The unsecure protocol of Lecture 5 sent cleartext. This is the cure.",
q:{text:"A cipher is:",opts:["The encrypted message","The key","The algorithm that encrypts and decrypts","The person who breaks encryption"],correct:2,why:"The encrypted message is the ciphertext."}},
{id:"p2",title:"Alice, Bob and Mallory",
idea:"Alice sends, Bob receives, Mallory attacks.",
body:TB(["Character","Role"],[["Alice","The sender of a genuine message"],["Bob","The intended recipient"],["Mallory","A malicious attacker attempting to subvert the message in some way"]])+`<p>All cryptography questions use them, so learn the roles.</p>`,
example:"Mallory as in malicious. And A sends to B.",
mistake:"Thinking Bob is the attacker because he decrypts. Bob is the rightful receiver.",
linkback:"The MITM of Lecture 5 is what Mallory does.",
q:{text:"Who tries to change the message on the way?",opts:["Mallory","Alice","Bob","The CISO"],correct:0,why:"The malicious attacker."}},
{id:"p3",title:"Hashing",
idea:"Hashing is the simplest operation: input of any length gives a fixed length string, one-way.",
body:`<p>The output has three names: checksum, message digest, hash value.</p><p>Two properties:</p><ul><li><strong>One-way</strong>: the plaintext cannot be recovered.</li><li>Different inputs are unlikely to produce the same output. If they do, it is a collision.</li></ul>`+TB(["","SHA","MD5"],[["Strength","Considered the strongest","Less safe"],["Length","The popular SHA-256 gives 256 bits; longer is more secure","128 bits"],["Why use it","The main choice","Compatibility between products"]]),
example:"A fingerprint has the same size for a small or large person, and you cannot draw the person from it.",
mistake:"\"A hash is encryption and can be undone.\" There is no key and no way back. A 1 GB file and one word give the same length.",
linkback:"A cipher can go back; a hash cannot. That is the first distinction of the lecture.",
q:{text:"You compute SHA-256 of a 4 GB film. The output length is:",opts:["4 GB","It grows with size","128 bits","256 bits"],correct:3,why:"Fixed length. 128 is MD5."}},
{id:"p4",title:"Using a hash: password and file",
idea:"You compare digests, not the data: to check a password or a file's integrity.",
body:`<h3>Password</h3><ol><li>Bob holds a digest of Alice's password and cannot recover the original.</li><li>Alice types her password, it is converted to a hash and sent to Bob.</li><li>Bob compares. Equal? She typed the same password.</li></ol><h3>File</h3>`+FG(HASH,"setup.exe: Alice publishes the hash, Bob computes it again and compares")+`<p>If Mallory swaps the file, the hash comes out different, because Mallory cannot change the reference hash, so Bob rejects it.</p>`,
example:"You download a program and the site lists its SHA-256. Yours is different: delete the file.",
mistake:"\"The hash matches, so the file is secret.\" It proves integrity only, not confidentiality.",
linkback:"Integrity from Lecture 1 finally has a tool.",
q:{text:"Bob downloads a file and its hash differs from the published one. It means:",opts:["The file is fine and encrypted","The file was changed or tampered with","The password is wrong","A hash always differs each time"],correct:1,why:"The same input always gives the same hash."}},
{id:"p5",title:"From hash to encryption",
idea:"A hash proves integrity but cannot be used to store or transmit data. To get data back you need encryption and a key.",
body:TB(["","Hashing","Encryption"],[["Can you get the original back?","No","Yes, it can be recovered, or decrypted"],["Key?","No","Yes, so that only authorized persons can decrypt"],["Purpose","Integrity","Confidentiality"],["Length","Fixed","Depends on the data"]]),
example:"You message a friend: send a hash and they understand nothing. Encrypt it and, with the key, they read it.",
mistake:"Choosing hashing for \"send a secret file\". Secret and to be read later means encryption.",
linkback:"A comparison of parts 3 and 4 with what follows.",
q:{text:"You store customers' card numbers and need to use them later. You use:",opts:["Encryption","Hashing with SHA-256","MD5","Security through obscurity"],correct:0,why:"You need them back, and a hash is one-way."}},
{id:"p6",title:"Symmetric encryption",
idea:"Symmetric: the same secret key encrypts and decrypts. Fast; the problem is delivering the key.",
body:FG(SYM,"One key, held by both sides")+`<p>Other names: single key, private key, shared secret.</p><ul><li>Very fast, used for bulk encryption of large amounts of data.</li><li>Provides confidentiality.</li><li><strong>Main problem</strong>: secure distribution and storage of the key. How do Alice and Bob agree on it? If Mallory gets the key and the ciphertext, security is broken.</li><li>Cannot be used for authentication or integrity, because both hold the same key and either could create the same message.</li></ul>`,
example:"A lock with two copies of one key: easy and fast. But how do you get the second copy to a friend in Aswan?",
mistake:"The slide also calls symmetric \"private key\". That is not the private key of asymmetric encryption. Read the context.",
linkback:"The first kind of encryption.",
q:{text:"Why does symmetric encryption not prove who sent a message?",opts:["It is slow","It has no key","Both sides hold the same key, so either could have made it","Its output has a fixed length"],correct:2,why:"Able to create exactly the same secrets."}},
{id:"p7",title:"Asymmetric encryption",
idea:"Asymmetric: two related keys, public for everyone and private for you alone. What one locks, only the other opens.",
body:FG(ASY,"Alice encrypts with <strong>Bob's</strong> public key and Bob decrypts with his private key")+`<ol><li>Bob generates a key pair and keeps the private key secret.</li><li>Bob publishes the public key.</li><li>Alice takes a copy of Bob's public key.</li><li>She encrypts with it.</li><li>She sends the ciphertext.</li><li>Bob decrypts it using his private key.</li><li>Mallory may intercept the message and the public key.</li><li>But Mallory cannot decrypt with the public key, so the system stays secure.</li></ol><ul><li>It is impossible to derive one key from the other.</li><li>It can prove identity: the holder of a private key cannot be impersonated.</li><li>Drawback: substantial computing overhead compared to symmetric.</li></ul>`,
example:"A street post box: anyone can drop a letter (public), only you have the key to open it (private).",
mistake:"\"Alice encrypts with her own key.\" To keep a secret for Bob, she needs the public key of the <strong>receiver</strong>.",
linkback:"It solves the key delivery problem of symmetric: a public key can be published.",
q:{text:"Alice wants to send Bob a confidential message. She encrypts with:",opts:["Bob's public key","Bob's private key","Alice's private key","Alice's public key"],correct:0,why:"Then only Bob can decrypt it with his private key, which she never has."}},
{id:"p8",title:"RSA and the trapdoor function",
idea:"Asymmetric encryption is also called public key cryptography, and the best known algorithm is RSA.",
body:`<p>RSA provides the mathematical properties for deriving key pairs and performing encryption and decryption.</p><p>Trapdoor function: easy to perform using the public key, but difficult to reverse without knowing the private key.</p>`+TB(["","Symmetric","Asymmetric"],[["Keys","1 shared","2: public + private"],["Speed","Very fast","Slow (overhead)"],["Use","Large data (bulk)","Proving identity, safe exchange"],["Problem","Delivering the key","Heavy computation"],["Names","Single / private key / shared secret","Public key cryptography"],["Proves identity?","No","Yes"]])+`<h3>Which tool?</h3><div class="drill" data-drill="cr"></div>`,
example:"A door that locks with a push and opens only with a special key: locking is easy for anyone, opening only for the key holder.",
mistake:"Putting RSA with SHA and MD5. Those are hashes; RSA is asymmetric.",
linkback:"Three tools now: hash for integrity, symmetric for speed, asymmetric for identity.",
q:{text:"A company encrypts a 5 TB backup every day. The best fit:",opts:["RSA","Symmetric","MD5","Security through obscurity"],correct:1,why:"Very fast, bulk encryption. RSA has high overhead and MD5 is not encryption."}}
];
const LECTURE=EX({key:"cyber-security/10",title:"Cyber Security - Lecture 10",course:CRS,number:10,
meta:META("Lecture 10","Cryptographic Concepts","Lec 10 Cryptographic Concepts"),parts:{ar:AR,en:EN},
drills:{cr:{choices:[{v:"H",label:"Hashing"},{v:"S",label:"Symmetric"},{v:"A",label:"Asymmetric"}],
ar:[{t:"SHA-256",a:"H",why:"[[digest]] 256 بت."},{t:"RSA",a:"A",why:"[[public key]]."},{t:"تشفير هارد كامل بسرعة",a:"S",why:"[[bulk, fast]]."},{t:"التأكد إن الملف المحمل متغيرش",a:"H",why:"[[integrity]]."},{t:"إثبات هوية صاحب المفتاح",a:"A",why:"[[prove identity]]."},{t:"Shared secret",a:"S",why:"اسم تاني."},{t:"One-way",a:"H",why:"مابيرجعش."},{t:"Trapdoor function",a:"A",why:"[[RSA]]."},{t:"المشكلة: إزاي نوصل المفتاح بأمان",a:"S",why:"[[key distribution]]."}],
en:[{t:"SHA-256",a:"H",why:"A 256-bit digest."},{t:"RSA",a:"A",why:"Public key."},{t:"Encrypting a whole disk quickly",a:"S",why:"Bulk and fast."},{t:"Checking a downloaded file was not changed",a:"H",why:"Integrity."},{t:"Proving the identity of the key holder",a:"A",why:"Prove identity."},{t:"Shared secret",a:"S",why:"Another name."},{t:"One-way",a:"H",why:"No way back."},{t:"Trapdoor function",a:"A",why:"RSA."},{t:"Problem: how to deliver the key safely",a:"S",why:"Key distribution."}]}},
final:{ar:[
{text:"المعنى الحرفي لـ cryptography:",opts:["Hidden key","Secret writing","Fast code","Safe network"],correct:1,part:"p1",why:"نص السلايد."},
{text:"فن كسر أنظمة التشفير:",opts:["Cipher","Hashing","Cryptanalysis","Encoding"],correct:2,part:"p1",why:"[[the art of cracking cryptographic systems]]."},
{text:"Security through obscurity معناها:",opts:["الاعتماد على إخفاء السر","تشفير بمفتاحين","استخدام SHA","عمل backup"],correct:0,part:"p1",why:"و [[high risk]] على أي شبكة."},
{text:"الـ intended recipient هو:",opts:["Alice","Mallory","Eve","Bob"],correct:3,part:"p2",why:"المستلم."},
{text:"مدخلين مختلفين طلعوا نفس الـ hash:",opts:["Trapdoor","Collision","Digest","Overhead"],correct:1,part:"p3",why:"[[unlikely]] بس اسمها كده."},
{text:"طول ناتج MD5:",opts:["64","256","128","512"],correct:2,part:"p3",why:"128 بت، و [[SHA-256]] ضعفه."},
{text:"ليه Mallory مش قادر يخدع Bob بملف مبدل؟",opts:["لأنه مايقدرش يغير الـ reference hash","لأن الملف مشفر","لأن Bob معاه المفتاح","لأن الـ hash سري"],correct:0,part:"p4",why:"الـ [[hash]] منشور على موقع [[Alice]]، والملف المبدل هيطلع مختلف."},
{text:"أنهي عملية مالهاش مفتاح؟",opts:["Symmetric","Asymmetric","RSA","Hashing"],correct:3,part:"p5",why:"[[one-way]] من غير مفتاح."},
{text:"أكبر مشكلة في symmetric:",opts:["البطء","توزيع وتخزين المفتاح بأمان","طول الناتج","مالوش استخدام"],correct:1,part:"p6",why:"[[secure distribution and storage of the key]]."},
{text:"رسالة اتشفرت بـ public key بتاع Bob. مين يفكها؟",opts:["أي حد معاه الـ public key","Alice","صاحب الـ private key بتاع Bob","Mallory"],correct:2,part:"p7",why:"[[only the paired private key]]."},
{text:"عيب الـ asymmetric:",opts:["Computing overhead","مالوش private key","مايثبتش هوية","لازم مفتاح مشترك"],correct:0,part:"p7",why:"مقارنة بالـ [[symmetric]]."},
{text:"RSA مثال على:",opts:["Hash","Symmetric","Obscurity","Trapdoor / public key"],correct:3,part:"p8",why:"سهل في اتجاه وصعب في العكس."}],
en:[
{text:"The literal meaning of cryptography:",opts:["Hidden key","Secret writing","Fast code","Safe network"],correct:1,part:"p1",why:"The slide's text."},
{text:"The art of cracking cryptographic systems:",opts:["Cipher","Hashing","Cryptanalysis","Encoding"],correct:2,part:"p1",why:"The slide's definition."},
{text:"Security through obscurity means:",opts:["Relying on hiding the secret","Encrypting with two keys","Using SHA","Making a backup"],correct:0,part:"p1",why:"High risk on any network."},
{text:"The intended recipient is:",opts:["Alice","Mallory","Eve","Bob"],correct:3,part:"p2",why:"The receiver."},
{text:"Two different inputs give the same hash:",opts:["Trapdoor","Collision","Digest","Overhead"],correct:1,part:"p3",why:"Unlikely, but that is its name."},
{text:"The output length of MD5:",opts:["64","256","128","512"],correct:2,part:"p3",why:"128 bits; SHA-256 is twice that."},
{text:"Why can Mallory not fool Bob with a swapped file?",opts:["Mallory cannot change the reference hash","The file is encrypted","Bob has the key","The hash is secret"],correct:0,part:"p4",why:"The hash is on Alice's site and the swapped file gives another one."},
{text:"Which operation has no key?",opts:["Symmetric","Asymmetric","RSA","Hashing"],correct:3,part:"p5",why:"One-way, without a key."},
{text:"The main problem of symmetric encryption:",opts:["Slowness","Distributing and storing the key safely","Output length","It has no use"],correct:1,part:"p6",why:"Secure distribution and storage of the key."},
{text:"A message was encrypted with Bob's public key. Who can decrypt it?",opts:["Anyone with the public key","Alice","The holder of Bob's private key","Mallory"],correct:2,part:"p7",why:"Only the paired private key."},
{text:"The drawback of asymmetric encryption:",opts:["Computing overhead","No private key","It cannot prove identity","It needs a shared key"],correct:0,part:"p7",why:"Compared to symmetric."},
{text:"RSA is an example of:",opts:["Hash","Symmetric","Obscurity","Trapdoor / public key"],correct:3,part:"p8",why:"Easy one way, hard to reverse."}]},
keyPoints:{ar:["[[Plaintext]] قبل · [[ciphertext]] بعد · [[cipher]] الطريقة · [[cryptanalysis]] الكسر.","[[Alice]] تبعت · [[Bob]] يستلم · [[Mallory]] يهاجم.","[[Hash]]: طول ثابت، [[one-way]]، [[integrity]]. [[SHA-256]] = 256، [[MD5]] = 128.","[[Symmetric]]: مفتاح واحد، سريع، [[confidentiality]]، مشكلته توصيل المفتاح.","[[Asymmetric]]: [[public]] + [[private]]، يثبت هوية، بطيء، [[RSA]].","رسالة سرية لـ [[Bob]] = الـ [[public key]] بتاع [[Bob]]."],
en:["Plaintext before, ciphertext after, cipher the method, cryptanalysis the breaking.","Alice sends, Bob receives, Mallory attacks.","Hash: fixed length, one-way, integrity. SHA-256 = 256 bits, MD5 = 128.","Symmetric: one key, fast, confidentiality; problem is key delivery.","Asymmetric: public + private, proves identity, slow, RSA.","A secret for Bob uses Bob's public key."]},
glossary:[["Plaintext","رسالة قبل التشفير","Unencrypted message"],["Ciphertext","رسالة مشفرة","Encrypted message"],["Cipher","طريقة التشفير","Encryption algorithm"],["Cryptanalysis","كسر التشفير","Cracking cryptographic systems"],["Hash / digest / checksum","ناتج ثابت الطول","Fixed-length output"],["Collision","مدخلين بنفس الـ hash","Two inputs, same hash"],["SHA-256","256 بت","256-bit hash"],["MD5","128 بت وأقل أمان","128-bit hash, less safe"],["Symmetric","نفس المفتاح","Same key both ways"],["Asymmetric","زوج مفاتيح","Public / private key pair"],["RSA","أشهر public key algorithm","Public key algorithm"],["Trapdoor function","سهلة في اتجاه واحد","Easy one way, hard to reverse"]]
});
