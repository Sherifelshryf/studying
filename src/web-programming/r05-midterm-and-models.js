/* Web & Network Programming (CSC3101) · Midterm Model A and the five coding models, solved. Sources: CSC3101_Midterm_Model_Answer.pdf, Model_1-5.pdf (Labs 7-11 assignments). */
const EX=o=>typeof o==="string"?o.replace(/\[\[(.+?)\]\]/g,'<span class="en">$1</span>'):Array.isArray(o)?o.map(EX):o&&typeof o==="object"?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,EX(v)])):o;
const FG=(s,c)=>`<figure class="fig">${s}<figcaption>${c}</figcaption></figure>`;
const IG=(s,c)=>FG(`<img ${s} alt="${c.replace(/<[^>]+>|\[\[|\]\]|"/g,"")}">`,c);
const TB=(h,r)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${r.map(q=>`<tr>${q.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
const CRS={ar:"Web & Network Programming",en:"Web & Network Programming"};
const META=(n,topic,src,x="")=>({
 ar:{title:"مذاكرة Web Programming · "+n,sub:topic+" · CSC3101 · شرح بالعامية والمصطلحات بالإنجليزي",foot:'المحتوى مأخوذ من [['+src+']] (ECU)، والإضافات مكتوب جنبها إنها إضافية.'},
 en:{title:"Web Programming · "+n,sub:topic+" · CSC3101 · study guide",foot:"Content comes from "+src+" (ECU); anything extra is marked."}});
const escH=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PC=s=>`<pre dir="ltr"><code>${escH(s)}</code></pre>`;
const IC=s=>`<code dir="ltr">${escH(s)}</code>`;
const AR=[],EN=[];
/* one part: [title, idea, body, example, mistake, linkback, question, options, why] in Arabic then English, then the index of the right option */
const PT=(ar,en,correct)=>{const id="p"+(AR.length+1),f=a=>({id,title:a[0],idea:a[1],body:a[2],example:a[3],mistake:a[4],linkback:a[5],q:{text:a[6],opts:a[7],correct,why:a[8]}});AR.push(f(ar));EN.push(f(en));};
const MODELS=[
{n:5,lab:"Lab 7",name:"Student",route:"/api/student",data:{name:"Sara Ali",studentId:"2023001",department:"Computer Science",university:"Egyptian Chinese University"}},
{n:1,lab:"Lab 8",name:"Book",route:"/api/book",data:{title:"Clean Code",author:"Robert C. Martin",genre:"Programming",publicationYear:2008}},
{n:2,lab:"Lab 9",name:"Product",route:"/api/product",data:{productName:"Wireless Mouse",price:450,category:"Electronics",availability:"in stock"}},
{n:3,lab:"Lab 10",name:"Employee",route:"/api/employee",data:{employeeName:"Omar Adel",employeeId:"E-104",jobTitle:"Web Developer",company:"Nile Soft"}},
{n:4,lab:"Lab 11",name:"City",route:"/api/city",data:{cityName:"Cairo",country:"Egypt",population:"about 10 million",famousLandmark:"The Pyramids of Giza"}}];
const mData=m=>"{\n"+Object.entries(m.data).map(([k,v])=>`    ${k}: ${JSON.stringify(v)}`).join(",\n")+"\n  }";
const mServer=m=>`const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("${m.route}", (req, res) => {
  res.json(${mData(m)});
});

app.listen(3000, () => {
  console.log("Open http://localhost:3000");
});`;
const mHtml=m=>`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${m.name} Information</title>
</head>
<body>
  <h1>${m.name} Information</h1>
  <button id="btn">Get ${m.name} Information</button>
  <section id="info"></section>
  <script src="script.js"><\/script>
</body>
</html>`;
const mScript=m=>`const btn = document.getElementById("btn");
const info = document.getElementById("info");

btn.addEventListener("click", async () => {
  try {
    const response = await fetch("${m.route}");
    if (!response.ok) {
      throw new Error("Status " + response.status);
    }
    const data = await response.json();

    info.textContent = "";              // clear the old result
    for (const key in data) {
      const p = document.createElement("p");
      p.textContent = key + ": " + data[key];
      info.appendChild(p);
    }
  } catch (error) {
    info.textContent = "Could not load: " + error.message;
  }
});`;
const CB=s=>`<code dir="ltr" style="display:block;white-space:pre-wrap;text-align:left;margin:6px 0;line-height:1.55">${escH(s)}</code>`;
const EL=s=>`<span dir="ltr" style="display:block;text-align:left">${s}</span>`;
const OP=(n,q,c,o)=>EL(`<strong>${n}. ${escH(q)}</strong>`+(c?CB(c):"<br>")+o.map((x,k)=>"ABCD"[k]+". "+escH(x)).join("<br>"));
const DT=(t,h)=>`<details style="margin:8px 0"><summary style="cursor:pointer;color:var(--accent)">${t}</summary>${h}</details>`;
const WB=(t,c,parts,n)=>`<div style="border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin:12px 0">`+EL(`<strong>${escH(t)}</strong>`+(c?CB(c):"")+parts.map(([q,a])=>`<div>${escH(q)}${DT("Official answer",a)}</div>`).join(""))+(n?DT("ليه؟",`<p>${n}</p>`):"")+`</div>`;
const S0=MODELS[0];
const FILL=ar=>TB(ar?["[[Model]]","[[Route]]","الحقول المطلوبة"]:["Model","Route","Required fields"],MODELS.map(m=>[`<span dir="ltr">${m.name} (${m.lab})</span>`,IC(m.route),`<span dir="ltr">${Object.keys(m.data).join(", ")}</span>`]));
const FULL=()=>MODELS.map(m=>DT(`<span dir="ltr">${m.lab} · ${m.name} Information App</span>`,EL("<strong>server.js</strong>")+PC(mServer(m))+EL("<strong>public/index.html</strong>")+PC(mHtml(m))+EL("<strong>public/script.js</strong>")+PC(mScript(m)))).join("");

PT(["الخمس Models: نفس المسألة بخمس أسماء",
"زرار، يعمل [[fetch]]، السيرفر يرد [[JSON]]، والصفحة تعرضه. احفظ واحد تعرف الخمسة.",
`<p>الـ [[Models]] الخمسة هي [[Lab 7 – Lab 11, Practical Assignment]]. كل واحد ساعة، ومن غير [[database]].</p>`+FILL(1)+PC(`student-app/
  server.js
  public/
    index.html
    script.js`)+TB(["المطلوب","الدرجة"],[["صفحة [[HTML]] والزرار","2"],["[[Express server]]","2"],["[[GET API]]","3"],["[[fetch]]","2"],["عرض البيانات","1"],["المجموع","10"]])+PC(`npm init -y
npm install express
node server.js
# open http://localhost:3000`),
"زي خمس كراريس بنفس الغلاف: اللي بيتغير الاسم اللي على الملزقة.",
"تفتح [[index.html]] بدبل كليك. العنوان هيبقى [[file://]] والـ [[fetch]] مش هيوصل للسيرفر. افتح [[localhost:3000]].",
"ده تجميع [[Week 5 + Week 6 + Week 7]].",
"أكبر درجة لوحدها على إيه؟",["شكل الصفحة","الـ GET API","الـ fetch","العرض"],"3 من 10."],
["The five models: one problem, five names",
"A button calls fetch, the server answers with JSON, the page shows it. Learn one and you know all five.",
`<p>The five models are the practical assignments of Labs 7 to 11. Each is one hour, with no database.</p>`+FILL(0)+PC(`student-app/
  server.js
  public/
    index.html
    script.js`)+TB(["Requirement","Marks"],[["HTML page and button","2"],["Express server","2"],["GET API","3"],["Fetch data from backend","2"],["Display the information","1"],["Total","10"]])+PC(`npm init -y
npm install express
node server.js
# open http://localhost:3000`),
"Five notebooks with the same cover: only the name on the label changes.",
"Opening index.html with a double click. The address becomes file:// and fetch does not reach the server. Open localhost:3000.",
"It combines Weeks 5, 6 and 7.",
"What carries the most marks?",["The page's look","The GET API","The fetch","The display"],"3 of 10."],1);

