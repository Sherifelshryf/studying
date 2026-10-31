/* Machine Learning · Lecture 3 · Decision Tree & Random Forest (Fall 2025)
   Source: "Lecture 3/Lec 3 - Decision trees.pdf" (39 slides) + Sheet 1 (Q3) + Midterm Revision (Q3). */

/* ---------- small SVG tree helper ---------- */
const TREE=(w,h,nodes,edges,aria)=>{
 const box=n=>{const tw=n[2].length*7.2+18;return {x:n[0]-tw/2,y:n[1]-13,w:tw,h:26};};
 const e=edges.map(([a,b,l])=>{const A=nodes[a],B=nodes[b];const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
  return `<line x1="${A[0]}" y1="${A[1]+13}" x2="${B[0]}" y2="${B[1]-13}" stroke="currentColor" stroke-width="1.3"/>`+
   (l?`<text x="${mx+(B[0]<A[0]?-6:B[0]>A[0]?6:4)}" y="${my}" text-anchor="${B[0]<A[0]?"end":"start"}" font-size="11.5" fill="var(--muted,currentColor)">${l}</text>`:"");}).join("");
 const n=nodes.map(nd=>{const b=box(nd);const leaf=nd[3]==="l";
  return `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${leaf?13:4}" fill="${leaf?"var(--accent-soft)":"none"}" stroke="currentColor" stroke-width="${leaf?1:1.6}"/>`+
   `<text x="${nd[0]}" y="${nd[1]+4.5}" text-anchor="middle" font-weight="${leaf?400:600}">${nd[2]}</text>`;}).join("");
 return `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w+40}px" direction="ltr" role="img" aria-label="${aria}"><g font-family="system-ui" font-size="13" fill="currentColor">${e}${n}</g></svg>`;
};
const SVG_APP=TREE(360,170,[[180,20,"Occupation"],[80,85,"Pokemon Go","l"],[270,85,"Gender"],[200,150,"WhatsApp","l"],[320,150,"Snapchat","l"]],
 [[0,1,"Study"],[0,2,"Work"],[2,3,"F"],[2,4,"M"]],"Occupation then Gender tree");
const SVG_CREDIT=TREE(420,230,[[150,20,"Home Owner?"],[50,85,"Good","l"],[260,85,"Marital Status?"],[370,150,"Good","l"],[170,150,"Annual Income?"],[90,215,"Good","l"],[260,215,"Bad","l"]],
 [[0,1,"Yes"],[0,2,"No"],[2,4,"Single, divorced"],[2,3,"Married"],[4,5,"< 80K"],[4,6,">= 80K"]],"Credit rating decision tree");
const SVG_TENNIS=TREE(440,170,[[220,20,"Outlook"],[70,85,"Humidity"],[220,85,"Yes","l"],[370,85,"Wind"],[30,150,"No","l"],[115,150,"Yes","l"],[325,150,"No","l"],[415,150,"Yes","l"]],
 [[0,1,"Sunny"],[0,2,""],[0,3,"Rain"],[1,4,"High"],[1,5,"Normal"],[3,6,"Strong"],[3,7,"Weak"]],"Final play tennis tree");
const SVG_EDIBLE=TREE(380,170,[[190,20,"Color"],[60,85,"Yes","l"],[190,85,"Flavor"],[320,85,"No","l"],[130,150,"Yes","l"],[250,150,"No","l"]],
 [[0,1,"Red"],[0,2,""],[0,3,"Blue"],[2,4,"Grape"],[2,5,"Cherry"]],"Edibility tree");

const T_APP=`<table dir="ltr"><tr><th>Gender</th><th>Occupation</th><th>App</th></tr>
<tr><td>F</td><td>Study</td><td>Pokemon Go</td></tr><tr><td>F</td><td>Work</td><td>WhatsApp</td></tr>
<tr><td>M</td><td>Work</td><td>Snapchat</td></tr><tr><td>F</td><td>Work</td><td>WhatsApp</td></tr>
<tr><td>M</td><td>Study</td><td>Pokemon Go</td></tr><tr><td>M</td><td>Study</td><td>Pokemon Go</td></tr></table>`;
const T_XY=`<table dir="ltr"><tr><th>X</th><th>Y</th></tr><tr><td>AI</td><td>Yes</td></tr><tr><td>Math</td><td>No</td></tr><tr><td>CS</td><td>Yes</td></tr><tr><td>AI</td><td>No</td></tr><tr><td>AI</td><td>No</td></tr><tr><td>CS</td><td>Yes</td></tr><tr><td>AI</td><td>Yes</td></tr><tr><td>Math</td><td>No</td></tr></table>`;
const TEN=[["S","H","H","W","−"],["S","H","H","S","−"],["O","H","H","W","+"],["R","M","H","W","+"],["R","C","N","W","+"],["R","C","N","S","−"],["O","C","N","S","+"],["S","M","H","W","−"],["S","C","N","W","+"],["R","M","N","W","+"],["S","M","N","S","+"],["O","M","H","S","+"],["O","H","N","W","+"],["R","M","H","S","−"]];
const T_TEN=`<table dir="ltr" class="compact"><tr><th>#</th><th>Outlook</th><th>Temp</th><th>Humidity</th><th>Wind</th><th>Play?</th></tr>`+
 TEN.map((r,i)=>`<tr><td>${i+1}</td>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")+`</table>
<p><small>O: S = Sunny, O = Overcast, R = Rain · T: H = Hot, M = Mild, C = Cool · H: H = High, N = Normal · W: S = Strong, W = Weak</small></p>`;
const T_OUT=`<table dir="ltr"><tr><th>Outlook</th><th>Rows</th><th>+ / −</th><th>Entropy</th></tr>
<tr><td>Sunny</td><td>1, 2, 8, 9, 11</td><td>2+, 3−</td><td>0.971</td></tr>
<tr><td>Overcast</td><td>3, 7, 12, 13</td><td>4+, 0−</td><td>0</td></tr>
<tr><td>Rain</td><td>4, 5, 6, 10, 14</td><td>3+, 2−</td><td>0.971</td></tr></table>`;
const T_GAINS=`<table dir="ltr"><tr><th>Attribute</th><th>Values (+/−)</th><th>Expected entropy</th><th>Gain</th></tr>
<tr><td><strong>Outlook</strong></td><td>S 2/3 · O 4/0 · R 3/2</td><td>0.694</td><td><strong>0.246</strong></td></tr>
<tr><td>Humidity</td><td>High 3/4 · Normal 6/1</td><td>0.7885</td><td>0.151</td></tr>
<tr><td>Wind</td><td>Weak 6/2 · Strong 3/3</td><td>0.892</td><td>0.048</td></tr>
<tr><td>Temperature</td><td>Hot 2/2 · Mild 4/2 · Cool 3/1</td><td>0.911</td><td>0.029</td></tr></table>`;
const T_SUNNY=`<table dir="ltr"><tr><th>Attribute (Sunny rows)</th><th>Split</th><th>Gain</th></tr>
<tr><td><strong>Humidity</strong></td><td>High 0+/3− · Normal 2+/0−</td><td>.97 − (3/5)·0 − (2/5)·0 = <strong>.97</strong></td></tr>
<tr><td>Temperature</td><td>Hot 0/2 · Mild 1/1 · Cool 1/0</td><td>.97 − 0 − (2/5)·1 = .57</td></tr>
<tr><td>Wind</td><td>Weak 1/2 · Strong 1/1</td><td>.97 − (2/5)·1 − (3/5)·.92 = .02</td></tr></table>`;
const T_ED=`<table dir="ltr"><tr><th>Color</th><th>Flavor</th><th>Edible</th></tr>
<tr><td>Red</td><td>Grape</td><td>Yes</td></tr><tr><td>Red</td><td>Cherry</td><td>Yes</td></tr>
<tr><td>Green</td><td>Grape</td><td>Yes</td></tr><tr><td>Green</td><td>Cherry</td><td>No</td></tr>
<tr><td>Blue</td><td>Grape</td><td>No</td></tr><tr><td>Blue</td><td>Cherry</td><td>No</td></tr></table>`;
const T_BB=`<table dir="ltr"><tr><th></th><th>Bagging</th><th>Boosting</th></tr>
<tr><td>Order</td><td>parallel, independent</td><td>sequential</td></tr>
<tr><td>Data</td><td>random subsets, sampling with replacement</td><td>each model focuses on the errors of the one before</td></tr>
<tr><td>Examples</td><td>Random Forest</td><td>AdaBoost, XGBoost</td></tr></table>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"Recommending App: فكرة الشجرة من مثال",
 idea:"بنسأل سؤال واحد في كل مرة: الأول Occupation (Study ولا Work)، ولو Work نسأل Gender. السؤال الأول هو الـ feature اللي بتفصل الداتا أحسن.",
 body:`<p>السلايد بيدّي جدول صغير من ٦ أشخاص وبيسأل: ست شغالة في مكتب ننصحها بأنهي app؟ وراجل شغال في مصنع؟</p>${T_APP}
 <p>السؤال اللي الـ ML بيسأله: <strong>مين أكتر حاسم في التنبؤ بالـ app، الـ Gender ولا الـ Occupation؟</strong></p>
 <ul><li>كل اللي <span class="en">Study</span> (٣ أشخاص) نزّلوا <span class="en">Pokemon Go</span>، بغض النظر عن النوع. يعني الـ Occupation لوحده حسم نص الداتا.</li>
 <li>اللي <span class="en">Work</span>: الـ F نزّلوا <span class="en">WhatsApp</span> والـ M نزّل <span class="en">Snapchat</span>. هنا محتاجين Gender.</li></ul>
 <figure class="fig">${SVG_APP}<figcaption>الشجرة اللي في السلايد: Occupation في الأول، وبعدين Gender تحت فرع Work.</figcaption></figure>
 <p>الإجابة: الست اللي بتشتغل ← <span class="en">WhatsApp</span>، والراجل اللي بيشتغل ← <span class="en">Snapchat</span>. ده بالظبط اللي الـ decision tree بيعمله: يختار السؤال اللي بيفصل الداتا أحسن، وبعدين يكمّل جوه كل فرع.</p>`,
 example:"زي دكتور في الطوارئ: أول سؤال \"فيه نزيف؟\" لأنه بيفرق الحالات أكتر من أي سؤال تاني. بعد كده جوه كل فرع يسأل أسئلة أدق.",
 mistake:"افتكار إن ترتيب الأسئلة مش مهم. لو بدأنا بـ Gender كنا هنحتاج نسأل Occupation في الفرعين، والشجرة تكبر من غير لازمة. الـ feature اللي بتفصل أكتر تيجي فوق.",
 linkback:"في KNN (Lecture 2) الموديل كان بيحفظ كل النقط ويقيس مسافات. هنا الموديل بيتعلم مجموعة أسئلة (قواعد) يمشي عليها.",
 q:{text:"في جدول الـ apps، ليه Occupation اتحط في الـ root مش Gender؟",opts:["عشان قيمه أقل","لأنه لوحده بيحسم كل فرع Study ويسيب سؤال واحد بس للباقي","لأنه أول عمود في الجدول","لأن Gender مش feature"],correct:1,why:"Study كلهم Pokemon Go فالفرع ده خلص على طول. لو بدأنا بـ Gender مفيش فرع بيخلص لوحده (F فيها Pokemon Go و WhatsApp، و M فيها Pokemon Go و Snapchat)."}},

