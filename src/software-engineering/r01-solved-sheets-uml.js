/* Software Engineering · Solved Sheets 1-2 (UML case studies) and UML to Java.
   Source: Sheet-1.pdf, Sheet-2.pdf, "UML to Code Implementation" tutorial. The sheets come without answers: the solutions are ours. */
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
  s+=`<path d="M${X1} ${Y1}L${x2} ${y2}" stroke="currentColor" fill="none" ${ty==="t"?`marker-end="${t}"`:""}/>`;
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
const U1=UMU(640,520,"Employee Management System use case diagram",[110,8,420,505,"Employee Management System"],
 [["Admin",45,60],["Manager",45,300],["Employee",595,220]],
 [["login",320,52,110,"Log in"],["emp",240,100,160,"Manage employees"],["dep",240,142,170,"Manage departments"],["mgr",240,184,150,"Manage managers"],["view",420,142,150,"View own info"],["assign",240,232,130,"Assign task"],["abs",240,276,150,"Record absence"],["rep",240,320,190,"Generate performance report"],["rec",240,364,180,"Recommend for promotion"],["dec",240,412,200,"Approve / reject vacation"],["stat",430,232,150,"Update task status"],["req",430,320,150,"Request vacation"],["vst",430,364,170,"View request status"],["vemp",240,460,170,"View employee info"]],
 [[0,"emp"],[0,"dep"],[0,"mgr"],[1,"assign"],[1,"abs"],[1,"rep"],[1,"rec"],[1,"dec"],[1,"vemp"],[2,"view"],[2,"stat"],[2,"req"],[2,"vst"]],[]);
const A1=UMA(560,470,"Activity diagram for requesting a vacation with Employee, System and Manager lanes",
 [["s","s",90,48],["a1","a",90,90,150,"Open request form"],["a2","a",90,140,160,"Enter dates and reason"],["c1","a",280,140,130,"Check the data"],["d1","d",280,200,110,"Valid?"],["c2","a",280,260,150,"Save as Pending"],["m1","a",470,260,140,"Review request"],["d2","d",470,320,120,"Approve?"],["c3","a",280,320,150,"Status = Approved"],["c4","a",280,385,150,"Status = Rejected"],["c5","a",280,440,150,"Notify employee"],["e","e",90,440]],
 [["s","a1"],["a1","a2"],["a2","c1"],["c1","d1"],["d1","c2","[yes]"],[[[225,200],[90,200],[90,157]],"[no] fix the data",96,194],["c2","m1"],["m1","d2"],["d2","c3","[yes]"],[[[470,336],[470,385],[357,385]],"[no]",476,360],[[[205,320],[185,320],[185,434],[203,434]],"",0,0],["c4","c5"],["c5","e"]]).replace('<g font-family="system-ui"','<g stroke="var(--line)" fill="none"><path d="M185 0V470M375 0V470M0 24H560"/></g><g font-family="system-ui"').replace("</g></svg>",umT(92,16,"Employee","middle",'font-weight="700"')+umT(280,16,"System","middle",'font-weight="700"')+umT(467,16,"Manager","middle",'font-weight="700"')+"</g></svg>");
const A2=UMA(560,335,"Activity diagram for assigning a task",
 [["s","s",120,20],["a1","a",120,65,170,"Choose an employee"],["a2","a",120,120,210,"Enter name, description, dates"],["d1","d",120,185,200,"Complete, dates ok?"],["a3","a",120,250,190,"Save task as To Do"],["a4","a",120,305,170,"Notify employee"],["a5","a",380,305,180,"Employee starts the task"],["a6","a",380,250,190,"Status = In Progress"],["d2","d",380,185,130,"Finished?"],["a7","a",380,120,150,"Status = Done"],["e","e",380,65]],
 [["s","a1"],["a1","a2"],["a2","d1"],["d1","a3","[yes]"],[[[220,185],[250,185],[250,120],[227,120]],"[no]",222,178],["a3","a4"],["a4","a5"],["a5","a6"],["a6","d2"],["d2","a7","[yes]"],[[[445,185],[500,185],[500,250],[477,250]],"[no] keep working",452,178],["a7","e"]]);
const A3=UMA(480,330,"Activity diagram for logging in",
 [["s","s",130,20],["a1","a",130,65,220,"Enter ID or email + password"],["a2","a",130,120,150,"Check credentials"],["d1","d",130,185,110,"Correct?"],["a3","a",130,250,170,"Open the role's home"],["e","e",130,305],["a4","a",360,120,150,"Show error message"]],
 [["s","a1"],["a1","a2"],["a2","d1"],["d1","a3","[yes]"],["a3","e"],[[[185,185],[360,185],[360,137]],"[no]",240,178],[[[360,104],[360,65],[242,65]],"try again",300,58]]);
const C8=UMC(660,480,"Course management class diagram",[["u",230,8,180,"{abstract} User",["# name : String","# email : String"],["+ login() : boolean"]],["st",10,170,185,"Student",["- studentID : String","- dateOfBirth : Date"],["+ browseCourses()","+ register(c : Course)","+ viewMyCourses()"]],["in",225,170,190,"Instructor",["- instructorID : String","- officeNumber : String"],["+ createCourse()","+ updateCourse(c)","+ viewStudents(c)"]],["ad",445,170,185,"Administrator",[],["+ addUser(u : User)","+ updateUser(u)","+ deleteUser(u)"]],["rg",10,365,175,"Registration",["- date : Date"],["+ cancel()"]],["co",240,352,300,"Course",["- courseID, title, description : String","- creditHours, maxCapacity : int"],["+ isFull() : boolean","+ isRegistered(s : Student) : boolean"]]],
 [["st","rg","1","*"],["in","co","1","*","teaches"],["rg","co","*","1"]]).replace("</g></svg>",'<path d="M102 170V140H538V170M320 140V170" fill="none" stroke="currentColor"/><path d="M320 140V122" stroke="currentColor"/><path d="M320 107l-8 14h16z" fill="var(--surface)" stroke="currentColor"/></g></svg>');

const CL1=UMC(640,250,"Clinic class diagram",[["p",10,40,190,"Patient",["- name, phone, email","- password : String"],["+ register()","+ login() : boolean","+ viewAppointments()"]],["a",240,40,185,"Appointment",["- date : Date","- time : Time","- status : String"],["+ confirm()","+ cancel()"]],["d",465,40,170,"Doctor",["- name : String","- specialization : String","- workingHours : String"],["+ isAvailable(date, time)","+ viewSchedule()"]]],[["p","a","1","*","books"],["a","d","*","1"]]);
const CS1=UMQ(640,"Booking an appointment sequence diagram",["*Patient",":ClinicSystem","d : Doctor","a : Appointment"],[[0,1,"selectDoctor(d)"],[1,0,"available dates and times","r"],[0,1,"book(d, date, time)"],[1,2,"isAvailable(date, time)"],[2,1,"available","r"],["alt","[available = true]"],[1,3,"create(p, d, date, time)","n"],[3,3,"confirm()"],[3,1,"appointment","r"],[1,0,"show booking confirmation","r"],["else","[else]"],[1,0,"show \"slot not available\"","r"],["end"]]);
const CM1=UMM(620,190,"Booking an appointment communication diagram",[["p",10,40,90,"*Patient"],["s",230,40,140,":ClinicSystem"],["d",490,40,120,"d : Doctor"],["a",200,145,200,"a : Appointment {new}"]],[["p","s",["1: selectDoctor(d) →","2: book(d, date, time) →"],165,18],["s","d",["2.1: isAvailable(date, time) →"],432,34],["s","a",["2.2 [available]: create(p, d, date, time) ↓"],308,100,"start"],["a","a",["2.2.1: confirm()"],398,137,"start"]]);