PT(["ملف server.js: خمس درجات في 10 سطور",
"ترتيب ثابت: [[require, app, static, get, listen]].",
PC(mServer(S0))+`<ul><li>[[express.static("public")]] هي اللي بتبعت [[index.html]] و [[script.js]].</li><li>اختار مسار الـ [[route]] براحتك، بس لازم يطابق اللي في [[fetch]] حرف بحرف.</li></ul>`,
"محل: الفاترينة ([[static]]) والكاشير ([[/api/student]]) والباب المفتوح ([[listen]]).",
"تنسى [[express.static]]. الصفحة نفسها هتطلع "+IC("Cannot GET /")+".",
"نفس سيرفر [[Week 7]].",
"السيرفر شغال، و /api/student بيرد، بس localhost:3000 بيقول Cannot GET /. الناقص:",["res.json","express.json()","app.listen","express.static(\"public\")"],"مفيش حد بيبعت [[index.html]]."],
["server.js: five marks in ten lines",
"A fixed order: require, app, static, get, listen.",
PC(mServer(S0))+`<ul><li>express.static("public") is what sends index.html and script.js.</li><li>Choose any route path, but it must match the one in fetch letter by letter.</li></ul>`,
"A shop: the window (static), the till (/api/student) and the open door (listen).",
"Forgetting express.static. The page itself then shows Cannot GET /.",
"The same server as Week 7.",
"The server runs and /api/student answers, but localhost:3000 says Cannot GET /. Missing:",["res.json","express.json()","app.listen","express.static(\"public\")"],"Nothing sends index.html."],3);