{id:"p2",title:"يعني إيه Decision Tree؟ وتركيبه",
 idea:"Decision tree هو non-parametric method للـ classification والـ regression، بيستخدم divide-and-conquer. فيه Root node وInternal nodes (أسئلة) وLeaf nodes (الإجابة النهائية).",
 body:`<p>تعريفات السلايد:</p>
 <ul><li><span class="qt">It is an efficient <strong>non-parametric</strong> method that can be used for both classification and regression.</span></li>
 <li>الـ <span class="en">non-parametric model</span> مش ثابت: تعقيده بيعتمد على حجم الـ training set، أو بالأدق على تعقيد المشكلة اللي في الداتا.</li>
 <li><span class="qt">A decision tree is a hierarchical data structure implementing the <strong>divide-and-conquer</strong> strategy.</span></li>
 <li>الشجرة بتكبر وبيتضاف لها branches وleaves أثناء التعلم حسب تعقيد المشكلة.</li></ul>
 <h3>الـ Structure</h3>
 <table><tr><th>Node</th><th>دورها</th></tr>
 <tr><td><span class="en">Root Node</span></td><td>نقطة البداية، فيها كل الداتا</td></tr>
 <tr><td><span class="en">Internal Nodes</span></td><td>قرارات على feature (سؤال)</td></tr>
 <tr><td><span class="en">Leaf Nodes</span></td><td>الـ class label أو التنبؤ النهائي</td></tr></table>
 <h3>مثال السلايد: Credit Rating</h3>
 <figure class="fig">${SVG_CREDIT}<figcaption>نبدأ من الـ root. الحالة الجديدة: Home Owner = No، Marital Status = Married، Annual Income = 80K، Credit Rating = ?</figcaption></figure>
 <p>نمشي: Home Owner = No ← نروح Marital Status. Married ← <strong>Good</strong>. لاحظ إن الـ Income (80K) ما اتسألش أصلاً، لأن فرع Married خلص قبله.</p>`,
 example:"لعبة \"عشرين سؤال\": كل سؤال بيقسم الاحتمالات (divide)، ولما توصل لإجابة واحدة تقف. الأسئلة هي الـ internal nodes والإجابة هي الـ leaf.",
 mistake:"\"non-parametric يعني ملوش أي parameters\". لأ، المعنى إن شكل الموديل وحجمه مش متحدد من الأول، بيكبر حسب الداتا. وكمان: مش كل الـ features لازم تتسأل؛ الحالة ممكن توصل leaf بدري زي Married.",
 linkback:"KNN كان non-parametric برضه (Lecture 2). الفرق إن KNN lazy ومبيبنيش حاجة، لكن الشجرة بتتبني في الـ training وبعدين التنبؤ سريع.",
 q:{text:"في شجرة الـ Credit، شخص Home Owner = No و Single و Income = 95K. التنبؤ:",opts:["Good","Bad","Good لأنه Single","مش هيوصل لـ leaf"],correct:1,why:"No ← Marital Status ← Single ← Annual Income ← 95K ≥ 80K ← Bad. اللي بيقول Good ناسي إن Single بيودّي لسؤال الـ Income."}},

{id:"p3",title:"إزاي نلاقي أحسن شجرة؟ اختيار الـ Attribute",
 idea:"عدد الشجر الممكنة exponential، فبنبني الشجرة greedy top-down recursive. ID3 بيختار في كل خطوة الـ attribute صاحب أكبر Information Gain، والهدف: أنقى children.",
 body:`<p>السلايد بيرسم ٦ شجر مختلفين (T1 لـ T6) لنفس الداتا وبيقول: <span class="qt">Exponentially large number of possible trees makes decision tree learning hard!</span></p>
 <p>عشان كده الـ decision tree بيتبني <strong><span class="en">greedy, top-down, recursive partitioning</span></strong>: نختار أحسن سؤال دلوقتي، نقسم، ونكرر جوه كل جزء.</p>
 <h3>بنختار الـ split إزاي؟ ٤ احتمالات</h3>
 <table><tr><th>الطريقة</th><th>بتختار</th></tr>
 <tr><td><span class="en">Random</span></td><td>أي attribute عشوائي</td></tr>
 <tr><td><span class="en">Least-Values</span></td><td>الـ attribute اللي له أقل عدد قيم ممكنة</td></tr>
 <tr><td><span class="en">Most-Values</span></td><td>الـ attribute اللي له أكبر عدد قيم ممكنة</td></tr>
 <tr><td><span class="en">Max-Gain</span></td><td>الـ attribute صاحب أكبر expected <span class="en">information gain</span>، يعني اللي بيدّي أصغر subtrees تحت أولاده</td></tr></table>
 <p><strong>الـ ID3 algorithm بيستخدم Max-Gain.</strong> الهدف: <span class="qt">Find the attribute that results in the purest child nodes.</span></p>`,
 example:"لو بتدوّر على صاحبك في مول كبير، السؤال الأفضل \"إنت في أنهي دور؟\" مش \"لابس إيه؟\". السؤال اللي بيقلل البحث أكتر هو اللي بيكسب أكبر gain.",
 mistake:"\"ID3 بيختار الـ attribute اللي قيمه كتير\". ده Most-Values، طريقة تانية. ID3 بيختار Max-Gain. (وهنشوف في الـ limitations إن الـ gain نفسه بيميل للـ features اللي قيمها كتير، وده عيب.)",
 linkback:"في الـ Recommending App (p1) اخترنا Occupation بالعين لأنه بيدّي فرع نقي (Study). Max-Gain هو الطريقة الحسابية لنفس الإحساس ده.",
 q:{text:"\"Greedy\" في بناء الشجرة معناها:",opts:["بيجرب كل الشجر الممكنة","بيختار أحسن split دلوقتي من غير ما يفكر في الخطوات الجاية","بيختار attribute عشوائي","بيبني الشجرة من تحت لفوق"],correct:1,why:"Greedy = أحسن خطوة حالية. تجربة كل الشجر مستحيلة لأن عددهم exponential، وده بالظبط سبب استخدام greedy."}},

{id:"p4",title:"Impurity و Entropy",
 idea:"Entropy بتقيس الـ impurity في مجموعة أمثلة. كلها class واحد ← 0 (minimum impurity). نص ونص ← 1 (maximum). 9+ و 5− ← 0.940.",
 body:`<p><span class="qt">Impurity / Entropy: Measures the level of impurity in a group of examples. The higher the entropy the more the information content.</span></p>
 <p>السلايد بيرسم ٣ دواير: <span class="en">Very impure group</span> (أخضر وبمبي متلخبطين)، <span class="en">Less impure</span> (أغلبه أخضر)، <span class="en">Minimum impurity</span> (كله أخضر).</p>
 $$H(S) = -\\sum_{j=1}^{c} p_j \\log_2 p_j$$
 <h3>حالة الـ 2 classes</h3>
 <ul><li>كل الأمثلة من نفس الـ class: $-1\\log_2 1 = 0$ ← <strong>Minimum impurity</strong>. <span class="qt">not a good training set for learning</span>.</li>
 <li>50% من كل class: $-0.5\\log_2 0.5 - 0.5\\log_2 0.5 = 1$ ← <strong>Maximum impurity</strong>.</li></ul>
 <h3>مثال السلايد</h3>
 <p>14 مثال، 9 positive و 5 negative:</p>
 $$E([9+,5-]) = -\\tfrac{9}{14}\\log_2\\tfrac{9}{14} - \\tfrac{5}{14}\\log_2\\tfrac{5}{14} = 0.940$$
 <p>قيم بتتكرر في الامتحان (احفظها توفّر وقت):</p>
 <table><tr><th>التوزيع</th><th>Entropy</th></tr><tr><td>4/0 أو 0/5</td><td>0</td></tr><tr><td>1/1، 3/3، 4/4</td><td>1</td></tr><tr><td>2/1 (أو 1/2، 4/2)</td><td>0.918</td></tr><tr><td>3/1 (أو 6/2)</td><td>0.811</td></tr><tr><td>3/2 (أو 2/3)</td><td>0.971</td></tr><tr><td>9/5</td><td>0.940</td></tr></table>
 <p><small>ملحوظة: $0\\log_2 0$ بنعتبرها 0.</small></p>
 <h3>درّب نفسك: Entropy كام؟</h3><div class="drill" data-drill="ent"></div>`,
 example:"فصل كله أهلاوية: لو سألت أي حد بيشجع مين، إنت عارف الإجابة، entropy = 0. فصل نصه أهلي ونصه زمالك: مش عارف خالص، entropy = 1.",
 mistake:"افتكار إن الـ entropy العالية حاجة كويسة للـ node. العكس: إحنا عايزين الـ children تبقى entropy قليلة (نقية). الـ entropy العالية في الـ node معناها إنها لسه متلخبطة ومحتاجة split.",
 linkback:"\"أنقى children\" اللي قلناها في p3 بقت رقم: أنقى = entropy أقل.",
 q:{text:"مجموعة فيها 6 Yes و 2 No. الـ entropy:",opts:["0.811","0.918","1","0.25"],correct:0,why:"نفس نسبة 3:1 ← −0.75 log₂0.75 − 0.25 log₂0.25 = 0.811. الـ 0.918 هي نسبة 2:1."}},

{id:"p5",title:"Entropy الـ Target بعد التقسيم على X",
 idea:"نحسب entropy الـ Y جوه كل قيمة من X، وبعدين متوسط موزون بعدد الصفوف. في مثال السلايد E(Y) = 1 و E(Y, X) = 0.5.",
 body:`<p>السلايد بيدّي 8 صفوف: X = (AI, Math, CS) و Y = Yes/No.</p>${T_XY}
 <h3>الخطوة 1: Entropy(Y)</h3>
 <p>4 Yes و 4 No: $E(Y) = -\\tfrac48\\log_2\\tfrac48 - \\tfrac48\\log_2\\tfrac48 = 1$</p>
 <h3>الخطوة 2: entropy جوه كل قيمة من X</h3>
 <table><tr><th>X</th><th>عدد</th><th>Yes / No</th><th>E(Y | X = v)</th></tr>
 <tr><td>AI</td><td>4</td><td>2 / 2</td><td>1</td></tr><tr><td>Math</td><td>2</td><td>0 / 2</td><td>0</td></tr><tr><td>CS</td><td>2</td><td>2 / 0</td><td>0</td></tr></table>
 <h3>الخطوة 3: المتوسط الموزون</h3>
 $$E(Y, X) = \\tfrac48(1) + \\tfrac28(0) + \\tfrac28(0) = 0.5$$
 <p>يعني لو عرفنا X، الـ uncertainty في Y نزلت من 1 لـ 0.5.</p>`,
 example:"لو عايز تخمّن هل طالب هينجح، معرفة القسم (X) بتقلل الحيرة: طلاب Math كلهم سقطوا وطلاب CS كلهم نجحوا، فالحيرة بقت بس في AI.",
 mistake:"أخذ متوسط عادي (1 + 0 + 0) / 3 = 0.333 بدل المتوسط الموزون. AI فيها 4 صفوف من 8 فوزنها 4/8، مش 1/3.",
 linkback:"بنطبّق معادلة الـ entropy من p4 على كل جزء لوحده، وبعدين نجمعهم بأوزانهم.",
 q:{text:"لو في مثال X/Y كانت AI فيها 4 Yes و 0 No (والباقي زي ما هو)، E(Y, X) تبقى:",opts:["0","0.5","1","0.25"],correct:0,why:"كل قيمة من X هتبقى نقية (entropy 0)، فالمتوسط الموزون 0. الـ 0.5 كانت جاية من AI لما كانت 2/2."}},

