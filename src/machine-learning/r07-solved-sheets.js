/* Machine Learning · Solved sheets and NU midterm.
   Source: "Machine Learning_Sheet2.pdf", "Machine Learning_Sheet3.pdf", "NU_Midterm_2026.pdf" and the updated
   Lec 6 (logistic) and Lec 7 (clustering) slides. The sheets come without answers: every solution here is ours. */
const LNK=(n,t)=>`<a href="${n}.html">${t}</a>`;
const CALC=t=>`<pre dir="ltr"><code>${t}</code></pre>`;
const TBL=(h,rows)=>`<table dir="ltr"><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;

const HOUSE=TBL(["House","x1 bedrooms","x2 floors","x3 age","y price"],[[1,3,2,5,3],[2,4,2,10,4],[3,2,1,2,2.5],[4,3,2,8,3.5],[5,4,3,15,3.8]]);
const H1=TBL(["House","h = Xθ","y","e = h − y","e·x1","e·x2","e·x3"],[[1,0,3,"−3","−9","−6","−15"],[2,0,4,"−4","−16","−8","−40"],[3,0,2.5,"−2.5","−5","−2.5","−5"],[4,0,3.5,"−3.5","−10.5","−7","−28"],[5,0,3.8,"−3.8","−15.2","−11.4","−57"],["Σ","","","<b>−16.8</b>","<b>−55.7</b>","<b>−34.9</b>","<b>−145</b>"]]);
const H1C=CALC(`J = (1/2m) Σe² = (9 + 16 + 6.25 + 12.25 + 14.44)/10 = 57.94/10 = 5.794
α/m = 0.01/5 = 0.002
θ0 = 0 − 0.002(−16.8) = 0.0336
θ1 = 0 − 0.002(−55.7) = 0.1114
θ2 = 0 − 0.002(−34.9) = 0.0698
θ3 = 0 − 0.002(−145)  = 0.29`);
const H2=TBL(["House","h","y","e = h − y"],[[1,"0.0336 + 0.3342 + 0.1396 + 1.45 = 1.9574",3,"−1.0426"],[2,"3.5188",4,"−0.4812"],[3,"0.9062",2.5,"−1.5938"],[4,"2.8274",3.5,"−0.6726"],[5,"5.0386",3.8,"+1.2386"]]);
const H2C=CALC(`J = 5.8453/10 = 0.5845
Σe = −2.5516   Σe·x1 = −5.3036   Σe·x2 = −2.2708   Σe·x3 = −0.0144
θ0 = 0.0336 + 0.002(2.5516) = 0.0387
θ1 = 0.1114 + 0.002(5.3036) = 0.1220
θ2 = 0.0698 + 0.002(2.2708) = 0.0743
θ3 = 0.29   + 0.002(0.0144) = 0.2900`);
const LG=TBL(["Applicant","x1","x2","y"],[[1,1,1,0],[2,2,1,0],[3,3,4,1],[4,4,3,1]]);
const LG1=TBL(["Applicant","z","h = g(z)","e = h − y","e·x1","e·x2"],[[1,0,0.5,"+0.5","0.5","0.5"],[2,0,0.5,"+0.5","1","0.5"],[3,0,0.5,"−0.5","−1.5","−2"],[4,0,0.5,"−0.5","−2","−1.5"],["Σ","","","<b>0</b>","<b>−2</b>","<b>−2.5</b>"]]);
const LG1C=CALC(`J = −(1/4) Σ ln(0.5) = 0.6931
α/m = 0.5/4 = 0.125
θ0 = 0 − 0.125(0)    = 0
θ1 = 0 − 0.125(−2)   = 0.25
θ2 = 0 − 0.125(−2.5) = 0.3125`);
const LG2=TBL(["Applicant","z = 0.25x1 + 0.3125x2","h","e = h − y","loss"],[[1,"0.5625","0.6370","+0.6370","1.0134"],[2,"0.8125","0.6926","+0.6926","1.1797"],[3,"2.0","0.8808","−0.1192","0.1269"],[4,"1.9375","0.8741","−0.1259","0.1346"],["Σ","","","<b>1.0845</b>","<b>2.4547</b>"]]);
const LG2C=CALC(`J = 2.4547/4 = 0.6137
Σe·x1 = 1.1610    Σe·x2 = 0.4751
θ0 = 0      − 0.125(1.0845) = −0.1356
θ1 = 0.25   − 0.125(1.1610) =  0.1049
θ2 = 0.3125 − 0.125(0.4751) =  0.2531
J after iteration 2 = 0.5619
costs: 0.6931 → 0.6137 → 0.5619`);
const LG3=CALC(`boundary: −0.1356 + 0.1049·x1 + 0.2531·x2 = 0
new (3, 2): z = −0.1356 + 0.3147 + 0.5062 = 0.6853
h = 1/(1 + e^−0.6853) = 0.665 ≥ 0.5  →  class 1 (repays)`);
const WC=TBL(["K","Clusters","Centroids","WCSS"],[[1,"{2, 4, 6, 14, 16, 18, 30, 32}","15.25","<b>895.5</b>"],[2,"{2, 4, 6, 14, 16, 18} {30, 32}","10, 31","232 + 2 = <b>234</b>"],[3,"{2, 4, 6} {14, 16, 18} {30, 32}","4, 16, 31","8 + 8 + 2 = <b>18</b>"],[4,"{2} {4, 6} {14, 16, 18} {30, 32}","2, 5, 16, 31","0 + 2 + 8 + 2 = <b>12</b>"],[5,"{2} {4, 6} {14} {16, 18} {30, 32}","2, 5, 14, 17, 31","0 + 2 + 0 + 2 + 2 = <b>6</b>"]]);
const ELB=(()=>{const D=[895.5,234,18,12,6],x=k=>60+k*70,y=v=>170-v/900*145;return `<svg viewBox="0 0 390 210" width="100%" style="max-width:420px" direction="ltr" role="img" aria-label="Elbow curve of WCSS against K with the elbow at K = 3"><g font-family="system-ui" font-size="12" fill="currentColor">
<path d="M45 15V170H375" fill="none" stroke="currentColor"/><polyline points="${D.map((v,k)=>x(k)+","+y(v)).join(" ")}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
${D.map((v,k)=>`<circle cx="${x(k)}" cy="${y(v)}" r="${k===2?7:4}" fill="var(--accent)"/><text x="${x(k)+(k<2?10:0)}" y="${y(v)-(k<2?-2:12)}" text-anchor="${k<2?"start":"middle"}">${v}</text><text x="${x(k)}" y="187" text-anchor="middle">${k+1}</text>`).join("")}
<text x="210" y="205" text-anchor="middle">K</text><text x="50" y="12">WCSS</text><text x="${x(2)}" y="125" text-anchor="middle" font-weight="700">elbow</text></g></svg>`})();
const SP=TBL(["Point","A (1,1)","B (2,1)","C (1,4)","D (5,4)","E (6,5)","F (5,7)"],[["A",0,1,3,7,9,10],["B",1,0,4,6,8,9],["C",3,4,0,4,6,7],["D",7,6,4,0,2,3],["E",9,8,6,2,0,3],["F",10,9,7,3,3,0]]);
const S1=TBL(["Point","a(i)","b(i)","s(i) = (b − a)/max(a, b)"],[["A","(1 + 3)/2 = 2","(7 + 9 + 10)/3 = 8.67","6.67/8.67 = 0.769"],["B","(1 + 4)/2 = 2.5","(6 + 8 + 9)/3 = 7.67","0.674"],["C","(3 + 4)/2 = 3.5","(4 + 6 + 7)/3 = 5.67","<b>0.382</b>"],["D","(2 + 3)/2 = 2.5","(7 + 6 + 4)/3 = 5.67","0.559"],["E","(2 + 3)/2 = 2.5","(9 + 8 + 6)/3 = 7.67","0.674"],["F","(3 + 3)/2 = 3","(10 + 9 + 7)/3 = 8.67","0.654"],["Average","","","<b>0.619</b>"]]);
const S2=TBL(["Point","a(i)","b(i)","s(i)"],[["A","1","(3 + 7 + 9 + 10)/4 = 7.25","0.862"],["B","1","(4 + 6 + 8 + 9)/4 = 6.75","0.852"],["C","(4 + 6 + 7)/3 = 5.67","(3 + 4)/2 = 3.5","−2.17/5.67 = <b>−0.382</b>"],["D","(4 + 2 + 3)/3 = 3","(7 + 6)/2 = 6.5","0.538"],["E","(6 + 2 + 3)/3 = 3.67","(9 + 8)/2 = 8.5","0.569"],["F","(7 + 3 + 3)/3 = 4.33","(10 + 9)/2 = 9.5","0.544"],["Average","","","<b>0.497</b>"]]);
const K1=TBL(["Point","d to c1 (1, 2)","d to c2 (2, 3)","Cluster"],[["P1 (1,2)","0","1.41","1"],["P2 (2,1)","1.41","2.00","1"],["P3 (2,3)","1.41","0","2"],["P4 (3,2)","2.00","1.41","2"],["P5 (6,5)","5.83","4.47","2"],["P6 (7,7)","7.81","6.40","2"],["P7 (8,6)","8.06","6.71","2"],["P8 (4,4)","3.61","2.24","2"]]);
const K2=TBL(["Point","d to c1 (1.5, 1.5)","d to c2 (5, 4.5)","Cluster"],[["P1","0.71","4.72","1"],["P2","0.71","4.61","1"],["P3","1.58","3.35","<b>1 (moved)</b>"],["P4","1.58","3.20","<b>1 (moved)</b>"],["P5","5.70","1.12","2"],["P6","7.78","3.20","2"],["P7","7.91","3.35","2"],["P8","3.54","1.12","2"]]);
const K3=TBL(["Point","d to c1 (2, 2)","d to c2 (6.25, 5.5)","Cluster"],[["P1","1","6.31","1"],["P2","1","6.19","1"],["P3","1","4.93","1"],["P4","1","4.78","1"],["P5","5","0.56","2"],["P6","7.07","1.68","2"],["P7","7.21","1.82","2"],["P8","2.83","2.70","2"]]);
const K4=CALC(`cluster 1: 1 + 1 + 1 + 1 = 4
cluster 2: 0.3125 + 2.8125 + 3.3125 + 7.3125 = 13.75
WSSE = 4 + 13.75 = 17.75`);
const HM=TBL(["","A","B","C","D","E","F"],[["A (1,1)",0,"<b>1.00</b>","5.00","7.07","3.00","7.21"],["B (2,1)","",0,"4.24","6.40","3.16","6.40"],["C (5,4)","","",0,"2.24","4.00","2.24"],["D (6,6)","","","",0,"5.39","1.41"],["E (1,4)","","","","",0,"6.08"],["F (7,5)","","","","","",0]]);
const HC=TBL(["Iteration","Merge","At","Updated distances (max)"],[[1,"A, B","1.00","AB-C 5.00 · AB-D 7.07 · AB-E 3.16 · AB-F 7.21"],[2,"D, F","1.41","DF-C 2.24 · DF-E 6.08 · DF-AB 7.21"],[3,"C, DF","2.24","CDF-E 6.08 · CDF-AB 7.21"],[4,"E, AB","3.16","ABE-CDF = max(7.21, 6.08) = 7.21"],[5,"ABE, CDF","7.21","one cluster"]]);
const HS=TBL(["Merge","Complete (max)","Single (min)"],[["A, B","1.00","1.00"],["D, F","1.41","1.41"],["C, DF","2.24","2.24"],["E, AB","3.16","<b>3.00</b>"],["ABE, CDF","7.21","<b>4.00</b>"]]);
const DEN=(()=>{const X={E:50,A:110,B:160,C:240,D:300,F:350},y=h=>185-h*22,l=(a,b,c,d)=>`<path d="M${a} ${b}L${c} ${d}"/>`,u=(x1,h1,x2,h2,h)=>l(x1,y(h1),x1,y(h))+l(x2,y(h2),x2,y(h))+l(x1,y(h),x2,y(h));
const ab=135,df=325,abe=(X.E+ab)/2,cdf=(X.C+df)/2;const t=(x,h,s)=>`<text x="${x}" y="${y(h)-5}" font-size="11">${s}</text>`;
return `<svg viewBox="0 0 390 215" width="100%" style="max-width:430px" direction="ltr" role="img" aria-label="Complete linkage dendrogram with leaves E A B C D F"><g fill="none" stroke="currentColor" stroke-width="1.8">${u(X.A,0,X.B,0,1)+u(X.D,0,X.F,0,1.41)+u(X.C,0,df,1.41,2.24)+u(X.E,0,ab,1,3.16)+u(abe,3.16,cdf,2.24,7.21)}<path d="M20 ${y(5)}H375" stroke="var(--accent)" stroke-dasharray="6 4"/></g><g font-family="system-ui" font-size="13" fill="currentColor">${Object.entries(X).map(([k,x])=>`<text x="${x}" y="203" text-anchor="middle">${k}</text>`).join("")}${t(140,1,"1.00")+t(330,1.41,"1.41")+t(245,2.24,"2.24")+t(54,3.16,"3.16")+t(175,7.21,"7.21")}<text x="372" y="${y(5)-5}" text-anchor="end" font-size="11">cut → 2 clusters</text></g></svg>`})();
const NB=TBL(["#","Weather","Road","Traffic","Engine problem","Accident"],[[1,"rain","bad","high","no","yes"],[2,"snow","average","normal","yes","yes"],[3,"clear","bad","light","no","no"],[4,"clear","good","light","yes","yes"],[5,"snow","good","normal","no","no"],[6,"rain","average","light","no","no"],[7,"rain","good","normal","no","no"],[8,"snow","bad","high","no","yes"],[9,"clear","good","high","yes","no"],[10,"clear","bad","high","yes","yes"]]);
const NB2=TBL(["","Accident = yes (5)","Accident = no (5)"],[["Prior","5/10","5/10"],["rain","1/5","2/5"],["good","1/5","3/5"],["normal","1/5","2/5"],["engine no","2/5","4/5"],["Product","0.5 · 0.2 · 0.2 · 0.2 · 0.4 = <b>0.0016</b>","0.5 · 0.4 · 0.6 · 0.4 · 0.8 = <b>0.0384</b>"]]);
const LN=TBL(["x","y","Line 1: 2 − 3x","e","Line 2: 3 − 2x","e"],[[1,"−1","−1","0","1","2"],[2,"−3","−4","−1","−1","2"],[3,"−5","−7","−2","−3","2"],[5,"−13","−13","0","−7","6"],["Σe²","","","<b>5</b>","","<b>48</b>"]]);
const LNC=CALC(`J1 = 5/(2·4)  = 0.625      J2 = 48/(2·4) = 6      →  Line 1
Σe   = 0 − 1 − 2 + 0 = −3
Σe·x = 0 − 2 − 6 + 0 = −8
θ0 = 2  − (α/4)(−3) = 2 + 0.75α
θ1 = −3 − (α/4)(−8) = −3 + 2α
with α = 0.01:  θ0 = 2.0075,  θ1 = −2.98`);
const HAM=TBL(["Burger","Pepper","Ginger","Chilly","Liked","Hamming to (F, T, T)"],[["A","T","T","T","False","<b>1</b>"],["B","T","F","F","True","3"],["C","F","T","T","False","<b>0</b>"],["D","F","T","F","True","<b>1</b>"],["E","T","F","F","True","3"]]);
const CM=TBL(["Truth \\ Predicted","Malignant (+)","Benign (−)"],[["Malignant (+)","TP = 8","FN = 2"],["Benign (−)","FP = 3","TN = 17"]]);
const CMC=CALC(`Accuracy  = (8 + 17)/30 = 0.833
Precision = 8/(8 + 3)   = 0.727
Recall    = 8/(8 + 2)   = 0.8`);
const TR=TBL(["GPA","Studied","Passed"],[["H","T","T"],["H","F","T"],["M","T","T"],["M","F","F"],["L","T","T"],["L","F","F"]]);
const TRC=CALC(`S = 4 T, 2 F:  H(S) = −(4/6)log2(4/6) − (2/6)log2(2/6) = 0.918