PT(["الصفحة والـ script",
"[[HTML]] فيه زرار بـ [[id]] ومكان فاضي بـ [[id]]. والـ [[script]]: اضغط، هات، اتأكد، حوّل، اعرض.",
PC(mHtml(S0))+PC(mScript(S0))+`<p>الـ [[loop]] بيعرض أي حقول، عشان كده نفس الـ [[script]] ينفع للخمسة. لو عايز سطر سطر: "`+IC('p.textContent = "Name: " + data.name')+`".</p>`,
"الزرار جرس، والـ [[section]] صينية فاضية مستنية الطلب.",
"تحط [[&lt;script&gt;]] في الـ [[head]] من غير [[defer]]. الزرار لسه ماتعملش، و [[btn]] هتبقى [[null]].",
"[[fetch]] الآمن من [[Week 6]] و [[textContent]] من [[Week 5]].",
"الزرار مابيعملش حاجة، والـ console: Cannot read properties of null (reading 'addEventListener'). السبب:",["الـ id في getElementById مختلف عن الـ HTML","السيرفر واقع","ناقص await","الـ JSON غلط"],"[[btn]] قيمتها [[null]]."],
["The page and the script",
"The HTML has a button with an id and an empty place with an id. The script: click, fetch, check, convert, show.",
PC(mHtml(S0))+PC(mScript(S0))+`<p>The loop shows any fields, so the same script works for all five. Line by line instead: ${IC('p.textContent = "Name: " + data.name')}.</p>`,
"The button is a bell and the section an empty tray waiting for the order.",
"Putting &lt;script&gt; in the head without defer. The button does not exist yet and btn is null.",
"The safe fetch from Week 6 and textContent from Week 5.",
"The button does nothing and the console says: Cannot read properties of null (reading 'addEventListener'). Why?",["The id in getElementById differs from the HTML","The server is down","await is missing","The JSON is wrong"],"btn is null."],0);

PT(["الخمس حلول كاملة",
"اللي بيتغير: الاسم في الصفحة، مسار الـ [[route]]، والبيانات.",
`<p>شغلنا الخمسة على [[Express]] حقيقي وضغطنا الزرار، وكلهم عرضوا البيانات. البيانات نفسها من عندنا.</p>`+FULL()+`<h3>تدريب: اكتب من الذاكرة</h3><p>اختار [[model]]، اقفل الصفحة، واكتب التلات ملفات في 20 دقيقة. وبعدين قارن.</p>`,
"زي قالب كيك: غير النكهة والقالب واحد.",
"تنسخ حل الطالب وتنسى تغير الـ [[&lt;title&gt;]] أو نص الزرار. دول مكتوبين في المطلوب بالحرف.",
"لو طلبوا [[POST]] كمان: ارجع لـ [[Week 8]].",
"غيرت الـ route لـ /api/book ونسيت الـ fetch على /api/student. هيظهر:",["بيانات الطالب","صفحة فاضية من غير رسالة","Could not load: Status 404","بيانات الكتاب"],"[[response.ok]] مسكت الـ [[404]]."],
["All five solutions",
"What changes: the name on the page, the route path, and the data.",
`<p>We ran all five on real Express and clicked the button; each one showed its data. The data values are ours.</p>`+FULL()+`<h3>Practice: write from memory</h3><p>Pick a model, close the page, write the three files in 20 minutes, then compare.</p>`,
"Like a cake tin: change the flavour, the tin is the same.",
"Copying the student solution and forgetting to change the &lt;title&gt; or the button text. Both are given word for word in the requirements.",
"If they also ask for POST: go back to Week 8.",
"You changed the route to /api/book but left fetch on /api/student. You will see:",["The student's data","An empty page with no message","Could not load: Status 404","The book's data"],"response.ok caught the 404."],2);