{id:"p6",title:"Information Gain",
 idea:"Gain(S, A) = Entropy(S) − Σ (|Sv| / |S|) · Entropy(Sv). يعني الـ entropy قبل التقسيم ناقص المتوسط الموزون بعده. أكبر gain = أحسن split.",
 body:`<p><span class="qt">Information Gain Gain(S, A) measures the reduction in entropy when splitting on attribute A.</span></p>
 $$\\text{Gain}(S,A) = \\text{Entropy}(S) - \\sum_{v \\in \\text{values}(A)} \\frac{|S_v|}{|S|}\\,\\text{Entropy}(S_v)$$
 <p>يعني: <span class="en">Entropy(parent) − [average Entropy(children)]</span>. الـ $S_v$ هي الصفوف اللي فيها A = v، و $|S_v|$ عددها.</p>
 <p>نقط السلايد:</p>
 <ul><li>الـ node اللي فيها class واحد بس اسمها <span class="en">pure node</span>، والـ entropy بتاعتها <strong>صفر</strong>.</li>
 <li>entropy أقل ← information gain أعلى ← node أنقى.</li>
 <li>entropy عالية ← gain أقل ← الـ node أقل نقاء وفيها classes متلخبطة.</li></ul>
 <p>في مثال X/Y (p5): $\\text{Gain}(Y, X) = 1 - 0.5 = 0.5$.</p>
 <p>اللاب بيكتب نفس الخطوات بـ p و n (عدد الـ positive والـ negative):</p>
 $$I(A) = \\sum_i \\frac{p_i+n_i}{p+n}\\,\\text{Entropy}(A_i), \\qquad \\text{Gain} = \\text{Entropy}(S) - I(A)$$`,
 example:"قبل ما تسأل، الحيرة 100%. بعد ما تسأل \"في أنهي دور؟\" بقت 30%. الـ gain هو الـ 70% اللي اتشالت.",
 mistake:"اختيار الـ attribute صاحب أكبر expected entropy. لأ: بنختار أقل expected entropy بعد التقسيم، وده نفسه أكبر gain. وكمان: الـ gain عمره ما يبقى سالب.",
 linkback:"الـ E(Y, X) = 0.5 اللي حسبناها في p5 هي الجزء اللي بيتطرح هنا.",
 q:{text:"Entropy(S) = 0.9. Attribute A بيدّي expected entropy = 0.3، و B بيدّي 0.6. نختار:",opts:["A، gain = 0.6","B، gain = 0.6","B لأن الـ entropy بتاعته أكبر","A، gain = 0.3"],correct:0,why:"Gain(A) = 0.9 − 0.3 = 0.6 و Gain(B) = 0.9 − 0.6 = 0.3. أقل expected entropy = أكبر gain."}},

{id:"p7",title:"مثال Play Tennis: Gain الـ Outlook",
 idea:"14 يوم: 9 Yes و 5 No، Entropy = 0.940. Outlook: Sunny 2+/3− (0.971)، Overcast 4+/0− (0)، Rain 3+/2− (0.971). Expected = 0.694، Gain = 0.246.",
 body:`<p><span class="qt">Will I play tennis today?</span> الداتا (نفس الجدول في اللاب، P = 9، N = 5، Total = 14):</p>${T_TEN}
 <h3>Entropy(play)</h3>
 <p>9+ و 5− ← <strong>0.940</strong> (نفس مثال p4).</p>
 <h3>نقسم على Outlook</h3>${T_OUT}
 <p>Sunny: $p_+ = 2/5$، $p_- = 3/5$ ← 0.971. Overcast: $p_+ = 4/4$ ← 0. Rainy: $p_+ = 3/5$، $p_- = 2/5$ ← 0.971.</p>
 $$\\text{Expected} = \\tfrac{5}{14}(0.971) + \\tfrac{4}{14}(0) + \\tfrac{5}{14}(0.971) = 0.694$$
 $$\\text{Gain(Outlook)} = 0.940 - 0.694 = 0.246$$`,
 example:"لو الجو Overcast إنت دايماً بتلعب، فالسؤال عن الجو بيحسم 4 أيام من 14 على طول. ده اللي مدّي Outlook الـ gain الكبير.",
 mistake:"نسيان الأوزان: (0.971 + 0 + 0.971) / 3 = 0.647 غلط. الصح 5/14 و 4/14 و 5/14.",
 linkback:"نفس خطوات p5 و p6 بالظبط، بس على داتا أكبر.",
 q:{text:"ليه Overcast بتساهم بصفر في الـ expected entropy؟",opts:["عشان عددها 4 بس","لأن الـ 4 أيام كلهم Yes، فهي pure node","لأن Overcast مش قيمة مهمة","غلطة في السلايد"],correct:1,why:"4+/0− ← entropy 0، فمهما كان وزنها (4/14) حاصل الضرب صفر."}},

{id:"p8",title:"Play Tennis: باقي الـ Attributes واختيار الـ Root",
 idea:"Humidity: High 3+/4− (0.985) و Normal 6+/1− (0.592) ← 0.7885 ← Gain 0.151. Wind 0.048، Temperature 0.029. أكبر gain Outlook (0.246) فهو الـ root.",
 body:`<h3>Humidity بالتفصيل (من السلايد)</h3>
 <ul><li>High: $p_+ = 3/7$، $p_- = 4/7$ ← Entropy = 0.985</li>
 <li>Normal: $p_+ = 6/7$، $p_- = 1/7$ ← Entropy = 0.592</li></ul>
 $$\\text{Expected} = \\tfrac{7}{14}(0.985) + \\tfrac{7}{14}(0.592) = 0.7885 \\Rightarrow \\text{Gain} = 0.940 - 0.7885 = 0.151$$
 <h3>المقارنة</h3>${T_GAINS}
 <p><small>السلايد بيدّي الـ gains بس لـ Wind و Temperature. عمود التوزيع والـ expected entropy بتاعهم حسابنا للتأكد.</small></p>
 <p><span class="qt">Which feature to split on?</span> ← <strong>Split on Outlook</strong>.</p>`,
 example:"زي ما تختار أول سؤال في مقابلة شغل: السؤال اللي إجابته بتفرز المتقدمين أكتر. Temperature هنا سؤال تقريباً ملوش لازمة (0.029).",
 mistake:"اختيار Humidity لأن الـ Normal فيها 6+/1− وشكلها نقية. لازم تقارن الـ gain الكلي، و Outlook فيها فرع نقي 100% (Overcast) وده اللي كسّبها.",
 linkback:"الـ 0.246 من p7. هنا بنحسب نفس الرقم لكل attribute ونقارن، ده Max-Gain اللي اتكلمنا عنه في p3.",
 q:{text:"Wind: Weak 6+/2− و Strong 3+/3−. الـ gain تقريباً:",opts:["0.048","0.151","0.246","0.892"],correct:0,why:"8/14 × 0.811 + 6/14 × 1 = 0.892، و 0.940 − 0.892 = 0.048. الـ 0.892 هي الـ expected entropy مش الـ gain."}},

{id:"p9",title:"Play Tennis: نكمل الشجرة لحد الآخر",
 idea:"جوه Sunny نحسب الـ gain تاني: Humidity (.97) أكبر من Temp (.57) و Wind (.02). Overcast ← Yes. Rain ← Wind. نقف لما كل الـ attributes تتسأل في المسار أو كل أمثلة الـ leaf نفس الـ label.",
 body:`<p>بعد الـ root، كل فرع بيتعامل كأنه داتا جديدة (recursive):</p>
 <ul><li><strong>Sunny</strong> (صفوف 1، 2، 8، 9، 11: 2+، 3−، entropy 0.971) ← لسه مش نقية.</li>
 <li><strong>Overcast</strong> (3، 7، 12، 13: 4+، 0−) ← pure ← <strong>Yes</strong>.</li>
 <li><strong>Rain</strong> (4، 5، 6، 10، 14: 3+، 2−) ← لسه مش نقية.</li></ul>
 <h3>جوه Sunny</h3>${T_SUNNY}
 <p>← <strong>Split on Humidity</strong>: High ← No، Normal ← Yes.</p>
 <h3>جوه Rain</h3>
 <p>الصفوف: 4 (W، +)، 5 (W، +)، 6 (S، −)، 10 (W، +)، 14 (S، −). كل الـ Weak Yes وكل الـ Strong No، فـ <strong>Wind</strong> بيفصلهم تماماً.</p>
 <h3>إمتى نقف؟</h3>
 <ul><li><span class="qt">Every attribute is included in path</span>، أو</li><li><span class="qt">All examples in the leaf have same label</span>.</li></ul>
 <figure class="fig">${SVG_TENNIS}<figcaption>الشجرة النهائية (Overcast ← Yes في النص). Temperature ما اتسألش خالص.</figcaption></figure>`,
 example:"زي ما تنظم دولاب: تقسم الهدوم صيفي وشتوي، وجوه الشتوي بس تقسم تقيل وخفيف. مش لازم تقسم الصيفي تاني لو كله شبه بعضه.",
 mistake:"استخدام gains الـ root (Humidity 0.151) جوه فرع Sunny. لازم تحسب من جديد على صفوف الفرع بس، وهنا الـ entropy بتاعته 0.971 مش 0.940.",
 linkback:"نفس الـ Max-Gain من p3، بس بيتطبق recursive جوه كل فرع (divide-and-conquer من p2).",
 q:{text:"يوم (Sunny، Hot، Normal، Strong). الشجرة النهائية بتقول:",opts:["Yes","No","مش معروف لأن Temperature مش في الشجرة","No لأن Wind = Strong"],correct:0,why:"Sunny ← Humidity ← Normal ← Yes. Wind بيتسأل بس في فرع Rain، فـ Strong هنا ملهاش تأثير."}},

{id:"p10",title:"مسألة Sheet 1 Q3 / Revision Q3: Edibility",
 idea:"H(S) = 1 (3 Yes و 3 No). IG(Color) = 1 − 1/3 = 0.6667، IG(Flavor) = 1 − 0.9183 = 0.0817. Split on Color: Red ← Yes، Blue ← No، Green ← Flavor (Grape Yes، Cherry No).",
 body:`<p><span class="qt">Construct a complete decision tree to classify the Edibility of the items based on their Color and Flavor.</span> (log base 2، وورّي كل الخطوات)</p>${T_ED}
 <h3>Step 1: Entropy(S)</h3>
 $$H(S) = -\\tfrac36\\log_2\\tfrac36 - \\tfrac36\\log_2\\tfrac36 = 1$$
 <h3>Step 2: IG(Color)</h3>
 <p>Red (2 Yes) ← 0. Green (1 Yes، 1 No) ← 1. Blue (2 No) ← 0.</p>
 $$\\text{Weighted} = \\tfrac26(0)+\\tfrac26(1)+\\tfrac26(0) = 0.3333 \\Rightarrow IG = 0.6667$$
 <h3>Step 3: IG(Flavor)</h3>
 <p>Grape: 2 Yes، 1 No. Cherry: 1 Yes، 2 No.</p>
 $$\\text{Entropy(Grape)} = -\\tfrac23\\log_2\\tfrac23 - \\tfrac13\\log_2\\tfrac13 = 0.9183 = \\text{Entropy(Cherry)}$$
 $$\\text{Weighted} = \\tfrac36(0.9183)+\\tfrac36(0.9183) = 0.9183 \\Rightarrow IG = 0.0817$$
 <h3>Step 4: الشجرة</h3>
 <p>Color أكبر gain ← root. Red و Blue نقيين. Green فيها Grape Yes و Cherry No ← نسأل Flavor (الـ attribute الوحيد الباقي).</p>
 <figure class="fig">${SVG_EDIBLE}<figcaption>Green ← Flavor في النص.</figcaption></figure>`,
 example:"زي ما تفرز فاكهة مجهولة: اللون بيحسم الأحمر والأزرق على طول، والأخضر بس اللي محتاج تدوقه.",
 mistake:"كتابة Weighted Entropy(Color) = 1 لأن \"Green entropy = 1\". لازم تضرب في الوزن 2/6 ← 0.333. وكمان ما تنساش ترسم الشجرة كاملة، الامتحان بيطلبها.",
 linkback:"نفس طريقة Play Tennis (p7 لـ p9) بداتا أصغر: entropy ← weighted ← gain ← split ← كرر جوه الفروع اللي مش نقية.",
 q:{text:"في مسألة Edibility، ليه بنسأل Flavor جوه Green بس؟",opts:["لأن Flavor عنده gain أكبر من Color","لأن Red و Blue بقوا pure (entropy 0) فخلصوا، وGreen لسه 1 Yes و 1 No","لأن Green أول قيمة","لأن الـ tree لازم يبقى balanced"],correct:1,why:"نقف في أي node نقية. Green بس هي اللي لسه متلخبطة."}},