GPA:     H (2T 0F) = 0,  M (1T 1F) = 1,  L (1T 1F) = 1
         weighted = (2/6)0 + (2/6)1 + (2/6)1 = 0.667   Gain = 0.251
Studied: T (3T 0F) = 0,  F (1T 2F) = 0.918
         weighted = (3/6)0 + (3/6)0.918 = 0.459        Gain = 0.459  ← root

Studied = T → Pass
Studied = F → split on GPA:  H → Pass,  M → Fail,  L → Fail`);

const AR=[
{id:"p1",title:"خريطة الشيتات: كل سؤال محلول فين",
 idea:"الشيتات بقت 4 بترقيم جديد. Sheet 1 و Sheet 4 محلولين في صفحات المحاضرات، والصفحة دي بتحل الجديد: Sheet 2 و Sheet 3 وامتحان midterm من جامعة النيل.",
 body:`<table dir="ltr"><tr><th>Sheet</th><th>Question</th><th>Solved in</th></tr>
 <tr><td>1</td><td>Q1 5-NN, Q4 metrics</td><td>${LNK("02-knn-evaluation","Lecture 2")}</td></tr><tr><td>1</td><td>Q2 Naive Bayes</td><td>${LNK("04-naive-bayes","Lecture 4")}</td></tr><tr><td>1</td><td>Q3 decision tree</td><td>${LNK("03-decision-trees","Lecture 3")}</td></tr>
 <tr><td>2</td><td>Q1 rent (GD)</td><td>${LNK("05-linear-regression","Lecture 5")}</td></tr><tr><td>2</td><td>Q2 house prices, 3 features</td><td>p2, p3</td></tr><tr><td>2</td><td>Q3 overweight</td><td>${LNK("06-logistic-regression","Lecture 6")}</td></tr><tr><td>2</td><td>Q4 loan applicants, short answers, T/F</td><td>p4, p5, p6</td></tr>
 <tr><td>3</td><td>Q3 elbow, Q2 silhouette</td><td>p7, p8, p9</td></tr><tr><td>3</td><td>Q1 k-means, Q4 hierarchical, Q5 short</td><td>p10 to p13</td></tr>
 <tr><td>4</td><td>Q1 perceptron, Q2 backprop</td><td>${LNK("07-ann","Lecture 7")}</td></tr><tr><td>4</td><td>Q3 CNN sizes, Q4 convolution</td><td>${LNK("09-deep-learning","Lecture 9")}</td></tr>
 <tr><td>NU midterm</td><td>all questions</td><td>p14 to p17</td></tr></table>
 <p>الشيتات نازلة من غير model answer، فكل الحلول هنا من عندنا ومتراجعة بالحساب.</p>`,
 example:"لو وقتك ساعتين بس: حل p4 و p8 و p10 و p11 على ورق. دول الأنواع اللي مكنتش موجودة في المراجعة القديمة.",
 mistake:"تذاكر من فيديو قديم وتدور على \"Sheet 2 Q5\" بتاع الـ convolution. دلوقتي اسمه Sheet 4 Q4.",
 linkback:`الملخصات في ${LNK("r04-final-review","مراجعة الفاينال")}، والصفحة دي للحل بالإيد.`,
 q:{text:"أنهي حاجة لازم تتكتب قبل الأرقام في أي مسألة GD؟",opts:["القاعدة: θj −= (α/m) Σ(h − y)xj","رسم الـ sigmoid","الـ confusion matrix","قيمة K"],correct:0,why:"القانون لوحده بياخد جزء من الدرجة، وبيمنعك تنسى الضرب في xj."}},

{id:"p2",title:"Sheet 2 Q2: Multivariate GD، أول iteration",
 idea:"3 features يعني 4 أوزان. الأوزان بصفر ← كل h = 0 ← e = −y. J = 5.794، والأوزان الجديدة (0.0336، 0.1114، 0.0698، 0.29).",
 body:`${HOUSE}<p>البداية: كل θ = 0 و α = 0.01 و m = 5.</p><h3>Iteration 1</h3>${H1}${H1C}
 <p>ليه جدول؟ عشان كل وزن محتاج عمود لوحده: e مضروبة في الـ feature بتاعته. θ0 عمودها هو e نفسه لأن x0 = 1.</p>`,
 example:"زي تقسيم اللوم في مشروع جماعي: كل واحد بياخد لوم على قد شغله في الغلطة. الـ feature الكبيرة (العمر) بتاخد لوم أكبر.",
 mistake:"القسمة على 2m في الـ update. الـ 2m للـ cost بس؛ الـ update فيه α/m.",
 linkback:`نفس قاعدة ${LNK("05-linear-regression","Lecture 5")}، بس 4 أوزان بدل 2.`,
 q:{text:"في الـ iteration الأول، ليه θ0 الجديدة موجبة؟",opts:["كل الأخطاء سالبة (h أصغر من y) فالوزن بيزيد","لأن α موجبة","لأن x0 = 0","لأن الأسعار كبيرة"],correct:0,why:"Σe = −16.8، والطرح من سالب = زيادة. الموديل كان بيتوقع أقل من اللازم."}},

{id:"p3",title:"Sheet 2 Q2: تاني iteration والـ feature scaling",
 idea:"J نزلت 5.794 ← 0.5845 ← 0.5698. العمر (x3) أرقامه لحد 15 والأدوار لحد 3، فـ θ3 اتحركت أكتر بكتير. الحل: feature scaling.",
 body:`<h3>Iteration 2</h3>${H2}${H2C}<h3>مقارنة الـ costs</h3>${CALC("5.794 → 0.5845 → 0.5698   (falling: α is fine)")}
 <h3>ليه θ3 اتغيرت أكتر من θ2؟</h3><p>الـ gradient = متوسط (e × x). العمر من 2 لـ 15، والأدوار من 1 لـ 3، فـ Σe·x3 = −145 مقابل Σe·x2 = −34.9. يعني حجم الـ feature هو السبب، مش أهميتها.</p>
 <p><strong>Feature scaling</strong> بيحط كل الـ features في نفس المدى تقريباً (−1 لـ 1)، فالأوزان بتتحرك بخطوات متقاربة، وتقدر تستخدم α أكبر، والـ convergence أسرع. مش بنعمله لـ x0 = 1.</p>`,
 example:"لو بتقيس المسافة بالسنتيمتر مرة وبالكيلومتر مرة، الرقم الأكبر هيسيطر على الحسبة مع إن المسافة واحدة.",
 mistake:"تقول θ3 أكبر يبقى العمر أهم feature. من غير scaling، حجم الوزن مبيقولش الأهمية.",
 linkback:"نفس فكرة الـ normalisation قبل KNN: الـ feature الكبيرة بتسيطر.",
 q:{text:"J نزلت بسرعة ثم ببطء جداً (0.5845 ← 0.5698). تفسير معقول:",opts:["الـ features مش scaled: اتجاه العمر اتظبط بسرعة والباقي ماشي بخطوات صغيرة","α كبيرة جداً","الـ cost مش convex","وصلنا للـ minimum بالظبط"],correct:0,why:"Σe·x3 بقى −0.0144 (اتظبط)، بس باقي الـ gradients لسه مش صفر، يبقى موصلناش."}},

{id:"p4",title:"Sheet 2 Q4: Logistic regression، أول iteration",
 idea:"الأوزان بصفر ← z = 0 ← h = 0.5 للكل ← J = ln 2 = 0.6931. الأوزان الجديدة (0، 0.25، 0.3125).",
 body:`${LG}<p>البداية: كل θ = 0 و α = 0.5 و m = 4.</p>${LG1}${LG1C}<p>خطوات السلايد الأربعة: احسب h، احسب J، حدّث الأوزان، ثم احسب h و J تاني.</p>`,
 example:"موديل لسه مشافش حاجة بيقول 50/50 على أي حد، زي واحد بيرمي عملة. الـ 0.6931 هي \"درجة الجهل\" دي.",
 mistake:"استخدام log10. الـ log-loss هنا natural log (ln): ln 0.5 = −0.693. مثال السلايد استخدم ln برضه.",
 linkback:`مثال السلايد بنقطتين في ${LNK("06-logistic-regression","Lecture 6")} (p15).`,
 q:{text:"ليه θ0 متغيرتش في أول iteration؟",opts:["الأخطاء +0.5، +0.5، −0.5، −0.5 مجموعها صفر","لأن x0 = 0","لأن α صغيرة","لأن الـ bias مبيتحدثش"],correct:0,why:"الداتا متوازنة: 2 من كل class، فالأخطاء بتلغي بعض. الـ bias بيتحدث عادي في iteration 2."}},

{id:"p5",title:"Sheet 2 Q4: تاني iteration، الـ boundary والتصنيف",
 idea:"J: 0.6931 ← 0.6137 ← 0.5619، يبقى فيه تقدم. الـ boundary: −0.1356 + 0.1049x1 + 0.2531x2 = 0. العميل (3، 2) ← 0.665 ← class 1.",
 body:`<h3>Iteration 2</h3>${LG2}${LG2C}<h3>الـ boundary والعميل الجديد</h3>${LG3}
 <h3>ليه log-loss مش squared error؟</h3><p>squared error مع الـ sigmoid بيطلع <strong>non-convex</strong>: local minima كتير والـ GD ممكن يعلق. الـ log-loss <strong>convex</strong>، وكمان بيعاقب بشدة لو الموديل واثق وغلطان (h ← 0 و y = 1 يبقى الـ cost ← ∞).</p>`,
 example:"العميل (3، 2) دخله زي عميل 3 اللي سدد، بس الـ credit score أقل. فالموديل بيقول \"غالباً هيسدد\" بـ 66.5%، مش 88%.",
 mistake:"تفتكر إن الموديل بقى صح عشان J نزلت. بعد iterationين لسه بيصنّف 1 و 2 غلط (0.555 و 0.581). النزول معناه تقدم، مش وصول.",
 linkback:"نفس جدول p4، بس z بقت مختلفة لكل واحد.",
 q:{text:"بالأوزان النهائية، عميل (0، 0) يبقى class:",opts:["0، لأن z = −0.1356 < 0","1، لأن h > 0","0.5","مينفعش نحسبه"],correct:0,why:"z = θ0 لوحدها. سالبة ← h = 0.466 < 0.5."}},

{id:"p6",title:"Sheet 2: الأسئلة القصيرة",
 idea:"خمس إجابات محفوظة: معنى θ0 و θ1، دور α، أنواع الـ GD، معنى 0.7، و one-vs-all.",
 body:`<ol><li><strong>θ0 و θ1</strong>: θ0 = intercept، قيمة h لما x = 0. θ1 = slope، قد إيه h بتتغير لما x يزيد 1.</li>
 <li><strong>α</strong>: حجم الخطوة. صغيرة أوي ← بطيء. كبيرة أوي ← overshoot وممكن diverge.</li>
 <li><strong>GD</strong>: batch = كل الداتا لكل update (ثابت وبطيء). stochastic = example واحد (سريع و noisy). mini-batch = مجموعة صغيرة (الوسط، الأشهر في الـ DL).</li>
 <li><strong>hθ(x) = 0.7</strong>: احتمال y = 1 هو 70%، واحتمال y = 0 هو 30%. مع threshold 0.5 نتوقع 1.</li>
 <li><strong>One-vs-all</strong>: لكل class classifier يفصلها عن الباقي. K classes = K classifiers، ونختار أكبر hθ.</li></ol>
 <h3>True / False</h3><div class="drill" data-drill="tf2"></div>`,
 example:"One-vs-all زي لجنة: كل حكم بيسأل \"ده بتاعي ولا لأ؟\"، والأكتر ثقة بياخده.",
 mistake:"تصحيح جملة غلط بكلمة \"false\" بس. السؤال بيقول Correct each false statement، فلازم الجملة الصح.",
 linkback:"Lecture 5 للـ GD و Lecture 6 للباقي.",
 q:{text:"عندك 4 classes. One-vs-all طلّع 0.6، 0.7، 0.2، 0.4. القرار؟",opts:["Class 2 (أكبر قيمة)","Class 1 و 2 لأنهم فوق 0.5","مفيش، المجموع مش 1","Class 1 لأنه الأول"],correct:0,why:"argmax. المجموع مش لازم 1 لأن كل classifier مستقل."}},

{id:"p7",title:"Elbow method + Sheet 3 Q3",
 idea:"شغّل k-means لكذا K واحسب WCSS (مجموع مربعات بُعد كل نقطة عن centroid بتاعها). WCSS بتقل دايماً تقريباً؛ خد الـ K اللي بعدها التحسن بقى بسيط. هنا K = 3.",
 body:`<p>السلايد: <span class="qt">The goal is to identify a point beyond which adding more clusters provides relatively little improvement.</span></p>
 ${CALC("WCSS = Σ over clusters Σ over its points ‖x − μ‖²")}<p>الداتا: 2، 4، 6، 14، 16، 18، 30، 32.</p>${WC}
 <p>مثال K = 3: cluster {2، 4، 6} مركزه 4 ← 4 + 0 + 4 = 8.</p><figure class="fig">${ELB}<figcaption>من 1 لـ 2 نزل 661.5، من 2 لـ 3 نزل 216، من 3 لـ 4 نزل 6 بس. الكوع عند K = 3.</figcaption></figure>`,
 example:"زي عدد الكاشيرات في السوبر ماركت: من واحد لاتنين فرق رهيب، من 3 لـ 4 مبتحسش بالفرق، بس بتدفع مرتب زيادة.",
 mistake:"اختيار أقل WCSS. أقل قيمة هي صفر لما كل نقطة تبقى cluster لوحدها، وده ملوش معنى.",
 linkback:"بيعالج أول عيب في k-means: لازم تختار K مقدماً (Lecture 8 p9).",
 q:{text:"WCSS: 500، 200، 60، 50، 45 لـ K من 1 لـ 5. الـ K المناسب:",opts:["3","5","2","1"],correct:0,why:"بعد 3 التحسن 10 ثم 5 بس. K = 5 أقل رقم، بس ده مش المعيار."}},

{id:"p8",title:"Silhouette + Sheet 3 Q2، Clustering I",
 idea:"s(i) = (b − a)/max(a، b). a = متوسط بُعد النقطة عن باقي الـ cluster بتاعها، b = أقل متوسط بُعد عن cluster تاني. قريب من 1 ممتاز، 0 على الحدود، سالب غالباً في المكان الغلط.",
 body:`<ul><li><strong>a(i)</strong>: متوسط المسافة لباقي نقط الـ cluster بتاعها (التماسك).</li><li><strong>b(i)</strong>: أقل متوسط مسافة لنقط cluster تاني (الانفصال).</li><li>المدى من −1 لـ 1.</li></ul>
 <h3>Manhattan distance matrix</h3>${SP}<h3>Clustering I: {A، B، C} و {D، E، F}</h3>${S1}
 <p>أقرب نقطة للحدود هي <strong>C</strong>: أقل s(i) = 0.382، يعني b مش أكبر من a بكتير.</p>`,
 example:"a = قد إيه مرتاح مع شلتك، b = قد إيه بعيد عن أقرب شلة تانية. لو الشلة التانية أقرب ليك من شلتك، انت في الشلة الغلط (سالب).",
 mistake:"حساب النقطة نفسها في a. في cluster فيه 3 نقط بنقسم على 2 مش 3. أما b فبنقسم على كل نقط الـ cluster التاني.",
 linkback:"نفس Manhattan بتاعة Lecture 8: مجموع الفروق المطلقة.",
 q:{text:"a(i) = 4 و b(i) = 4. النقطة:",opts:["على الحدود بين الـ clusterين (s = 0)","في مكانها ممتاز (s = 1)","في الـ cluster الغلط (s = −1)","Outlier أكيد"],correct:0,why:"(4 − 4)/4 = 0."}},

{id:"p9",title:"Sheet 3 Q2: Clustering II والمقارنة",
 idea:"لما C راحت لـ C2، الـ silhouette بتاعها بقى −0.382، والمتوسط نزل من 0.619 لـ 0.497. يبقى Clustering I أحسن.",
 body:`<h3>Clustering II: {A، B} و {C، D، E، F}</h3>${S2}
 <p>C بقت أبعد عن الـ cluster بتاعها (5.67) من {A، B} (3.5)، فالقيمة سالبة: مكانها الصح مع A و B.</p><p>لاحظ: A و B تحسنوا (0.86 و 0.85) عشان بقوا لوحدهم، بس المتوسط الكلي هو اللي بيحكم.</p>${CALC("I: 0.619   >   II: 0.497   →   Clustering I is better")}`,
 example:"لو نقلت طالب لسكشن أصحابه مش فيه، السكشن القديم هيبقى أهدى، بس الطالب نفسه والسكشن الجديد هيتضايقوا.",
 mistake:"تحكم من نقطة أو اتنين. بنقارن بالـ average silhouette على كل النقط.",
 linkback:"نفس الـ matrix بتاعة p8، بس المجموعات اتغيرت فـ a و b اتغيروا.",
 q:{text:"عايز تختار K بالـ silhouette. تعمل إيه؟",opts:["تحسب المتوسط لكل K وتاخد الأكبر","تاخد الـ K صاحب أقل متوسط","تدور على الكوع","تاخد أكبر K"],correct:0,why:"أعلى average silhouette أحسن. الكوع بتاع الـ WCSS."}},

{id:"p10",title:"Sheet 3 Q1: K-means بـ 8 نقط",
 idea:"c1 = P1، c2 = P3. بعد iteration 2: P3 و P4 اتنقلوا. iteration 3: مفيش حد اتحرك ← converged. النتيجة {P1، P2، P3، P4} مركزها (2، 2) و {P5، P6، P7، P8} مركزها (6.25، 5.5). WSSE = 17.75.",
 body:`<h3>Iteration 1</h3>${K1}${CALC("c1 = mean(P1, P2) = (1.5, 1.5)\nc2 = mean(P3..P8) = (30/6, 27/6) = (5, 4.5)")}
 <h3>Iteration 2</h3>${K2}${CALC("c1 = mean(P1, P2, P3, P4) = (8/4, 8/4)   = (2, 2)\nc2 = mean(P5, P6, P7, P8) = (25/4, 22/4) = (6.25, 5.5)")}
 <h3>Iteration 3</h3>${K3}<p>مفيش نقطة غيرت الـ cluster ← الـ centroids مش هتتغير ← <strong>converged</strong>.</p><h3>WSSE</h3>${K4}`,
 example:"P8 (4، 4) في النص: بُعدها 2.83 و 2.70، فرق بسيط جداً. زي ساكن بين فرعين من نفس المحل.",
 mistake:"تقف بعد iteration 2 عشان \"شكلها ظبطت\". لازم iteration كمان تثبت إن مفيش نقطة اتحركت.",
 linkback:"نفس فورمة مثال Lecture 8 (185، 72).",
 q:{text:"WSSE للـ cluster الأول = 4. ليه؟",opts:["كل نقطة بُعدها 1 عن (2، 2)، و 1² × 4 = 4","لأن فيه 4 نقط دايماً","مجموع الإحداثيات","متوسط المسافات"],correct:0,why:"مجموع مربعات المسافات. لو المسافات كانت 2 كان هيبقى 16."}},

{id:"p11",title:"Sheet 3 Q4: Complete linkage",
 idea:"بندمج أصغر رقم في الـ matrix دايماً، وبنحدّث بالـ max. الترتيب: AB (1.00)، DF (1.41)، C-DF (2.24)، E-AB (3.16)، الكل (7.21).",
 body:`<h3>Euclidean distance matrix</h3>${HM}<h3>الدمج</h3>${HC}
 <figure class="fig">${DEN}<figcaption>الخط المتقطع بيقطع خطين رأسيين ← clusterين: {A، B، E} و {C، D، F}.</figcaption></figure>
 <p>مثال التحديث: d(AB، E) = max(3.00، 3.16) = 3.16.</p>`,
 example:"Complete = \"أبعد اتنين في المجموعتين لازم يكونوا قريبين\". زي ما تقول للعيلتين: مش هنتجمع غير لو أبعد بيتين قريبين من بعض.",
 mistake:"تدمج أكبر رقم عشان اسمها complete. الـ max للتحديث بس، والدمج دايماً للأصغر.",
 linkback:"مثال المحاضرة كان single linkage (min). هنا نفس الخطوات بـ max.",
 q:{text:"القطع عند ارتفاع 2.5 في الرسمة هيدي كام cluster؟",opts:["3: {A، B}، {E}، {C، D، F}","2","4","6"],correct:0,why:"اللي اندمج تحت 2.5: AB و DF و CDF. الـ E اندمجت عند 3.16 فلسه لوحدها."}},

{id:"p12",title:"Sheet 3 Q4: Single مقابل Complete",
 idea:"نفس ترتيب الدمج في الاتنين. الارتفاعات اختلفت في الآخر بس: 3.00 بدل 3.16، و 4.00 بدل 7.21.",
 body:`${HS}<ul><li><strong>الترتيب اتغير؟</strong> لأ، نفس الترتيب ونفس الـ clusterين.</li><li><strong>الارتفاعات</strong>: single أقل أو يساوي complete دايماً، لأن min ≤ max.</li><li>آخر دمج single = 4.00 لأنها المسافة C-E. في complete = 7.21 وهي A-F.</li></ul>
 <p><strong>ميزة على K-means</strong>: مش محتاج K مقدماً. من نفس الشجرة تقطع وتاخد 2 أو 3 clusters من غير ما تعيد الحساب.</p>`,
 example:"single بيقيس من أقرب باب لأقرب باب، complete من أبعد أوضة لأبعد أوضة. نفس البيتين، رقمين مختلفين.",
 mistake:"تفتكر إن الترتيب دايماً واحد. هنا طلع واحد، بس في داتا تانية ممكن يختلف.",
 linkback:"نفس الـ matrix بتاعة p11.",
 q:{text:"d(ABE، CDF) بـ single = 4.00. جت منين؟",opts:["أصغر مسافة بين المجموعتين: C-E","متوسط المسافات","A-F","أول رقم في الـ matrix"],correct:0,why:"من الـ 9 مسافات بين المجموعتين، أصغرهم C-E = 4.00 (بعدها B-C = 4.24)."}},

{id:"p13",title:"Sheet 3 Q5: الأسئلة القصيرة",
 idea:"سبع إجابات: supervised/unsupervised، intra/inter، خطوات k-means، العيوب وعلاجها، agglomerative/divisive، الـ dendrogram، و elbow/silhouette.",
 body:`<ol><li><strong>Supervised</strong> فيه labels (تصنيف spam). <strong>Unsupervised</strong> من غير labels (customer segmentation).</li>
 <li><strong>High intra-cluster similarity</strong>: نقط الـ cluster الواحد شبه بعض. <strong>Low inter-cluster similarity</strong>: الـ clusters مختلفة. محتاجين الاتنين: من غير الأولى الـ cluster خليط، ومن غير التانية الـ clusters داخلة في بعض.</li>
 <li><strong>K-means</strong>: اختار K، centroids مبدئية، assign لأقرب centroid، حدّث الـ centroid بالـ mean، كرر لحد ما يثبت.</li>
 <li><strong>العيوب وعلاجها</strong> (العلاج إضافة مننا، مش في السلايد غير الأول): K مقدماً ← elbow أو silhouette. Outliers ← نشيلهم أو نعالجهم الأول. Initialisation ← نشغّل كذا مرة ونختار أقل WCSS.</li>
 <li><strong>Agglomerative</strong> bottom-up: كل نقطة لوحدها وندمج. <strong>Divisive</strong> top-down: cluster واحد ونقسم.</li>
 <li><strong>Dendrogram</strong>: شجرة بتوضح ترتيب الدمج. ارتفاع الدمج = المسافة، والأوطى أشبه.</li>
 <li><strong>Elbow</strong>: WCSS (تماسك بس)، بنقراه بالعين. <strong>Silhouette</strong>: تماسك وانفصال، رقم من −1 لـ 1 وبناخد الأكبر.</li></ol>
 <h3>True / False</h3><div class="drill" data-drill="tf3"></div>`,
 example:"intra = جوه البيت، inter = بين البيوت. زي intranet (جوه الشركة) و internet.",
 mistake:"عكس intra و inter. عايزين similarity عالية جوه وواطية بره.",
 linkback:"ملخص p7 لـ p12 كنظري.",
 q:{text:"الـ silhouette بيزود إيه عن الـ elbow؟",opts:["بيقيس الانفصال كمان مش التماسك بس","بيشتغل من غير clustering","بيستغنى عن المسافات","بيضمن global optimum"],correct:0,why:"WCSS بتبص جوه الـ cluster بس. الـ silhouette فيه b(i): البعد عن أقرب cluster تاني."}},

{id:"p14",title:"NU Midterm Q1A: Naive Bayes",
 idea:"rain، good، normal، no: P(yes) = 0.0016 و P(no) = 0.0384 ← مفيش حادثة. مفيش أصفار، فمش محتاجين Laplace.",
 body:`<p>الأسئلة دي من امتحان midterm في جامعة النيل، تدريب كويس على Lectures 1-5.</p>${NB}${NB2}<p>0.0384 > 0.0016 ← <strong>Accident = no</strong>.</p>
 <p>السؤال بيقول <span class="qt">Apply Laplace smoothing whenever necessary</span>. هنا مفيش احتمال بصفر، فمش ضروري.</p>`,
 example:"لو الطريق كان bad: مع no فيه 1/5، مع yes 3/5. النتيجة ممكن تتقلب من feature واحدة.",
 mistake:"تعمل Laplace تلقائي عشان اتذكر. اكتب \"no zero counts, so smoothing is not needed\".",
 linkback:`نفس فورمة العربيات المسروقة في ${LNK("04-naive-bayes","Lecture 4")}.`,
 q:{text:"لو سألوا عن P(accident = no) كنسبة بعد الـ normalisation:",opts:["0.0384/(0.0384 + 0.0016) = 96%","3.84%","50%","0.0384 × 10"],correct:0,why:"الرقمين مش مجموعهم 1 لأننا شلنا P(X). القسمة على مجموعهم بترجّعهم احتمالات."}},

{id:"p15",title:"NU Midterm Q1B: أنهي خط أحسن + GD",
 idea:"Line 1: Σe² = 5 (J = 0.625). Line 2: Σe² = 48 (J = 6). Line 1 أحسن. بعد iteration: θ0 = 2 + 0.75α، θ1 = −3 + 2α.",
 body:`${LN}${LNC}<p>الامتحان <strong>مدّاش α</strong>. اكتب الناتج بدلالة α، وبعدين عوّض بقيمة تقول إنها assumption (هنا 0.01).</p>`,
 example:"\"Evidence\" في السؤال معناها رقم: احسب الـ cost للخطين وقارن، مش \"شكله أقرب\".",
 mistake:"تجمع الأخطاء من غير تربيع. ممكن موجب وسالب يلغوا بعض وخط وحش يطلع صفر.",
 linkback:`نفس الـ cost والـ update في ${LNK("05-linear-regression","Lecture 5")}.`,
 q:{text:"بعد الـ update الـ slope بقى −2.98 بدل −3. ليه قرّب من الصفر؟",opts:["الخط كان بيتوقع أقل من الحقيقي، فمحتاج يعلى","لأن α سالبة","لأن x سالبة","عشان الـ bias"],correct:0,why:"الأخطاء ≤ 0 و x موجبة ← Σe·x = −8 ← الـ slope بيزيد."}},

{id:"p16",title:"NU Midterm Q1C: 3-NN بـ Hamming",
 idea:"Hamming = عدد الـ features المختلفة. أقرب 3 لـ (F، T، T): C (0)، A (1)، D (1) ← False، False، True ← Liked = False.",
 body:`${HAM}<p>أقرب 3: C (0، False)، A (1، False)، D (1، True). Majority vote: 2 False مقابل 1 True ← <strong>مش هيعجبك (False)</strong>.</p>`,
 example:"زي لعبة \"اطلع الفرق بين الصورتين\": كل اختلاف = 1.",
 mistake:"تبص على الأقرب واحد (C) وتقف. دي 1-NN. المطلوب 3-NN مع vote، حتى لو النتيجة واحدة.",
 linkback:`KNN و Hamming في ${LNK("02-knn-evaluation","Lecture 2")}.`,
 q:{text:"لو K = 5 على نفس الداتا، النتيجة:",opts:["True (3 True مقابل 2 False)","False","تعادل","مينفعش"],correct:0,why:"كل النقط بتصوّت: B و D و E = True. مثال على إن K الكبيرة بتقلب القرار للأغلبية."}},

{id:"p17",title:"NU Midterm Q2: Metrics و Decision tree",
 idea:"Accuracy 0.833، Precision 0.727، Recall 0.8. الشجرة: root = Studied (gain 0.459)، والفرع F بيتقسم بالـ GPA.",
 body:`<h3>A) Confusion matrix</h3>${CM}${CMC}<p>الصفوف هنا الـ truth والأعمدة الـ predicted. اتأكد من الاتجاه قبل ما تحسب.</p>
 <h3>B) Decision tree</h3>${TR}${TRC}`,
 example:"قراية الشجرة: ذاكرت؟ ناجح. مذاكرتش؟ يبقى بس صاحب الـ GPA العالي هو اللي هيعدي.",
 mistake:"تقف عند الـ root. السؤال طالب complete tree، فلازم تقسم فرع Studied = F.",
 linkback:`نفس خطوات Edibility في ${LNK("03-decision-trees","Lecture 3")}.`,
 q:{text:"لو الدكتور قلب الجدول (الصفوف predicted)، 2 و 3 يبقوا:",opts:["2 = FP و 3 = FN","يفضلوا زي ما هم","الاتنين FP","الاتنين TN"],correct:0,why:"بنبدّل الـ FP والـ FN، فـ precision تبقى 0.8 و recall 0.727."}}
];

const EN=[
{id:"p1",title:"Sheet map: where each question is solved",
 idea:"There are now 4 sheets with new numbering. Sheets 1 and 4 are solved in the lecture pages. This page solves what is new: Sheet 2, Sheet 3 and a Nile University midterm.",
 body:AR[0].body.replace(/<p>[\s\S]*<\/p>/,"<p>The sheets come without a model answer, so every solution here is ours, checked by computation.</p>"),
 example:"Only two hours? Solve p4, p8, p10 and p11 on paper. Those types were missing from the older revision.",
 mistake:"Studying from an older video and looking for \"Sheet 2 Q5\" (convolution). It is now Sheet 4 Q4.",
 linkback:`Summaries are in the ${LNK("r04-final-review","final review")}; this page is for solving by hand.`,
 q:{text:"What must be written before the numbers in any GD problem?",opts:["The rule: θj −= (α/m) Σ(h − y)xj","A drawing of the sigmoid","The confusion matrix","The value of K"],correct:0,why:"The formula alone earns marks, and it stops you forgetting the xj."}},

{id:"p2",title:"Sheet 2 Q2: multivariate GD, iteration 1",
 idea:"3 features means 4 weights. All weights 0 → every h = 0 → e = −y. J = 5.794, and the new weights are (0.0336, 0.1114, 0.0698, 0.29).",
 body:`${HOUSE}<p>Start: all θ = 0, α = 0.01, m = 5.</p><h3>Iteration 1</h3>${H1}${H1C}
 <p>Why a table? Each weight needs its own column: e times its feature. The θ0 column is e itself, because x0 = 1.</p>`,
 example:"Like sharing blame in a group project: each member takes blame in proportion to their part in the error. The large feature (age) takes more.",
 mistake:"Dividing by 2m in the update. 2m belongs to the cost; the update uses α/m.",
 linkback:`The same rule as ${LNK("05-linear-regression","Lecture 5")}, with 4 weights instead of 2.`,
 q:{text:"In iteration 1, why is the new θ0 positive?",opts:["All errors are negative (h below y), so the weight rises","Because α is positive","Because x0 = 0","Because prices are large"],correct:0,why:"Σe = −16.8, and subtracting a negative increases it. The model was predicting too low."}},

{id:"p3",title:"Sheet 2 Q2: iteration 2 and feature scaling",
 idea:"J fell 5.794 → 0.5845 → 0.5698. Age (x3) goes up to 15 and floors only to 3, so θ3 moved far more. The fix: feature scaling.",
 body:`<h3>Iteration 2</h3>${H2}${H2C}<h3>Comparing the costs</h3>${CALC("5.794 → 0.5845 → 0.5698   (falling: α is fine)")}
 <h3>Why did θ3 change more than θ2?</h3><p>The gradient is the mean of e × x. Ages run from 2 to 15 and floors from 1 to 3, so Σe·x3 = −145 against Σe·x2 = −34.9. The cause is the feature's size, not its importance.</p>
 <p><strong>Feature scaling</strong> puts all features in a similar range (about −1 to 1), so the weights move in similar steps, a larger α is safe, and convergence is faster. It is not applied to x0 = 1.</p>`,
 example:"Measure one distance in centimetres and another in kilometres: the larger number dominates the sum, though the distances may be equal.",
 mistake:"Saying θ3 is largest, so age is the most important feature. Without scaling, weight size does not show importance.",
 linkback:"The same idea as normalising before KNN: the large feature dominates.",
 q:{text:"J fell quickly, then very slowly (0.5845 → 0.5698). A reasonable explanation:",opts:["Unscaled features: the age direction was fixed fast, the rest move in tiny steps","α is far too large","The cost is not convex","We are exactly at the minimum"],correct:0,why:"Σe·x3 is now −0.0144 (settled), but the other gradients are not zero, so we have not arrived."}},

{id:"p4",title:"Sheet 2 Q4: logistic regression, iteration 1",
 idea:"All weights 0 → z = 0 → h = 0.5 for everyone → J = ln 2 = 0.6931. New weights (0, 0.25, 0.3125).",
 body:`${LG}<p>Start: all θ = 0, α = 0.5, m = 4.</p>${LG1}${LG1C}<p>The slide's four steps: compute h, compute J, update the weights, then recompute h and J.</p>`,
 example:"A model that has seen nothing says 50/50 for everyone, like tossing a coin. 0.6931 is the cost of knowing nothing.",
 mistake:"Using log10. Log-loss here is the natural log: ln 0.5 = −0.693. The slide's example uses ln too.",
 linkback:`The slide's two-point example is in ${LNK("06-logistic-regression","Lecture 6")} (p15).`,
 q:{text:"Why did θ0 not change in iteration 1?",opts:["The errors +0.5, +0.5, −0.5, −0.5 sum to zero","Because x0 = 0","Because α is small","Because the bias is never updated"],correct:0,why:"The data is balanced, 2 per class, so the errors cancel. The bias does change in iteration 2."}},

