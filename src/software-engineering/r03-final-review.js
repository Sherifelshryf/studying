/* Software Engineering · Final Review · Lectures 1-11.
   Source: the lecture pages of this course and the solved sheets r01, r02. Parts p13-p15 are practice problems written for this page (not from the course material). */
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
const LK=(n,t)=>`<a href="${n}.html">${t}</a>`;
const LTC=r=>r.map(x=>x.map(c=>`<span dir="ltr" style="unicode-bidi:isolate">${c}</span>`));
const MD=[["Waterfall","stable requirements, several sites, very large","Change is hard once under way"],["Incremental","change, early feedback, rapid delivery","Not visible to managers; structure degrades"],["Reuse-oriented","COTS or existing components","Requirements are modified to fit the components"]];
const FW=[["Scrum","Sprints 2–4 weeks; Product Owner, Scrum Master, Development Team; Planning, Daily, Review, Retrospective; Product Backlog, Sprint Backlog, Increment"],["Kanban","Board + continuous flow, no sprints; shows bottlenecks"],["XP","12 practices: pair programming, test first, refactoring, continuous integration, small releases, on-site customer…"]];
const NFM=[["Speed","transactions / second, response time"],["Size","Mbytes, ROM chips"],["Ease of use","training time, help frames"],["Reliability","mean time to failure, availability"],["Robustness","time to restart, % of events causing failure"],["Portability","% target-dependent statements, number of target systems"]];
const REL=[["Association","plain line","a field; works for, teaches"],["Aggregation","hollow diamond at the whole","part lives on, may be shared"],["Composition","filled diamond at the whole","part dies with the whole"],["Generalization","hollow triangle at the parent","is-a"],["Dependency","dashed open arrow","only a parameter or local"],["Realization","dashed line, hollow triangle","class implements interface"]];
const STY=[["Client-Server","one central place serves many"],["Layered","each layer uses the one below"],["Peer-to-Peer","all equal, directly with each other"],["Data-flow","pipes and filters, one direction (compiler)"],["Data-Centred","shared store: repository (passive) / blackboard (active)"],["Independent Components","concurrent processes, messages"],["Service-Oriented","providers, consumers, service bus"],["Notification (Pub-Sub)","subscribe, then be told"],["MVC","data / display / input separated"],["Call-Return","call and wait"]];
const PAT=[["Singleton","Creational","only one instance","private constructor, static instance, static getInstance()"],["Immutable","Creational","never changes","values only in the constructor, no setters"],["Delegation","Structural","not is-a, but I need its work","field of the delegate, method forwards"],["Abstraction-Occurrence","Structural","many copies share information","Abstraction 1 — * Occurrence"],["Observer","Behavioral","many must be told","attach, detach, notify, update"]];
const QF=[["Integrity","who gets in"],["Maintainability","fix an error"],["Flexibility","modify the program"],["Portability","move to another environment"],["Interoperability","connect to another system"],["Reusability","use in another application"],["Efficiency","computing resources"],["Usability","effort to learn and operate"]];
const LV=[["Unit","one part alone","programmer"],["Integration","between tested units","programmer, designer or independent tester"],["System","the whole system","test team"],["System Integration","with other systems","test team"],["Acceptance","confidence, by the customer","customer / user"]];
const TQ=[["Values with ranges or groups","Equivalence partitioning + BVA"],["Combination of yes/no conditions","Decision table (2^n rules)"],["Result depends on what happened before","State transition"],["A user journey with alternatives","Use case testing"],["Coverage of code","Statement → Decision → Path; Condition"],["No specification, little time","Exploratory / error guessing"]];
const PU=UMU(620,300,"Gym booking use case diagram",[110,8,400,284,"Gym Booking System"],[["Member",45,120],["Trainer",570,40]],[["b",205,70,130,"Book a class"],["w",205,155,150,"Join waiting list"],["c",205,245,140,"Cancel booking"],["s",420,45,120,"View schedule"],["a",425,120,140,"Check capacity"],["p",420,245,160,"Offer place to next"]],[[0,"b"],[0,"w"],[0,"c"],[1,"s"]],[["b","a","include"],["w","b","extend"],["p","c","extend"]]);
const PC=UMC(640,300,"Gym booking class diagram",[["m",10,20,170,"Member",["- memberID : String","- name : String"],["+ viewBookings()"]],["b",240,20,160,"Booking",["- bookingDate : Date","- status : String"],["+ cancel()"]],["g",455,20,175,"GymClass",["- title : String","- startTime : Date","- capacity : int"],["+ isFull() : boolean"]],["t",455,200,175,"Trainer",["- name : String"],["+ viewSchedule()"]]],[["m","b","1","*"],["b","g","*","1"],["t","g","1","*","gives"]]);
const PS=UMQ(620,"Book a class sequence diagram",["*Member",":GymSystem","g : GymClass","b : Booking"],[[0,1,"book(g)"],[1,2,"isFull()"],[2,1,"full","r"],["alt","[full = false]"],[1,3,"create(m, g, date)","n"],[1,0,"booking confirmed","r"],["else","[else]"],[1,0,"offer waiting list","r"],["end"]]);
const CODE=`<pre><code>1  read(age, member);
2  price = 100;
3  IF (age &lt; 12 OR age &gt; 60) THEN
4     price = 50;
5  IF (member == TRUE AND price == 100) THEN
6     price = 80;
7  print(price);</code></pre>`;
const PT=LTC([["30","TRUE","F","T","1 2 3 5 6 7","80"],["8","FALSE","T","F","1 2 3 4 5 7","50"],["30","FALSE","F","F","1 2 3 5 7","100"]]);
const PB=LTC([["Boundaries of 12","11, 12, 13","50, 100, 100"],["Boundaries of 60","59, 60, 61","100, 100, 50"]]);