{id:"p11",title:"عيوب الـ Decision Tree (1): Overfitting و Instability",
 idea:"Overfitting (high variance): الشجرة تكبر وتحفظ الـ noise، accuracy عالية في الـ training وضعيفة على الجديد. Instability: تغيير صف واحد ممكن يغيّر الشجرة كلها.",
 body:`<h3>1. Overfitting (High Variance)</h3>
 <p><span class="qt">A decision tree can easily become too complex, fitting noise or outliers instead of the true underlying pattern.</span> النتيجة: accuracy ممتازة على الـ training وأداء ضعيف على الداتا الجديدة.</p>
 <p>أنواع الـ noise في الـ samples:</p>
 <ul><li>عينتين ليهم نفس قيم الـ attributes بس classification مختلف.</li>
 <li>قيم غلط بسبب أخطاء في الـ acquisition أو الـ preprocessing.</li>
 <li>عينة متصنفة غلط (+ بدل −).</li></ul>
 <h3>2. Instability (Sensitive to Small Data Changes)</h3>
 <p><span class="qt">Even a small change in the dataset, like adding or removing one record, can cause a completely different tree structure.</span></p>
 <p>السبب: لو الـ root اتغير لأن gain attribute تاني بقى أكبر بشوية، كل اللي تحته بيتغير.</p>`,
 example:"طالب حافظ نموذج امتحان السنة اللي فاتت حرف حرف، بما فيه غلطة مطبعية. يجيب الدرجة النهائية في النموذج ده ويقع في أي امتحان جديد. ده overfitting.",
 mistake:"\"الشجرة اللي accuracy بتاعتها 100% على الـ training هي الأحسن\". غالباً دي اللي حافظة الـ noise. المهم الأداء على الـ test.",
 linkback:"Overfitting اتعرّف في Lecture 2. في الشجرة بيحصل لما نكمّل split لحد ما كل leaf فيها مثال واحد تقريباً.",
 q:{text:"عينتين ليهم نفس الـ Outlook و Temp و Humidity و Wind بس واحدة Yes والتانية No. ده:",opts:["Instability","نوع من الـ noise","Bias toward many levels","Lack of smoothness"],correct:1,why:"أول نوع من أنواع الـ noise في السلايد: same attribute values, different classifications."}},

{id:"p12",title:"عيوب الـ Decision Tree (2): Bias و Greedy و Smoothness",
 idea:"3. بيميل للـ features اللي قيمها كتير. 4. Greedy فممكن يقع في local optimum. 5. الحدود rectangular ومفاجئة، تغيير صغير ممكن يقفّزك لـ leaf تانية.",
 body:`<h3>3. Biased Toward Features with Many Levels</h3>
 <p>الشجرة بتفضّل الـ attributes اللي ليها قيم مميزة كتير لأنها بتعمل splits كتير وتقلل الـ impurity بسرعة، حتى لو الـ splits دي ملهاش قيمة تنبؤية حقيقية.</p>
 <h3>4. Greedy Algorithm: Local Optima</h3>
 <p>بتختار الـ split اللي بيدّي أحسن تحسن في الـ information gain دلوقتي، من غير ما تفكر في اللي بعده. فممكن تفوّت شجرة أحسن في المجمل.</p>
 <h3>5. Lack of Smoothness</h3>
 <p><span class="qt">Decision boundaries are rectangular and abrupt.</span> تغيير صغير في الـ input ممكن ينقلك من leaf لـ leaf تانية، فالـ output بيبقى discontinuous.</p>
 <p>السلايد بيحط جنب العيوب صورة <span class="en">Decision Forest</span> (شجر كتير)، وده تمهيد للحل: Random Forest.</p>
 <h3>درّب نفسك: أنهي عيب؟</h3><div class="drill" data-drill="lim"></div>`,
 example:"لو حطيت \"رقم الطالب\" كـ feature، كل قيمة فيها طالب واحد، فالـ split عليه بيدّي children نقية 100% وأكبر gain، لكنه مبيتنبأش بأي حاجة لطالب جديد.",
 mistake:"الخلط بين Instability و Overfitting. Instability = الشجرة نفسها بتتغير لو الداتا اتغيرت شوية. Overfitting = الشجرة حافظة الـ training ومبتعممش.",
 linkback:"Max-Gain (p3) هو سبب العيب 3 و 4: الـ gain بيكافئ القيم الكتير، والاختيار خطوة بخطوة greedy.",
 q:{text:"سعر بيت 999,000 الشجرة قالت \"رخيص\"، و 1,001,000 قالت \"غالي\" بفرق كبير في التوقع. ده:",opts:["Lack of smoothness","Bias toward many levels","Noise","Greedy"],correct:0,why:"الحدود rectangular ومفاجئة، فتغيير صغير نقل الـ input لـ leaf تانية."}},

{id:"p13",title:"Ensemble Learning: Bagging و Boosting",
 idea:"Ensemble = نجمع موديلات كتير بدل موديل واحد. Bagging: موديلات على subsets عشوائية بـ sampling with replacement. Boosting: sequential، كل موديل بيصلح أخطاء اللي قبله (AdaBoost، XGBoost).",
 body:`<ul><li><span class="qt">Ensemble means combining multiple models.</span></li><li>مجموعة موديلات بتعمل التنبؤ بدل موديل واحد.</li></ul>
 ${T_BB}
 <h3>Bagging (Bootstrap Aggregation)</h3>
 <p>تقنية بيستخدمها الـ Random Forest عشان يحسّن الـ accuracy ويقلل الـ overfitting. الخطوات:</p>
 <ol><li><strong><span class="en">Random Subset Selection</span></strong>: نختار subsets عشوائية من الداتا الأصلية.</li>
 <li><strong><span class="en">Bootstrapping</span></strong>: كل subset بيتعمل <strong>with replacement</strong>، يعني نفس العينة ممكن تظهر أكتر من مرة (<span class="en">row sampling</span>).</li>
 <li><strong><span class="en">Independent Model Training</span></strong>: موديل منفصل (مثلاً decision tree) على كل subset.</li>
 <li><strong><span class="en">Prediction</span></strong>: كل موديل بيدّي تنبؤه.</li>
 <li><strong><span class="en">Aggregation</span></strong>: <span class="en">Majority Voting</span> أو <span class="en">Averaging</span>.</li></ol>
 <h3>درّب نفسك: Bagging ولا Boosting؟</h3><div class="drill" data-drill="bb"></div>`,
 example:"Bagging: تسأل 10 دكاترة كل واحد شاف جزء مختلف من التحاليل، وتاخد رأي الأغلبية. Boosting: دكتور بيكشف، والتاني بيركّز على الحالات اللي الأول غلط فيها، والتالت على غلطات التاني.",
 mistake:"\"Bootstrapping يعني من غير تكرار\". العكس: with replacement، فنفس الصف ممكن يتكرر في الـ subset ويغيب صف تاني خالص.",
 linkback:"Instability و Overfitting (p11) بيخلّوا الشجرة الواحدة غير موثوقة. الـ Ensemble بيحل ده بمتوسط شجر كتير مختلفة.",
 q:{text:"\"Sampling with replacement\" في الـ bootstrapping معناها:",opts:["كل صف بيظهر مرة واحدة بالظبط","نفس الصف ممكن يتختار أكتر من مرة في نفس الـ subset","بنشيل الصفوف الغلط","بنبدل الـ labels"],correct:1,why:"بعد ما نختار صف بنرجعه، فممكن يتسحب تاني."}},

{id:"p14",title:"Random Forest",
 idea:"Random Forest = supervised ensemble من decision trees، كل شجرة على subset عشوائي. للـ classification: majority vote. للـ regression: average. بيقلل الـ overfitting.",
 body:`<ul><li><span class="qt">Random Forest is a supervised machine learning algorithm based on ensemble learning.</span></li>
 <li>مجموعة decision trees، كل شجرة متدربة على subset متختار عشوائياً من الداتا.</li>
 <li>بيجمع شجر كتير عشان يقلل خطر الـ overfitting.</li>
 <li>من أشهر الـ algorithms لأنه سهل ومرن.</li>
 <li>بيشتغل في الـ <strong>regression والـ classification</strong>.</li></ul>
 <h3>بيشتغل إزاي؟ (٦ خطوات من السلايد)</h3>
 <ol><li>اختار K data points عشوائياً من الـ training set.</li>
 <li>ابني decision tree على الـ points دي (subset).</li>
 <li>حدد N = عدد الشجر اللي عايز تبنيها.</li>
 <li>كرر خطوة 1 و 2.</li>
 <li>لأي نقطة جديدة، هات تنبؤ كل شجرة.</li>
 <li>اجمع التنبؤات: <strong>classification ← majority vote</strong>، <strong>regression ← average</strong>.</li></ol>
 <h3>مثال السلايد</h3>
 <p>Instance (فاكهة) بتدخل على كل الشجر: Tree-1 ← Class-A (تفاحة)، Tree-2 ← Class-A، … Tree-n ← Class-B (موزة). <span class="en">Majority-Voting</span> ← <strong>Final class = A</strong>.</p>`,
 example:"برنامج مسابقات: سؤال صعب فتطلب \"رأي الجمهور\". كل واحد ممكن يغلط، بس الأغلبية غالباً صح، لأن الغلطات مختلفة وبتلغي بعضها.",
 mistake:"\"Random Forest للـ classification بس\". السلايد بيقول الاتنين؛ الفرق في الخطوة 6 بس: vote للـ classification و average للـ regression.",
 linkback:"Random Forest = Bagging (p13) + decision trees (p2 لـ p10). بيعالج الـ overfitting والـ instability (p11).",
 q:{text:"Random Forest بـ 5 شجر للـ regression، التوقعات 10، 12، 11، 13، 14. الناتج:",opts:["12","13","majority = مفيش","14"],correct:0,why:"Regression ← average = 60 / 5 = 12. الـ majority vote للـ classification."}}
];