{id:"p5",title:"Sheet 2 Q4: iteration 2, boundary and classification",
 idea:"J: 0.6931 → 0.6137 → 0.5619, so it is progressing. Boundary: −0.1356 + 0.1049x1 + 0.2531x2 = 0. Applicant (3, 2) → 0.665 → class 1.",
 body:`<h3>Iteration 2</h3>${LG2}${LG2C}<h3>The boundary and the new applicant</h3>${LG3}
 <h3>Why log-loss and not squared error?</h3><p>Squared error with a sigmoid is <strong>non-convex</strong>: many local minima where GD can get stuck. Log-loss is <strong>convex</strong>, and it punishes confident mistakes heavily (y = 1 with h → 0 gives cost → ∞).</p>`,
 example:"Applicant (3, 2) has the income of applicant 3, who repaid, but a lower credit score. The model says \"probably repays\" at 66.5%, not 88%.",
 mistake:"Thinking the model is now correct because J fell. After two iterations it still misclassifies applicants 1 and 2 (0.555 and 0.581). Falling means progress, not arrival.",
 linkback:"The same table as p4, but z now differs for each applicant.",
 q:{text:"With the final weights, applicant (0, 0) is class:",opts:["0, because z = −0.1356 < 0","1, because h > 0","0.5","It cannot be computed"],correct:0,why:"z is θ0 alone. Negative → h = 0.466 < 0.5."}},