const CL2=UMC(640,330,"Library class diagram",[["m",10,20,190,"Member",["- memberID : String","- name, email, phone"],["+ register()","+ searchBook(title)"]],["b",235,20,185,"Borrowing",["- borrowDate : Date","- returnDate : Date"],["+ close()"]],["c",455,20,180,"BookCopy",["- copyID : String","- available : boolean"],["+ isAvailable() : boolean","+ setStatus(s)"]],["k",455,210,180,"Book",["- title, author","- ISBN, category"],[]],["l",235,210,185,"Librarian",["- name : String"],["+ recordBorrow(m, c)","+ recordReturn(b)"]]],[["m","b","1","*"],["b","c","*","1"],["k","c","1","*","","c"],["l","b","1","*","records"]]);
const CS2=UMQ(640,"Borrowing a book sequence diagram",["*Member","*Librarian",":LibrarySystem","c : BookCopy","b : Borrowing"],[[0,1,"requestBook(title)"],[1,2,"borrow(m, c)"],[2,3,"isAvailable()"],[3,2,"available","r"],["alt","[available = true]"],[2,4,"create(m, c, dates)","n"],[2,3,"setStatus(Borrowed)"],[2,1,"borrowing confirmed","r"],[1,0,"hand over the copy","r"],["else","[else]"],[2,1,"\"copy not available\"","r"],["end"]]);
const CM2=UMM(690,195,"Borrowing a book communication diagram",[["m",5,40,80,"*Member"],["l",185,40,90,"*Librarian"],["s",375,40,120,":LibrarySystem"],["c",500,150,120,"c : BookCopy"],["b",250,150,150,"b : Borrowing {new}"]],[["m","l",["1: requestBook(t) →"],135,30],["l","s",["1.1: borrow(m, c) →"],325,30],["s","c",["1.1.1: isAvailable() ↓","1.1.3: setStatus(Borrowed) ↓"],505,95,"start"],["s","b",["1.1.2 [available]:","create(m, c, dates) ↓"],362,95,"end"]]);

const CL3=UMC(710,400,"Food ordering class diagram",[["cu",10,20,175,"Customer",["- name, phone, email","- password : String"],["+ login() : boolean","+ placeOrder(o)"]],["o",245,20,185,"Order",["- orderID : String","- orderDate : Date","- totalAmount : double","- status : String"],["+ addItem(f, qty)","+ calcTotal() : double","+ setStatus(s)"]],["pa",525,20,175,"Payment",["- amount : double","- paymentDate : Date","- status : String"],["+ pay() : boolean"]],["fi",245,250,185,"FoodItem",["- name : String","- description : String","- price : double"],[]],["me",525,250,175,"Menu",["- title : String"],["+ getItems()"]],["re",10,250,180,"Restaurant",["- name, address","- phone : String"],["+ getMenu() : Menu"]]],[["cu","o","1","*","places"],["o","pa","1","1"],["o","fi","*","1..*"],["me","fi","1","1..*","","d"]]).replace("</g></svg>",'<path d="M100 356V385H612V324" fill="none" stroke="currentColor"/><path d="M100 340l6 8-6 8-6-8z" fill="currentColor" stroke="currentColor"/>'+umT(112,366,"1","start")+umT(620,342,"1..*","start")+"</g></svg>");
const CS3=UMQ(660,"Placing an order and paying sequence diagram",["*Customer",":OrderSystem","o : Order","p : Payment",":Gateway"],[[0,1,"selectItems(items)"],[1,2,"create(items)","n"],[2,2,"calcTotal()"],[2,1,"total","r"],[1,0,"show total","r"],[0,1,"pay(method)"],[1,3,"create(total)","n"],[3,4,"charge(total)"],[4,3,"result","r"],[3,1,"payment status","r"],["alt","[status = success]"],[1,2,"setStatus(Confirmed)"],[1,0,"show order confirmation","r"],["else","[else]"],[1,0,"show payment error","r"],["end"]]);
const CM3=UMM(690,200,"Order and payment communication diagram",[["c",40,40,90,"*Customer"],["s",290,40,130,":OrderSystem"],["o",105,160,130,"o : Order {new}"],["p",335,160,150,"p : Payment {new}"],["g",580,160,100,":Gateway"]],[["c","s",["1: selectItems(items) →","2: pay(method) →"],208,18],["s","o",["1.1: create(items) ↙","2.2 [success]: setStatus(Confirmed) ↙"],238,98,"end"],["o","o",["1.1.1: calcTotal()"],232,152,"start"],["s","p",["2.1: create(total) ↓"],398,112,"start"],["p","g",["2.1.1: charge(total) →"],532,152]]);

const CL4=UMC(640,350,"Course registration class diagram",[["s",10,20,185,"Student",["- studentID : String","- name, email","- password : String"],["+ login() : boolean","+ viewMyCourses()"]],["r",230,20,185,"Registration",["- regDate : Date","- status : String"],["+ confirm()","+ drop()"]],["c",450,20,185,"Course",["- code, name : String","- creditHours : int","- maxStudents : int"],["+ hasSeat() : boolean","+ reserveSeat()"]],["i",450,230,185,"Instructor",["- name : String"],["+ viewStudents(c)"]]],[["s","r","1","*"],["r","c","*","1"],["i","c","1","*","teaches"]]);
const CS4=UMQ(640,"Registering for a course sequence diagram",["*Student",":RegSystem","c : Course","r : Registration"],[[0,1,"selectCourse(c)"],[1,0,"course details","r"],[0,1,"submitRequest(c)"],[1,2,"hasSeat()"],[2,1,"seat available?","r"],["alt","[seat = true]"],[1,3,"create(s, c, date)","n"],[1,2,"reserveSeat()"],[1,3,"confirm()"],[1,0,"registration confirmed","r"],["else","[course full]"],[1,0,"\"course is full\"","r"],["end"]]);
const CM4=UMM(620,190,"Course registration communication diagram",[["s",10,40,90,"*Student"],["y",240,40,130,":RegSystem"],["c",500,40,110,"c : Course"],["r",205,145,200,"r : Registration {new}"]],[["s","y",["1: selectCourse(c) →","2: submitRequest(c) →"],170,18],["y","c",["2.1: hasSeat() →","2.3: reserveSeat() →"],435,18],["y","r",["2.2 [seat]: create(s, c, date) ↓","2.4: confirm() ↓"],313,95,"start"]]);