const AR=[
{id:"p1",title:"خريطة الكورس",
 idea:"كل محاضرة بتجاوب سؤال: نشتغل إزاي؟ نبني إيه؟ شكله إيه؟ متقسم إزاي؟ شغال صح؟",
 body:TB(["السؤال","المحاضرات","لو وقتك ضيق"],[["نشتغل إزاي؟",LK("01-introduction-software-processes","1 Processes")+" · "+LK("02-agile","2 Agile"),"موديلات، [[Scrum]]، القيم الأربعة"],["نبني إيه؟",LK("03-requirements-engineering","3 Requirements")+" · "+LK("04-activity-use-case-diagrams","4 Use cases"),"[[functional / non-functional]]، [[include / extend]]"],["شكله إيه؟",LK("05-class-models","5–6 Classes")+" · "+LK("07-interaction-diagrams","7 Interaction"),"ارسم [[class]] و[[sequence]] و[[communication]]"],["متقسم إزاي؟",LK("08-architectural-patterns","8 Architecture")+" · "+LK("09-design-patterns","9 Patterns"),"الكلمة المفتاح → النمط"],["شغال صح؟",LK("10-testing","10 Testing")+" · "+LK("11-testing-techniques","11 Techniques"),"[[EP, BVA, coverage, decision table]]"],["حل",LK("r01-solved-sheets-uml","Sheets 1–2")+" · "+LK("r02-solved-sheets-testing","Patterns + Sheet 4"),"حلهم بإيدك الأول"]])+`<p>ده ترتيب مذاكرة مقترح مننا، مش توزيع درجات. محدش قال شكل الامتحان.</p>`,
 example:"قدامك 3 ساعات؟ ساعة رسم من الشيتات، ساعة [[testing]]، ساعة تعريفات من الكروت.",
 mistake:"تقرا الرسومات وتقول فهمت. ارسم على ورق من غير ما تبص.",
 linkback:"كل لينك في الجدول بيفتح المحاضرة.",
 q:{text:"\"مين الـ object اللي عنده الـ method\" سؤال أنهي مجموعة؟",opts:["Processes","Class و interaction diagrams","Requirements","Testing"],correct:1,why:"السهم الداخل = [[operation]] عند المستقبل."}},
{id:"p2",title:"Lecture 1: Processes",
 idea:"[[Software = programs + documentation]]. كل [[process]]: [[specification, design, implementation, validation, evolution]].",
 body:TB(["الموديل","استخدمه لما","العيب / الملاحظة"],MD)+`<ul><li>[[CHAOS 2020]]: 31% نجح، 50% [[challenged]]، 19% فشل.</li><li>مراحل [[Waterfall]]: [[Requirements → Design → Implementation & unit testing → Integration & system testing → Operation & maintenance]].</li><li>[[Incremental]] ممكن يبقى [[plan-driven]] أو [[agile]].</li><li>[[CS]] نظرية، [[SE]] تطبيق، [[System engineering]] أوسع وفيها [[hardware]].</li></ul>`,
 example:"نظام مترو لتلات شركات في تلات دول: [[Waterfall]]. تطبيق جديد فكرته بتتغير: [[Incremental]].",
 mistake:"مشروع اتأخر = [[failed]]. لأ، [[challenged]].",
 linkback:"تفاصيل في "+LK("01-introduction-software-processes","Lecture 1")+".",
 q:{text:"Unit testing في أنهي مرحلة waterfall؟",opts:["Design","Implementation","Integration","Operation"],correct:1,why:"[[System testing]] هو اللي مع [[integration]]."}},
{id:"p3",title:"Lecture 2: Agile",
 idea:"[[Individuals, Working software, Customer collaboration, Responding to change]] فوق [[processes, documentation, contracts, plan]].",
 body:TB(["[[Framework]]","احفظ"],FW)+`<ul><li>[[Product Owner]] = إيه. [[Team]] = إزاي. [[Scrum Master]] = يحمي العملية.</li><li>[[Review]] = المنتج مع [[stakeholders]]. [[Retrospective]] = الفريق عن نفسه.</li><li>[[Planning game]]: [[business]] يرتب، [[development]] يقدّر.</li></ul>`,
 example:"\"قرروا يقصّروا الاجتماع اليومي\": ده طلع من [[Retrospective]].",
 mistake:"[[over]] معناها أهم من، مش بدل.",
 linkback:LK("02-agile","Lecture 2")+".",
 q:{text:"الشغل ماخلصش آخر الـ sprint:",opts:["نمد الـ sprint","يرجع للـ backlog","نلغي الـ review","الـ Scrum Master يكمله"],correct:1,why:"الطول ثابت."}},
{id:"p4",title:"Lecture 3: Requirements",
 idea:"[[Functional]] بيعمل إيه. [[Non-functional]] بقد إيه، ولازم رقم. [[Domain]] من المجال.",
 body:TB(["الخاصية","قيسها بـ"],NFM)+`<ul><li>[[Non-functional]]: [[product, organizational, external]].</li><li>[[User requirements]] للعميل، [[system requirements]] للمطور.</li><li>الأنشطة: [[elicitation, analysis, validation, management]]، متداخلة.</li><li>الفحوصات: [[validity, consistency, completeness, realism, verifiability]].</li><li>[[shall]] إجباري، [[should]] مرغوب. الوثيقة [[WHAT]] مش [[HOW]].</li></ul>`,
 example:"\"النظام سريع\" ← \"95% من الطلبات ترد في أقل من ثانيتين\".",
 mistake:"[[validity]] = العميل محتاجها؟ [[verifiability]] = نقدر نختبرها؟",
 linkback:LK("03-requirements-engineering","Lecture 3")+".",
 q:{text:"\"يتوافق مع قانون حماية البيانات\":",opts:["Product","Organizational","External","Functional"],correct:2,why:"مصدره القانون."}},
{id:"p5",title:"Lecture 4: Activity و Use case",
 idea:"[[include]] دايماً والسهم للمشترك. [[extend]] بشرط والسهم للأصلي.",
 body:TB(["الرمز","المعنى"],[["[[Diamond]]","اختيار، [[guard]] واحد بس صح"],["[[Bar]]","[[fork]] يبدأ توازي، [[join]] يستنى الكل"],["[[Merge]]","يجمع البدايل"],["[[Swimlane]]","مين المسؤول"],["[[Actor]]","دور برا النظام"],["[[3.a]]","بديل عند الخطوة 3"]])+`<p>وصف [[use case]]: [[Identifier, Initiator, Goal, Pre-condition, Post-condition, Main success scenario, Extensions]].</p>`,
 example:"[[Log on]] قبل كل حاجة = [[include]]. غرامة لو متأخر = [[extend]].",
 mistake:"تقرا رسمة [[use case]] من فوق لتحت كأنها ترتيب.",
 linkback:LK("04-activity-use-case-diagrams","Lecture 4")+" و"+LK("r01-solved-sheets-uml","Sheet 1")+".",
 q:{text:"Post-condition صح لـ \"استعارة كتاب\":",opts:["الأمين يدخل الكود","الكتاب متسجل كمستعار للعضو","العضو عنده كارنيه","العضو يختار كتاب"],correct:1,why:"حالة بعد النهاية، مش فعل."}},
{id:"p6",title:"Lectures 5–6: Class models",
 idea:"الاسم الشائع [[class]]، الفعل [[association]]، والرقم يتكتب عند الطرف <strong>التاني</strong>.",
 body:TB(["العلاقة","الرسم","المعنى"],REL)+`<ul><li>[[−]] private، [[+]] public، [[#]] protected، [[/]] derived.</li><li>[[Association class]]: سجل واحد لكل زوج. بيتكرر؟ [[class]] عادية.</li><li>[[Operation]] العقد، [[Method]] التنفيذ.</li><li>[[Override]]: نفس الاسم والـ [[signature]]. [[Abstract]]: مينفعش [[new]].</li></ul>`,
 example:"[[House ◆— Room]]، [[Team ◇— Player]].",
 mistake:"المعين يترسم عند الجزء. لأ، عند <strong>الكل</strong>.",
 linkback:LK("05-class-models","Lectures 5–6")+".",
 q:{text:"\"كل كورس ليه أستاذ واحد، والأستاذ يدرّس كتير\":",opts:["Instructor * — 1 Course","Instructor 1 — * Course","Instructor 1 — 1 Course","Instructor * — * Course"],correct:1,why:"1 جنب الأستاذ."}},
{id:"p7",title:"Lecture 7: Interaction و State",
 idea:"[[Sequence]] الوقت من فوق لتحت. [[Communication]] الأرقام. الاتنين نفس المعلومات.",
 body:TB(["في الـ [[sequence]]","في الـ [[communication]]"],[["المكان الرأسي","الرقم: 1، 1.1، 1.1.1"],["[[X]] و[[«destroy»]]","[[{destroyed}]]"],["[[object]] ينزل عند سهم الإنشاء","[[{new}]]"],["[[alt / loop]]","[[ [guard] ]] و[[*]]"]])+`<ul><li>رسالة جوه تنفيذ رسالة = مستوى زيادة.</li><li>[[SSD]]: النظام صندوق واحد.</li><li>[[Fork]]: واحد بيكلم الكل. [[Cascade]]: كل واحد يكلم اللي بعده.</li><li>[[State]] = حالة، [[stimulus]] = حدث.</li><li>[[Cohesion]] عالي جوه، [[coupling]] قليل بين.</li></ul><p>ترتيب [[cohesion]] من الأحسن: [[functional, sequential, communicational, procedural, temporal, logical, coincidental]].</p>`,
 example:"[[init()]] بيفتح ملف ويصفّر عداد ويبعت إيميل: [[temporal cohesion]].",
 mistake:"ترقّم 1، 2، 3، 4 على طول وتضيّع مين نادى مين.",
 linkback:LK("07-interaction-diagrams","Lecture 7")+" و"+LK("r01-solved-sheets-uml","Sheet 2")+".",
 q:{text:"A نادى B (1)، وB أثناء التنفيذ نادى C. رقمها:",opts:["2","1.1","1.2","1.1.1"],correct:1,why:"أول رسالة جوه 1."}},
{id:"p8",title:"Lecture 8: Architecture",
 idea:"الكلمة المفتاح بتحدد الـ [[style]].",
 body:TB(["[[Style]]","المفتاح"],STY)+`<p>[[MVC]] بالترتيب: [[user → Controller]]، [[change state → Model]]، [[change display → View]]، [[I have changed: Model → View]]، [[I need your state: View → Model]].</p><p>المعمارية بتتحدد أكتر بالـ [[non-functional]]. [[Twin-peaks]]: المتطلبات والمعمارية مع بعض.</p>`,
 example:"مستشفى أقسامه على داتا واحدة: [[Data-Centred]].",
 mistake:"[[Repository]]: العميل دايماً يبدأ. [[Blackboard]]: المخزن يقدر يبلّغ.",
 linkback:LK("08-architectural-patterns","Lecture 8")+" و"+LK("r02-solved-sheets-testing","الشيت")+".",
 q:{text:"Compiler: Lex ثم Syntax ثم Semantic ثم Code:",opts:["Layered","Data-flow","MVC","Data-Centred"],correct:1,why:"اتجاه واحد من [[filter]] لـ [[filter]]."}},
{id:"p9",title:"Lecture 9: Design patterns",
 idea:"اكتب في كل إجابة: الاسم، [[intent]]، المكونات، والرسمة.",
 body:TB(["[[Pattern]]","النوع","المفتاح","المكونات"],PAT)+`<ul><li>[[Anti-pattern]] للـ [[Delegation]]: [[Stack extends LinkedList]].</li><li>[[Anti-pattern]] للـ [[Abstraction-Occurrence]]: [[class]] واحدة أو وراثة، المعلومات بتتكرر.</li><li>[[Push]]: الـ [[subject]] يبعت التفاصيل. [[Pull]]: يبلغ وبس، والـ [[observer]] يسأل.</li></ul>`,
 example:"عنوان الكتاب [[abstraction]]، النسخة على الرف [[occurrence]].",
 mistake:"[[Singleton]] عشان \"واحد\" يبقى [[structural]]. لأ، [[creational]].",
 linkback:LK("09-design-patterns","Lecture 9")+".",
 q:{text:"\"محتاج push و pop بس، وعندي LinkedList جاهزة\":",opts:["Observer","Delegation","Singleton","Immutable"],correct:1,why:"[[has-a]] من غير ما تفتح باقي الـ [[methods]]."}},
{id:"p10",title:"Lecture 10: Testing basics",
 idea:"[[Verification]]: بنبنيه صح؟ [[Validation]]: بنبني الحاجة الصح؟ [[Error → Fault → Failure]].",
 body:TB(["المستوى","بيختبر","مين"],LV)+TB(["العامل","المفتاح"],QF)+`<ul><li>[[Defects per KLOC]] = العيوب ÷ (السطور ÷ 1000).</li><li>[[MTTC]] مقياس [[maintainability]].</li><li>[[Condition → Case → Procedure → Script → Schedule]].</li><li>[[Static]] من غير تشغيل، [[Dynamic]] بتشغيل.</li></ul>`,
 example:"45 عيب في 30,000 سطر = 1.5 [[defects/KLOC]].",
 mistake:"كل [[fault]] يعمل [[failure]]. لأ، لازم السطر يتنفذ.",
 linkback:LK("10-testing","Lecture 10")+".",
 q:{text:"صلحت bug واتأكدت إن الباقي لسه شغال:",opts:["Acceptance","Regression","Usability","Unit"],correct:1,why:"بيدور على اللي التصليح كسره."}},
{id:"p11",title:"Lecture 11: Techniques",
 idea:"شكل المشكلة ← التقنية. وبعدين: كل حالة غلط تكسر حاجة واحدة.",
 body:TB(["الموقف","التقنية"],TQ)+`<ul><li>مدى: 1 [[valid]] + 2 [[invalid]].</li><li>[[BVA]]: 4 قيم في السلايدات، 6 في الشيت والسكشن.</li><li>[[100% branch ⇒ 100% statement]]، مش العكس.</li><li>[[Condition]] مش بيضمن [[branch]].</li><li>المسارات: قرارين ورا بعض 4، متداخلين 3.</li></ul>`,
 example:"خصم يعتمد على 3 حقايق: [[decision table]] بـ 8 [[rules]].",
 mistake:"[[Decision table]] = [[black-box]]. [[Decision coverage]] = [[white-box]].",
 linkback:LK("11-testing-techniques","Lecture 11")+" و"+LK("r02-solved-sheets-testing","Sheet 4")+".",
 q:{text:"كود ناقصه requirement كامل. أنهي نوع يكتشفه؟",opts:["Statement 100%","Path 100%","Black-box","Condition 100%"],correct:2,why:"السطور اللي ماتكتبتش مالهاش [[coverage]]."}},
{id:"p12",title:"أزواج بتلخبط",
 idea:"لو السؤال جايب كلمتين من الجدول ده، اقرا مرتين.",
 body:TB(["الزوج","الفرق"],[["[[Verification / Validation]]","المواصفات / احتياج العميل"],["[[Review / Retrospective]]","المنتج / طريقة الشغل"],["[[Include / Extend]]","دايماً / بشرط"],["[[Merge / Join]]","بدايل / توازي"],["[[Aggregation / Composition]]","يعيش / يموت"],["[[Link / Association]]","[[objects]] / [[classes]]"],["[[Cohesion / Coupling]]","جوه / بين"],["[[Repository / Blackboard]]","سلبي / بيبلّغ"],["[[Delegation / Observer]]","بيشتغل بدالك / بيتبلّغ بتغيرك"],["[[Integration / System integration]]","أجزاء النظام / أنظمة تانية"],["[[Maintainability / Flexibility]]","تصليح / تعديل"],["[[Testing / Debugging]]","يلاقي / يصلّح"],["[[Validity / Verifiability]]","محتاجينه؟ / نقدر نختبره؟"]])+`<h3>جرّب</h3><div class="drill" data-drill="pair"></div>`,
 example:"[[Join]] زي \"استنوا لما الكل ييجي\". [[Merge]] زي \"أي حد يوصل يكمل\".",
 mistake:"تحط [[join]] بعد [[decision]]: هيستنى فرع مش جاي أبداً.",
 linkback:"كل صف من محاضرة فاتت.",
 q:{text:"بعد [paid by card] / [paid cash] المسارين بيتجمعوا في:",opts:["Join bar","Merge diamond","Fork","End node"],correct:1,why:"مسار واحد بس بيوصل."}},
{id:"p13",title:"تدريب 1: UML كامل (الجيم)",
 idea:"نفس قالب الشيتات: [[actors → use cases → classes → sequence]].",
 body:`<p><strong>من عندنا مش من الكورس.</strong> [[Members]] يحجزوا حصة. لو الحصة كاملة ممكن يدخلوا قايمة انتظار. ممكن يلغوا، ولو فيه حد مستني المكان يتعرض عليه. كل حصة ليها مدرب واحد، وليها [[capacity]]. المدرب يشوف جدوله. ارسم الثلاثة.</p><h3>[[Use case]]</h3>`+FG(PU,"[[Join waiting list]] و[[Offer place]] بشرط")+`<h3>[[Class]]</h3>`+FG(PC,"[[Booking]] بتحل [[many-to-many]]")+`<h3>[[Sequence: Book a class]]</h3>`+FG(PS,"[[isFull()]] عند [[GymClass]]")+`<p>[[Communication]]: 1: book(g)، 1.1: isFull()، 1.2 [not full]: create(m, g, date).</p>`,
 example:"ابدأ بالورقة فاضية وادّي نفسك 20 دقيقة.",
 mistake:"تحط [[Check capacity]] كـ [[extend]]. الفحص بيحصل كل مرة.",
 linkback:"نفس شكل "+LK("r01-solved-sheets-uml","Sheet 2 Case 4")+".",
 q:{text:"ليه Booking class لوحدها؟",opts:["عشان ترتبط بالمدرب","علاقة many-to-many وعليها تاريخ وحالة","عشان الوراثة","مش لازمة"],correct:1,why:"البيانات تبع الحجز نفسه."}},
{id:"p14",title:"تدريب 2: Testing على كود",
 idea:"امشي على [[price]] سطر سطر: السطر 4 بيقفل السطر 6.",
 body:`<p><strong>من عندنا.</strong> تحت 12 أو فوق 60 بـ 50. غيرهم 100، والعضو 80.</p>`+CODE+`<h3>[[Paths]]</h3><div dir="ltr">`+TB(["age","member","IF1","IF2","Lines","Price"],PT)+`</div><ul><li>[[Statement]]: أول اتنين (6 مستحيل بعد 4).</li><li>[[Branch]]: نفس الاتنين.</li><li>[[Path]]: 3 ممكنة، و[[T, T]] مستحيل.</li></ul><h3>[[BVA]] (عضو = FALSE)</h3><div dir="ltr">`+TB(["Limit","Values","Price"],PB)+`</div>`,
 example:"نفس فخ [[R = 0]] في Sheet 4 Q3-B.",
 mistake:"تقول 4 مسارات عشان قرارين. افحص المستحيل الأول.",
 linkback:LK("r02-solved-sheets-testing","Sheet 4 Q3")+".",
 q:{text:"age = 70, member = TRUE. السعر:",opts:["100","80","50","40"],correct:2,why:"[[price]] بقت 50 فشرط IF2 غلط."}},
{id:"p15",title:"تدريب 3: اختار وبرّر",
 idea:"الإجابة = الاسم + جملة من السيناريو + المكونات.",
 body:`<p><strong>من عندنا.</strong> غطي العمود الأخير وجاوب.</p>`+TB(["السيناريو","الإجابة"],[["جهاز طبي، المتطلبات ثابتة بقانون، 3 مواقع","[[Waterfall]]: [[stable, several sites]]"],["سعر السهم يتغير وتلات شاشات لازم تتحدث","[[Observer]]: [[Stock]] = [[subject]]، الشاشات [[observers]]"],["[[Driver]] واحد بس للطابعة في البرنامج","[[Singleton]]"],["مسلسل وحلقاته من غير تكرار اسم المنتج","[[Abstraction-Occurrence]]: [[TVSeries 1 — * Episode]]"],["صورة تعدي على [[crop → filter → compress]]","[[Data-flow]]"],["نظام مرتبات وموارد بشرية وحضور على داتا موظفين واحدة","[[Data-Centred]]"],["كارت الأسانسير بيقف بعد 3 محاولات","[[State transition testing]]"],["كل حاجة في [[class]] اسمها [[Utils]]","[[Coincidental cohesion]]"],["\"النظام متاح 99.9% من الشهر\"","[[Non-functional, product, reliability]]"]]),
 example:"\"[[Observer]] لأن النص بيقول الشاشات لازم تتحدث أوتوماتيك\": كده جملة التبرير.",
 mistake:"تكتب الاسم بس. الشيت طالب [[intent]] ومكونات [[class diagram]].",
 linkback:"p8 و p9.",
 q:{text:"\"أنظمة مختلفة في الشركة بتستخدم خدمة فواتير واحدة عن طريق bus\":",opts:["Layered","Service-Oriented","Data-flow","MVC"],correct:1,why:"[[providers, consumers, enterprise service bus]]."}}
];