{id:"p6",title:"Sheet 2: the short answers",
 idea:"Five answers to know: the meaning of θ0 and θ1, the role of α, the GD variants, what 0.7 means, and one-vs-all.",
 body:`<ol><li><strong>θ0 and θ1</strong>: θ0 is the intercept, the value of h at x = 0. θ1 is the slope, how much h changes when x rises by 1.</li>
 <li><strong>α</strong>: the step size. Too small → slow. Too large → overshoots and may diverge.</li>
 <li><strong>GD</strong>: batch = all data per update (stable, slow). Stochastic = one example (fast, noisy). Mini-batch = a small group (the middle, most common in DL).</li>
 <li><strong>hθ(x) = 0.7</strong>: the probability that y = 1 is 70%, and that y = 0 is 30%. With a 0.5 threshold, predict 1.</li>
 <li><strong>One-vs-all</strong>: one classifier per class, separating it from the rest. K classes = K classifiers; pick the largest hθ.</li></ol>
 <h3>True / False</h3><div class="drill" data-drill="tf2"></div>`,
 example:"One-vs-all is like a panel: each judge asks \"is this mine or not?\", and the most confident one takes it.",
 mistake:"Answering a false statement with just \"false\". The question says correct each false statement, so write the right version.",
 linkback:"Lecture 5 for GD, Lecture 6 for the rest.",
 q:{text:"4 classes. One-vs-all gives 0.6, 0.7, 0.2, 0.4. The decision?",opts:["Class 2 (largest value)","Classes 1 and 2, both above 0.5","None, the sum is not 1","Class 1, it came first"],correct:0,why:"argmax. The sum need not be 1, because each classifier is independent."}},