const FO=UMQ(660,"Food order checkout sequence diagram",["*Customer",":OrderService",":Inventory",":PaymentGateway","o : Order"],[[0,1,"1: placeOrder(cart)"],[1,2,"1.1: checkStock(cart)"],[2,1,"inStock","r"],["alt","[inStock == true]"],[1,3,"1.2: charge(total)"],[3,1,"receiptId","r"],[1,4,"1.3: new Order(cart, receiptId)","n"],[1,0,"orderConfirmation","r"],["end"]]);
const J1=`<pre><code>public abstract class LibraryMember {          // {abstract}
  protected List&lt;Loan&gt; loans = new ArrayList&lt;&gt;(); // # protected
  private final LibraryCard card;               // composition
  public LibraryMember(String id) {
    this.card = new LibraryCard(id);            // created INSIDE
  }
  public abstract int getMaxQuota();
  public void borrow(Book b) {                  // dependency: parameter only
    loans.add(new Loan(b, this));
  }
}
public class StudentMember extends LibraryMember { // generalization
  public StudentMember(String id) { super(id); }
  public int getMaxQuota() { return 3; }
}
public class Library {
  private List&lt;Book&gt; catalog = new ArrayList&lt;&gt;();
  public void addBook(Book b) { catalog.add(b); } // aggregation: from OUTSIDE
}
public class Loan {
  private Book book;                            // association: a field
  private LibraryMember borrower;
  public Loan(Book b, LibraryMember m) { book = b; borrower = m; }
}</code></pre>`;
const J2=`<pre><code>public class OrderService {
  private Inventory inventory;
  private PaymentGateway payment;
  public Order placeOrder(Cart cart) {                 // 1
    boolean inStock = inventory.checkStock(cart);      // 1.1
    if (inStock) {                                     // alt
      String receipt = payment.charge(cart.getTotal()); // 1.2
      return new Order(cart, receipt);                 // 1.3
    }
    throw new RuntimeException("Out of stock");
  }
}</code></pre>`;

const FR1=[["All","Log in (ID for employees, email for managers/admins) · log out · view own information"],["Admin","Add / update / delete employees, departments, managers · promotions and transfers"],["Manager","View employees · assign tasks and follow progress · approve or reject vacations · record absences · performance reports · recommend promotions"],["Employee","View tasks · set status To Do / In Progress / Done · submit a vacation request · see its status"]];
const NF1=[["Security","AES-256 encryption; access limited by role"],["Usability","Common tasks within 3 clicks"],["Performance","Pages load within 5 milliseconds; 5,000 simultaneous users"],["Scalability","Handles more traffic without losing performance"],["Reliability","Recovers from errors without losing data"],["Availability","Works if one server fails (requests spread over several servers)"],["Backup","Daily backups in secure cloud storage"]];
const UD1=[["Use case","Request Vacation"],["Primary actor","Employee (secondary: Manager)"],["Preconditions","The employee is logged in"],["Main flow","1. Employee opens the form. 2. Enters start date, end date, reason. 3. System checks the data. 4. System saves the request as Pending and sends it to the manager. 5. Manager approves. 6. System sets Approved and informs the employee."],["Alternative flows","3a. End date before start date or a missing field → message, back to step 2. 5a. Manager rejects → status Rejected."],["Postconditions","The request is saved with a status the employee can see"]];
const HP=[["Trainee","Sign up (email or third-party) · browse packages · subscribe · update health history · edit personal info · set goals · message coach · view monthly report · share report with doctor"],["Coach","Create / update / delete weekly plan · monitor progress · send feedback · contact trainee"],["Admin","Manage coaches · manage trainees · manage packages"],["Payment gateway (external)","takes part in Pay for subscription"]];
const NX=[["Organizer","Create event · add speakers · assign to sessions · publish event"],["Participant","Create account · browse events · view details and seats · register · pay fee · cancel registration · join waiting list"],["Speaker","View assigned events and sessions"],["Administrator","Manage users · manage events · generate reports"]];
const AP=[["Passenger","Submit lost-item report · review match · confirm and request collection · provide proof · track status"],["Lost & Found employee","View reports · register found item · verify identity and ownership · approve claim / choose claimant · record return"],["Administrator","Manage employees · review statistics · generate reports"]];
const HT=[["Guest","Create account · search rooms · view room · reserve · pay deposit · view reservations · cancel reservation"],["Receptionist","Verify reservation · check in · assign another room · check out · receive arrival notices"],["Administrator","Manage rooms, types, prices, availability · review reservations · generate reports"]];
const SH=[["Homeowner","Enter password · check system status · check sensor · check zone · activate (Stay / Away) · deactivate · panic · view cameras"],["Sensors (external)","report a security event"]];
const LB=[["Member (student, employee, professor)","Search books · view details · borrow · view borrowing records · request extension"],["Librarian","Add / update / remove books · record return · follow up overdue · view records · generate reports"]];
const LT=r=>r.map(x=>x.map(c=>`<span dir="ltr" style="unicode-bidi:isolate">${c}</span>`));
const RL=(t)=>TB(t,LT([["Student — Registration","1 — *","one student, many registrations"],["Course — Registration","1 — *","a course has many registrations"],["Instructor — Course","1 — *","one instructor per course"],["User ← Student, Instructor, Administrator","inheritance","all have name, email, login"]]));
const MAP=[["Generalization ───▷","class A extends B"],["Composition ◆───","new inside the constructor, private final field"],["Aggregation ◇───","object passed from outside, kept in a list"],["Association ───","a field"],["Dependency - - ->","only a method parameter or local"],["{abstract} / italic","abstract class"],["# / − / +","protected / private / public"]];
const MP2=[["incoming arrow","a method of the receiver"],["return arrow","the return type"],["alt [condition]","if / else"],["loop [for each item]","for"],["«create»","new"],["self arrow","this.method()"],["«destroy» X","set the reference to null"]];