PT(["شخّص العطل",
"لكل عطل مكان: [[terminal]]، [[Console]]، أو [[Network]].",
`<div class="drill" data-drill="fix"></div>`,
"دكتور بيسأل \"فين بيوجعك\" قبل ما يكتب دوا.",
"تغير [[server.js]] وماتعملش [[restart]]. السيرفر شغال بالنسخة القديمة. (أو استخدم [[nodemon]].)",
"أدوات [[DevTools]] من الأسابيع الأولى.",
"Error: listen EADDRINUSE: address already in use :::3000. الحل:",["npm install express","اقفل السيرفر القديم أو غير الـ port","غير اسم الملف","امسح node_modules"],"فيه برنامج واخد نفس الـ [[port]]."],
["Diagnose the fault",
"Each fault has a place: the terminal, the Console, or the Network tab.",
`<div class="drill" data-drill="fix"></div>`,
"A doctor asks where it hurts before writing a prescription.",
"Changing server.js without restarting. The old version is still running. (Or use nodemon.)",
"The DevTools from the first weeks.",
"Error: listen EADDRINUSE: address already in use :::3000. Fix:",["npm install express","Stop the old server or change the port","Rename the file","Delete node_modules"],"Another program holds the same port."],1);

const MA=[["A user types https://shop.example.com/cart into the address bar. Which step happens FIRST, before any HTTP request reaches the shop's web server?","",["The server sends back the HTML of the cart page","The browser parses the HTML and builds the DOM","The browser asks DNS to translate shop.example.com into an IP address","The server queries its database for the cart items"],"C","لازم العنوان الأول.","The address comes first."],
["Which protocol does the World Wide Web use to request and send web pages?","",["HTTP","SMTP","FTP","DNS"],"A","[[SMTP]] إيميل، [[FTP]] ملفات، [[DNS]] أسماء.","SMTP is mail, FTP files, DNS names."],
["Which markup is BEST for a purely decorative divider image that carries no information?","",["<img src=\"line.png\">","<img src=\"line.png\" alt=\"image\">","<img src=\"line.png\" title=\"divider\">","<img src=\"line.png\" alt=\"\">"],"D","[[alt]] فاضي = قارئ الشاشة يعديها. غير إنها تبقى ناقصة.","An empty alt lets screen readers skip it. That differs from a missing alt."],
["You want the browser to DISPLAY the literal text <p> on the page. What should you write in the HTML source?","",["<p>","&lt;p&gt;","&amp;p&amp;","&nbsp;p&nbsp;"],"B","[[lt = less than, gt = greater than]].","lt = less than, gt = greater than."],
["The user types \"Cairo\" in the first field and \"20\" in the second, then submits. Which address does the browser go to?","<form action=\"/register\" method=\"get\">\n  <label for=\"city\">City</label>\n  <input type=\"text\" id=\"city\">\n  <input type=\"text\" name=\"age\">\n  <button type=\"submit\">Send</button>\n</form>",["/register?city=Cairo&age=20","/register, with the data hidden in the request body","/register?age=20","/register?City=Cairo&age=20"],"C","الأول من غير [[name]].","The first has no name."],
["A table has 4 columns. In the first data row, the first cell is <td rowspan=\"2\">. How many <td> elements must the NEXT row contain so the table stays a correct 4-column grid?","",["2","3","4","5"],"B","واحدة نازلة من فوق.","One hangs down from above."],
["Given <p id=\"note\" class=\"info big\">Hi</p> and the rules below, which color is the paragraph?",".info.big { color: red;   }\np.info    { color: green; }\n#note     { color: blue; }",["blue","red","green","black (the default)"],"A","الـ [[id]] أقوى.","The id wins."],
["What is the total width of this box?",".box {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 10px;\n  border: 5px solid black;\n  margin: 20px;\n}",["200px","220px","230px","270px"],"A","[[border-box]]: كله جوه الـ 200.","border-box: all of it is inside the 200."],
["What does this code print?","let x = \"3\";\nlet y = 4;\nconsole.log(x + y, x * y);",["7 12","34 12","34 34","7 7"],"B","[[+]] لزق و [[*]] حساب.","+ joins, * multiplies."],
["The page has three buttons with class \"btn\". What happens when this code runs?","const btn = document.querySelectorAll(\".btn\");\nbtn.addEventListener(\"click\", () => {\n  console.log(\"clicked\");\n});",["TypeError: btn.addEventListener is not a function","A click listener is attached to the first button only","A click listener is attached to all three buttons","Nothing happens and no error is shown"],"A","قايمة، مش عنصر.","A list, not an element."]];
PT(["الـ Midterm Model A: الاختياري",
"10 أسئلة، درجة لكل واحد، والإجابات من [[Model Answer]] الرسمي.",
`<div class="drill" data-drill="mid"></div>`,
"سؤال 5 و 7 و 9 و 10 موجودين تاني في الـ [[Revision Sheet]] بأرقام أو ترتيب مختلف. ده بيقولك الدكاترة بيحبوا إيه.",
"سؤال 3: تختار [[alt=\"image\"]]. لصورة زينة [[alt=\"\"]] الأحسن. ولصورة ليها معنى لازم وصف.",
"قارن بالـ [[Revision Sheet]]: نفس الأفكار.",
"نفس صندوق سؤال 8 بس content-box. العرض من غير margin:",["200px","270px","230px","220px"],"200 + 20 + 10."],
["Midterm Model A: multiple choice",
"10 questions, one mark each, with the answers of the official model answer.",
`<div class="drill" data-drill="mid"></div>`,
"Questions 5, 7, 9 and 10 return in the revision sheet with other numbers or order. That shows what the instructors like.",
"Question 3: choosing alt=\"image\". For decoration alt=\"\" is best; an image with meaning needs a description.",
"Compare with the revision sheet: the same ideas.",
"Question 8's box, but content-box. Width without margin:",["200px","270px","230px","220px"],"200 + 20 + 10."],2);