{id:"p7",title:"The elbow method + Sheet 3 Q3",
 idea:"Run k-means for several K and compute WCSS (sum of squared distances from each point to its centroid). WCSS generally falls; choose the K after which the improvement becomes small. Here K = 3.",
 body:`<p>The slide: <span class="qt">The goal is to identify a point beyond which adding more clusters provides relatively little improvement.</span></p>
 ${CALC("WCSS = Σ over clusters Σ over its points ‖x − μ‖²")}<p>The data: 2, 4, 6, 14, 16, 18, 30, 32.</p>${WC}
 <p>For K = 3: cluster {2, 4, 6} has centre 4 → 4 + 0 + 4 = 8.</p><figure class="fig">${ELB}<figcaption>1 to 2 drops 661.5, 2 to 3 drops 216, 3 to 4 drops only 6. The elbow is at K = 3.</figcaption></figure>`,
 example:"Like cashiers in a supermarket: going from one to two is a huge difference, from three to four you barely notice, but you pay another salary.",
 mistake:"Choosing the lowest WCSS. The lowest is zero, when every point is its own cluster, which is useless.",
 linkback:"It addresses the first k-means weakness: K must be chosen in advance (Lecture 8 p9).",
 q:{text:"WCSS is 500, 200, 60, 50, 45 for K = 1 to 5. A suitable K:",opts:["3","5","2","1"],correct:0,why:"After 3 the improvement is only 10, then 5. K = 5 is the lowest number, but that is not the criterion."}},