const EN=[
{id:"p1",title:"Map of the course",
 idea:"Each lecture answers a question: how do we work, what do we build, what does it look like, how is it divided, does it work?",
 body:TB(["Question","Lectures","If time is short"],[["How do we work?",LK("01-introduction-software-processes","1 Processes")+" · "+LK("02-agile","2 Agile"),"models, Scrum, the four values"],["What do we build?",LK("03-requirements-engineering","3 Requirements")+" · "+LK("04-activity-use-case-diagrams","4 Use cases"),"functional / non-functional, include / extend"],["What does it look like?",LK("05-class-models","5–6 Classes")+" · "+LK("07-interaction-diagrams","7 Interaction"),"draw class, sequence and communication"],["How is it divided?",LK("08-architectural-patterns","8 Architecture")+" · "+LK("09-design-patterns","9 Patterns"),"key phrase → pattern"],["Does it work?",LK("10-testing","10 Testing")+" · "+LK("11-testing-techniques","11 Techniques"),"EP, BVA, coverage, decision table"],["Solve",LK("r01-solved-sheets-uml","Sheets 1–2")+" · "+LK("r02-solved-sheets-testing","Patterns + Sheet 4"),"do them by hand first"]])+`<p>This order is our suggestion, not a mark distribution. Nobody has announced the exam format.</p>`,
 example:"Three hours left? One for drawing from the sheets, one for testing, one for definitions with the flashcards.",
 mistake:"Reading diagrams and feeling you understand. Draw on paper without looking.",
 linkback:"Each link in the table opens the lecture.",
 q:{text:"\"Which object has the method?\" belongs to which group?",opts:["Processes","Class and interaction diagrams","Requirements","Testing"],correct:1,why:"An incoming arrow = an operation at the receiver."}},
{id:"p2",title:"Lecture 1: Processes",
 idea:"Software = programs + documentation. Every process: specification, design, implementation, validation, evolution.",
 body:TB(["Model","Use it when","Drawback / note"],MD)+`<ul><li>CHAOS 2020: 31% successful, 50% challenged, 19% failed.</li><li>Waterfall phases: Requirements → Design → Implementation & unit testing → Integration & system testing → Operation & maintenance.</li><li>Incremental may be plan-driven or agile.</li><li>CS is theory, SE is practice, system engineering is wider and includes hardware.</li></ul>`,
 example:"A metro system for three companies in three countries: Waterfall. A new app whose idea keeps changing: Incremental.",
 mistake:"A late project = failed. No, challenged.",
 linkback:"Details in "+LK("01-introduction-software-processes","Lecture 1")+".",
 q:{text:"In which waterfall phase is unit testing?",opts:["Design","Implementation","Integration","Operation"],correct:1,why:"System testing is the one with integration."}},
{id:"p3",title:"Lecture 2: Agile",
 idea:"Individuals, Working software, Customer collaboration, Responding to change over processes, documentation, contracts, plan.",
 body:TB(["Framework","Learn"],FW)+`<ul><li>Product Owner = what. Team = how. Scrum Master = protects the process.</li><li>Review = the product with stakeholders. Retrospective = the team about itself.</li><li>Planning game: business sets the order, development estimates.</li></ul>`,
 example:"\"They decided to shorten the daily meeting\": that came from a Retrospective.",
 mistake:"over means more important than, not instead of.",
 linkback:LK("02-agile","Lecture 2")+".",
 q:{text:"Work is unfinished at the end of the sprint:",opts:["Extend the sprint","It returns to the backlog","Cancel the review","The Scrum Master finishes it"],correct:1,why:"The length is fixed."}},
{id:"p4",title:"Lecture 3: Requirements",
 idea:"Functional: what it does. Non-functional: how well, and it needs a number. Domain: from the field.",
 body:TB(["Property","Measure with"],NFM)+`<ul><li>Non-functional: product, organizational, external.</li><li>User requirements for the customer, system requirements for the developer.</li><li>Activities: elicitation, analysis, validation, management, interleaved.</li><li>Checks: validity, consistency, completeness, realism, verifiability.</li><li>shall mandatory, should desirable. The document says WHAT, not HOW.</li></ul>`,
 example:"\"The system is fast\" → \"95% of requests answer in under two seconds\".",
 mistake:"validity = does the customer need it? verifiability = can we test it?",
 linkback:LK("03-requirements-engineering","Lecture 3")+".",
 q:{text:"\"Complies with the data protection law\":",opts:["Product","Organizational","External","Functional"],correct:2,why:"Its source is the law."}},
{id:"p5",title:"Lecture 4: Activity and Use case",
 idea:"include always, arrow to the shared one. extend on a condition, arrow to the original.",
 body:TB(["Symbol","Meaning"],[["Diamond","a choice, exactly one guard true"],["Bar","fork starts parallel work, join waits for all"],["Merge","brings alternatives together"],["Swimlane","who is responsible"],["Actor","a role outside the system"],["3.a","an alternative at step 3"]])+`<p>Use case description: Identifier, Initiator, Goal, Pre-condition, Post-condition, Main success scenario, Extensions.</p>`,
 example:"Log on before everything = include. A fine when late = extend.",
 mistake:"Reading a use case diagram from top to bottom as an order.",
 linkback:LK("04-activity-use-case-diagrams","Lecture 4")+" and "+LK("r01-solved-sheets-uml","Sheet 1")+".",
 q:{text:"A correct post-condition of \"borrow a book\":",opts:["The librarian enters the code","The book is recorded as on loan to the member","The member has a card","The member chooses a book"],correct:1,why:"A state after the end, not an action."}},
{id:"p6",title:"Lectures 5–6: Class models",
 idea:"Common noun = class, verb = association, and the number is written at the <strong>far</strong> end.",
 body:TB(["Relationship","Drawing","Meaning"],REL)+`<ul><li>− private, + public, # protected, / derived.</li><li>Association class: one record per pair. Repeats? An ordinary class.</li><li>Operation is the contract, method the implementation.</li><li>Override: same name and signature. Abstract: cannot use new.</li></ul>`,
 example:"House ◆— Room, Team ◇— Player.",
 mistake:"Drawing the diamond at the part. It goes at the <strong>whole</strong>.",
 linkback:LK("05-class-models","Lectures 5–6")+".",
 q:{text:"\"Each course has one instructor and an instructor teaches many\":",opts:["Instructor * — 1 Course","Instructor 1 — * Course","Instructor 1 — 1 Course","Instructor * — * Course"],correct:1,why:"The 1 is next to the instructor."}},
{id:"p7",title:"Lecture 7: Interaction and State",
 idea:"Sequence: time runs down. Communication: numbers. Both hold the same information.",
 body:TB(["In a sequence","In a communication"],[["vertical position","number: 1, 1.1, 1.1.1"],["X and «destroy»","{destroyed}"],["object placed at its creation arrow","{new}"],["alt / loop","[guard] and *"]])+`<ul><li>A message during another = one more level.</li><li>SSD: the system is one box.</li><li>Fork: one talks to everyone. Cascade: each talks to the next.</li><li>State = a condition, stimulus = an event.</li><li>Cohesion high inside, coupling low between.</li></ul><p>Cohesion from best: functional, sequential, communicational, procedural, temporal, logical, coincidental.</p>`,
 example:"init() opens a file, resets a counter and sends an e-mail: temporal cohesion.",
 mistake:"Numbering 1, 2, 3, 4 straight and losing who called whom.",
 linkback:LK("07-interaction-diagrams","Lecture 7")+" and "+LK("r01-solved-sheets-uml","Sheet 2")+".",
 q:{text:"A calls B (1), and during it B calls C. Its number:",opts:["2","1.1","1.2","1.1.1"],correct:1,why:"The first message inside 1."}},
{id:"p8",title:"Lecture 8: Architecture",
 idea:"The key phrase decides the style.",
 body:TB(["Style","Key"],STY)+`<p>MVC in order: user → Controller, change state → Model, change display → View, I have changed: Model → View, I need your state: View → Model.</p><p>Architecture is separated mostly by the non-functional requirements. Twin-peaks: requirements and architecture together.</p>`,
 example:"A hospital whose departments share one data store: Data-Centred.",
 mistake:"Repository: the client always starts. Blackboard: the store can notify.",
 linkback:LK("08-architectural-patterns","Lecture 8")+" and "+LK("r02-solved-sheets-testing","the sheet")+".",
 q:{text:"Compiler: Lex then Syntax then Semantic then Code:",opts:["Layered","Data-flow","MVC","Data-Centred"],correct:1,why:"One direction from filter to filter."}},
{id:"p9",title:"Lecture 9: Design patterns",
 idea:"In each answer write: name, intent, components, and the diagram.",
 body:TB(["Pattern","Family","Key","Components"],PAT)+`<ul><li>Anti-pattern of Delegation: Stack extends LinkedList.</li><li>Anti-pattern of Abstraction-Occurrence: a single class or inheritance; the information repeats.</li><li>Push: the subject sends details. Pull: it only notifies and the observer asks.</li></ul>`,
 example:"A book title is the abstraction, a copy on the shelf the occurrence.",
 mistake:"Singleton is structural because of \"one\". No, it is creational.",
 linkback:LK("09-design-patterns","Lecture 9")+".",
 q:{text:"\"I need only push and pop, and I have a ready LinkedList\":",opts:["Observer","Delegation","Singleton","Immutable"],correct:1,why:"has-a, without exposing the other methods."}},
{id:"p10",title:"Lecture 10: Testing basics",
 idea:"Verification: building it right? Validation: building the right thing? Error → Fault → Failure.",
 body:TB(["Level","Tests","Who"],LV)+TB(["Factor","Key"],QF)+`<ul><li>Defects per KLOC = defects ÷ (lines ÷ 1000).</li><li>MTTC measures maintainability.</li><li>Condition → Case → Procedure → Script → Schedule.</li><li>Static: without running. Dynamic: by running.</li></ul>`,
 example:"45 defects in 30,000 lines = 1.5 defects/KLOC.",
 mistake:"Every fault causes a failure. No, the line must be executed.",
 linkback:LK("10-testing","Lecture 10")+".",
 q:{text:"You fixed a bug and checked that the rest still works:",opts:["Acceptance","Regression","Usability","Unit"],correct:1,why:"It looks for what the fix broke."}},
{id:"p11",title:"Lecture 11: Techniques",
 idea:"The shape of the problem → the technique. Then: each invalid case breaks one thing.",
 body:TB(["Situation","Technique"],TQ)+`<ul><li>A range: 1 valid + 2 invalid.</li><li>BVA: 4 values in the slides, 6 in the sheet and section.</li><li>100% branch ⇒ 100% statement, not the reverse.</li><li>Condition does not guarantee branch.</li><li>Paths: two decisions in sequence 4, nested 3.</li></ul>`,
 example:"A discount depending on 3 facts: a decision table with 8 rules.",
 mistake:"Decision table = black-box. Decision coverage = white-box.",
 linkback:LK("11-testing-techniques","Lecture 11")+" and "+LK("r02-solved-sheets-testing","Sheet 4")+".",
 q:{text:"The code lacks an entire requirement. Which kind finds it?",opts:["Statement 100%","Path 100%","Black-box","Condition 100%"],correct:2,why:"Lines never written have no coverage."}},
{id:"p12",title:"Confusing pairs",
 idea:"If a question contains two words from this table, read it twice.",
 body:TB(["Pair","Difference"],[["Verification / Validation","the specification / the customer's need"],["Review / Retrospective","the product / the way of working"],["Include / Extend","always / on a condition"],["Merge / Join","alternatives / parallel"],["Aggregation / Composition","survives / dies"],["Link / Association","objects / classes"],["Cohesion / Coupling","inside / between"],["Repository / Blackboard","passive / notifies"],["Delegation / Observer","works for you / is told about your change"],["Integration / System integration","parts of the system / other systems"],["Maintainability / Flexibility","fixing / modifying"],["Testing / Debugging","finds / fixes"],["Validity / Verifiability","do we need it? / can we test it?"]])+`<h3>Try it</h3><div class="drill" data-drill="pair"></div>`,
 example:"Join is \"wait until everyone arrives\". Merge is \"whoever arrives continues\".",
 mistake:"Putting a join after a decision: it waits for a branch that never comes.",
 linkback:"Each row is from an earlier lecture.",
 q:{text:"After [paid by card] / [paid cash] the two paths meet at a:",opts:["Join bar","Merge diamond","Fork","End node"],correct:1,why:"Only one path arrives."}},
{id:"p13",title:"Practice 1: full UML (the gym)",
 idea:"The same template as the sheets: actors → use cases → classes → sequence.",
 body:`<p><strong>Ours, not from the course.</strong> Members book a class. If it is full they may join a waiting list. They may cancel, and if someone is waiting the place is offered to them. Each class has one trainer and a capacity. Trainers view their schedule. Draw all three.</p><h3>Use case</h3>`+FG(PU,"Join waiting list and Offer place are conditional")+`<h3>Class</h3>`+FG(PC,"Booking resolves the many-to-many")+`<h3>Sequence: Book a class</h3>`+FG(PS,"isFull() belongs to GymClass")+`<p>Communication: 1: book(g), 1.1: isFull(), 1.2 [not full]: create(m, g, date).</p>`,
 example:"Start with a blank page and give yourself 20 minutes.",
 mistake:"Making Check capacity an extend. The check happens every time.",
 linkback:"The same shape as "+LK("r01-solved-sheets-uml","Sheet 2 Case 4")+".",
 q:{text:"Why is Booking its own class?",opts:["To connect to the trainer","A many-to-many relationship with a date and status","For inheritance","It is not needed"],correct:1,why:"The data belongs to the booking itself."}},
{id:"p14",title:"Practice 2: testing code",
 idea:"Follow price line by line: line 4 blocks line 6.",
 body:`<p><strong>Ours.</strong> Under 12 or over 60 pays 50. Others 100, and members 80.</p>`+CODE+`<h3>Paths</h3>`+TB(["age","member","IF1","IF2","Lines","Price"],PT)+`<ul><li>Statement: the first two (6 is impossible after 4).</li><li>Branch: the same two.</li><li>Path: 3 feasible, and T, T is impossible.</li></ul><h3>BVA (member = FALSE)</h3>`+TB(["Limit","Values","Price"],PB),
 example:"The same trap as R = 0 in Sheet 4 Q3-B.",
 mistake:"Saying 4 paths because of two decisions. Check for impossible ones first.",
 linkback:LK("r02-solved-sheets-testing","Sheet 4 Q3")+".",
 q:{text:"age = 70, member = TRUE. The price:",opts:["100","80","50","40"],correct:2,why:"price became 50, so the IF2 condition is false."}},
{id:"p15",title:"Practice 3: choose and justify",
 idea:"The answer = the name + a phrase from the scenario + the components.",
 body:`<p><strong>Ours.</strong> Cover the last column and answer.</p>`+TB(["Scenario","Answer"],[["Medical device, requirements fixed by law, 3 sites","Waterfall: stable, several sites"],["A share price changes and three screens must update","Observer: Stock = subject, screens = observers"],["Only one printer driver object in the program","Singleton"],["A series and its episodes without repeating the producer","Abstraction-Occurrence: TVSeries 1 — * Episode"],["An image goes through crop → filter → compress","Data-flow"],["Payroll, HR and attendance on one employee data store","Data-Centred"],["A lift card is blocked after 3 attempts","State transition testing"],["Everything in a class called Utils","Coincidental cohesion"],["\"The system is available 99.9% of the month\"","Non-functional, product, reliability"]]),
 example:"\"Observer, because the text says screens must update automatically\": that is the justification sentence.",
 mistake:"Writing only the name. The sheet asks for the intent and the class diagram's components.",
 linkback:"p8 and p9.",
 q:{text:"\"Different systems in the company use one billing service through a bus\":",opts:["Layered","Service-Oriented","Data-flow","MVC"],correct:1,why:"Providers, consumers, enterprise service bus."}}
];