/* ============ English ============ */
const EN=[
{id:"p1",title:"Recommending App: the idea of a tree from an example",
 idea:"Ask one question at a time: first Occupation (Study or Work), and only for Work ask Gender. The first question is the feature that separates the data best.",
 body:`<p>The slide gives a small table of 6 people and asks: which app do we recommend to a woman who works at an office? To a man who works at a factory?</p>${T_APP}
 <p>The ML question: <strong>between Gender and Occupation, which is more decisive for predicting the app?</strong></p>
 <ul><li>Everyone who is a <span class="en">Study</span> (3 people) downloaded <span class="en">Pokemon Go</span>, whatever the gender. Occupation alone settles half the data.</li>
 <li>Among <span class="en">Work</span>: F downloaded <span class="en">WhatsApp</span>, M downloaded <span class="en">Snapchat</span>. Here we need Gender.</li></ul>
 <figure class="fig">${SVG_APP}<figcaption>The tree on the slide: Occupation first, then Gender under Work.</figcaption></figure>
 <p>Answer: the working woman → <span class="en">WhatsApp</span>; the working man → <span class="en">Snapchat</span>. That is exactly what a decision tree does: pick the question that splits the data best, then continue inside each branch.</p>`,
 example:"An emergency doctor first asks \"is there bleeding?\" because it separates cases more than any other question; inside each branch the questions get more specific.",
 mistake:"Thinking the order of questions does not matter. Starting with Gender would force asking Occupation in both branches, making the tree bigger. The most separating feature goes on top.",
 linkback:"In KNN (Lecture 2) the model stored every point and measured distances. Here the model learns a set of questions (rules) to follow.",
 q:{text:"In the app table, why is Occupation at the root rather than Gender?",opts:["It has fewer values","It alone settles the whole Study branch, leaving one question for the rest","It is the first column","Gender is not a feature"],correct:1,why:"All Study rows are Pokemon Go, so that branch ends immediately. Starting with Gender, no branch ends on its own (F has Pokemon Go and WhatsApp, M has Pokemon Go and Snapchat)."}},

{id:"p2",title:"What a decision tree is, and its structure",
 idea:"A decision tree is a non-parametric method for classification and regression, using divide-and-conquer. It has a root node, internal nodes (questions) and leaf nodes (the final answer).",
 body:`<p>The slide's definitions:</p>
 <ul><li><span class="qt">It is an efficient <strong>non-parametric</strong> method that can be used for both classification and regression.</span></li>
 <li>A <span class="en">non-parametric model</span> is not fixed: its complexity depends on the size of the training set, or rather on the complexity of the problem inherent in the data.</li>
 <li><span class="qt">A decision tree is a hierarchical data structure implementing the <strong>divide-and-conquer</strong> strategy.</span></li>
 <li>The tree grows; branches and leaves are added during learning depending on the complexity of the problem.</li></ul>
 <h3>Structure</h3>
 <table><tr><th>Node</th><th>Role</th></tr>
 <tr><td><span class="en">Root Node</span></td><td>The starting point (contains all data)</td></tr>
 <tr><td><span class="en">Internal Nodes</span></td><td>Feature-based decisions (questions)</td></tr>
 <tr><td><span class="en">Leaf Nodes</span></td><td>Class labels or final predictions</td></tr></table>
 <h3>Slide example: credit rating</h3>
 <figure class="fig">${SVG_CREDIT}<figcaption>Start from the root. New case: Home Owner = No, Marital Status = Married, Annual Income = 80K, Credit Rating = ?</figcaption></figure>
 <p>Walk it: Home Owner = No → Marital Status. Married → <strong>Good</strong>. Income (80K) is never asked, because the Married branch ends first.</p>`,
 example:"The game \"twenty questions\": each question splits the possibilities (divide), and you stop when one answer remains. The questions are internal nodes; the answer is a leaf.",
 mistake:"\"Non-parametric means it has no parameters at all.\" It means the model's shape and size are not fixed in advance; they grow with the data. Also, not every feature must be asked: a case can reach a leaf early, like Married.",
 linkback:"KNN was non-parametric too (Lecture 2). The difference: KNN is lazy and builds nothing, while a tree is built during training and then predicts fast.",
 q:{text:"In the credit tree, a person with Home Owner = No, Single, Income = 95K. Prediction:",opts:["Good","Bad","Good because Single","Never reaches a leaf"],correct:1,why:"No → Marital Status → Single → Annual Income → 95K ≥ 80K → Bad. \"Good\" forgets that Single leads to the income question."}},

{id:"p3",title:"Finding the best tree: choosing the attribute",
 idea:"The number of possible trees is exponential, so trees are built greedily, top-down and recursively. ID3 picks, at each step, the attribute with the largest information gain; the goal is the purest children.",
 body:`<p>The slide draws six different trees (T1 to T6) for the same data: <span class="qt">Exponentially large number of possible trees makes decision tree learning hard!</span></p>
 <p>So a decision tree is built by <strong><span class="en">greedy, top-down, recursive partitioning</span></strong>: pick the best question now, split, repeat inside each part.</p>
 <h3>How to choose a split: four possibilities</h3>
 <table><tr><th>Method</th><th>Chooses</th></tr>
 <tr><td><span class="en">Random</span></td><td>Any attribute at random</td></tr>
 <tr><td><span class="en">Least-Values</span></td><td>The attribute with the smallest number of possible values</td></tr>
 <tr><td><span class="en">Most-Values</span></td><td>The attribute with the largest number of possible values</td></tr>
 <tr><td><span class="en">Max-Gain</span></td><td>The attribute with the largest expected <span class="en">information gain</span>, i.e. the smallest expected subtrees under its children</td></tr></table>
 <p><strong>The ID3 algorithm uses Max-Gain.</strong> Goal: <span class="qt">Find the attribute that results in the purest child nodes.</span></p>`,
 example:"Looking for a friend in a big mall, \"which floor are you on?\" beats \"what are you wearing?\". The question that shrinks the search most has the largest gain.",
 mistake:"\"ID3 chooses the attribute with the most values.\" That is Most-Values, a different method. ID3 uses Max-Gain. (The limitations part shows that gain itself leans toward many-valued features, which is a weakness.)",
 linkback:"In the app example (p1) we picked Occupation by eye because it gives a pure branch (Study). Max-Gain is the calculated version of that intuition.",
 q:{text:"\"Greedy\" tree building means:",opts:["It tries every possible tree","It picks the best split now without looking ahead","It picks a random attribute","It builds the tree bottom-up"],correct:1,why:"Greedy = best current step. Trying every tree is impossible because their number is exponential, which is why greedy is used."}},

{id:"p4",title:"Impurity and entropy",
 idea:"Entropy measures the impurity of a group of examples. All one class → 0 (minimum impurity). Half and half → 1 (maximum). 9+ and 5− → 0.940.",
 body:`<p><span class="qt">Impurity / Entropy: Measures the level of impurity in a group of examples. The higher the entropy the more the information content.</span></p>
 <p>The slide draws three circles: <span class="en">Very impure group</span> (green and pink mixed), <span class="en">Less impure</span> (mostly green), <span class="en">Minimum impurity</span> (all green).</p>
 $$H(S) = -\\sum_{j=1}^{c} p_j \\log_2 p_j$$
 <h3>The two-class case</h3>
 <ul><li>All examples in the same class: $-1\\log_2 1 = 0$ → <strong>minimum impurity</strong>; <span class="qt">not a good training set for learning</span>.</li>
 <li>50% in either class: $-0.5\\log_2 0.5 - 0.5\\log_2 0.5 = 1$ → <strong>maximum impurity</strong>.</li></ul>
 <h3>Slide example</h3>
 <p>14 examples, 9 positive and 5 negative:</p>
 $$E([9+,5-]) = -\\tfrac{9}{14}\\log_2\\tfrac{9}{14} - \\tfrac{5}{14}\\log_2\\tfrac{5}{14} = 0.940$$
 <p>Values that keep coming up in exams (memorise them to save time):</p>
 <table><tr><th>Split</th><th>Entropy</th></tr><tr><td>4/0 or 0/5</td><td>0</td></tr><tr><td>1/1, 3/3, 4/4</td><td>1</td></tr><tr><td>2/1 (or 1/2, 4/2)</td><td>0.918</td></tr><tr><td>3/1 (or 6/2)</td><td>0.811</td></tr><tr><td>3/2 (or 2/3)</td><td>0.971</td></tr><tr><td>9/5</td><td>0.940</td></tr></table>
 <p><small>Note: $0\\log_2 0$ is taken as 0.</small></p>
 <h3>Practice: what is the entropy?</h3><div class="drill" data-drill="ent"></div>`,
 example:"A class where everyone supports the same football club: you know the answer before asking, entropy 0. Half one club, half the other: no idea, entropy 1.",
 mistake:"Thinking high entropy is good for a node. The opposite: we want children with low entropy (pure). High entropy at a node means it is still mixed and needs splitting.",
 linkback:"\"Purest children\" from p3 now has a number: purer = lower entropy.",
 q:{text:"A group has 6 Yes and 2 No. Its entropy:",opts:["0.811","0.918","1","0.25"],correct:0,why:"Same 3:1 ratio → −0.75 log₂0.75 − 0.25 log₂0.25 = 0.811. 0.918 is the 2:1 ratio."}},

{id:"p5",title:"Target entropy after splitting on X",
 idea:"Compute the entropy of Y inside each value of X, then take the average weighted by row counts. On the slide, E(Y) = 1 and E(Y, X) = 0.5.",
 body:`<p>The slide gives 8 rows: X = (AI, Math, CS), Y = Yes/No.</p>${T_XY}
 <h3>Step 1: Entropy(Y)</h3>
 <p>4 Yes, 4 No: $E(Y) = -\\tfrac48\\log_2\\tfrac48 - \\tfrac48\\log_2\\tfrac48 = 1$</p>
 <h3>Step 2: entropy inside each value of X</h3>
 <table><tr><th>X</th><th>Count</th><th>Yes / No</th><th>E(Y | X = v)</th></tr>
 <tr><td>AI</td><td>4</td><td>2 / 2</td><td>1</td></tr><tr><td>Math</td><td>2</td><td>0 / 2</td><td>0</td></tr><tr><td>CS</td><td>2</td><td>2 / 0</td><td>0</td></tr></table>
 <h3>Step 3: weighted average</h3>
 $$E(Y, X) = \\tfrac48(1) + \\tfrac28(0) + \\tfrac28(0) = 0.5$$
 <p>Knowing X cuts the uncertainty about Y from 1 to 0.5.</p>`,
 example:"Guessing whether a student passes: knowing the department (X) reduces the doubt. All Math students failed, all CS students passed, so the doubt remains only for AI.",
 mistake:"Taking a plain average (1 + 0 + 0) / 3 = 0.333 instead of the weighted one. AI has 4 of the 8 rows, so its weight is 4/8, not 1/3.",
 linkback:"We apply the entropy formula from p4 to each part separately, then combine them by weight.",
 q:{text:"If, in the X/Y example, AI had 4 Yes and 0 No (rest unchanged), E(Y, X) would be:",opts:["0","0.5","1","0.25"],correct:0,why:"Every value of X would be pure (entropy 0), so the weighted average is 0. The 0.5 came from AI being 2/2."}},

{id:"p6",title:"Information gain",
 idea:"Gain(S, A) = Entropy(S) − Σ (|Sv| / |S|) · Entropy(Sv): the entropy before the split minus the weighted average after it. Largest gain = best split.",
 body:`<p><span class="qt">Information Gain Gain(S, A) measures the reduction in entropy when splitting on attribute A.</span></p>
 $$\\text{Gain}(S,A) = \\text{Entropy}(S) - \\sum_{v \\in \\text{values}(A)} \\frac{|S_v|}{|S|}\\,\\text{Entropy}(S_v)$$
 <p>That is <span class="en">Entropy(parent) − [average Entropy(children)]</span>. $S_v$ is the subset where A = v and $|S_v|$ its size.</p>
 <p>The slide's points:</p>
 <ul><li>A node with data from one class only is a <span class="en">pure node</span>; its entropy is <strong>zero</strong>.</li>
 <li>Lower entropy → higher information gain → purer node.</li>
 <li>High entropy → lower gain → less pure node with a mixed class distribution.</li></ul>
 <p>For the X/Y example (p5): $\\text{Gain}(Y, X) = 1 - 0.5 = 0.5$.</p>
 <p>The lab writes the same steps with p and n (counts of positive and negative):</p>
 $$I(A) = \\sum_i \\frac{p_i+n_i}{p+n}\\,\\text{Entropy}(A_i), \\qquad \\text{Gain} = \\text{Entropy}(S) - I(A)$$`,
 example:"Before asking, your doubt is 100%. After \"which floor?\" it is 30%. The gain is the 70% that disappeared.",
 mistake:"Choosing the attribute with the largest expected entropy. No: choose the smallest expected entropy after the split, which is the same as the largest gain. Gain is never negative.",
 linkback:"E(Y, X) = 0.5 from p5 is the part being subtracted here.",
 q:{text:"Entropy(S) = 0.9. Attribute A gives expected entropy 0.3, B gives 0.6. Choose:",opts:["A, gain = 0.6","B, gain = 0.6","B, because its entropy is larger","A, gain = 0.3"],correct:0,why:"Gain(A) = 0.9 − 0.3 = 0.6, Gain(B) = 0.9 − 0.6 = 0.3. Smallest expected entropy = largest gain."}},

{id:"p7",title:"Play Tennis: gain of Outlook",
 idea:"14 days: 9 Yes, 5 No, entropy 0.940. Outlook: Sunny 2+/3− (0.971), Overcast 4+/0− (0), Rain 3+/2− (0.971). Expected 0.694, gain 0.246.",
 body:`<p><span class="qt">Will I play tennis today?</span> The data (the same table appears in the lab; P = 9, N = 5, total = 14):</p>${T_TEN}
 <h3>Entropy(play)</h3>
 <p>9+ and 5− → <strong>0.940</strong> (same as the example in p4).</p>
 <h3>Split on Outlook</h3>${T_OUT}
 <p>Sunny: $p_+ = 2/5$, $p_- = 3/5$ → 0.971. Overcast: $p_+ = 4/4$ → 0. Rainy: $p_+ = 3/5$, $p_- = 2/5$ → 0.971.</p>
 $$\\text{Expected} = \\tfrac{5}{14}(0.971) + \\tfrac{4}{14}(0) + \\tfrac{5}{14}(0.971) = 0.694$$
 $$\\text{Gain(Outlook)} = 0.940 - 0.694 = 0.246$$`,
 example:"If you always play when it is overcast, asking about the sky settles 4 of the 14 days at once. That is what gives Outlook its large gain.",
 mistake:"Forgetting the weights: (0.971 + 0 + 0.971) / 3 = 0.647 is wrong. The weights are 5/14, 4/14 and 5/14.",
 linkback:"Exactly the steps of p5 and p6, on bigger data.",
 q:{text:"Why does Overcast contribute zero to the expected entropy?",opts:["It has only 4 rows","All 4 days are Yes, so it is a pure node","Overcast is not an important value","A mistake on the slide"],correct:1,why:"4+/0− → entropy 0, so whatever its weight (4/14) the product is zero."}},

{id:"p8",title:"Play Tennis: the other attributes and the root",
 idea:"Humidity: High 3+/4− (0.985), Normal 6+/1− (0.592) → 0.7885 → gain 0.151. Wind 0.048, Temperature 0.029. Outlook has the largest gain (0.246), so it is the root.",
 body:`<h3>Humidity in detail (from the slide)</h3>
 <ul><li>High: $p_+ = 3/7$, $p_- = 4/7$ → entropy 0.985</li>
 <li>Normal: $p_+ = 6/7$, $p_- = 1/7$ → entropy 0.592</li></ul>
 $$\\text{Expected} = \\tfrac{7}{14}(0.985) + \\tfrac{7}{14}(0.592) = 0.7885 \\Rightarrow \\text{Gain} = 0.940 - 0.7885 = 0.151$$
 <h3>Comparison</h3>${T_GAINS}
 <p><small>The slide gives only the gains for Wind and Temperature; their split counts and expected entropy are our own check.</small></p>
 <p><span class="qt">Which feature to split on?</span> → <strong>Split on Outlook</strong>.</p>`,
 example:"Like picking the first question in a job interview: the one whose answer sorts the applicants most. Temperature here is an almost useless question (0.029).",
 mistake:"Choosing Humidity because Normal is 6+/1− and looks pure. Compare the total gain: Outlook has a 100% pure branch (Overcast), which is what wins.",
 linkback:"0.246 comes from p7. Here the same number is computed for every attribute and compared: this is the Max-Gain rule from p3.",
 q:{text:"Wind: Weak 6+/2−, Strong 3+/3−. The gain is about:",opts:["0.048","0.151","0.246","0.892"],correct:0,why:"8/14 × 0.811 + 6/14 × 1 = 0.892, and 0.940 − 0.892 = 0.048. 0.892 is the expected entropy, not the gain."}},

{id:"p9",title:"Play Tennis: finishing the tree",
 idea:"Inside Sunny, recompute the gains: Humidity (.97) beats Temp (.57) and Wind (.02). Overcast → Yes. Rain → Wind. Stop when every attribute is on the path or all leaf examples share a label.",
 body:`<p>After the root, each branch is treated as new data (recursion):</p>
 <ul><li><strong>Sunny</strong> (rows 1, 2, 8, 9, 11: 2+, 3−, entropy 0.971) → not pure yet.</li>
 <li><strong>Overcast</strong> (3, 7, 12, 13: 4+, 0−) → pure → <strong>Yes</strong>.</li>
 <li><strong>Rain</strong> (4, 5, 6, 10, 14: 3+, 2−) → not pure yet.</li></ul>
 <h3>Inside Sunny</h3>${T_SUNNY}
 <p>→ <strong>Split on Humidity</strong>: High → No, Normal → Yes.</p>
 <h3>Inside Rain</h3>
 <p>Rows: 4 (W, +), 5 (W, +), 6 (S, −), 10 (W, +), 14 (S, −). Every Weak is Yes and every Strong is No, so <strong>Wind</strong> separates them perfectly.</p>
 <h3>When to stop</h3>
 <ul><li><span class="qt">Every attribute is included in path</span>, or</li><li><span class="qt">All examples in the leaf have same label</span>.</li></ul>
 <figure class="fig">${SVG_TENNIS}<figcaption>The final tree (Overcast → Yes in the middle). Temperature is never used.</figcaption></figure>`,
 example:"Sorting a wardrobe: split summer and winter clothes, then split only the winter pile into heavy and light. No need to split the summer pile if it is all alike.",
 mistake:"Reusing the root-level gains (Humidity 0.151) inside the Sunny branch. Recompute on that branch's rows only; its entropy is 0.971, not 0.940.",
 linkback:"The same Max-Gain from p3, applied recursively inside each branch (divide-and-conquer from p2).",
 q:{text:"A day (Sunny, Hot, Normal, Strong). The final tree says:",opts:["Yes","No","Unknown, Temperature is not in the tree","No, because Wind = Strong"],correct:0,why:"Sunny → Humidity → Normal → Yes. Wind is only asked in the Rain branch, so Strong has no effect here."}},

{id:"p10",title:"Sheet 1 Q3 / Revision Q3: Edibility",
 idea:"H(S) = 1 (3 Yes, 3 No). IG(Color) = 1 − 1/3 = 0.6667, IG(Flavor) = 1 − 0.9183 = 0.0817. Split on Color: Red → Yes, Blue → No, Green → Flavor (Grape Yes, Cherry No).",
 body:`<p><span class="qt">Construct a complete decision tree to classify the Edibility of the items based on their Color and Flavor.</span> (log base 2, show every step)</p>${T_ED}
 <h3>Step 1: Entropy(S)</h3>
 $$H(S) = -\\tfrac36\\log_2\\tfrac36 - \\tfrac36\\log_2\\tfrac36 = 1$$
 <h3>Step 2: IG(Color)</h3>
 <p>Red (2 Yes) → 0. Green (1 Yes, 1 No) → 1. Blue (2 No) → 0.</p>
 $$\\text{Weighted} = \\tfrac26(0)+\\tfrac26(1)+\\tfrac26(0) = 0.3333 \\Rightarrow IG = 0.6667$$
 <h3>Step 3: IG(Flavor)</h3>
 <p>Grape: 2 Yes, 1 No. Cherry: 1 Yes, 2 No.</p>
 $$\\text{Entropy(Grape)} = -\\tfrac23\\log_2\\tfrac23 - \\tfrac13\\log_2\\tfrac13 = 0.9183 = \\text{Entropy(Cherry)}$$
 $$\\text{Weighted} = \\tfrac36(0.9183)+\\tfrac36(0.9183) = 0.9183 \\Rightarrow IG = 0.0817$$
 <h3>Step 4: the tree</h3>
 <p>Color has the larger gain → root. Red and Blue are pure. Green has Grape Yes and Cherry No → ask Flavor (the only attribute left).</p>
 <figure class="fig">${SVG_EDIBLE}<figcaption>Green → Flavor in the middle.</figcaption></figure>`,
 example:"Sorting unknown fruit: the colour settles red and blue at once; only the green ones need tasting.",
 mistake:"Writing Weighted Entropy(Color) = 1 because \"Green entropy = 1\". Multiply by the weight 2/6 → 0.333. And draw the complete tree; the exam asks for it.",
 linkback:"The Play Tennis method (p7 to p9) on smaller data: entropy → weighted → gain → split → repeat inside impure branches.",
 q:{text:"In the Edibility problem, why is Flavor asked only under Green?",opts:["Flavor has a larger gain than Color","Red and Blue became pure (entropy 0) and stop; Green is still 1 Yes and 1 No","Green is the first value","Trees must be balanced"],correct:1,why:"We stop at any pure node. Only Green is still mixed."}},

{id:"p11",title:"Decision tree limitations (1): overfitting and instability",
 idea:"Overfitting (high variance): the tree grows and memorises noise, with high training accuracy and poor accuracy on new data. Instability: changing one record can change the whole tree.",
 body:`<h3>1. Overfitting (High Variance)</h3>
 <p><span class="qt">A decision tree can easily become too complex, fitting noise or outliers instead of the true underlying pattern.</span> Result: excellent accuracy on training data, poor performance on new data.</p>
 <p>Kinds of noise in the samples:</p>
 <ul><li>Two samples with the same attribute values but different classifications.</li>
 <li>Incorrect values from errors in the acquisition process or the preprocessing phase.</li>
 <li>A sample labelled incorrectly (+ instead of −).</li></ul>
 <h3>2. Instability (Sensitive to Small Data Changes)</h3>
 <p><span class="qt">Even a small change in the dataset, like adding or removing one record, can cause a completely different tree structure.</span></p>
 <p>Why: if the root changes because another attribute's gain becomes slightly larger, everything below it changes too.</p>`,
 example:"A student who memorised last year's exam word for word, typo included, scores full marks on that paper and fails any new one. That is overfitting.",
 mistake:"\"The tree with 100% training accuracy is the best.\" It is usually the one that memorised the noise. Test performance is what matters.",
 linkback:"Overfitting was defined in Lecture 2. In a tree it happens when splitting continues until almost every leaf holds a single example.",
 q:{text:"Two samples have the same Outlook, Temp, Humidity and Wind, but one is Yes and the other No. This is:",opts:["Instability","A kind of noise","Bias toward many levels","Lack of smoothness"],correct:1,why:"The first kind of noise on the slide: same attribute values, different classifications."}},

{id:"p12",title:"Decision tree limitations (2): bias, greedy, smoothness",
 idea:"3. Biased toward features with many levels. 4. Greedy, so it can get stuck in a local optimum. 5. Rectangular, abrupt boundaries: a small change can jump to another leaf.",
 body:`<h3>3. Biased Toward Features with Many Levels</h3>
 <p>Decision trees prefer attributes with many distinct values because they create many splits and reduce impurity quickly, even when those splits carry no real predictive power.</p>
 <h3>4. Greedy Algorithm: Local Optima</h3>
 <p>The tree splits on the best immediate improvement in information gain, without considering future consequences, so it may miss a better overall tree.</p>
 <h3>5. Lack of Smoothness</h3>
 <p><span class="qt">Decision boundaries are rectangular and abrupt.</span> A small change in input can move you from one leaf to another, giving discontinuous output.</p>
 <p>Next to the limitations the slide shows a <span class="en">Decision Forest</span> (many trees): a hint of the fix, Random Forest.</p>
 <h3>Practice: which limitation?</h3><div class="drill" data-drill="lim"></div>`,
 example:"Use \"student ID\" as a feature: each value holds one student, so splitting on it gives 100% pure children and the largest gain, yet it predicts nothing for a new student.",
 mistake:"Confusing instability with overfitting. Instability = the tree itself changes when the data changes slightly. Overfitting = the tree memorises training data and does not generalise.",
 linkback:"Max-Gain (p3) causes limitations 3 and 4: gain rewards many values, and the step-by-step choice is greedy.",
 q:{text:"A house at 999,000 is predicted \"cheap\", one at 1,001,000 \"expensive\", with a big jump in the prediction. This is:",opts:["Lack of smoothness","Bias toward many levels","Noise","Greedy"],correct:0,why:"Boundaries are rectangular and abrupt, so a tiny change moved the input to another leaf."}},

{id:"p13",title:"Ensemble learning: bagging and boosting",
 idea:"Ensemble = combine many models instead of one. Bagging: models on random subsets drawn with replacement. Boosting: sequential, each model corrects its predecessor's errors (AdaBoost, XGBoost).",
 body:`<ul><li><span class="qt">Ensemble means combining multiple models.</span></li><li>A collection of models makes the prediction instead of one model.</li></ul>
 ${T_BB}
 <h3>Bagging (Bootstrap Aggregation)</h3>
 <p>The technique Random Forest uses to improve accuracy and reduce overfitting. Steps:</p>
 <ol><li><strong><span class="en">Random Subset Selection</span></strong>: randomly select subsets of the original data.</li>
 <li><strong><span class="en">Bootstrapping</span></strong>: each subset is drawn <strong>with replacement</strong>, so a sample can appear several times (<span class="en">row sampling</span>).</li>
 <li><strong><span class="en">Independent Model Training</span></strong>: a separate model (e.g. a decision tree) on each subset.</li>
 <li><strong><span class="en">Prediction</span></strong>: each model makes its own prediction.</li>
 <li><strong><span class="en">Aggregation</span></strong>: <span class="en">majority voting</span> or <span class="en">averaging</span>.</li></ol>
 <h3>Practice: bagging or boosting?</h3><div class="drill" data-drill="bb"></div>`,
 example:"Bagging: ask 10 doctors, each shown a different part of the tests, and take the majority. Boosting: one doctor examines, the next focuses on the cases the first got wrong, the third on the second's mistakes.",
 mistake:"\"Bootstrapping means without repetition.\" The opposite: with replacement, so the same row may repeat in a subset while another row is missing entirely.",
 linkback:"Instability and overfitting (p11) make a single tree unreliable. An ensemble fixes this by combining many different trees.",
 q:{text:"\"Sampling with replacement\" in bootstrapping means:",opts:["Each row appears exactly once","The same row can be picked more than once in one subset","Wrong rows are removed","Labels are swapped"],correct:1,why:"After a row is picked it is put back, so it can be drawn again."}},

{id:"p14",title:"Random Forest",
 idea:"Random Forest = a supervised ensemble of decision trees, each trained on a random subset. Classification: majority vote. Regression: average. It reduces overfitting.",
 body:`<ul><li><span class="qt">Random Forest is a supervised machine learning algorithm based on ensemble learning.</span></li>
 <li>A collection of decision trees, each trained on a randomly selected subset of the data.</li>
 <li>Combining many trees reduces the risk of overfitting.</li>
 <li>One of the most popular algorithms because it is user-friendly and adaptable.</li>
 <li>Works for both <strong>regression and classification</strong>.</li></ul>
 <h3>How it works (the slide's 6 steps)</h3>
 <ol><li>Choose K data points at random from the training set.</li>
 <li>Build a decision tree for those points (subset).</li>
 <li>Choose N, the number of trees you want.</li>
 <li>Repeat steps 1 and 2.</li>
 <li>For a new point, get each tree's prediction.</li>
 <li>Combine: <strong>classification → majority vote</strong>, <strong>regression → average</strong>.</li></ol>
 <h3>Slide example</h3>
 <p>A fruit instance goes into every tree: Tree-1 → Class-A (apple), Tree-2 → Class-A, … Tree-n → Class-B (banana). <span class="en">Majority voting</span> → <strong>final class = A</strong>.</p>`,
 example:"A quiz show's \"ask the audience\": each person can be wrong, but the majority is usually right because individual mistakes differ and cancel out.",
 mistake:"\"Random Forest is only for classification.\" The slide says both; only step 6 differs: vote for classification, average for regression.",
 linkback:"Random Forest = bagging (p13) + decision trees (p2 to p10). It addresses overfitting and instability (p11).",
 q:{text:"A 5-tree Random Forest for regression predicts 10, 12, 11, 13, 14. The output:",opts:["12","13","No majority","14"],correct:0,why:"Regression → average = 60 / 5 = 12. Majority vote is for classification."}}
];