{id:"p8",title:"Silhouette + Sheet 3 Q2, Clustering I",
 idea:"s(i) = (b − a)/max(a, b). a = mean distance to the rest of its own cluster, b = lowest mean distance to another cluster. Near 1 is excellent, 0 is on the boundary, negative is probably the wrong cluster.",
 body:`<ul><li><strong>a(i)</strong>: mean distance to the other points of its own cluster (compactness).</li><li><strong>b(i)</strong>: lowest mean distance to the points of another cluster (separation).</li><li>Range: −1 to 1.</li></ul>
 <h3>Manhattan distance matrix</h3>${SP}<h3>Clustering I: {A, B, C} and {D, E, F}</h3>${S1}
 <p>The point nearest the boundary is <strong>C</strong>: the smallest s(i) = 0.382, because b is not much larger than a.</p>`,
 example:"a = how comfortable you are with your own group, b = how far the nearest other group is. If the other group is closer than your own, you are in the wrong group (negative).",
 mistake:"Counting the point itself in a. In a cluster of 3 points, divide by 2, not 3. For b, divide by all the points of the other cluster.",
 linkback:"The same Manhattan distance as Lecture 8: the sum of absolute differences.",
 q:{text:"a(i) = 4 and b(i) = 4. The point is:",opts:["On the boundary between two clusters (s = 0)","Perfectly placed (s = 1)","In the wrong cluster (s = −1)","Certainly an outlier"],correct:0,why:"(4 − 4)/4 = 0."}},

{id:"p9",title:"Sheet 3 Q2: Clustering II and the comparison",
 idea:"Moving C to cluster C2 makes its silhouette −0.382, and the average falls from 0.619 to 0.497. Clustering I is better.",
 body:`<h3>Clustering II: {A, B} and {C, D, E, F}</h3>${S2}
 <p>C is now farther from its own cluster (5.67) than from {A, B} (3.5), so it is negative: it belongs with A and B.</p><p>Note that A and B improved (0.86 and 0.85) because they are alone, but the overall average decides.</p>${CALC("I: 0.619   >   II: 0.497   →   Clustering I is better")}`,
 example:"Move a student to a section without their friends: the old section gets quieter, but the student and the new section are worse off.",
 mistake:"Judging from one or two points. Compare the average silhouette over all points.",
 linkback:"The same matrix as p8, but the groups changed, so a and b changed.",
 q:{text:"You want to choose K using the silhouette. You:",opts:["Compute the average for each K and take the largest","Take the K with the lowest average","Look for the elbow","Take the largest K"],correct:0,why:"A higher average silhouette is better. The elbow belongs to WCSS."}},

{id:"p10",title:"Sheet 3 Q1: k-means with 8 points",
 idea:"c1 = P1, c2 = P3. In iteration 2, P3 and P4 move. In iteration 3 nothing moves → converged. Result: {P1, P2, P3, P4} at (2, 2) and {P5, P6, P7, P8} at (6.25, 5.5). WSSE = 17.75.",
 body:`<h3>Iteration 1</h3>${K1}${CALC("c1 = mean(P1, P2) = (1.5, 1.5)\nc2 = mean(P3..P8) = (30/6, 27/6) = (5, 4.5)")}
 <h3>Iteration 2</h3>${K2}${CALC("c1 = mean(P1, P2, P3, P4) = (8/4, 8/4)   = (2, 2)\nc2 = mean(P5, P6, P7, P8) = (25/4, 22/4) = (6.25, 5.5)")}
 <h3>Iteration 3</h3>${K3}<p>No point changed cluster → the centroids will not change → <strong>converged</strong>.</p><h3>WSSE</h3>${K4}`,
 example:"P8 (4, 4) is in the middle: distances 2.83 and 2.70, a tiny difference. Like someone living between two branches of the same shop.",
 mistake:"Stopping after iteration 2 because it looks right. You need one more iteration showing that no point moved.",
 linkback:"The same layout as Lecture 8's (185, 72) example.",
 q:{text:"The first cluster's WSSE is 4. Why?",opts:["Each point is at distance 1 from (2, 2), and 1² × 4 = 4","Because there are always 4 points","It is the sum of the coordinates","It is the mean distance"],correct:0,why:"The sum of squared distances. If the distances were 2, it would be 16."}},