const MB=ar=>[WB("Question 1. This form must send its data to /register WITHOUT showing it in the URL, have a required email field with a linked label, and let the user choose only ONE level. Find any mistakes. (2)",`1  <form action="/register" method="get">
2    <label>Email</label>
3    <input type="text" id="email">
4    <input type="radio" name="level1" value="1"> Level 1
5    <input type="radio" name="level2" value="2"> Level 2
6    <button type="submit">Register</button>
7  </form>`,[["Mistakes: line number and corrected line",CB(`Line 1    method="post"
Line 2    <label for="email">Email</label>
Line 3    <input type="email" id="email" name="email" required>
Lines 4-5 both radios use the SAME name (name="level")`)]],ar&&"كل كلمة في السؤال بتشاور على سطر: [[WITHOUT showing]] = سطر 1، [[linked label]] = سطر 2، [[required email]] = سطر 3، [[only ONE]] = سطر 4 و 5."),
WB("Question 2. The developer wants ONE column on phones and THREE columns on screens 768px and wider, but wrote this CSS. (2)",`.gallery {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}
@media (max-width: 768px) {
  .gallery { grid-template-columns: repeat(3, 1fr); }
}`,[["a) How many columns appear on a 500px phone and on a 1000px laptop?","Phone: 3 columns; laptop: 1 column. max-width: 768px matches SMALL screens, so the logic is reversed."],["b) Rewrite the @media line so it works as intended.",CB("@media (min-width: 768px) {")]],ar&&"[[max]] = لحد كده. [[min]] = من كده."),
WB("Question 3. Trace the following code. (2)",`let result = "";
for (let i = 1; i <= 4; i++) {
  if (i === 2) {
    result += "x";
  } else {
    result += i;
  }
}
console.log(result);
console.log("10" == 10, "10" === 10);`,[["a) What does the first console.log print?","\"1x34\" (result is a string, so each value is joined: \"1\", \"1x\", \"1x3\", \"1x34\")"],["b) What does the second console.log print?","true false"]],ar&&"[[==]] بتحول الأول، و [[===]] بتقارن النوع كمان."),
WB("Question 4. When the form #signup is submitted, this code should stop the page from reloading and show \"Thank you!\" as plain text in #msg. (2)",`const form = document.____(1)____("#signup");
const msg = document.querySelector("#msg");
form.addEventListener("____(2)____", function (event) {
  event.____(3)____();
  msg.____(4)____ = "Thank you!";
  msg.classList.add("success");
});`,[["a) Fill in blanks (1) and (2).","(1) querySelector (2) submit"],["b) Fill in blanks (3) and (4).","(3) preventDefault (4) textContent"]],ar&&"السطر التاني فيه [[querySelector]]، والـ "+IC("#")+" دليل إنها مش [[getElementById]]."),
WB("Question 5. This page uses <div> everywhere. Write the semantic HTML5 element that should replace each <div> marked (1) to (4). (2)",`<div class="header">     <!-- (1) -->
  <h1>ECU News</h1>
</div>
<div class="menu">       <!-- (2) -->
  <a href="/">Home</a> <a href="/sports">Sports</a>
</div>
<div class="content">    <!-- (3) -->
  <h2>Exam week</h2>
  <p>Good luck to all students!</p>
</div>
<div class="bottom">     <!-- (4) -->
  <p>&copy; 2026 ECU</p>
</div>`,[["a) Which elements replace (1) and (2)?","(1) &lt;header&gt; (2) &lt;nav&gt;"],["b) Which elements replace (3) and (4)?","(3) &lt;main&gt; (4) &lt;footer&gt;"]],ar&&"اسم الـ [[class]] بيغشك الإجابة.")].join("");
PT(["الـ Midterm Model A: المقالي",
"خمس أسئلة، درجتين لكل واحد: صلح، احسب، تتبع، املا، سمّي.",
`<p>اكتب إجابتك الأول، وبعدين افتح الرسمية.</p>`+MB(1),
"كل نوع سؤال له طريقة ثابتة، زي مسائل الرياضة.",
"في سؤال 3 تكتب 10 أو [[1 x 3 4]] بمسافات. الناتج [[1x34]] لزق.",
"نفس الخمس أنواع في الـ [[Revision Sheet]] مع أسابيع 6 لـ 9.",
"في سؤال 1، الـ label مابيشتغلش مع الـ input غير لما:",["يبقوا في نفس السطر","for يساوي id","for يساوي name","الاتنين required"],"[[for = id]]."],
["Midterm Model A: written",
"Five questions, two marks each: fix, compute, trace, fill, name.",
`<p>Write your answer first, then open the official one.</p>`+MB(0),
"Each question type has a fixed method, like maths problems.",
"In question 3, writing 10, or 1 x 3 4 with spaces. The output is 1x34, joined.",
"The same five types appear in the revision sheet, with Weeks 6 to 9 added.",
"In question 1, the label works with the input only when:",["They are on one line","for equals id","for equals name","Both are required"],"for = id."],1);