const AR=[
{id:"p1",title:"إزاي تحل أي case study",
 idea:"علّم في النص: <strong>الأسماء</strong> = [[classes]] و[[actors]]، و<strong>الأفعال</strong> = [[use cases]] و[[methods]].",
 body:`<p>الشيتات جاية من غير إجابات، فالحلول هنا <strong>حلولنا</strong>. الرسمة ممكن تتعمل بأكتر من شكل صح، المهم تبرر.</p><ol><li>[[Actors]]: مين <strong>برا</strong> النظام وبيستخدمه؟ (كمان أنظمة زي [[payment gateway]]).</li><li>[[Use cases]]: كل \"[[can / wants to]]\" هدف كامل للـ [[actor]].</li><li>[[Functional / non-functional]]: \"يعمل إيه\" ولا \"كويس قد إيه\"؟</li><li>[[Classes]]: أسماء النظام محتاج <strong>يحفظ</strong> عنها بيانات. الصفات اللي وراها = [[attributes]].</li><li>[[Multiplicity]]: دوّر على [[each, one, multiple, many, maximum]].</li><li>[[Many-to-many]] وعليها بيانات (تاريخ، حالة)؟ حط [[class]] في النص زي [[Registration]].</li></ol>`,
 example:"\"A patient can book an appointment\": [[Patient]] و[[Appointment]] أسماء، و[[book]] فعل.",
 mistake:"تعمل [[class]] اسمها [[System]] أو تحط [[login button]] كـ [[use case]]. ولا دي بيانات ولا ده هدف.",
 linkback:"القواعد من Lecture 4 (use cases) وLecture 5 p18 (classes).",
 q:{text:"\"Each appointment belongs to one patient\" و\"A patient can book many\". الـ multiplicity:",opts:["Patient * — 1 Appointment","Patient 1 — * Appointment","Patient 1 — 1 Appointment","Patient * — * Appointment"],correct:1,why:"رقم 1 جنب [[Patient]]، والنجمة جنب [[Appointment]]."}},
{id:"p2",title:"Sheet 1 · Case 1: المتطلبات",
 idea:"[[Employee Management System]]: تلات [[actors]]، وكل واحد ليه وظايفه، والأرقام والأمان [[non-functional]].",
 body:`<h3>[[Functional]]</h3>`+TB(["[[Actor]]","[[Requirements]]"],FR1)+`<h3>[[Non-functional]]</h3>`+TB(["النوع","النص"],NF1)+`<p>ملاحظة: [[5 milliseconds]] رقم مش واقعي لصفحة ويب، بس هو المكتوب في الشيت. اكتبه زي ما هو.</p>`,
 example:"\"يقدر يطلب إجازة\" وظيفة. \"في 3 ضغطات\" جودة.",
 mistake:"تكتب \"[[encrypt using AES-256]]\" كـ [[use case]]. محدش بيفتح النظام عشان يشفّر.",
 linkback:"الفرق من Lecture 3 p5 وp6.",
 q:{text:"\"Support up to 5,000 simultaneous users\":",opts:["Functional","Non-functional","Use case","Actor"],correct:1,why:"قياس لقدرة النظام مش وظيفة."}},
{id:"p3",title:"Sheet 1 · Case 1: use case diagram",
 idea:"[[Actors]] برا المستطيل، والـ [[use cases]] جواه.",
 body:FG(U1,"[[Log in]] <strong>precondition</strong> للكل، فمش محتاج خط من كل واحد")+`<h3>[[Use case description]]</h3>`+TB(["البند","المحتوى"],UD1.slice(1))+`<p>ممكن تجمع الثلاثة تحت [[actor]] عام اسمه [[User]] بـ [[generalization]]، وتوصل [[Log in]] و[[View own info]] بيه.</p>`,
 example:"[[Manage employees]] = إضافة + تعديل + حذف. شكل بيضاوي واحد يكفي عشان الرسمة تتقري.",
 mistake:"تحط [[Approve vacation]] «[[include]]» جوه [[Request vacation]]. دي بتحصل بعدين ومن [[actor]] تاني.",
 linkback:"الرموز من Lecture 4 p9 والـ [[description]] من p10.",
 q:{text:"في وصف Request Vacation، \"End date before start date\" مكانها:",opts:["Precondition","Alternative flow","Postcondition","Main flow"],correct:1,why:"خروج عن الخطوة 3 الأساسية."}},
{id:"p4",title:"Sheet 1 · Case 1: تلات activity diagrams",
 idea:"كل قرار [[diamond]] وعلى كل سهم خارج منه [[guard]].",
 body:`<h3>[[Request vacation]]</h3>`+FG(A1,"[[Swimlanes]]: مين بيعمل كل خطوة")+`<h3>[[Assign task]]</h3>`+FG(A2,"المدير على الشمال والموظف على اليمين")+`<h3>[[Log in]]</h3>`+FG(A3,"الغلط بيرجع لإدخال البيانات"),
 example:"[[Swimlane]] زي ورقة بتلف في مصلحة: كل مكتب ليه عمود.",
 mistake:"تسيب سهم خارج من [[diamond]] من غير [[guard]]، أو تنسى نقطة النهاية.",
 linkback:"رموز Lecture 4 p2 لـ p6.",
 q:{text:"قرار [valid?] طالع منه سهم واحد بس مكتوب عليه [yes]. الغلطة:",opts:["مفيش مشكلة","ناقص مسار [no]","لازم fork","لازم swimlane"],correct:1,why:"لو البيانات غلط الـ [[flow]] هيقف."}},
{id:"p5",title:"Sheet 1 · Cases 2 و 3",
 idea:"[[Health-pal]] و[[Nexa Events]]: الجدول ده تحوّله لرسمة على طول.",
 body:`<h3>[[Health-pal]]</h3>`+TB(["[[Actor]]","[[Use cases]]"],HP)+`<ul><li>[[Subscribe]] «[[include]]» [[Pay for subscription]].</li><li>[[Show payment error]] «[[extend]]» [[Pay for subscription]].</li><li>[[Add package / Add coach]] «[[include]]» [[Validate data]].</li><li>[[Share report]] «[[extend]]» [[View monthly report]].</li><li>[[NFR]]: أداء مع نمو المستخدمين، [[secure authentication]]، حماية البيانات الصحية، سهولة، [[error handling]]، [[backup]]، [[multi-platform]].</li></ul><h3>[[Nexa Events]]</h3>`+TB(["[[Actor]]","[[Use cases]]"],NX)+`<ul><li>[[Join waiting list]] «[[extend]]» [[Register]] لما الحدث يكتمل.</li><li>[[Pay fee]] «[[extend]]» [[Register]]: النص بيقول [[when required]].</li><li>[[Offer place to next]] «[[extend]]» [[Cancel registration]].</li></ul>`,
 example:"[[Pay fee]]: لو كل الأحداث بفلوس كانت [[include]]. \"[[when required]]\" خلتها [[extend]].",
 mistake:"تقلب سهم [[extend]]. السهم من <strong>الإضافي</strong> للأساسي.",
 linkback:"[[include]] و[[extend]] من Lecture 4 p13.",
 q:{text:"\"If the event is full, participants can choose to join a waiting list\":",opts:["Register «include» Join waiting list","Join waiting list «extend» Register","Actor جديد","Non-functional"],correct:1,why:"بيحصل بشرط، واختياري."}},
{id:"p6",title:"Sheet 1 · Cases 4 و 5",
 idea:"[[Airport Lost and Found]] و[[LumaStay Hotels]].",
 body:`<h3>[[SkyLink Airport]]</h3>`+TB(["[[Actor]]","[[Use cases]]"],AP)+`<ul><li>[[Approve claim]] «[[include]]» [[Verify identity]].</li><li>[[Choose claimant]] «[[extend]]» [[Approve claim]] لو أكتر من واحد طالب نفس الحاجة.</li><li>[[Search for matches]] النظام بيعملها لوحده: «[[include]]» من [[Submit report]] ومن [[Register found item]].</li><li>[[States]] للتقرير: [[Submitted → Under Investigation → Possible Match → Claim Approved → Returned]].</li></ul><h3>[[LumaStay]]</h3>`+TB(["[[Actor]]","[[Use cases]]"],HT)+`<ul><li>[[Make reservation]] «[[include]]» [[Check availability]].</li><li>[[Pay deposit]] «[[extend]]» [[Make reservation]] ([[when necessary]]).</li><li>[[Assign another room]] «[[extend]]» [[Check in]].</li><li>[[Check out]] «[[include]]» [[Calculate extra charges]].</li></ul>`,
 example:"تقرير المفقودات ليه حالات واضحة، فـ [[state diagram]] ليه سؤال متوقع.",
 mistake:"تعمل [[System]] كـ [[actor]] عشان بيبحث أوتوماتيك. النظام مش [[actor]] لنفسه.",
 linkback:"الـ [[states]] من Lecture 7 p19.",
 q:{text:"مين الـ actor لـ \"The system automatically searches for matches\"؟",opts:["System actor","مفيش: ده سلوك داخلي بيتضمن في use case تاني","Passenger","Administrator"],correct:1,why:"بيتعمل بـ [[include]] من [[Submit report]]."}},
{id:"p7",title:"Sheet 1 · Cases 6 و 7",
 idea:"[[SafeHome]] و[[University Library]].",
 body:`<h3>[[SafeHome]]</h3>`+TB(["[[Actor]]","[[Use cases]]"],SH)+`<ul><li>[[Activate]] و[[Deactivate]] «[[include]]» [[Validate password]].</li><li>[[Activate]] «[[include]]» [[Check readiness]].</li><li>[[Show Not Ready]] «[[extend]]» [[Activate]] لو باب أو شباك مفتوح.</li><li>[[Stay mode]]: الأبواب والشبابيك بس. [[Away mode]]: كله.</li></ul><h3>[[University Library]]</h3>`+TB(["[[Actor]]","[[Use cases]]"],LB)+`<ul><li>[[Borrow]] «[[include]]» [[Check availability]].</li><li>[[Request extension]] «[[include]]» [[Check reservations]]: لو حد حاجز يترفض.</li><li>[[Mark overdue]] «[[extend]]» [[Record return]].</li></ul>`,
 example:"[[Actor generalization]]: طالب وموظف وأستاذ كلهم [[Member]].",
 mistake:"تكرر نفس الـ [[use cases]] لكل نوع عضو. اعمل [[Member]] واحد عام.",
 linkback:"[[Actor generalization]] من Lecture 4 p14.",
 q:{text:"كل عملية أمان في SafeHome محتاجة باسورد صح. الأحسن:",opts:["تكرر خطوات الباسورد في كل وصف","Validate password كـ include","Validate password كـ extend","Actor اسمه Password"],correct:1,why:"سلوك مشترك <strong>دايماً</strong> بيحصل."}},
{id:"p8",title:"Sheet 1 · Case 8: class diagram كامل",
 idea:"[[Student * — * Course]] فيها تاريخ وقواعد، فحط [[Registration]] في النص.",
 body:FG(C8,"[[Online Course Management]]")+RL(["العلاقة","[[Multiplicity]]","ليه"])+`<h3>إزاي بيحقق المتطلبات</h3><ul><li>[[Course.isFull()]] تقارن عدد الـ [[registrations]] بـ [[maxCapacity]].</li><li>[[isRegistered(s)]] تمنع التسجيل المكرر.</li><li>[[−]] للبيانات، [[+]] للخدمات، [[#]] في [[User]] عشان الـ [[subclasses]].</li></ul>`,
 example:"[[Registration]] زي إيصال التسجيل: عليه اسمك واسم المادة والتاريخ.",
 mistake:"تحط [[registeredCourses]] و[[students]] كـ [[attributes]] نصية. العلاقات بتترسم خطوط.",
 linkback:"[[Association class]] من Lecture 5 p13.",
 q:{text:"ليه name و email في User؟",opts:["عشان الأمان","مشتركين بين التلاتة، فالوراثة بتمنع التكرار","عشان public","لازم في UML"],correct:1,why:"[[Generalization]] بترفع المشترك."}},
{id:"p9",title:"Sheet 2 · Case 1: العيادة",
 idea:"[[Appointment]] بين [[Patient]] و[[Doctor]]، والحجز بيعدي على فحص المواعيد.",
 body:`<h3>[[Class diagram]]</h3>`+FG(CL1,"كل موعد لمريض واحد ودكتور واحد")+`<h3>[[Sequence: Booking an appointment]]</h3>`+FG(CS1,"من اختيار الدكتور لرسالة التأكيد")+`<h3>[[Communication]]</h3>`+FG(CM1,"نفس الرسايل بأرقام. الـ [[returns]] مش بتترقم"),
 example:"العيادة الحقيقية: تختار الدكتور، السكرتيرة تبص في الأجندة، وتكتب اسمك.",
 mistake:"تنهي الرسمة عند إنشاء الموعد. السؤال قال تنتهي بـ <strong>عرض التأكيد</strong>.",
 linkback:"التحويل والترقيم من Lecture 7 p14.",
 q:{text:"ليه isAvailable رقمها 2.1؟",opts:["تاني object","اتبعتت أثناء تنفيذ رسالة 2 (book)","تاني رسالة في الرسمة","عشان return"],correct:1,why:"[[book]] هي 2، وجواها أول نداء 2.1."}},
{id:"p10",title:"Sheet 2 · Case 2: المكتبة",
 idea:"[[Book]] المعلومات و[[BookCopy]] النسخة. الاستعارة على <strong>النسخة</strong>.",
 body:`<h3>[[Class diagram]]</h3>`+FG(CL2,"[[Book ◆— BookCopy]] و[[Borrowing]] بين العضو والنسخة")+`<h3>[[Sequence: Borrowing a book]]</h3>`+FG(CS2,"أمين المكتبة هو اللي بيستخدم النظام")+`<h3>[[Communication]]</h3>`+FG(CM2,"المستوى التالت: رسايل جوه [[borrow]]"),
 example:"5 نسخ من نفس الكتاب: العنوان متسجل مرة، وكل نسخة ليها كود وحالة.",
 mistake:"تحط [[available]] في [[Book]]. نسخة ممكن تبقى عند حد والتانية على الرف.",
 linkback:"ده [[Abstraction-Occurrence]] من Lecture 9 p8.",
 q:{text:"عضو مستعير 3 نسخ. كام Borrowing object؟",opts:["1","3","0","6"],correct:1,why:"كل [[transaction]] لعضو واحد ونسخة واحدة."}},
{id:"p11",title:"Sheet 2 · Case 3: طلب أكل",
 idea:"[[Order]] في النص: عميل، أصناف، ودفعة واحدة.",
 body:`<h3>[[Class diagram]]</h3>`+FG(CL3,"[[Restaurant ◆— Menu ◇— FoodItem]]")+`<p>إضافة مفيدة: عشان الكمية، حط [[OrderItem (quantity)]] بين [[Order]] و[[FoodItem]].</p><h3>[[Sequence: Placing an order and making payment]]</h3>`+FG(CS3,"[[Order]] و[[Payment]] بيتعملوا وقت ما نحتاجهم")+`<h3>[[Communication]]</h3>`+FG(CM3,"رسالتين من العميل، فالترقيم 1 و2"),
 example:"الطلب بيبقى [[Pending]] لحد ما البنك يرد، وبعدين [[Confirmed]].",
 mistake:"تأكد الطلب قبل نتيجة الدفع. النص: [[After a successful payment, the system confirms]].",
 linkback:"[[alt]] من Lecture 7 p11.",
 q:{text:"\"Each order has one payment record\". العلاقة:",opts:["Order 1 — * Payment","Order 1 — 1 Payment","Order * — * Payment","Payment وراثة من Order"],correct:1,why:"دفعة واحدة لكل طلب."}},
{id:"p12",title:"Sheet 2 · Case 4: تسجيل المواد",
 idea:"نفس شكل العيادة: افحص المكان، وبعدين أنشئ [[Registration]].",
 body:`<h3>[[Class diagram]]</h3>`+FG(CL4,"[[Registration]] شايلة التاريخ والحالة")+`<h3>[[Sequence: Registering for a course]]</h3>`+FG(CS4,"لو المادة كاملة مفيش [[Registration]]")+`<h3>[[Communication]]</h3>`+FG(CM4,"[[2.1]] لـ [[2.4]] كلها أثناء [[submitRequest]]"),
 example:"احفظ القالب: <strong>اختار → افحص → أنشئ → غيّر الحالة → أكّد</strong>. بينفع في الأربع حالات.",
 mistake:"تنشئ [[Registration]] قبل فحص الأماكن.",
 linkback:"قارن بـ p9: [[isAvailable]] هنا اسمها [[hasSeat]].",
 q:{text:"[seat = true] في الرسمة اسمها:",opts:["Lifeline","Guard","Return","Stereotype"],correct:1,why:"شرط على فرع الـ [[alt]]."}},
{id:"p13",title:"UML → Java: العلاقات",
 idea:"[[◆]] تتعمل <strong>جوه</strong>، [[◇]] تيجي <strong>من برا</strong>، الخط [[field]]، والمتقطع [[parameter]].",
 body:TB(["[[UML]]","[[Java]]"],LT(MAP))+J1,
 example:"[[LibraryCard]] بتتولد مع العضوية وبتموت معاها. الكتاب موجود حتى لو المكتبة قفلت.",
 mistake:"تحط [[field]] للـ [[dependency]]. لو اتخزنت بقت [[association]].",
 linkback:"العلاقات من Lecture 5 p11 لـ p17.",
 q:{text:"public void print(Document d) { d.show(); } ومفيش field من نوع Document. العلاقة:",opts:["Association","Composition","Dependency","Generalization"],correct:2,why:"استخدام مؤقت كـ [[parameter]]."}},
{id:"p14",title:"UML → Java: الـ sequence",
 idea:"السهم الداخل = [[method]]، المتقطع = [[return]]، [[alt]] = [[if]]، [[«create»]] = [[new]].",
 body:FG(FO,"مثال السكشن: [[Online Food Order Checkout]]")+J2+TB(["في الرسمة","في الكود"],LT(MP2))+`<p>الـ [[communication diagram]] بيدي <strong>نفس الكود</strong> بالظبط.</p><p>رأي السكشن في Lecture 7 p18: هنا سمّى الـ [[fork]] [[high coupling]] والـ [[cascade]] [[low coupling]]، لأن [[OrderService]] في الـ [[cascade]] بيعرف [[Cart]] بس.</p>`,
 example:"امشي بصباعك من فوق لتحت: كل سهم سطر.",
 mistake:"تكتب [[checkStock]] جوه [[OrderService]] كـ [[method]] بتاعته. السهم داخل على [[Inventory]].",
 linkback:"Lecture 7 p13: المستقبل عنده الـ [[operation]].",
 q:{text:"سهم رجوع مكتوب عليه receiptId من نوع String. في الكود:",opts:["parameter","نوع الـ return للـ charge()","class جديدة","if"],correct:1,why:"[[public String charge(double amount)]]."}}
];