{id:"p11",title:"Sheet 3 Q4: complete linkage",
 idea:"Always merge the smallest number in the matrix, and update with max. Order: AB (1.00), DF (1.41), C-DF (2.24), E-AB (3.16), all (7.21).",
 body:`<h3>Euclidean distance matrix</h3>${HM}<h3>The merges</h3>${HC}
 <figure class="fig">${DEN}<figcaption>The dashed line crosses two vertical lines → two clusters: {A, B, E} and {C, D, F}.</figcaption></figure>
 <p>An update example: d(AB, E) = max(3.00, 3.16) = 3.16.</p>`,
 example:"Complete means \"even the two farthest members must be close\". Like two families agreeing to meet only if their two farthest houses are near each other.",
 mistake:"Merging the largest number because it is called complete. Max is only for updating; always merge the smallest.",
 linkback:"The lecture's example used single linkage (min). These are the same steps with max.",
 q:{text:"Cutting this dendrogram at height 2.5 gives how many clusters?",opts:["3: {A, B}, {E}, {C, D, F}","2","4","6"],correct:0,why:"Merged below 2.5: AB, DF, CDF. E merged at 3.16, so it is still alone."}},

{id:"p12",title:"Sheet 3 Q4: single against complete",
 idea:"The merge order is the same. Only the last heights differ: 3.00 instead of 3.16, and 4.00 instead of 7.21.",
 body:`${HS}<ul><li><strong>Did the order change?</strong> No. Same order, same two clusters.</li><li><strong>Heights</strong>: here single is never above complete at any merge, because min ≤ max.</li><li>The last single merge is 4.00, the distance C-E. In complete it is 7.21, the distance A-F.</li></ul>
 <p><strong>An advantage over k-means</strong>: no K in advance. From one tree you can cut to get 2 or 3 clusters without recomputing.</p>`,
 example:"Single measures nearest door to nearest door; complete measures farthest room to farthest room. Same two houses, two numbers.",
 mistake:"Thinking the order is always the same. It is here, but with other data it can differ.",
 linkback:"The same matrix as p11.",
 q:{text:"d(ABE, CDF) with single linkage = 4.00. Where does it come from?",opts:["The smallest distance between the two groups: C-E","The mean of the distances","A-F","The first number in the matrix"],correct:0,why:"Of the 9 distances between the groups, the smallest is C-E = 4.00 (then B-C = 4.24)."}},

{id:"p13",title:"Sheet 3 Q5: the short answers",
 idea:"Seven answers: supervised/unsupervised, intra/inter, the k-means steps, weaknesses and fixes, agglomerative/divisive, the dendrogram, and elbow/silhouette.",
 body:`<ol><li><strong>Supervised</strong> has labels (spam classification). <strong>Unsupervised</strong> has none (customer segmentation).</li>
 <li><strong>High intra-cluster similarity</strong>: points in one cluster are alike. <strong>Low inter-cluster similarity</strong>: clusters differ. You need both: without the first a cluster is a mixture, without the second the clusters overlap.</li>
 <li><strong>K-means</strong>: choose K, set initial centroids, assign each point to the nearest, move each centroid to the mean, repeat until stable.</li>
 <li><strong>Weaknesses and fixes</strong> (apart from the first, the fixes are our addition, not from the slides): K in advance → elbow or silhouette. Outliers → remove or treat them first. Initialisation → run several times and keep the lowest WCSS.</li>
 <li><strong>Agglomerative</strong> is bottom-up: every point alone, then merge. <strong>Divisive</strong> is top-down: one cluster, then split.</li>
 <li><strong>Dendrogram</strong>: a tree of the merges. The height of a merge is its distance; lower means more similar.</li>
 <li><strong>Elbow</strong>: uses WCSS (compactness only) and is read by eye. <strong>Silhouette</strong>: compactness and separation, a number from −1 to 1; take the largest.</li></ol>
 <h3>True / False</h3><div class="drill" data-drill="tf3"></div>`,
 example:"Intra = inside the house, inter = between houses. Like intranet (inside the company) and internet.",
 mistake:"Swapping intra and inter. You want high similarity inside and low similarity between.",
 linkback:"A theory summary of p7 to p12.",
 q:{text:"What does the silhouette add to the elbow method?",opts:["It also measures separation, not only compactness","It works without clustering","It needs no distances","It guarantees a global optimum"],correct:0,why:"WCSS only looks inside clusters. The silhouette has b(i), the distance to the nearest other cluster."}},

{id:"p14",title:"NU midterm Q1A: Naive Bayes",
 idea:"rain, good, normal, no: yes scores 0.0016 and no scores 0.0384 → no accident. There are no zeros, so Laplace is not needed.",
 body:`<p>These questions come from a Nile University midterm: good practice for Lectures 1-5.</p>${NB}${NB2}<p>0.0384 > 0.0016 → <strong>Accident = no</strong>.</p>
 <p>The question says <span class="qt">Apply Laplace smoothing whenever necessary</span>. No likelihood is zero here, so it is not necessary.</p>`,
 example:"If the road were bad, no would have 1/5 and yes 3/5. A single feature can move the result a lot.",
 mistake:"Applying Laplace automatically because it was mentioned. Write \"no zero counts, so smoothing is not needed\".",
 linkback:`The same layout as the stolen cars in ${LNK("04-naive-bayes","Lecture 4")}.`,
 q:{text:"If asked for P(accident = no) as a percentage after normalising:",opts:["0.0384/(0.0384 + 0.0016) = 96%","3.84%","50%","0.0384 × 10"],correct:0,why:"The two scores do not sum to 1 because we dropped P(X). Dividing by their sum turns them back into probabilities."}},

{id:"p15",title:"NU midterm Q1B: which line is better + GD",
 idea:"Line 1: Σe² = 5 (J = 0.625). Line 2: Σe² = 48 (J = 6). Line 1 is better. After one iteration: θ0 = 2 + 0.75α, θ1 = −3 + 2α.",
 body:`${LN}${LNC}<p>The exam <strong>does not give α</strong>. Write the answer in terms of α, then substitute a value and say it is your assumption (0.01 here).</p>`,
 example:"\"Evidence\" in the question means a number: compute the cost of both lines and compare, not \"it looks closer\".",
 mistake:"Adding the errors without squaring. Positive and negative can cancel, and a bad line can score zero.",
 linkback:`The same cost and update as ${LNK("05-linear-regression","Lecture 5")}.`,
 q:{text:"After the update the slope is −2.98 instead of −3. Why did it move towards zero?",opts:["The line predicted too low, so it must rise","Because α is negative","Because x is negative","Because of the bias"],correct:0,why:"Errors are ≤ 0 and x is positive → Σe·x = −8 → the slope increases."}},

{id:"p16",title:"NU midterm Q1C: 3-NN with Hamming",
 idea:"Hamming = the number of features that differ. The nearest 3 to (F, T, T): C (0), A (1), D (1) → False, False, True → Liked = False.",
 body:`${HAM}<p>Nearest 3: C (0, False), A (1, False), D (1, True). Majority vote: 2 False against 1 True → <strong>not liked (False)</strong>.</p>`,
 example:"Like \"spot the difference\" between two pictures: each difference counts 1.",
 mistake:"Looking at the single nearest (C) and stopping. That is 1-NN. The question asks for 3-NN with a vote, even if the result is the same.",
 linkback:`KNN and Hamming in ${LNK("02-knn-evaluation","Lecture 2")}.`,
 q:{text:"With K = 5 on the same data, the result is:",opts:["True (3 True against 2 False)","False","A tie","Not possible"],correct:0,why:"Every point votes: B, D and E are True. An example of a large K falling back to the majority class."}},

{id:"p17",title:"NU midterm Q2: metrics and a decision tree",
 idea:"Accuracy 0.833, precision 0.727, recall 0.8. The tree: root = Studied (gain 0.459), and its F branch splits on GPA.",
 body:`<h3>A) Confusion matrix</h3>${CM}${CMC}<p>Rows are the truth and columns the prediction here. Check the direction before computing.</p>
 <h3>B) Decision tree</h3>${TR}${TRC}`,
 example:"Reading the tree: studied? Pass. Did not study? Then only the high-GPA student gets through.",
 mistake:"Stopping at the root. The question asks for the complete tree, so split the Studied = F branch.",
 linkback:`The same steps as Edibility in ${LNK("03-decision-trees","Lecture 3")}.`,
 q:{text:"If the table were flipped (rows = predicted), 2 and 3 become:",opts:["2 = FP and 3 = FN","The same as before","Both FP","Both TN"],correct:0,why:"FP and FN swap, so precision becomes 0.8 and recall 0.727."}}
];