const FX=[["GET / shows \"Cannot GET /\"","S","[[express.static]] ناقصة أو اسم الفولدر غلط.","express.static is missing or the folder name is wrong."],
["Console: \"Could not load: Status 404\" on click","R","المسار في [[fetch]] مش زي [[app.get]].","The path in fetch differs from app.get."],
["Terminal: Cannot find module 'express'","N","ماعملتش [[npm install express]].","npm install express was not run."],
["The page shows \"[object Promise]\" or undefined","A","ناقص [[await]] قبل [[response.json()]].","await is missing before response.json()."],
["Address bar starts with file://","F","افتح [[http://localhost:3000]].","Open http://localhost:3000."],
["You changed the data but the old data appears","T","[[restart]] للسيرفر.","Restart the server."]];
const dF=k=>FX.map(x=>({t:EL(escH(x[0])),a:x[1],why:x[k]}));
const FN=[["p1","كام ملف بتكتبه في كل model؟","How many files do you write in each model?",["1","3","2","5"],1,"[[server.js, index.html, script.js]].","server.js, index.html, script.js."],
["p2","سطر بيخلي script.js يوصل للمتصفح:","The line that gets script.js to the browser:",["app.get(\"/script\")","res.json()","express.static(\"public\")","require(\"script\")"],2,"أي ملف جوه [[public]].","Any file inside public."],
["p2","res.json({ price: 450 }) بيبعت Content-Type:","res.json({ price: 450 }) sends Content-Type:",["application/json","text/html","text/plain","image/png"],0,"وبيحول الـ [[object]] لنص.","And it turns the object into text."],
["p3","ليه info.textContent = \"\" قبل العرض؟","Why info.textContent = \"\" before showing?",["عشان السرعة|For speed","عشان الأمان|For security","عشان الـ JSON|For the JSON","عشان الضغطة التانية ماتكررش النتيجة|So a second click does not repeat the result"],3,"[[appendChild]] بيزود.","appendChild adds."],
["p3","ترتيب صح جوه الـ click:","The right order inside the click:",["json، fetch، ok|json, fetch, ok","fetch، ok، json، عرض|fetch, ok, json, show","عرض، fetch، json|show, fetch, json","ok، fetch، عرض|ok, fetch, show"],1,"","Check before converting."],
["p4","الـ Product محتاج حقل:","The Product app needs the field:",["genre","country","availability","university"],2,"[[in stock / out of stock]].","in stock / out of stock."],
["p5","السيرفر بيرد بس الـ app.listen ناقصة. لما تشغل node server.js:","app.listen is missing. When you run node server.js:",["البرنامج بيخلص على طول|The program ends at once","بيشتغل على 80|It runs on port 80","بيفتح المتصفح|It opens the browser","بيطلع 404|It gives 404"],0,"مفيش حاجة مستنية.","Nothing is waiting."],
["p6","صورة لوجو الجامعة في الصفحة. alt:","The university's logo on the page. alt:",["alt=\"\"","من غير alt|no alt","alt=\"image\"","alt=\"ECU logo\""],3,"ليها معنى.","It has meaning."],
["p6","جدول 5 أعمدة وخلية colspan=\"3\" في الصف. باقي كام td؟","A 5-column table has a colspan=\"3\" cell in the row. How many td remain?",["1","2","3","5"],1,IC("5 - 3"),"5 − 3."],
["p7","\"5\" == 5 و \"5\" === 5:","\"5\" == 5 and \"5\" === 5:",["true, false","false, true","true, true","false, false"],0,"زي سؤال 3.","As in question 3."]];
const pk=(s,i)=>{const a=s.split("|");return a.length>1?a[i]:s;};
FN[4][5]="تتأكد قبل ما تحول.";
const LECTURE=EX({key:"web-programming/r05",title:"Web Programming - Midterm and Coding Models",course:CRS,number:5,kind:"review",
meta:META("الـ Midterm والـ 5 Models","Coding models + Midterm Model A","Models 1–5, CSC3101 Midterm Model A (Model Answer)"),parts:{ar:AR,en:EN},
drills:{fix:{choices:[{v:"S",label:"static"},{v:"R",label:"route path"},{v:"N",label:"npm install"},{v:"A",label:"await"},{v:"F",label:"wrong address"},{v:"T",label:"restart"}],ar:dF(2),en:dF(3)},
mid:{choices:["A","B","C","D"].map(v=>({v,label:v})),ar:MA.map((m,i)=>({t:OP(i+1,m[0],m[1],m[2]),a:m[3],why:m[4]})),en:MA.map((m,i)=>({t:OP(i+1,m[0],m[1],m[2]),a:m[3],why:m[5]}))}},
final:{ar:FN.map(([p,a,,o,c,w])=>({text:a,opts:o.map(x=>pk(x,0)),correct:c,part:p,why:w})),en:FN.map(([p,,e,o,c,,w])=>({text:e,opts:o.map(x=>pk(x,1)),correct:c,part:p,why:w}))},
keyPoints:{ar:["السيرفر: [[require, app, static, get, listen]].","الـ [[script]]: اضغط، [[fetch]]، [[ok]]، [[json]]، اعرض.","المسار في [[fetch]] = المسار في [[app.get]].","افتح [[localhost:3000]] مش الملف.","اكتب نص الزرار والعنوان زي المطلوب بالحرف.","[[Midterm]]: صلح، احسب، تتبع، املا، سمّي."],
en:["Server: require, app, static, get, listen.","Script: click, fetch, ok, json, show.","The path in fetch = the path in app.get.","Open localhost:3000, not the file.","Write the button text and title exactly as required.","Midterm: fix, compute, trace, fill, name."]},
glossary:[["Endpoint","عنوان في الـ API","An address of the API"],["public/","فولدر الملفات اللي المتصفح يشوفها","The folder the browser can read"],["EADDRINUSE","الـ port مستخدم","The port is already in use"]]
});
LECTURE.meta.en.title="Web Programming · Midterm and the 5 coding models";