const LECTURE=EX({
key:"software-engineering/r03",
title:"Software Engineering - Final Review",
course:{ar:"Software Engineering",en:"Software Engineering"},
number:3,
kind:"review",
meta:{
 ar:{title:"المراجعة النهائية · Software Engineering",sub:"Lectures 1–11 · CSC3201 · Final 30/12/2026",foot:'ملخص صفحات المحاضرات. التدريبات p13 لـ p15 من تأليفنا مش من مادة الكورس.'},
 en:{title:"Final Review · Software Engineering",sub:"Lectures 1–11 · CSC3201 · Final 30/12/2026",foot:"A summary of the lecture pages. Practices p13 to p15 are ours, not from the course material."}
},
parts:{ar:AR,en:EN},
drills:{pair:{choices:[{v:"VR",label:"Verification"},{v:"VL",label:"Validation"}],
 ar:[{t:"مراجعة الكود ضد الـ design document",a:"VR",why:"مطابقة لمواصفات المرحلة."},{t:"العميل بيجرب النظام ويقول ده اللي محتاجه",a:"VL",why:"احتياج المستخدم."},{t:"فحص إن كل requirement ليه test case",a:"VR",why:"اتساق بين منتجات المراحل."},{t:"Acceptance testing",a:"VL",why:"ثقة العميل."}],
 en:[{t:"Reviewing code against the design document",a:"VR",why:"Conformance to the phase's specification."},{t:"The customer tries the system and says it is what they need",a:"VL",why:"The user's need."},{t:"Checking that each requirement has a test case",a:"VR",why:"Consistency between phase products."},{t:"Acceptance testing",a:"VL",why:"The customer's confidence."}]}},
final:{ar:[
 {text:"مشروع خلص متأخر وناقص features والناس بتستخدمه:",opts:["Successful","Challenged","Failed","Cancelled"],correct:1,part:"p2",why:"اكتمل بس بمشاكل."},
 {text:"في reuse-oriented، بعد component analysis ييجي:",opts:["System validation","Requirements modification","Coding","Operation"],correct:1,part:"p2",why:"المتطلبات بتتعدل على المتاح."},
 {text:"مين بيرتب الـ Product Backlog؟",opts:["Scrum Master","Product Owner","Development Team","Coach"],correct:1,part:"p3",why:"يحدد إيه الأول."},
 {text:"\"استخدام Java إجباري حسب سياسة الشركة\":",opts:["Functional","Product","Organizational","Domain"],correct:2,part:"p4",why:"سياسة الشركة."},
 {text:"اتنين requirements بيتعارضوا. أنهي فحص؟",opts:["Validity","Consistency","Realism","Verifiability"],correct:1,part:"p4",why:"مفيش تعارض."},
 {text:"سهم «extend» بيروح من:",opts:["الأصلي للإضافي","الإضافي للأصلي","actor لـ use case","مالوش اتجاه"],correct:1,part:"p5",why:"الإضافي هو اللي يعرف الأصلي."},
 {text:"Car و Wheel والعجلة ممكن تتركب في عربية تانية:",opts:["Composition","Aggregation","Generalization","Dependency"],correct:1,part:"p6",why:"الجزء بيعيش لوحده."},
 {text:"مرتب الشخص وهو ممكن يشتغل في كذا شركة، يتحط في:",opts:["Person","Company","Association class","User"],correct:2,part:"p6",why:"تبع العلاقة."},
 {text:"1، 1.1، 1.1.1، 1.2. مين بعت 1.2؟",opts:["مستقبل 1.1","مستقبل 1","الـ actor","مستقبل 1.1.1"],correct:1,part:"p7",why:"اتبعتت أثناء تنفيذ 1."},
 {text:"Output خطوة هو input اللي بعدها جوه نفس الـ module:",opts:["Temporal","Sequential","Logical","Coincidental"],correct:1,part:"p7",why:"تاني أحسن نوع."},
 {text:"المخزن نفسه يبلّغ العملاء بالتغيير:",opts:["Repository","Blackboard","Layered","Client-Server"],correct:1,part:"p8",why:"مخزن [[active]]."},
 {text:"Library book معلوماته مشتركة ونسخ كتير:",opts:["Observer","Abstraction-Occurrence","Singleton","Delegation"],correct:1,part:"p9",why:"[[Title 1 — * LibraryItem]]."},
 {text:"60 عيب في 40,000 سطر:",opts:["0.67 per KLOC","1.5 per KLOC","15 per KLOC","2.4 per KLOC"],correct:1,part:"p10",why:"60 ÷ 40."},
 {text:"اللون red أو green أو blue. أقل عدد partitions:",opts:["1 valid + 2 invalid","1 valid + 1 invalid","3 valid بس","2 valid"],correct:1,part:"p11",why:"مجموعة: جوه أو برا."},
 {text:"في تدريب 2، أنهي توليفة مستحيلة؟",opts:["F, T","T, F","F, F","T, T"],correct:3,part:"p14",why:"السطر 4 بيخلي [[price = 50]]."}],
 en:[
 {text:"A project finished late, lacks features, and people use it:",opts:["Successful","Challenged","Failed","Cancelled"],correct:1,part:"p2",why:"Completed, with problems."},
 {text:"In reuse-oriented, after component analysis comes:",opts:["System validation","Requirements modification","Coding","Operation"],correct:1,part:"p2",why:"Requirements are changed to fit what is available."},
 {text:"Who orders the Product Backlog?",opts:["Scrum Master","Product Owner","Development Team","Coach"],correct:1,part:"p3",why:"Decides what comes first."},
 {text:"\"Java is mandatory by company policy\":",opts:["Functional","Product","Organizational","Domain"],correct:2,part:"p4",why:"Company policy."},
 {text:"Two requirements conflict. Which check?",opts:["Validity","Consistency","Realism","Verifiability"],correct:1,part:"p4",why:"No conflicts."},
 {text:"The «extend» arrow goes from:",opts:["The original to the extra","The extra to the original","Actor to use case","It has no direction"],correct:1,part:"p5",why:"The extension knows the original."},
 {text:"Car and Wheel, where a wheel may be fitted to another car:",opts:["Composition","Aggregation","Generalization","Dependency"],correct:1,part:"p6",why:"The part lives on its own."},
 {text:"The salary of a person who may work for several companies belongs in:",opts:["Person","Company","An association class","User"],correct:2,part:"p6",why:"It belongs to the relationship."},
 {text:"1, 1.1, 1.1.1, 1.2. Who sent 1.2?",opts:["The receiver of 1.1","The receiver of 1","The actor","The receiver of 1.1.1"],correct:1,part:"p7",why:"Sent while executing 1."},
 {text:"One step's output is the next one's input inside the same module:",opts:["Temporal","Sequential","Logical","Coincidental"],correct:1,part:"p7",why:"The second best kind."},
 {text:"The store itself notifies clients of changes:",opts:["Repository","Blackboard","Layered","Client-Server"],correct:1,part:"p8",why:"An active store."},
 {text:"A library book's information is shared by many copies:",opts:["Observer","Abstraction-Occurrence","Singleton","Delegation"],correct:1,part:"p9",why:"Title 1 — * LibraryItem."},
 {text:"60 defects in 40,000 lines:",opts:["0.67 per KLOC","1.5 per KLOC","15 per KLOC","2.4 per KLOC"],correct:1,part:"p10",why:"60 ÷ 40."},
 {text:"A colour of red, green or blue. The minimum partitions:",opts:["1 valid + 2 invalid","1 valid + 1 invalid","3 valid only","2 valid"],correct:1,part:"p11",why:"A set: inside or outside."},
 {text:"In practice 2, which combination is impossible?",opts:["F, T","T, F","F, F","T, T"],correct:3,part:"p14",why:"Line 4 makes price = 50."}]},
keyPoints:{ar:["[[Waterfall]] ثابت، [[Incremental]] بيتغير، [[Reuse]] جاهز.","[[Non-functional]] من غير رقم = أمنية.","[[include]] دايماً، [[extend]] بشرط وسهمه للأصلي.","الرقم عند الطرف التاني، والمعين عند الكل.","سهم داخل = [[method]] عند المستقبل. رسالة جوه رسالة = مستوى.","الكلمة المفتاح → [[style]] أو [[pattern]]، واكتب التبرير.","[[EP]] غلطة واحدة، [[BVA]] ست قيم، وامشي على الكود سطر سطر."],
 en:["Waterfall stable, Incremental changing, Reuse ready-made.","A non-functional requirement without a number is a wish.","include always, extend on a condition with its arrow to the original.","The number goes at the far end and the diamond at the whole.","Incoming arrow = a method at the receiver. Message inside message = a level.","Key phrase → style or pattern, and write the justification.","EP one error, BVA six values, and follow the code line by line."]},
glossary:[["KLOC","ألف سطر كود","A thousand lines of code"],["MTTC","متوسط وقت التغيير","Mean time to change"],["SRD","وثيقة المتطلبات","Software requirements document"],["SSD","System sequence diagram","System sequence diagram"],["COTS","منتج جاهز بتشتريه","Commercial off-the-shelf"],["Infeasible path","مسار مستحيل","A path that cannot be executed"]],
tables:[{title:{ar:"أرقام بتتسأل",en:"Numbers that get asked"},head:{ar:["الحاجة","الرقم"],en:["Item","Number"]},en:[1],rows:[[{ar:"نجاح / متعثر / فشل",en:"Successful / challenged / failed"},"31% / 50% / 19%"],[{ar:"طول الـ sprint",en:"Sprint length"},"2–4 weeks"],[{ar:"ممارسات XP",en:"XP practices"},"12"],[{ar:"فصول وثيقة المتطلبات",en:"Requirements document chapters"},"10"],[{ar:"تصليح غلطة متطلبات بعد التسليم",en:"Fixing a requirements error after delivery"},{ar:"لحد 100 ضعف",en:"up to 100 times"}],[{ar:"أنماط GoF",en:"GoF patterns"},"23 (5 / 7 / 11)"],[{ar:"عوامل الجودة",en:"Quality factors"},"11 (4 primary)"],[{ar:"مستويات الاختبار",en:"Testing levels"},"5"]]}]
});