const TFC=[{v:"T",label:"True"},{v:"F",label:"False"}];
const LECTURE={
key:"machine-learning/r07",
kind:"review",
title:"Machine Learning - Solved Sheets",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:7,
math:false,
meta:{
 ar:{title:"حل الشيتات · Machine Learning",sub:"Sheet 2 و Sheet 3 و NU midterm · كل خطوة بالأرقام · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'الأسئلة من <span class="en">Sheet 2</span> و <span class="en">Sheet 3</span> و <span class="en">NU Midterm 2026</span>. الحلول من عندنا، لأن الشيتات نازلة من غير إجابات.'},
 en:{title:"Machine Learning · Solved Sheets",sub:"Sheet 2, Sheet 3 and the NU midterm · every step with numbers · study guide",
     foot:'Questions from Sheet 2, Sheet 3 and the NU Midterm 2026. The solutions are ours, because the sheets come without answers.'}
},
parts:{ar:AR,en:EN},
drills:{
tf2:{choices:TFC,
 ar:[{t:"الـ slope الموجب لـ J(θ) بيخلي θ تقل",a:"T",why:"θ − α × موجب."},{t:"output الـ logistic regression أي رقم حقيقي",a:"F",why:"الصح: بين 0 و 1 (sigmoid)."},{t:"الـ feature scaling بيتعمل لـ x0 = 1 كمان",a:"F",why:"الصح: x0 ثابتة ومش بنعملها scaling."},{t:"لو J زادت من iteration للتاني، نقلل α",a:"T",why:"Overshoot."},{t:"squared error مع الـ sigmoid بيدي cost convex",a:"F",why:"الصح: non-convex؛ عشان كده log-loss."},{t:"بنتوقع y = 1 لما θᵀx ≥ 0",a:"T",why:"h ≥ 0.5."}],
 en:[{t:"A positive slope of J(θ) makes θ decrease",a:"T",why:"θ − α × positive."},{t:"The output of logistic regression can be any real number",a:"F",why:"Correct: between 0 and 1 (sigmoid)."},{t:"Feature scaling should also be applied to x0 = 1",a:"F",why:"Correct: x0 is constant and is not scaled."},{t:"If J increases from one iteration to the next, decrease α",a:"T",why:"Overshoot."},{t:"Squared error with the sigmoid gives a convex cost",a:"F",why:"Correct: non-convex, which is why we use log-loss."},{t:"Predict y = 1 when θᵀx ≥ 0",a:"T",why:"h ≥ 0.5."}]},
tf3:{choices:TFC,
 ar:[{t:"K-means دايماً بيلاقي الـ global minimum للـ WCSS",a:"F",why:"الصح: ممكن يقف عند local minimum حسب الـ initialisation."},{t:"Squared Euclidean بيدي وزن أكبر للـ outliers",a:"T",why:"التربيع بيكبّر المسافات الكبيرة."},{t:"Hierarchical محتاج عدد الـ clusters قبل ما يشتغل",a:"F",why:"الصح: مش محتاج؛ بنقطع الـ dendrogram بعدين."},{t:"Silhouette قريب من 0 = النقطة قرب الحدود",a:"T",why:"a ≈ b."},{t:"كل ما K يزيد، الـ WCSS غالباً بتقل",a:"T",why:"النقط أقرب لـ centroids أكتر."},{t:"Single linkage = أكبر مسافة بين نقط الـ clusterين",a:"F",why:"الصح: أصغر مسافة. الأكبر هي complete."}],
 en:[{t:"K-means always finds the global minimum of the WCSS",a:"F",why:"Correct: it can stop at a local minimum, depending on initialisation."},{t:"Squared Euclidean gives more weight to outliers",a:"T",why:"Squaring enlarges large distances."},{t:"Hierarchical clustering needs the number of clusters before it runs",a:"F",why:"Correct: it does not; you cut the dendrogram afterwards."},{t:"A silhouette near 0 means the point is near the boundary",a:"T",why:"a ≈ b."},{t:"As K increases, the WCSS generally decreases",a:"T",why:"Points are closer to more centroids."},{t:"Single linkage uses the largest distance between two clusters' points",a:"F",why:"Correct: the smallest. The largest is complete linkage."}]}
},
final:{
ar:[
 {text:"كل الأوزان = 0 في logistic regression. J في البداية:",opts:["0.693","0","1","0.5"],correct:0,part:"p4",why:"−ln 0.5، مهما كانت الـ labels."},
 {text:"كل الأوزان = 0 في linear regression. الخطأ لكل نقطة:",opts:["−y","0","y²","0.5 − y"],correct:0,part:"p2",why:"h = 0 ← e = 0 − y."},
 {text:"feature بين 0 و 1000 و feature بين 0 و 1. أول خطوة GD:",opts:["وزن الأولى هيتحرك أكتر بكتير","وزن التانية هيتحرك أكتر","الاتنين زي بعض","α بتتغير لوحدها"],correct:0,part:"p3",why:"الـ gradient مضروب في x."},
 {text:"boundary: −0.1356 + 0.1049x1 + 0.2531x2 = 0. أنهي feature مؤثرة أكتر على z لكل وحدة؟",opts:["x2","x1","زي بعض","الـ bias"],correct:0,part:"p5",why:"0.2531 > 0.1049."},
 {text:"WCSS لـ cluster {10، 14}:",opts:["8","4","16","12"],correct:0,part:"p7",why:"المركز 12 ← 4 + 4."},
 {text:"WCSS = 0 معناه:",opts:["كل نقطة هي الـ centroid بتاعها","أحسن K","الـ clusters منفصلة","خطأ في الحساب"],correct:0,part:"p7",why:"مثلاً K = عدد النقط، وده ملوش فايدة."},
 {text:"a = 2 و b = 8. s =",opts:["0.75","0.25","−0.75","6"],correct:0,part:"p8",why:"6/8."},
 {text:"a = 6 و b = 3. s =",opts:["−0.5","0.5","−3","−1"],correct:0,part:"p9",why:"(3 − 6)/6. القسمة على الأكبر."},
 {text:"في k-means، متى نقول converged؟",opts:["iteration كاملة من غير ما نقطة تغير cluster","بعد 2 iterations","لما WSSE = 0","لما الـ clusters تتساوى في العدد"],correct:0,part:"p10",why:"الـ assignments ثابتة ← الـ centroids ثابتة."},
 {text:"complete linkage: d(X، P) = 2 و d(X، Q) = 9. بعد دمج P و Q:",opts:["9","2","5.5","11"],correct:0,part:"p11",why:"max."},
 {text:"أنهي ارتفاع مستحيل يكون أكبر في single من complete لنفس الدمج؟",opts:["كلهم، لأن min ≤ max","أول دمج بس","آخر دمج بس","مفيش قاعدة"],correct:0,part:"p12",why:"لنفس المجموعتين، أصغر مسافة ≤ أكبر مسافة."},
 {text:"Hamming بين (T، F، T، T) و (T، T، F، T):",opts:["2","1","3","4"],correct:0,part:"p16",why:"مختلفين في التاني والتالت."},
 {text:"TP = 8، FP = 3، FN = 2. F1 تقريباً:",opts:["0.762","0.727","0.8","0.833"],correct:0,part:"p17",why:"2 × 0.727 × 0.8 / 1.527 = 0.762."}],
en:[
 {text:"All weights are 0 in logistic regression. J at the start:",opts:["0.693","0","1","0.5"],correct:0,part:"p4",why:"−ln 0.5, whatever the labels."},
 {text:"All weights are 0 in linear regression. The error at each point:",opts:["−y","0","y²","0.5 − y"],correct:0,part:"p2",why:"h = 0 → e = 0 − y."},
 {text:"One feature runs 0 to 1000, another 0 to 1. In the first GD step:",opts:["The first weight moves far more","The second weight moves more","Both move the same","α adapts by itself"],correct:0,part:"p3",why:"The gradient is multiplied by x."},
 {text:"Boundary: −0.1356 + 0.1049x1 + 0.2531x2 = 0. Which feature moves z more per unit?",opts:["x2","x1","The same","The bias"],correct:0,part:"p5",why:"0.2531 > 0.1049."},
 {text:"WCSS of the cluster {10, 14}:",opts:["8","4","16","12"],correct:0,part:"p7",why:"Centre 12 → 4 + 4."},
 {text:"WCSS = 0 means:",opts:["Every point sits on its own centroid","The best K","Well-separated clusters","A calculation error"],correct:0,part:"p7",why:"For example K = number of points, which is useless."},
 {text:"a = 2 and b = 8. s =",opts:["0.75","0.25","−0.75","6"],correct:0,part:"p8",why:"6/8."},
 {text:"a = 6 and b = 3. s =",opts:["−0.5","0.5","−3","−1"],correct:0,part:"p9",why:"(3 − 6)/6. Divide by the larger one."},
 {text:"When has k-means converged?",opts:["A full iteration in which no point changes cluster","After 2 iterations","When WSSE = 0","When the clusters have equal sizes"],correct:0,part:"p10",why:"Fixed assignments → fixed centroids."},
 {text:"Complete linkage: d(X, P) = 2 and d(X, Q) = 9. After merging P and Q:",opts:["9","2","5.5","11"],correct:0,part:"p11",why:"max."},
 {text:"For the same pair of groups, when can the single height exceed the complete one?",opts:["Never, because min ≤ max","At the first merge","At the last merge","There is no rule"],correct:0,part:"p12",why:"The smallest distance is at most the largest."},
 {text:"Hamming between (T, F, T, T) and (T, T, F, T):",opts:["2","1","3","4"],correct:0,part:"p16",why:"They differ in the second and third."},
 {text:"TP = 8, FP = 3, FN = 2. F1 is about:",opts:["0.762","0.727","0.8","0.833"],correct:0,part:"p17",why:"2 × 0.727 × 0.8 / 1.527 = 0.762."}]
},
keyPoints:{
ar:["GD بالإيد: جدول فيه h ثم e ثم e·xj لكل وزن، ثم θj −= (α/m) Σ.","Logistic بأوزان صفر: h = 0.5 و J = 0.693. استخدم ln.","feature كبيرة ← gradient كبير ← scaling.","Elbow: WCSS = Σ مربعات البعد عن الـ centroid. خد الكوع مش أقل رقم.","Silhouette: (b − a)/max(a، b). a من غير النقطة نفسها. أعلى متوسط أحسن.","K-means: iteration زيادة لإثبات الـ convergence.","Linkage: ادمج الأصغر دايماً. single بيحدّث min و complete max.","لو α مش موجودة في السؤال: بدلالة α، ثم assumption."],
en:["GD by hand: a table with h, then e, then e·xj for each weight, then θj −= (α/m) Σ.","Logistic with zero weights: h = 0.5 and J = 0.693. Use ln.","Large feature → large gradient → scale it.","Elbow: WCSS = Σ squared distances to the centroid. Take the elbow, not the lowest number.","Silhouette: (b − a)/max(a, b). a excludes the point itself. The highest average wins.","K-means: one extra iteration proves convergence.","Linkage: always merge the smallest. Single updates with min, complete with max.","If α is missing from the question: answer in terms of α, then state an assumption."]
},
glossary:[["WCSS / WSSE","مجموع مربعات بُعد كل نقطة عن الـ centroid بتاعها","Sum of squared distances from each point to its centroid"],["Elbow method","اختيار K عند النقطة اللي بعدها التحسن بسيط","Choosing K where further clusters bring little improvement"],["Silhouette score","مقياس من −1 لـ 1 للتماسك والانفصال","A −1 to 1 score of compactness and separation"],["Intra-cluster","جوه نفس الـ cluster","Inside one cluster"],["Inter-cluster","بين clusters مختلفة","Between different clusters"]],
tables:[]
};