const LECTURE={
key:"machine-learning/03",
title:"Machine Learning - Lecture 3",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:3,
math:true,
meta:{
 ar:{title:"مذاكرة Machine Learning · Lecture 3",
     sub:"Decision Tree و Random Forest · Fall 2025 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">Lecture 3: Decision Tree, Random Forest</span>، ومسألة <span class="en">Sheet 1 Q3</span> و <span class="en">Midterm Revision Q3</span>.'},
 en:{title:"Machine Learning · Lecture 3",
     sub:"Decision Tree and Random Forest · Fall 2025 · study guide",
     foot:'Content from the <span class="en">Lecture 3: Decision Tree, Random Forest</span> slides, plus <span class="en">Sheet 1 Q3</span> and <span class="en">Midterm Revision Q3</span>.'}
},
parts:{ar:AR,en:EN},

drills:{
 ent:{choices:[{v:"0",label:"0"},{v:"1",label:"1"},{v:"811",label:"0.811"},{v:"918",label:"0.918"},{v:"971",label:"0.971"}],
  ar:[{t:"4 Yes، 0 No",a:"0",why:"pure."},{t:"3 Yes، 3 No",a:"1",why:"نص ونص."},{t:"3 Yes، 1 No",a:"811",why:"3:1."},{t:"2 Yes، 1 No",a:"918",why:"2:1."},{t:"2 Yes، 3 No",a:"971",why:"2:3."},{t:"6 Yes، 2 No",a:"811",why:"نفس 3:1."},{t:"0 Yes، 5 No",a:"0",why:"pure."},{t:"4 Yes، 2 No",a:"918",why:"نفس 2:1."},{t:"5 Yes، 5 No",a:"1",why:"نص ونص."},{t:"3 Yes، 2 No",a:"971",why:"3:2."}],
  en:[{t:"4 Yes, 0 No",a:"0",why:"Pure."},{t:"3 Yes, 3 No",a:"1",why:"Half and half."},{t:"3 Yes, 1 No",a:"811",why:"3:1."},{t:"2 Yes, 1 No",a:"918",why:"2:1."},{t:"2 Yes, 3 No",a:"971",why:"2:3."},{t:"6 Yes, 2 No",a:"811",why:"Same as 3:1."},{t:"0 Yes, 5 No",a:"0",why:"Pure."},{t:"4 Yes, 2 No",a:"918",why:"Same as 2:1."},{t:"5 Yes, 5 No",a:"1",why:"Half and half."},{t:"3 Yes, 2 No",a:"971",why:"3:2."}]},
 lim:{choices:[{v:"o",label:"Overfitting"},{v:"i",label:"Instability"},{v:"b",label:"Many-levels bias"},{v:"g",label:"Greedy"},{v:"s",label:"No smoothness"}],
  ar:[{t:"الشجرة جابت 100% على الـ training و 60% على الـ test",a:"o",why:"حفظت الـ noise."},{t:"شلنا صف واحد من الداتا فالـ root اتغير",a:"i",why:"تغيير صغير ← شجرة مختلفة."},{t:"الشجرة اختارت \"رقم العميل\" كـ root",a:"b",why:"قيم كتير ← gain عالي من غير معنى."},{t:"أحسن split دلوقتي ودّانا لشجرة أسوأ في المجمل",a:"g",why:"local optimum."},{t:"عمر 29.9 و 30.1 ادّوا تنبؤين مختلفين جداً",a:"s",why:"حدود مفاجئة."},{t:"الشجرة كمّلت split لحد ما كل leaf فيها مثال واحد",a:"o",why:"too complex."}],
  en:[{t:"100% on training and 60% on test",a:"o",why:"It memorised noise."},{t:"Removing one record changed the root",a:"i",why:"Small change → different tree."},{t:"The tree chose \"customer ID\" as the root",a:"b",why:"Many values → high gain with no meaning."},{t:"The best split now led to a worse tree overall",a:"g",why:"Local optimum."},{t:"Ages 29.9 and 30.1 give very different predictions",a:"s",why:"Abrupt boundaries."},{t:"Splitting continued until every leaf holds one example",a:"o",why:"Too complex."}]},
 bb:{choices:[{v:"bag",label:"Bagging"},{v:"boost",label:"Boosting"}],
  ar:[{t:"Random Forest",a:"bag",why:"مبني على bagging."},{t:"AdaBoost",a:"boost",why:"مثال السلايد للـ boosting."},{t:"XGBoost",a:"boost",why:"مثال السلايد للـ boosting."},{t:"كل موديل بيركز على أخطاء اللي قبله",a:"boost",why:"sequential."},{t:"موديلات بتتدرب independent على bootstrap samples",a:"bag",why:"parallel."},{t:"Bootstrap Aggregation",a:"bag",why:"ده اسمه التاني."}],
  en:[{t:"Random Forest",a:"bag",why:"Built on bagging."},{t:"AdaBoost",a:"boost",why:"The slide's boosting example."},{t:"XGBoost",a:"boost",why:"The slide's boosting example."},{t:"Each model focuses on its predecessor's errors",a:"boost",why:"Sequential."},{t:"Models trained independently on bootstrap samples",a:"bag",why:"Parallel."},{t:"Bootstrap Aggregation",a:"bag",why:"Its other name."}]}
},

final:{
ar:[
 {text:"الـ Decision tree بيطبّق أنهي strategy؟",opts:["Divide-and-conquer","Lazy learning","Gradient descent","Distance voting"],correct:0,part:"p2",why:"hierarchical data structure implementing the divide-and-conquer strategy."},
 {text:"الـ Leaf node بتمثل:",opts:["كل الداتا","سؤال على feature","الـ class label أو التنبؤ النهائي","الـ entropy"],correct:2,part:"p2",why:"Leaf = final prediction. الـ root فيها كل الداتا."},
 {text:"ID3 بيختار الـ attribute بطريقة:",opts:["Random","Least-Values","Most-Values","Max-Gain"],correct:3,part:"p3",why:"ID3 uses the Max-Gain method."},
 {text:"Entropy لمجموعة كلها نفس الـ class:",opts:["1","0","0.5","مش معرّفة"],correct:1,part:"p4",why:"−1 log₂1 = 0، minimum impurity."},
 {text:"Entropy لـ 2 classes بنسبة 50/50:",opts:["0","0.5","1","2"],correct:2,part:"p4",why:"maximum impurity = 1."},
 {text:"X فيها 3 قيم: A (4 صفوف، entropy 1)، B و C (2 صف لكل واحدة، entropy 0). E(Y, X):",opts:["0.333","0.5","1","0.25"],correct:1,part:"p5",why:"4/8 × 1 = 0.5. المتوسط العادي 0.333 غلط."},
 {text:"Information Gain بيساوي:",opts:["Entropy(children) − Entropy(parent)","Entropy(parent) − weighted Entropy(children)","مجموع entropy الـ children","1 − Gini"],correct:1,part:"p6",why:"reduction in entropy when splitting."},
 {text:"في Play Tennis، Gain(Outlook):",opts:["0.151","0.940","0.246","0.694"],correct:2,part:"p7",why:"0.940 − 0.694. الـ 0.694 هي الـ expected entropy."},
 {text:"ترتيب الـ gains عند الـ root في Play Tennis:",opts:["Humidity > Outlook > Wind > Temp","Outlook > Humidity > Wind > Temp","Outlook > Wind > Humidity > Temp","Temp > Wind > Humidity > Outlook"],correct:1,part:"p8",why:"0.246 > 0.151 > 0.048 > 0.029."},
 {text:"تحت فرع Rain في شجرة Play Tennis بنسأل:",opts:["Humidity","Temperature","Wind","مفيش، Rain leaf"],correct:2,part:"p9",why:"Weak كلها Yes و Strong كلها No."},
 {text:"في مسألة Edibility، IG(Color):",opts:["0.0817","0.6667","0.9183","0.3333"],correct:1,part:"p10",why:"1 − 0.3333. الـ 0.3333 هي الـ weighted entropy."},
 {text:"\"تغيير صف واحد بيغير شكل الشجرة كلها\" اسمها:",opts:["Overfitting","Instability","Lack of smoothness","Bias"],correct:1,part:"p11",why:"Sensitive to small data changes."},
 {text:"ليه الشجرة بتميل للـ features اللي قيمها كتير؟",opts:["لأنها أسرع","لأنها بتعمل splits كتير وتقلل الـ impurity بسرعة حتى لو ملهاش معنى","لأن ID3 بيستخدم Most-Values","مش بتميل"],correct:1,part:"p12",why:"Biased toward features with many levels."},
 {text:"Boosting:",opts:["موديلات parallel على bootstrap samples","sequential، كل موديل بيصلح أخطاء اللي قبله","شجرة واحدة عميقة","majority vote بس"],correct:1,part:"p13",why:"AdaBoost و XGBoost."},
 {text:"Random Forest للـ classification بيجمع التنبؤات بـ:",opts:["Average","Majority vote","أكبر قيمة","أول شجرة"],correct:1,part:"p14",why:"Classification ← majority vote، regression ← average."}],
en:[
 {text:"A decision tree implements which strategy?",opts:["Divide-and-conquer","Lazy learning","Gradient descent","Distance voting"],correct:0,part:"p2",why:"A hierarchical data structure implementing the divide-and-conquer strategy."},
 {text:"A leaf node represents:",opts:["All the data","A feature question","A class label or final prediction","The entropy"],correct:2,part:"p2",why:"Leaf = final prediction. The root holds all the data."},
 {text:"ID3 selects attributes by:",opts:["Random","Least-Values","Most-Values","Max-Gain"],correct:3,part:"p3",why:"ID3 uses the Max-Gain method."},
 {text:"Entropy of a group where all examples share one class:",opts:["1","0","0.5","Undefined"],correct:1,part:"p4",why:"−1 log₂1 = 0, minimum impurity."},
 {text:"Entropy of two classes split 50/50:",opts:["0","0.5","1","2"],correct:2,part:"p4",why:"Maximum impurity = 1."},
 {text:"X has three values: A (4 rows, entropy 1), B and C (2 rows each, entropy 0). E(Y, X):",opts:["0.333","0.5","1","0.25"],correct:1,part:"p5",why:"4/8 × 1 = 0.5. The plain average 0.333 is wrong."},
 {text:"Information gain equals:",opts:["Entropy(children) − Entropy(parent)","Entropy(parent) − weighted Entropy(children)","Sum of children's entropy","1 − Gini"],correct:1,part:"p6",why:"The reduction in entropy when splitting."},
 {text:"In Play Tennis, Gain(Outlook):",opts:["0.151","0.940","0.246","0.694"],correct:2,part:"p7",why:"0.940 − 0.694. 0.694 is the expected entropy."},
 {text:"Order of gains at the Play Tennis root:",opts:["Humidity > Outlook > Wind > Temp","Outlook > Humidity > Wind > Temp","Outlook > Wind > Humidity > Temp","Temp > Wind > Humidity > Outlook"],correct:1,part:"p8",why:"0.246 > 0.151 > 0.048 > 0.029."},
 {text:"Under the Rain branch of the Play Tennis tree we ask:",opts:["Humidity","Temperature","Wind","Nothing, Rain is a leaf"],correct:2,part:"p9",why:"All Weak are Yes and all Strong are No."},
 {text:"In the Edibility problem, IG(Color):",opts:["0.0817","0.6667","0.9183","0.3333"],correct:1,part:"p10",why:"1 − 0.3333. 0.3333 is the weighted entropy."},
 {text:"\"Changing one record changes the whole tree\" is called:",opts:["Overfitting","Instability","Lack of smoothness","Bias"],correct:1,part:"p11",why:"Sensitive to small data changes."},
 {text:"Why do trees favour features with many values?",opts:["They are faster","They create many splits and reduce impurity quickly even without real meaning","ID3 uses Most-Values","They don't"],correct:1,part:"p12",why:"Biased toward features with many levels."},
 {text:"Boosting is:",opts:["Parallel models on bootstrap samples","Sequential; each model corrects its predecessor's errors","One deep tree","Majority vote only"],correct:1,part:"p13",why:"AdaBoost and XGBoost."},
 {text:"A Random Forest classifier combines predictions by:",opts:["Average","Majority vote","Largest value","The first tree"],correct:1,part:"p14",why:"Classification → majority vote, regression → average."}]
},

keyPoints:{
ar:[
 "Decision tree: non-parametric، divide-and-conquer، للـ classification والـ regression. Root (كل الداتا) ← Internal (أسئلة) ← Leaf (التنبؤ).",
 "البناء greedy top-down recursive. طرق الاختيار: Random، Least-Values، Most-Values، Max-Gain. ID3 = Max-Gain، الهدف أنقى children.",
 "Entropy = −Σ p log₂ p. كله class واحد = 0، نص ونص = 1، 9/5 = 0.940، 3/2 = 0.971، 2/1 = 0.918، 3/1 = 0.811.",
 "Gain(S, A) = Entropy(S) − Σ |Sv|/|S| · Entropy(Sv). الأوزان بعدد الصفوف مش متوسط عادي.",
 "Play Tennis: Outlook 0.246 > Humidity 0.151 > Wind 0.048 > Temp 0.029. Sunny ← Humidity، Overcast ← Yes، Rain ← Wind.",
 "Edibility: IG(Color) 0.6667، IG(Flavor) 0.0817 ← Color؛ Red Yes، Blue No، Green ← Flavor (Grape Yes، Cherry No).",
 "العيوب: Overfitting، Instability، Bias للـ many levels، Greedy/local optima، Lack of smoothness.",
 "Bagging = bootstrap with replacement + موديلات independent + vote/average. Boosting = sequential (AdaBoost، XGBoost). Random Forest = bagging على trees: vote للـ classification، average للـ regression."],
en:[
 "Decision tree: non-parametric, divide-and-conquer, for classification and regression. Root (all data) → internal (questions) → leaf (prediction).",
 "Built greedy, top-down, recursive. Choice methods: Random, Least-Values, Most-Values, Max-Gain. ID3 = Max-Gain; goal: purest children.",
 "Entropy = −Σ p log₂ p. One class = 0, half/half = 1, 9/5 = 0.940, 3/2 = 0.971, 2/1 = 0.918, 3/1 = 0.811.",
 "Gain(S, A) = Entropy(S) − Σ |Sv|/|S| · Entropy(Sv). Weight by row counts, not a plain average.",
 "Play Tennis: Outlook 0.246 > Humidity 0.151 > Wind 0.048 > Temp 0.029. Sunny → Humidity, Overcast → Yes, Rain → Wind.",
 "Edibility: IG(Color) 0.6667, IG(Flavor) 0.0817 → Color; Red Yes, Blue No, Green → Flavor (Grape Yes, Cherry No).",
 "Limitations: overfitting, instability, bias toward many levels, greedy/local optima, lack of smoothness.",
 "Bagging = bootstrap with replacement + independent models + vote/average. Boosting = sequential (AdaBoost, XGBoost). Random Forest = bagging over trees: vote for classification, average for regression."]
},

glossary:[
 ["Decision tree","موديل بيسأل أسئلة على الـ features لحد ما يوصل لإجابة","A model that asks feature questions until it reaches an answer"],
 ["Non-parametric","حجم الموديل بيكبر حسب الداتا","Model size grows with the data"],
 ["Divide-and-conquer","قسّم الداتا وحل كل جزء لوحده","Split the data and solve each part"],
 ["Root / Internal / Leaf node","البداية / سؤال / الإجابة","Start / question / answer"],
 ["Greedy","أحسن خطوة دلوقتي من غير نظر لقدام","Best step now, no look-ahead"],
 ["ID3","algorithm بيبني الشجرة بـ Max-Gain و entropy","Builds the tree using entropy and Max-Gain"],
 ["Entropy","مقياس الـ impurity: −Σ p log₂ p","Impurity measure: −Σ p log₂ p"],
 ["Impurity","قد إيه الـ classes متلخبطة في الـ node","How mixed the classes are in a node"],
 ["Pure node","node فيها class واحد، entropy = 0","A node with one class, entropy 0"],
 ["Information gain","الـ entropy قبل ناقص الموزونة بعد","Entropy before minus weighted entropy after"],
 ["Expected / weighted entropy","Σ |Sv|/|S| · Entropy(Sv)","Σ |Sv|/|S| · Entropy(Sv)"],
 ["Overfitting (high variance)","حفظ الـ noise وضعف على الجديد","Fitting noise; poor on new data"],
 ["Instability","تغيير صغير في الداتا ← شجرة مختلفة","Small data change → different tree"],
 ["Local optimum","حل كويس محلياً مش الأحسن في المجمل","Locally good, not globally best"],
 ["Ensemble learning","جمع موديلات كتير","Combining multiple models"],
 ["Bagging","Bootstrap Aggregation: subsets with replacement + vote/average","Bootstrap aggregation: subsets with replacement + vote/average"],
 ["Bootstrapping","sampling with replacement (row sampling)","Sampling with replacement (row sampling)"],
 ["Boosting","موديلات sequential كل واحد بيصلح اللي قبله","Sequential models, each fixing the previous one"],
 ["AdaBoost / XGBoost","أمثلة boosting","Boosting examples"],
 ["Random Forest","ensemble من decision trees على subsets عشوائية","Ensemble of decision trees on random subsets"],
 ["Majority voting / averaging","تجميع classification / regression","Combining for classification / regression"]
],

tables:[
 {title:{ar:"معادلات الـ Decision tree",en:"Decision tree formulas"},head:{ar:["المقياس","المعادلة","ملاحظة"],en:["Measure","Formula","Note"]},en:[0,1],
  rows:[["Entropy","−Σ pⱼ log₂ pⱼ",{ar:"0 = نقي، 1 = نص ونص (2 classes)",en:"0 = pure, 1 = half/half (2 classes)"}],
   ["Weighted entropy","Σ |Sv|/|S| · Entropy(Sv)",{ar:"الأوزان بعدد الصفوف",en:"Weights are row counts"}],
   ["Information Gain","Entropy(S) − weighted entropy",{ar:"أكبر gain ← الـ split",en:"Largest gain → split"}],
   ["Gini (Lab 3)","1 − Σ pⱼ²",{ar:"CART، 0 = نقي",en:"CART, 0 = pure"}]]},
 {title:{ar:"Play Tennis: الـ gains",en:"Play Tennis gains"},head:{ar:["المستوى","Attribute","Gain"],en:["Level","Attribute","Gain"]},en:[1],
  rows:[["Root","Outlook","0.246"],["Root","Humidity","0.151"],["Root","Wind","0.048"],["Root","Temperature","0.029"],["Sunny","Humidity","0.97"],["Sunny","Temperature","0.57"],["Sunny","Wind","0.02"]]}
]
};