const EN=[
{id:"p1",title:"How to solve any case study",
 idea:"Mark the text: <strong>nouns</strong> = classes and actors, <strong>verbs</strong> = use cases and methods.",
 body:`<p>The sheets come without answers, so these solutions are <strong>ours</strong>. A diagram may be right in more than one form; justify your choices.</p><ol><li>Actors: who is <strong>outside</strong> and uses the system? (Also systems such as a payment gateway.)</li><li>Use cases: each "can / wants to" is a complete goal of the actor.</li><li>Functional or non-functional: what it does, or how well?</li><li>Classes: nouns the system must <strong>store</strong> data about. The details after them are attributes.</li><li>Multiplicity: look for each, one, multiple, many, maximum.</li><li>Many-to-many with its own data (date, status)? Put a class in between, such as Registration.</li></ol>`,
 example:"\"A patient can book an appointment\": Patient and Appointment are nouns; book is a verb.",
 mistake:"Making a class called System, or a use case called \"login button\". The first is not data and the second is not a goal.",
 linkback:"Rules from Lecture 4 (use cases) and Lecture 5 p18 (classes).",
 q:{text:"\"Each appointment belongs to one patient\" and \"A patient can book many\". The multiplicity:",opts:["Patient * — 1 Appointment","Patient 1 — * Appointment","Patient 1 — 1 Appointment","Patient * — * Appointment"],correct:1,why:"The 1 is next to Patient and the star next to Appointment."}},
{id:"p2",title:"Sheet 1 · Case 1: requirements",
 idea:"Employee Management System: three actors, each with functions; numbers and security are non-functional.",
 body:`<h3>Functional</h3>`+TB(["Actor","Requirements"],FR1)+`<h3>Non-functional</h3>`+TB(["Type","Text"],NF1)+`<p>Note: 5 milliseconds is unrealistic for a web page, but it is what the sheet says. Copy it as it is.</p>`,
 example:"\"Can request a vacation\" is a function. \"Within three clicks\" is quality.",
 mistake:"Writing \"encrypt using AES-256\" as a use case. Nobody opens the system in order to encrypt.",
 linkback:"The distinction from Lecture 3 p5 and p6.",
 q:{text:"\"Support up to 5,000 simultaneous users\":",opts:["Functional","Non-functional","Use case","Actor"],correct:1,why:"A measure of capability, not a function."}},
{id:"p3",title:"Sheet 1 · Case 1: use case diagram",
 idea:"Actors outside the box, use cases inside.",
 body:FG(U1,"Log in is a <strong>precondition</strong> for all, so a line from each is not needed")+`<h3>Use case description</h3>`+TB(["Item","Content"],UD1.slice(1))+`<p>You may group the three under a general actor User by generalization, and connect Log in and View own info to it.</p>`,
 example:"Manage employees = add + update + delete. One oval keeps the drawing readable.",
 mistake:"Making Approve vacation an «include» of Request vacation. It happens later and by another actor.",
 linkback:"Symbols from Lecture 4 p9 and the description from p10.",
 q:{text:"In the Request Vacation description, \"End date before start date\" belongs in:",opts:["Precondition","Alternative flow","Postcondition","Main flow"],correct:1,why:"It departs from the main step 3."}},
{id:"p4",title:"Sheet 1 · Case 1: three activity diagrams",
 idea:"Every decision is a diamond, and every arrow leaving it has a guard.",
 body:`<h3>Request vacation</h3>`+FG(A1,"Swimlanes: who does each step")+`<h3>Assign task</h3>`+FG(A2,"The manager on the left, the employee on the right")+`<h3>Log in</h3>`+FG(A3,"A failure returns to entering the data"),
 example:"A swimlane is like a paper going round offices: each office has a column.",
 mistake:"Leaving an arrow from a diamond without a guard, or forgetting the end node.",
 linkback:"Symbols of Lecture 4 p2 to p6.",
 q:{text:"A decision [valid?] has only one outgoing arrow, labelled [yes]. The error:",opts:["No problem","The [no] path is missing","A fork is needed","A swimlane is needed"],correct:1,why:"With invalid data the flow would stop."}},
{id:"p5",title:"Sheet 1 · Cases 2 and 3",
 idea:"Health-pal and Nexa Events: this table turns straight into a diagram.",
 body:`<h3>Health-pal</h3>`+TB(["Actor","Use cases"],HP)+`<ul><li>Subscribe «include» Pay for subscription.</li><li>Show payment error «extend» Pay for subscription.</li><li>Add package / Add coach «include» Validate data.</li><li>Share report «extend» View monthly report.</li><li>NFR: performance as users grow, secure authentication, protection of health data, ease of use, error handling, backup, multi-platform.</li></ul><h3>Nexa Events</h3>`+TB(["Actor","Use cases"],NX)+`<ul><li>Join waiting list «extend» Register when the event is full.</li><li>Pay fee «extend» Register: the text says when required.</li><li>Offer place to next «extend» Cancel registration.</li></ul>`,
 example:"Pay fee: if every event cost money it would be include. \"When required\" makes it extend.",
 mistake:"Reversing the extend arrow. It goes from the <strong>extra</strong> to the base.",
 linkback:"include and extend from Lecture 4 p13.",
 q:{text:"\"If the event is full, participants can choose to join a waiting list\":",opts:["Register «include» Join waiting list","Join waiting list «extend» Register","A new actor","Non-functional"],correct:1,why:"It is conditional and optional."}},
{id:"p6",title:"Sheet 1 · Cases 4 and 5",
 idea:"Airport Lost and Found, and LumaStay Hotels.",
 body:`<h3>SkyLink Airport</h3>`+TB(["Actor","Use cases"],AP)+`<ul><li>Approve claim «include» Verify identity.</li><li>Choose claimant «extend» Approve claim if several people claim the same item.</li><li>Search for matches is done by the system: «include» from Submit report and from Register found item.</li><li>Report states: Submitted → Under Investigation → Possible Match → Claim Approved → Returned.</li></ul><h3>LumaStay</h3>`+TB(["Actor","Use cases"],HT)+`<ul><li>Make reservation «include» Check availability.</li><li>Pay deposit «extend» Make reservation (when necessary).</li><li>Assign another room «extend» Check in.</li><li>Check out «include» Calculate extra charges.</li></ul>`,
 example:"The lost-item report has clear states, so a state diagram for it is a likely question.",
 mistake:"Making System an actor because it searches automatically. A system is not an actor of itself.",
 linkback:"States from Lecture 7 p19.",
 q:{text:"Who is the actor of \"The system automatically searches for matches\"?",opts:["A System actor","None: internal behaviour included in another use case","Passenger","Administrator"],correct:1,why:"Done through include from Submit report."}},
{id:"p7",title:"Sheet 1 · Cases 6 and 7",
 idea:"SafeHome and University Library.",
 body:`<h3>SafeHome</h3>`+TB(["Actor","Use cases"],SH)+`<ul><li>Activate and Deactivate «include» Validate password.</li><li>Activate «include» Check readiness.</li><li>Show Not Ready «extend» Activate if a door or window is open.</li><li>Stay mode: doors and windows only. Away mode: all sensors.</li></ul><h3>University Library</h3>`+TB(["Actor","Use cases"],LB)+`<ul><li>Borrow «include» Check availability.</li><li>Request extension «include» Check reservations: rejected if someone reserved it.</li><li>Mark overdue «extend» Record return.</li></ul>`,
 example:"Actor generalization: student, employee and professor are all Member.",
 mistake:"Repeating the same use cases for each member type. Use one general Member.",
 linkback:"Actor generalization from Lecture 4 p14.",
 q:{text:"Every security operation in SafeHome needs a valid password. Best:",opts:["Repeat password steps in each description","Validate password as include","Validate password as extend","An actor called Password"],correct:1,why:"Shared behaviour that <strong>always</strong> happens."}},
{id:"p8",title:"Sheet 1 · Case 8: full class diagram",
 idea:"Student * — * Course has a date and rules, so put Registration in between.",
 body:FG(C8,"Online Course Management")+RL(["Relationship","Multiplicity","Why"])+`<h3>How it meets the requirements</h3><ul><li>Course.isFull() compares the number of registrations with maxCapacity.</li><li>isRegistered(s) prevents duplicate registration.</li><li>− for data, + for services, # in User for the subclasses.</li></ul>`,
 example:"Registration is like a receipt: your name, the course and the date.",
 mistake:"Writing registeredCourses and students as text attributes. Relationships are drawn as lines.",
 linkback:"The association class from Lecture 5 p13.",
 q:{text:"Why are name and email in User?",opts:["For security","Shared by all three, so inheritance avoids repetition","To make them public","UML requires it"],correct:1,why:"Generalization moves what is common upward."}},
{id:"p9",title:"Sheet 2 · Case 1: the clinic",
 idea:"Appointment sits between Patient and Doctor, and booking goes through an availability check.",
 body:`<h3>Class diagram</h3>`+FG(CL1,"Each appointment has one patient and one doctor")+`<h3>Sequence: Booking an appointment</h3>`+FG(CS1,"From choosing a doctor to the confirmation message")+`<h3>Communication</h3>`+FG(CM1,"The same messages with numbers. Returns are not numbered"),
 example:"A real clinic: you choose the doctor, the secretary checks the diary and writes your name.",
 mistake:"Ending the diagram at creating the appointment. The question says it ends by <strong>displaying the confirmation</strong>.",
 linkback:"Conversion and numbering from Lecture 7 p14.",
 q:{text:"Why is isAvailable numbered 2.1?",opts:["It is the second object","It was sent while executing message 2 (book)","It is the second message drawn","It is a return"],correct:1,why:"book is 2 and its first inner call is 2.1."}},
{id:"p10",title:"Sheet 2 · Case 2: the library",
 idea:"Book is the information, BookCopy the physical copy. You borrow the <strong>copy</strong>.",
 body:`<h3>Class diagram</h3>`+FG(CL2,"Book ◆— BookCopy, and Borrowing between member and copy")+`<h3>Sequence: Borrowing a book</h3>`+FG(CS2,"The librarian is the one who uses the system")+`<h3>Communication</h3>`+FG(CM2,"Third level: messages inside borrow"),
 example:"Five copies of one book: the title is stored once and each copy has a code and a status.",
 mistake:"Putting available in Book. One copy may be out while another is on the shelf.",
 linkback:"This is Abstraction-Occurrence from Lecture 9 p8.",
 q:{text:"A member has borrowed 3 copies. How many Borrowing objects?",opts:["1","3","0","6"],correct:1,why:"Each transaction is for one member and one copy."}},
{id:"p11",title:"Sheet 2 · Case 3: food ordering",
 idea:"Order in the centre: a customer, items and one payment.",
 body:`<h3>Class diagram</h3>`+FG(CL3,"Restaurant ◆— Menu ◇— FoodItem")+`<p>A useful addition: for quantity, put OrderItem (quantity) between Order and FoodItem.</p><h3>Sequence: Placing an order and making payment</h3>`+FG(CS3,"Order and Payment are created when needed")+`<h3>Communication</h3>`+FG(CM3,"Two messages from the customer, so numbers 1 and 2"),
 example:"The order stays Pending until the bank answers, then becomes Confirmed.",
 mistake:"Confirming the order before the payment result. The text: After a successful payment, the system confirms.",
 linkback:"alt from Lecture 7 p11.",
 q:{text:"\"Each order has one payment record\". The relationship:",opts:["Order 1 — * Payment","Order 1 — 1 Payment","Order * — * Payment","Payment inherits from Order"],correct:1,why:"One payment per order."}},
{id:"p12",title:"Sheet 2 · Case 4: course registration",
 idea:"The same shape as the clinic: check the seat, then create the Registration.",
 body:`<h3>Class diagram</h3>`+FG(CL4,"Registration holds the date and status")+`<h3>Sequence: Registering for a course</h3>`+FG(CS4,"If the course is full there is no Registration")+`<h3>Communication</h3>`+FG(CM4,"2.1 to 2.4 all happen during submitRequest"),
 example:"Memorize the template: <strong>select → check → create → change status → confirm</strong>. It fits all four cases.",
 mistake:"Creating the Registration before checking seats.",
 linkback:"Compare with p9: isAvailable is hasSeat here.",
 q:{text:"[seat = true] in the diagram is called:",opts:["Lifeline","Guard","Return","Stereotype"],correct:1,why:"A condition on the alt branch."}},
{id:"p13",title:"UML → Java: relationships",
 idea:"◆ is created <strong>inside</strong>, ◇ comes <strong>from outside</strong>, a solid line is a field, a dashed one a parameter.",
 body:TB(["UML","Java"],LT(MAP))+J1,
 example:"A LibraryCard is born and dies with the membership. A book exists even if the library closes.",
 mistake:"Using a field for a dependency. Once stored, it is an association.",
 linkback:"Relationships from Lecture 5 p11 to p17.",
 q:{text:"public void print(Document d) { d.show(); } with no field of type Document. The relationship:",opts:["Association","Composition","Dependency","Generalization"],correct:2,why:"Temporary use as a parameter."}},
{id:"p14",title:"UML → Java: the sequence",
 idea:"Incoming arrow = method, dashed = return, alt = if, «create» = new.",
 body:FG(FO,"The section's example: Online Food Order Checkout")+J2+TB(["In the diagram","In code"],LT(MP2))+`<p>The communication diagram gives <strong>exactly the same code</strong>.</p><p>The section's view on Lecture 7 p18: it calls the fork high coupling and the cascade low coupling, because in the cascade OrderService knows only Cart.</p>`,
 example:"Run your finger from top to bottom: each arrow is a line.",
 mistake:"Writing checkStock as a method of OrderService. The arrow enters Inventory.",
 linkback:"Lecture 7 p13: the receiver has the operation.",
 q:{text:"A return arrow is labelled receiptId of type String. In code it is:",opts:["A parameter","The return type of charge()","A new class","An if"],correct:1,why:"public String charge(double amount)."}}
];

const LECTURE=EX({
key:"software-engineering/r01",
title:"Software Engineering - Sheets 1-2 solved",
course:{ar:"Software Engineering",en:"Software Engineering"},
number:1,
kind:"review",
meta:{
 ar:{title:"Sheets 1 و 2 محلولة: UML",sub:"Use case · Activity · Class · Sequence · Communication · UML to Java · CSC3201",foot:'الأسئلة من [[Sheet 1, Sheet 2]] وسكشن [[UML to Code]]. الشيتات من غير إجابات، فالحلول والرسومات حلولنا.'},
 en:{title:"Sheets 1 and 2 solved: UML",sub:"Use case · Activity · Class · Sequence · Communication · UML to Java · CSC3201",foot:"Questions from Sheet 1, Sheet 2 and the UML to Code section. The sheets have no answers; the solutions and diagrams are ours."}
},
parts:{ar:AR,en:EN},
final:{ar:[
 {text:"\"The system should back up data daily\" تبقى:",opts:["Functional","Non-functional","Use case للـ Admin","Actor"],correct:1,part:"p2",why:"اعتمادية، مش هدف لـ [[actor]]."},
 {text:"أنهي حاجة actor في Health-pal؟",opts:["Package","Payment gateway","Health report","Workout plan"],correct:1,part:"p5",why:"نظام خارجي بيتعامل مع نظامنا."},
 {text:"علاقة many-to-many وعليها تاريخ وحالة. الحل:",opts:["وراثة","Class في النص زي Registration","Attribute نصي","Composition"],correct:1,part:"p8",why:"البيانات تبع العلاقة نفسها."},
 {text:"كتاب ليه نسخ كتير. available تبقى في:",opts:["Book","BookCopy","Member","Librarian"],correct:1,part:"p10",why:"كل نسخة ليها حالتها."},
 {text:"أول رسالتين من العميل: selectItems ثم pay. رقم أول رسالة جوه pay:",opts:["1.2","2.1","3","2"],correct:1,part:"p11",why:"[[pay]] رقم 2."},
 {text:"new LibraryCard() جوه constructor العضو =",opts:["Aggregation","Composition","Dependency","Association بس"],correct:1,part:"p13",why:"اتولدت جوه وعمرها مربوط بيه."},
 {text:"loop [for each item] في الكود:",opts:["if","for","new","return"],correct:1,part:"p14",why:"تكرار."},
 {text:"في Request Vacation مين بيحط الحالة Pending؟",opts:["الموظف","النظام","المدير","الـ Admin"],correct:1,part:"p4",why:"عمود [[System]] في الرسمة."},
 {text:"Join waiting list بالنسبة لـ Register:",opts:["include","extend","generalization","association"],correct:1,part:"p5",why:"لما الحدث يكتمل بس."},
 {text:"رسالة الـ return في communication diagram:",opts:["لازم رقم","غالباً مش بتترقم ومش بتترسم","بتترسم X","بتبقى {new}"],correct:1,part:"p9",why:"بنرقم النداءات."}],
 en:[
 {text:"\"The system should back up data daily\" is:",opts:["Functional","Non-functional","An Admin use case","An actor"],correct:1,part:"p2",why:"Reliability, not an actor's goal."},
 {text:"Which is an actor in Health-pal?",opts:["Package","Payment gateway","Health report","Workout plan"],correct:1,part:"p5",why:"An external system that interacts with ours."},
 {text:"A many-to-many relationship with a date and status. The solution:",opts:["Inheritance","A class in between such as Registration","A text attribute","Composition"],correct:1,part:"p8",why:"The data belongs to the relationship itself."},
 {text:"A book has many copies. available belongs in:",opts:["Book","BookCopy","Member","Librarian"],correct:1,part:"p10",why:"Each copy has its own status."},
 {text:"The customer's first two messages are selectItems then pay. The first message inside pay is numbered:",opts:["1.2","2.1","3","2"],correct:1,part:"p11",why:"pay is number 2."},
 {text:"new LibraryCard() inside the member's constructor =",opts:["Aggregation","Composition","Dependency","Just association"],correct:1,part:"p13",why:"Created inside, with a tied lifetime."},
 {text:"loop [for each item] in code:",opts:["if","for","new","return"],correct:1,part:"p14",why:"Repetition."},
 {text:"In Request Vacation, who sets the status Pending?",opts:["The employee","The system","The manager","The Admin"],correct:1,part:"p4",why:"The System lane in the diagram."},
 {text:"Join waiting list relative to Register:",opts:["include","extend","generalization","association"],correct:1,part:"p5",why:"Only when the event is full."},
 {text:"A return in a communication diagram:",opts:["Must have a number","Is usually neither numbered nor drawn","Is drawn as X","Is marked {new}"],correct:1,part:"p9",why:"We number the calls."}]},
keyPoints:{ar:["أسماء = [[classes / actors]]. أفعال = [[use cases / methods]].","[[Include]] دايماً. [[Extend]] بشرط، والسهم للأساسي.","النظام مش [[actor]] لنفسه.","[[Many-to-many]] عليها بيانات → [[class]] في النص.","قالب الـ [[sequence]]: اختار ← افحص ← [[alt]] ← أنشئ ← أكّد.","الرسالة جوه رسالة = مستوى رقم زيادة.","[[◆ new]] جوه، [[◇]] من برا، خط = [[field]]، متقطع = [[parameter]]."],
 en:["Nouns = classes / actors. Verbs = use cases / methods.","Include always. Extend conditionally, arrow to the base.","The system is not an actor of itself.","Many-to-many with data → a class in between.","Sequence template: select → check → alt → create → confirm.","A message inside a message = one more number level.","◆ new inside, ◇ from outside, line = field, dashed = parameter."]},
glossary:[["Case study","سيناريو بتستخرج منه المتطلبات","Scenario to extract requirements from"],["Swimlane","عمود لكل مسؤول","Column per responsible party"],["Guard","شرط بين قوسين مربعين","Condition in square brackets"],["Association class","class شايلة بيانات العلاقة","Class holding the relationship's data"],["Realization","class بتنفذ interface","Class implementing an interface"]],
tables:[{title:{ar:"قالب الأربع حالات في Sheet 2",en:"The template in Sheet 2's four cases"},head:{ar:["الحالة","افحص","أنشئ","غيّر"],en:["Case","Check","Create","Change"]},en:[1,2,3],rows:[[{ar:"العيادة",en:"Clinic"},"isAvailable()","Appointment","confirm()"],[{ar:"المكتبة",en:"Library"},"isAvailable()","Borrowing","setStatus(Borrowed)"],[{ar:"الأكل",en:"Food"},"charge()","Order, Payment","setStatus(Confirmed)"],[{ar:"المواد",en:"Courses"},"hasSeat()","Registration","reserveSeat()"]]}]
});
