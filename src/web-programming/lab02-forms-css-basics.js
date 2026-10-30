/* Web & Network Programming (CSC3101) · Lab 2 · Examples on HTML (forms, multi-page site) + CSS basics
   Source: "Lecture 2/lab2.pdf" (34 slides, Google Drive folder). */

const FIG_BOX=(m,b,p,c)=>`<figure class="fig"><svg viewBox="0 0 320 190" width="100%" style="max-width:340px" role="img" aria-label="margin, border, padding, content">
 <g font-family="inherit" font-size="12" fill="currentColor" text-anchor="middle">
  <rect x="6" y="6" width="308" height="178" rx="6" fill="none" stroke="currentColor" stroke-dasharray="5 4"/><text x="160" y="24">${m}</text>
  <rect x="40" y="34" width="240" height="122" rx="4" fill="var(--surface-2)" stroke="currentColor" stroke-width="3"/><text x="160" y="52">${b}</text>
  <rect x="64" y="60" width="192" height="88" rx="4" fill="var(--accent-soft)" stroke="none"/><text x="160" y="78">${p}</text>
  <rect x="104" y="88" width="112" height="44" rx="4" fill="none" stroke="currentColor"/><text x="160" y="115">${c}</text>
 </g></svg>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"Example 1: فورم تقديم وظيفة (Personal + Job Information)",
 idea:"الفورم متقسم مجموعات بـ &lt;fieldset&gt; وكل مجموعة ليها عنوان بـ &lt;legend&gt;. وفيه input types جديدة: email و tel و date و number (min/max) و file. والـ radio buttons اللي ليها نفس الـ name بتبقى مجموعة واحدة تختار منها واحد.",
 body:`<h3>Part A — Form + Personal Information</h3>
 <pre><code>&lt;form&gt;
  &lt;h2&gt;Job Application&lt;/h2&gt;
  &lt;fieldset&gt;
    &lt;legend&gt;Personal Information&lt;/legend&gt;
    &lt;label for="fullname"&gt;Full Name:&lt;/label&gt;
    &lt;input type="text" id="fullname" name="fullname" required&gt;
    &lt;br&gt;&lt;br&gt;
    &lt;label for="email"&gt;Email:&lt;/label&gt;
    &lt;input type="email" id="email" name="email" required&gt;
    &lt;br&gt;&lt;br&gt;
    &lt;label for="phone"&gt;Phone:&lt;/label&gt;
    &lt;input type="tel" id="phone" name="phone"&gt;
    &lt;br&gt;&lt;br&gt;
    &lt;label for="birthdate"&gt;Birth Date:&lt;/label&gt;
    &lt;input type="date" id="birthdate" name="birthdate"&gt;
  &lt;/fieldset&gt;</code></pre>
 <h3>Part B — Job Information</h3>
 <pre><code>&lt;fieldset&gt;
  &lt;legend&gt;Job Information&lt;/legend&gt;
  &lt;label for="position"&gt;Position:&lt;/label&gt;
  &lt;select id="position" name="position"&gt;
    &lt;option&gt;Frontend Developer&lt;/option&gt;
    &lt;option&gt;Backend Developer&lt;/option&gt;
    &lt;option&gt;AI Engineer&lt;/option&gt;
    &lt;option&gt;Data Scientist&lt;/option&gt;
  &lt;/select&gt;
  &lt;p&gt;Employment Type:&lt;/p&gt;
  &lt;input type="radio" id="fulltime" name="employment" value="full-time"&gt;
  &lt;label for="fulltime"&gt;Full Time&lt;/label&gt;
  &lt;input type="radio" id="parttime" name="employment" value="part-time"&gt;
  &lt;label for="parttime"&gt;Part Time&lt;/label&gt;
  &lt;label for="experience"&gt;Years of Experience:&lt;/label&gt;
  &lt;input type="number" id="experience" name="experience" min="0" max="30"&gt;
  &lt;label for="cv"&gt;Upload CV:&lt;/label&gt;
  &lt;input type="file" id="cv" name="cv"&gt;
&lt;/fieldset&gt;</code></pre>
 <table><tr><th>جديد هنا</th><th>بيعمل إيه</th></tr>
 <tr><td><code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code></td><td>group related fields (بيرسم إطار حوالين المجموعة، والـ legend عنوانها على الإطار).</td></tr>
 <tr><td><code>type="email"</code></td><td>خانة إيميل</td></tr>
 <tr><td><code>type="tel"</code></td><td>خانة تليفون</td></tr>
 <tr><td><code>type="date"</code></td><td>اختيار تاريخ</td></tr>
 <tr><td><code>type="number" min="0" max="30"</code></td><td>رقم بين 0 و 30</td></tr>
 <tr><td><code>type="file"</code></td><td>رفع ملف (Upload CV)</td></tr>
 <tr><td><code>required</code></td><td>forces a value: الفورم مش هيتبعت لو الخانة فاضية</td></tr></table>
 <p>لاحظ: الـ radio buttons التنين ليهم نفس <code>name="employment"</code> وده اللي بيخليهم مجموعة واحدة، وكل واحد ليه <code>value</code> مختلفة (full-time / part-time) هي اللي بتتبعت.</p>`,
 example:"زي استمارة التقديم في بنك: جزء \"البيانات الشخصية\" في مربع، وجزء \"بيانات الوظيفة\" في مربع تاني، وكل مربع عليه عنوانه (legend). والنوع (دوام كامل/جزئي) دايرة تختار واحدة بس.",
 mistake:"إنك تدّي كل radio button اسم (name) مختلف. ساعتها كل واحد يبقى مجموعة لوحده وتقدر تختارهم كلهم. لازم نفس الـ name عشان يبقوا اختيار واحد، والـ id مختلف عشان الـ label for.",
 linkback:"Lab 1 (جزء 13) شرح form و label for و name/value و text و radio و checkbox و select و textarea. هنا فورم كامل حقيقي فيه types جديدة و fieldset.",
 q:{text:"ليه الـ radio button بتاع Full Time والتاني بتاع Part Time ليهم نفس name=\"employment\"؟",opts:["عشان يتبعتوا مع بعض","عشان يبقوا مجموعة واحدة تختار منها اختيار واحد","عشان الـ label يشتغل","غلطة في الكود"],correct:1,why:"radio = one choice: الـ radios اللي ليها نفس الـ name بتبقى مجموعة واحدة، واللي بيتبعت هو الـ value بتاع المختار."}},

{id:"p2",title:"Example 1: Skills و About و الأزرار، والناتج",
 idea:"الـ checkboxes بتاعة Skills ليها نفس name=\"skills\" وتقدر تختار أكتر من واحد. textarea للنص الطويل وليه placeholder. checkbox الـ terms عليه required. و submit بيبعت الفورم، و reset بيمسحه.",
 body:`<h3>Part C — Skills</h3>
 <pre><code>&lt;fieldset&gt;
  &lt;legend&gt;Skills&lt;/legend&gt;
  &lt;input type="checkbox" id="html" name="skills" value="html"&gt;
  &lt;label for="html"&gt;HTML&lt;/label&gt;
  &lt;input type="checkbox" id="css" name="skills" value="css"&gt;
  &lt;label for="css"&gt;CSS&lt;/label&gt;
  &lt;input type="checkbox" id="js" name="skills" value="javascript"&gt;
  &lt;label for="js"&gt;JavaScript&lt;/label&gt;
  &lt;input type="checkbox" id="python" name="skills" value="python"&gt;
  &lt;label for="python"&gt;Python&lt;/label&gt;
&lt;/fieldset&gt;</code></pre>
 <h3>Part D — About, Terms and Buttons</h3>
 <pre><code>&lt;label for="about"&gt;Tell us about yourself:&lt;/label&gt;
&lt;textarea id="about" name="about" rows="6" cols="50"
          placeholder="Write something about yourself..."&gt;&lt;/textarea&gt;
&lt;input type="checkbox" id="terms" name="terms" required&gt;
&lt;label for="terms"&gt;I agree to the terms and conditions.&lt;/label&gt;
&lt;input type="submit" value="Apply Now"&gt;
&lt;input type="reset" value="Reset"&gt;
&lt;/form&gt;</code></pre>
 <h3>Output in the Browser (ملخص السلايد)</h3>
 <ul><li><code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code> group related fields</li>
 <li><code>&lt;label for="id"&gt;</code> is linked to its input by id</li>
 <li>Input types: text, email, tel, date, number, file</li>
 <li><code>&lt;select&gt;</code> gives a drop-down list</li>
 <li><strong>radio = one choice, checkbox = many choices</strong></li>
 <li><code>&lt;textarea&gt;</code> for long text; <code>required</code> forces a value</li>
 <li><strong>submit</strong> sends the form, <strong>reset</strong> clears it</li></ul>
 <p>الناتج في السلايد: عنوان Job Application، وتحته 3 إطارات (Personal Information، Job Information، Skills)، وبعدهم textarea وcheckbox الـ terms وزرارين Apply Now و Reset.</p>
 <h3>أنهي input؟</h3>
 <div class="drill" data-drill="input"></div>`,
 example:"زرار reset زي إنك تقطع الاستمارة وتاخد واحدة فاضية. زرار submit زي إنك تسلّمها للموظف. والـ placeholder زي الكلام الرمادي الخفيف المكتوب في الخانة \"اكتب هنا...\" اللي بيختفي أول ما تكتب.",
 mistake:"افتكار إن الـ placeholder قيمة بتتبعت. الـ placeholder مجرد تلميح بيختفي لما تكتب، ولو سبت الخانة فاضية مفيش حاجة بتتبعت. والـ value (زي value=\"John\" في Lab 1) هي اللي قيمة حقيقية.",
 linkback:"الـ checkbox = selecting zero or more of many choices من جدول الـ input types في Lab 1 (جزء 13).",
 q:{text:"المستخدم اختار HTML و Python من الـ Skills. الفورم هيبعت إيه للـ skills؟",opts:["skills=html بس","skills=html و skills=python (القيمتين)","skills=python بس","ولا حاجة"],correct:1,why:"checkbox = many choices: كل checkbox متعلّم بيبعت name=value بتاعه، فالاتنين بيتبعتوا."}},

{id:"p3",title:"Example 2: موقع من كذا صفحة",
 idea:"حط كل الملفات في folder واحد. اربط الصفحات ببعض بـ &lt;a href=\"file.html\"&gt; في &lt;nav&gt; متكرر في كل صفحة. وملف style.css واحد مشترك بيتربط في كل صفحة بـ &lt;link rel=\"stylesheet\" href=\"style.css\"&gt;.",
 body:`<p>Put all files in <strong>ONE folder</strong>. Link them with <code>&lt;a href="file.html"&gt;</code>; the same <code>style.css</code> is shared by every page.</p>
 <pre><code>my-website/
├── index.html
├── home.html
├── contact.html
└── style.css</code></pre>
 <h3>index.html (و home.html و contact.html بنفس الشكل)</h3>
 <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;Index Page&lt;/title&gt;
  &lt;link rel="stylesheet" href="style.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;nav&gt;
    &lt;a href="index.html"&gt;Index&lt;/a&gt;
    &lt;a href="home.html"&gt;Home&lt;/a&gt;
    &lt;a href="contact.html"&gt;Contact&lt;/a&gt;
  &lt;/nav&gt;
  &lt;h1&gt;Index Page&lt;/h1&gt;
  &lt;p&gt;Welcome! Use the menu to move between pages.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
 <p>الـ home.html فيها <code>&lt;h1&gt;Home Page&lt;/h1&gt;</code> و "This is the home page."، والـ contact.html فيها <code>&lt;h1&gt;Contact Page&lt;/h1&gt;</code> و "Email: info@example.com". والـ nav نفسه في التلاتة.</p>
 <h3>style.css</h3>
 <pre><code>body { font-family: Arial, sans-serif; margin: 20px; }
nav { background-color: #c00000; padding: 10px; }
nav a { color: white; margin-right: 15px; text-decoration: none; }
h1 { color: #c00000; }</code></pre>
 <p>الناتج: كل صفحة فوقها شريط أحمر فيه Index و Home و Contact بالأبيض، والعنوان بالأحمر. <strong>Click a link in the menu → the browser opens the page named in href.</strong></p>`,
 example:"زي فروع محل ليها نفس اليافطة ونفس الديكور (style.css واحد)، وفي كل فرع لافتة بعناوين الفروع التانية (nav). لو غيّرت لون اليافطة في الملف الواحد، كل الفروع بتتغير مع بعض.",
 mistake:"إنك تنسخ الـ CSS جوه كل صفحة. الفكرة إن style.css واحد مشترك: تعدّل مرة وكل الصفحات تتغير. وكمان الـ href=\"home.html\" relative، فلازم كل الملفات في نفس الـ folder وإلا الـ link هيبوظ.",
 linkback:"الـ href هنا relative URLs (Week 2 جزء 11)، والـ &lt;nav&gt; semantic element لروابط التنقل (Week 2 جزء 4).",
 q:{text:"ليه &lt;link rel=\"stylesheet\" href=\"style.css\"&gt; موجود في التلات صفحات؟",opts:["غلطة تكرار","عشان ملف CSS واحد مشترك يستايل كل الصفحات","عشان الـ nav يشتغل","عشان الـ links تفتح"],correct:1,why:"the same style.css is shared by every page: تعدّل مرة واحدة والتلاتة يتغيروا."}},

{id:"p4",title:"الـ CSS إيه وليه",
 idea:"CSS = Cascading Style Sheets: اللغة اللي بنستايل بيها الصفحة. بتوصف الـ HTML elements هتتعرض إزاي على الشاشة أو الورق. وبتوفر شغل: ملف واحد يتحكم في layout صفحات كتير، والـ external stylesheets بتتحفظ في ملفات .css.",
 body:`<ul><li>CSS stands for <strong>Cascading Style Sheets</strong>.</li>
 <li>It is the language we use to <strong>style</strong> a web page.</li>
 <li>Describes how HTML elements are displayed on screen, paper or other media.</li>
 <li>Saves a lot of work: <strong>one file can control the layout of many pages</strong> at once.</li>
 <li>External stylesheets are stored in <code>.css</code> files.</li></ul>
 <h3>Why Use CSS?</h3>
 <p>CSS defines the design, layout and variations in display for different devices and screen sizes.</p>
 <pre><code>body { background-color: lightblue; }
h1 { color: white; text-align: center; }
p { font-family: verdana; font-size: 20px; }</code></pre>
 <p>الناتج: خلفية لبني، والعنوان أبيض في النص، والفقرة بخط verdana حجم 20px.</p>`,
 example:"HTML زي الممثلين ونص المسرحية، و CSS زي الملابس والديكور والإضاءة. نفس المسرحية ممكن تتعرض بشكلين مختلفين خالص لو غيّرت الـ CSS بس.",
 mistake:"افتكار إن CSS بتغيّر محتوى الصفحة أو هيكلها. CSS بتغيّر <strong>العرض</strong> بس (ألوان، خطوط، مسافات، layout). الهيكل والمعنى لسه في HTML.",
 linkback:"ده بالظبط الحد اللي Week 2 (جزء 15) قالته: HTML alone produces plain, unstyled pages... that's CSS. وده نفس style.css في المثال اللي فات.",
 q:{text:"إيه أكبر ميزة لملف .css خارجي؟",opts:["بيخلي الصفحة تفاعلية","ملف واحد يتحكم في layout صفحات كتير مرة واحدة","بيعرّف الـ structure","بيحل محل HTML"],correct:1,why:"Saves a lot of work: one file can control the layout of many pages at once."}},

{id:"p5",title:"إزاي تضيف CSS: External و Internal و Inline، والـ Comments",
 idea:"3 طرق: External (ملف .css مربوط بـ &lt;link&gt; في head)، Internal (&lt;style&gt; جوه head لصفحة واحدة ليها ستايل مميز)، Inline (style attribute على element واحد). والـ CSS comment بيبدأ بـ /* وبيخلص بـ */.",
 body:`<table><tr><th>#</th><th>Way</th><th>How</th></tr>
 <tr><td>1</td><td><strong>External CSS</strong></td><td>A separate <code>.css</code> file linked with <code>&lt;link&gt;</code></td></tr>
 <tr><td>2</td><td><strong>Internal CSS</strong></td><td>A <code>&lt;style&gt;</code> element inside <code>&lt;head&gt;</code></td></tr>
 <tr><td>3</td><td><strong>Inline CSS</strong></td><td>The <code>style</code> attribute on one element</td></tr></table>
 <h3>External CSS</h3>
 <ul><li>The <code>&lt;link&gt;</code> element goes inside <code>&lt;head&gt;</code>.</li>
 <li>Write the stylesheet in any text editor and save it with a <code>.css</code> extension.</li>
 <li>The <code>.css</code> file <strong>must not contain HTML tags</strong>.</li></ul>
 <pre><code>&lt;head&gt;
  &lt;link rel="stylesheet" href="style.css"&gt;
&lt;/head&gt;

/* style.css */
h1 { color: maroon; margin-left: 40px; }</code></pre>
 <h3>Internal CSS</h3>
 <ul><li>Use when <strong>a single page has a unique style</strong>.</li>
 <li>Defined inside a <code>&lt;style&gt;</code> element in <code>&lt;head&gt;</code>.</li></ul>
 <pre><code>&lt;head&gt;
  &lt;style&gt;
    body { background-color: linen; }
    h1 { color: maroon; margin-left: 40px; }
  &lt;/style&gt;
&lt;/head&gt;</code></pre>
 <h3>Inline CSS</h3>
 <ul><li>Applies a unique style to <strong>a single element</strong>.</li>
 <li>Add the <code>style</code> attribute to the element; it can hold any CSS property.</li></ul>
 <pre><code>&lt;h1 style="color:blue;text-align:center;"&gt;This is a heading&lt;/h1&gt;
&lt;p style="color:red;"&gt;This is a paragraph.&lt;/p&gt;</code></pre>
 <h3>CSS Comments</h3>
 <ul><li>Explain the code and help when you edit it later; also used to temporarily disable CSS code.</li>
 <li>Comments are ignored by browsers.</li>
 <li>A comment starts with <code>/*</code> and ends with <code>*/</code>.</li></ul>
 <pre><code>p {
  color: red;
  /* This is a single-line comment */
}
/* This is
a multi-line
comment */</code></pre>
 <h3>أنهي طريقة؟</h3>
 <div class="drill" data-drill="way"></div>`,
 example:"External زي زي موحد لكل موظفين الشركة (ملف واحد لكل الصفحات). Internal زي زي خاص لفرع واحد بس. Inline زي موظف واحد لابس كرافتة حمرا النهارده.",
 mistake:"الخلط بين comments الـ HTML و الـ CSS. في HTML: &lt;!-- --&gt;، وفي CSS: /* */. ولو كتبت &lt;!-- --&gt; جوه ملف .css هيبوظ لأن The .css file must not contain HTML tags.",
 linkback:"الـ inline style هو نفس الـ style attribute من Lab 1 (جزء 15). والـ external هو اللي استخدمناه في المثال اللي فات (style.css).",
 q:{text:"صفحة واحدة بس في الموقع ليها ستايل مختلف. السلايد بينصح بـ:",opts:["External CSS","Internal CSS في &lt;style&gt; جوه head","Inline على كل element","&lt;link&gt; جوه body"],correct:1,why:"Internal CSS: Use when a single page has a unique style."}},

{id:"p6",title:"الـ CSS Syntax",
 idea:"الـ CSS rule = selector + declaration block. الـ selector بيشاور على الـ element. الـ declaration block بين { } وفيه declarations مفصولة بـ ;. وكل declaration = property: value.",
 body:`<ul><li>A CSS rule consists of a <strong>selector</strong> and a <strong>declaration block</strong>.</li>
 <li>The selector points to the HTML element you want to style.</li>
 <li>The declaration block holds one or more declarations separated by <strong>semicolons</strong>.</li>
 <li>Each declaration: a property name and a value, separated by a <strong>colon</strong>.</li></ul>
 <pre><code>h1 { color: blue; font-size: 12px; }</code></pre>
 <table><tr><th>Selector</th><th>Declaration</th><th>Declaration</th></tr>
 <tr><td><code>h1</code></td><td><code>color: blue;</code></td><td><code>font-size: 12px;</code></td></tr>
 <tr><td></td><td>property: value;</td><td>property: value;</td></tr></table>
 <h3>ده إيه في الـ rule؟</h3>
 <div class="drill" data-drill="syn"></div>`,
 example:"الـ rule زي أمر للخياط: \"القمصان (selector): اللون أزرق، المقاس 12 (declarations)\". الـ selector بيحدد مين، والـ declarations بتحدد إيه.",
 mistake:"الخلط بين : و ; و =. جوه الـ declaration بين الـ property والـ value \":\"، وبين الـ declarations \";\". ومفيش \"=\" في CSS خالص (ده بتاع HTML attributes).",
 linkback:"نفس قاعدة property:value pairs separated by semicolons في الـ inline style من Lab 1، بس هنا جوه { } ومعاها selector.",
 q:{text:"في p { color: red; }، كلمة color اسمها:",opts:["selector","property","value","declaration block"],correct:1,why:"Each declaration: a property name and a value. p هو الـ selector و red هي الـ value."}},

{id:"p7",title:"الـ Class Selector",
 idea:"الـ class selector بيختار الـ elements اللي عندها class معين: نقطة + اسم الـ class (.two). تقدر تحصره في نوع element واحد (p.two)، والـ element الواحد ممكن يبقى عليه أكتر من class.",
 body:`<ul><li>The <strong>class selector</strong> selects elements with a specific class attribute.</li>
 <li>Write a <strong>period (.)</strong> followed by the class name.</li>
 <li>You can limit a class to one element type: <code>p.two</code>.</li>
 <li>An element can refer to more than one class.</li></ul>
 <pre><code>.two { color: red; }

&lt;div class="two"&gt;Lorem ipsum dolor sit amet&lt;/div&gt;
&lt;div class="three"&gt;Lorem ipsum dolor sit amet&lt;/div&gt;</code></pre>
 <p>الناتج: الـ div الأول (class="two") أحمر، والتاني (class="three") عادي.</p>
 <p>(شرح إضافي) <code>p.two</code> بيختار الـ &lt;p&gt; اللي عليها class="two" بس، مش أي &lt;div class="two"&gt;.</p>`,
 example:".vip { color: gold; } زي إنك تقول \"كل اللي معاهم كارت VIP يقعدوا في الصف الأول\". مش فارق هما مين (رجالة، ستات، أطفال)، المهم معاهم الكارت. و p.vip = \"الرجالة اللي معاهم VIP بس\".",
 mistake:"إنك تنسى النقطة: two { color: red; } بيدوّر على element اسمه &lt;two&gt; ومش هيلاقي حاجة. الصح .two. وكمان النقطة في الـ CSS بس، مش في الـ HTML: class=\"two\" مش class=\".two\".",
 linkback:"الـ class attribute من Lab 1 (جزء 6): class = a group of elements. هنا إزاي الـ CSS يوصل للمجموعة دي.",
 q:{text:"عايز تختار &lt;p class=\"note\"&gt; بس، مش &lt;div class=\"note\"&gt;. الـ selector:",opts:[".note","p.note","note.p","#note"],correct:1,why:"You can limit a class to one element type: p.two."}},

{id:"p8",title:"Backgrounds والألوان",
 idea:"background-color بيلوّن الخلفية، و background-image بيحط صورة خلفية (مع background-repeat و background-position). والألوان ممكن تتكتب بالاسم أو RGB أو HEX أو HSL أو RGBA أو HSLA: rgb(255, 99, 71) = #ff6347 = hsl(9, 100%, 64%) = Tomato.",
 body:`<h3>CSS Backgrounds</h3>
 <ul><li><code>background-color</code> sets the background colour of an element.</li>
 <li><code>background-image</code> sets an image as the background.</li></ul>
 <pre><code>div { background-color: lightgreen; }

body {
  background-image: url(img.jpg);
  background-repeat: no-repeat;
  background-position: center;
}</code></pre>
 <h3>CSS Color</h3>
 <ul><li>Colors can be given as <strong>names, RGB, HEX, HSL, RGBA or HSLA</strong> values.</li>
 <li>All three values below are the same as the color name <strong>"Tomato"</strong>:</li></ul>
 <table><tr><th>RGB</th><th>HEX</th><th>HSL</th></tr>
 <tr><td><code>rgb(255, 99, 71)</code></td><td><code>#ff6347</code></td><td><code>hsl(9, 100%, 64%)</code></td></tr>
 <tr><td colspan="3" style="background:#ff6347;color:#000">Tomato</td></tr></table>
 <p>(شرح إضافي) في HEX كل رقمين = لون: ff = 255 أحمر، 63 = 99 أخضر، 47 = 71 أزرق. فـ #ff6347 هو نفس rgb(255, 99, 71). والـ A في RGBA و HSLA = alpha (الشفافية).</p>`,
 example:"زي إنك تقول نفس اللون بلغات مختلفة: \"طماطم\" بالعربي، \"Tomato\" بالإنجليزي، وكود الدهان في محل البويات. كلهم نفس اللون بالظبط.",
 mistake:"افتكار إن #ff6347 و rgb(255, 99, 71) لونين مختلفين لإن الكتابة مختلفة. السلايد: All three values are the same as Tomato. HEX مجرد كتابة الأرقام بالـ hexadecimal.",
 linkback:"color: #c00000 في style.css بتاع المثال 2 (جزء 3) كان HEX.",
 q:{text:"rgb(255, 99, 71) و #ff6347 و hsl(9, 100%, 64%):",opts:["3 درجات أحمر مختلفة","نفس اللون (Tomato) بـ 3 صيغ","واحد بس فيهم صح","ألوان شفافة"],correct:1,why:"All three values below are the same as the color name \"Tomato\"."}},

{id:"p9",title:"Margin و Padding و Border (الـ box)",
 idea:"Margin = مسافة برّه الـ border. Padding = مسافة جوه الـ border حوالين المحتوى. والـ shorthand بـ 4 قيم بالترتيب: top right bottom left (مع عقارب الساعة). والـ border shorthand: border: 5px solid green (العرض، الشكل، اللون).",
 body:`${FIG_BOX("margin (برّه الـ border)","border","padding (جوه الـ border)","content")}<figcaption>(رسمة توضيحية مننا) من برّه لجوه: margin ← border ← padding ← content.</figcaption></figure>
 <h3>CSS Margins</h3>
 <ul><li>Margins create space around elements, <strong>outside any border</strong>.</li>
 <li>Set each side: <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, <code>margin-left</code>.</li>
 <li>Shorthand: <code>margin: 50px 100px 150px 80px;</code></li></ul>
 <pre><code>p {
  margin-top: 100px;
  margin-bottom: 100px;
  margin-right: 150px;
  margin-left: 80px;
}</code></pre>
 <h3>CSS Padding</h3>
 <ul><li>Padding creates space around the content, <strong>inside the border</strong>.</li>
 <li>Set each side: padding-top, -right, -bottom, -left.</li>
 <li>Shorthand: <code>padding: 50px 30px 50px 80px;</code></li></ul>
 <pre><code>div {
  padding-top: 50px;
  padding-right: 30px;
  padding-bottom: 50px;
  padding-left: 80px;
}</code></pre>
 <p>(شرح إضافي) ترتيب الـ 4 قيم في الـ shorthand: <strong>top right bottom left</strong> (زي عقارب الساعة من فوق). فـ <code>padding: 50px 30px 50px 80px</code> = نفس الـ 4 سطور اللي فوق بالظبط.</p>
 <h3>CSS Borders</h3>
 <ul><li><code>border-style</code>: dotted, dashed, solid, double, groove, ridge, inset, outset, none, hidden.</li>
 <li><code>border-color</code> and <code>border-width</code> set colour and thickness.</li>
 <li>Shorthand: <code>border: 5px solid green;</code></li></ul>
 <pre><code>div {
  border-style: double;
  border-color: green;
  border: 5px solid green;
}</code></pre>
 <p>الناتج في السلايد: 3 صناديق بإطار أخضر: double و dashed و dotted.</p>
 <h3>Margin ولا Padding؟</h3>
 <div class="drill" data-drill="mp"></div>`,
 example:"الـ box زي صورة في برواز على الحيطة: الـ padding هو الكرتون الأبيض بين الصورة والبرواز، والـ border هو البرواز نفسه، والـ margin هو المسافة بين البرواز والبرواز اللي جنبه على الحيطة.",
 mistake:"الخلط بين margin و padding. Padding جوه الـ border (لو فيه background color هيبان فيه)، و margin برّه الـ border (شفاف). وفي الـ shorthand ترتيب القيم top right bottom left، مش top bottom left right.",
 linkback:"الـ margin هنا هو نفس \"the browsers automatically add some space (a margin)\" اللي حوالين الـ block elements في Lab 1 (جزء 14).",
 q:{text:"margin: 10px 20px 30px 40px. الـ margin-left كام؟",opts:["10px","20px","30px","40px"],correct:3,why:"الترتيب top right bottom left: 10 فوق، 20 يمين، 30 تحت، 40 شمال."}},

{id:"p10",title:"Text و Font و Width/Height",
 idea:"النص: text-align و color و letter-spacing و word-spacing و text-decoration. الخط: font-family و font-size و font-weight و font-style. والمقاس: width و height، و overflow: auto بيضيف scrollbar لو المحتوى أكبر من الصندوق.",
 body:`<h3>CSS Text</h3>
 <pre><code>.text {
  text-align: center;
  color: red;
  letter-spacing: 5px;
  word-spacing: 10px;
  text-decoration: underline;
}</code></pre>
 <p>الناتج: "L o r e m   i p s u m" أحمر في النص بخط تحتها، والحروف متباعدة.</p>
 <h3>CSS Font</h3>
 <pre><code>.font {
  font-family: 'Gill Sans', Calibri, sans-serif;
  font-size: 20px;
  font-weight: bold;
  font-style: normal;
}</code></pre>
 <p>(شرح إضافي) <code>font-family</code> قايمة بدائل: لو 'Gill Sans' مش موجود يجرّب Calibri، ولو مش موجود ياخد أي sans-serif.</p>
 <h3>CSS Width &amp; Height</h3>
 <ul><li><code>width</code> and <code>height</code> set the size of an element.</li>
 <li><code>overflow: auto</code> adds a scrollbar when content is bigger than the box.</li></ul>
 <pre><code>.part {
  width: 100px;
  height: 100px;
  background-color: yellow;
  overflow: auto;
}</code></pre>
 <p>الناتج: مربع أصفر 100×100 جواه "part part part..." وفيه scrollbar.</p>`,
 example:"letter-spacing زي المسافة بين حروف لافتة محل (ك ش ر ي)، و word-spacing المسافة بين الكلمات. و overflow: auto زي صندوق رسايل الموبايل: الرسايل كتير والشاشة صغيرة فبتعمل scroll.",
 mistake:"الخلط بين letter-spacing و word-spacing: letter بين الحروف، word بين الكلمات. وكمان افتكار إن font-weight: bold و &lt;strong&gt; نفس الحاجة: الأول شكل بس (CSS)، والتاني معنى (HTML).",
 linkback:"&lt;strong&gt; في Week 2 (جزء 7) بيبان bold by default: الـ default ده نفسه CSS (font-weight) بيطبقه الـ browser.",
 q:{text:"صندوق 100px × 100px والمحتوى أكبر منه. عشان يظهر scrollbar:",opts:["overflow: auto","display: none","text-align: center","word-spacing: 10px"],correct:0,why:"overflow: auto adds a scrollbar when content is bigger than the box."}},

{id:"p11",title:"CSS للـ Lists والـ Tables",
 idea:"الـ lists: list-style-type (شكل العلامة) و list-style-image (صورة كعلامة) و list-style-position (مكان العلامة) و list-style (shorthand). الـ tables: width و height و border و padding و vertical-align، و border-collapse: collapse بيدمج الحدود.",
 body:`<h3>CSS List</h3>
 <ul><li><code>list-style-type</code> — type of list-item marker</li>
 <li><code>list-style-image</code> — an image as the marker</li>
 <li><code>list-style-position</code> — position of the markers</li>
 <li><code>list-style</code> — shorthand for the properties above</li></ul>
 <pre><code>ul {
  list-style-type: square;
  list-style-position: inside;
}</code></pre>
 <p>الناتج: Home و About و Contact بمربعات سودا.</p>
 <h3>CSS Table</h3>
 <p>width, height, border, padding and vertical-align style tables and cells.</p>
 <pre><code>table { width: 250px; border-collapse: collapse; }
td, th {
  border: 1px solid #999;
  padding: 8px;
  vertical-align: middle;
}</code></pre>
 <p>الناتج: جدول 2×2 (html، css، js، php) بخطوط رمادي.</p>
 <p>(شرح إضافي) <code>td, th</code> بالفاصلة معناها "الـ td والـ th الاتنين" (نفس الـ rule لأكتر من selector). و <code>border-collapse: collapse</code> بيخلي الخلايا تشارك خط واحد بدل خطين.</p>`,
 example:"list-style-type: square زي إنك تختار شكل النقط في Word (دواير، مربعات، أرقام). وده دلوقتي بيتعمل بـ CSS مش بـ type attribute في HTML.",
 mistake:"افتكار إن شكل الـ bullets بيتحدد في HTML. Week 2 قالت صراحة: the exact bullet style is controlled by CSS (Week 4). و list-style-type هو الطريقة دي.",
 linkback:"Week 2 (جزء 10): By default, browsers render bullet points, but the exact bullet style is controlled by CSS. ده هو.",
 q:{text:"عايز علامات الـ ul تبقى مربعات. تكتب:",opts:["ul { list-style-type: square; }","&lt;ul type=\"A\"&gt;","ul { border: square; }","ul { list-style-image: square; }"],correct:0,why:"list-style-type — type of list-item marker، والمثال في السلايد square."}},

{id:"p12",title:"display و visibility",
 idea:"display بيتحكم الـ element block ولا inline. inline-block: جوه السطر بس تقدر تديله width. display: none بيشيل الـ element من الـ layout خالص (مش بياخد مساحة). visibility: hidden بيخفيه بس لسه بياخد مساحته.",
 body:`<h3>The display Property</h3>
 <ul><li><code>display</code> controls whether an element is block or inline.</li>
 <li><strong>Block-level</strong>: starts on a new line and takes the full width — <code>&lt;div&gt;</code>, <code>&lt;h1&gt;</code>-<code>&lt;h6&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;form&gt;</code>, <code>&lt;header&gt;</code>, <code>&lt;footer&gt;</code>, <code>&lt;section&gt;</code>.</li>
 <li><strong>Inline</strong>: only as wide as its content — <code>&lt;span&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;img&gt;</code>.</li></ul>
 <pre><code>div { display: block; }
span { display: inline; }</code></pre>
 <h3>Common display Values</h3>
 <ul><li>display has many values: <code>none</code>, <code>inline</code>, <code>block</code>, <code>inline-block</code>.</li>
 <li><code>display: none</code> <strong>removes the element completely</strong> from the layout — it takes up no space.</li></ul>
 <pre><code>.inline-block {
  display: inline-block;
  width: 100px;
  background-color: red;
}
.text { display: none; }</code></pre>
 <p>الناتج: box 1 و box 2 و box 3 جنب بعض في نفس السطر، كل واحد عرضه 100px.</p>
 <h3>The visibility Property</h3>
 <ul><li><code>visibility</code> specifies whether or not an element is visible.</li>
 <li>Hidden elements <strong>still take up space</strong>.</li>
 <li>Use <code>display</code> to both hide and remove an element from the layout.</li></ul>
 <pre><code>.text {
  width: 200px;
  height: 150px;
  background-color: brown;
  visibility: hidden;
}</code></pre>
 <p>الناتج: "visible box" وتحته فراغ، وبعده "visible box (note the gap above)": الفراغ ده مكان الـ element المخفي.</p>
 <table><tr><th></th><th>display: none</th><th>visibility: hidden</th></tr>
 <tr><td>ظاهر؟</td><td>لأ</td><td>لأ</td></tr>
 <tr><td>بياخد مساحة؟</td><td>لأ (removed from the layout)</td><td>أيوه (still takes up space)</td></tr></table>
 <h3>none ولا hidden؟</h3>
 <div class="drill" data-drill="hide"></div>`,
 example:"display: none زي طالب غايب: الكرسي بتاعه اتشال والصف اتلم. visibility: hidden زي طالب عامل نفسه مش موجود: مش شايفينه، بس كرسيه لسه في مكانه وفاضي.",
 mistake:"افتكار إن visibility: hidden بيشيل الـ element من الصفحة. هو مخفي بس still takes up space (الفراغ بيفضل). لو عايز تشيله ومكانه يتقفل: display: none.",
 linkback:"block و inline هما تقسيمة Lab 1 (جزء 14) و Week 2 (جزء 8)، وهنا CSS تقدر تغيّرها بـ display.",
 q:{text:"عايز تخفي element ومكانه يتقفل كأنه مش موجود. تستخدم:",opts:["visibility: hidden","display: none","opacity: 1","display: inline"],correct:1,why:"display: none removes the element completely from the layout — it takes up no space."}},

{id:"p13",title:"position و float",
 idea:"position بيتحكم في مكان الـ element وممكن يخرجه من الـ flow العادي. 5 قيم: static (default)، relative (offset من مكانه)، fixed (ثابت في الـ viewport)، absolute (نسبةً لأقرب ancestor ليه position)، sticky (بيقلب بين relative و fixed مع الـ scroll). و float بيخلي المحتوى يطفو يمين أو شمال زي صورة جنب نص.",
 body:`<h3>The position Property</h3>
 <ul><li>Positioning controls where elements are placed and can <strong>override the normal document flow</strong>.</li>
 <li>The position property accepts five values:</li></ul>
 <table><tr><th>Value</th><th>Meaning</th></tr>
 <tr><td><code>static</code></td><td><strong>Default</strong> — normal flow</td></tr>
 <tr><td><code>relative</code></td><td>Offset from its normal place</td></tr>
 <tr><td><code>fixed</code></td><td>Stays fixed in the viewport</td></tr>
 <tr><td><code>absolute</code></td><td>Relative to nearest positioned ancestor</td></tr>
 <tr><td><code>sticky</code></td><td>Switches between relative and fixed on scroll</td></tr></table>
 <h3>CSS Float</h3>
 <p><code>float</code> positions and formats content, e.g. an image floating left of text in a container.</p>
 <pre><code>.item {
  float: left;
  width: 30%;
  margin: 10px;
  background-color: chartreuse;
  border: 1px solid black;
}</code></pre>
 <p>الناتج: صناديق خضرا جنب بعض، كل واحد 30% من العرض.</p>
 <h3>أنهي position؟</h3>
 <div class="drill" data-drill="pos"></div>`,
 example:"fixed زي زرار واتساب الأخضر في ركن مواقع كتير: مهما تعمل scroll هو في مكانه. sticky زي عنوان الجدول في Excel لما تعمل freeze: بيمشي مع الصفحة لحد ما يوصل فوق ويثبت. relative زي إنك تزق كرسيك شوية من مكانه.",
 mistake:"الخلط بين absolute و fixed. absolute نسبةً لأقرب ancestor عنده position (وبيتحرك مع الـ scroll)، و fixed نسبةً للـ viewport (الشاشة) ومش بيتحرك. والـ default static مش relative.",
 linkback:"الـ \"normal document flow\" هو ترتيب block و inline اللي شفناه: كل block في سطر جديد. position و float بيكسروا ده.",
 q:{text:"الـ header لازم يفضل ظاهر فوق الشاشة مهما المستخدم عمل scroll. الـ position:",opts:["static","relative","fixed","absolute"],correct:2,why:"fixed — Stays fixed in the viewport."}},

{id:"p14",title:"opacity و Pseudo-classes",
 idea:"opacity بيحدد الشفافية: 1 = مش شفاف (default)، 0.5 = نص شفاف، 0 = شفاف خالص. والـ pseudo-class بيستايل حالة خاصة للـ element: :hover لما الماوس يعدّي عليه، و :active لما يتداس عليه.",
 body:`<h3>CSS opacity Property</h3>
 <ul><li><code>opacity</code> sets the transparency level of an element.</li>
 <li><strong>1</strong> = not transparent, <strong>0.5</strong> = 50% see-through, <strong>0</strong> = fully transparent.</li></ul>
 <pre><code>img { opacity: 0.2; } /* very transparent */
img { opacity: 0.5; } /* half transparent */
img { opacity: 1; }   /* default */</code></pre>
 <h3>CSS Pseudo-classes</h3>
 <ul><li>A pseudo-class defines the style of a <strong>special state</strong> of an element.</li>
 <li>For links: <code>:hover</code> styles on mouse-over, <code>:active</code> styles an activated link.</li></ul>
 <pre><code>.item:hover { background-color: blue; }
.item:active { background-color: green; }</code></pre>
 <table><tr><th><code>.item</code></th><th><code>.item:hover</code></th><th><code>.item:active</code></th></tr>
 <tr><td>normal</td><td>mouse over</td><td>clicked</td></tr></table>`,
 example:"الأزرار في الصفحة دي نفسها: لما تعدّي بالماوس على اختيار بيتغير لون الإطار، ده :hover. والـ opacity زي ستارة الشباك: 1 ستارة تقيلة مش بتشوف من وراها (الـ element كامل)، 0.5 ستارة شيفون، 0 مفيش ستارة خالص.",
 mistake:"افتكار إن opacity: 0 زي display: none. الـ element بيبقى شفاف خالص بس لسه موجود وواخد مساحته (وممكن يتداس عليه). وكمان افتكار إن opacity: 1 شفاف: 1 = مش شفاف خالص (default).",
 linkback:"opacity: 0 أقرب لـ visibility: hidden (جزء 12) من ناحية إن المساحة بتفضل.",
 q:{text:"img { opacity: 0.5; } معناها:",opts:["الصورة مخفية خالص","الصورة نص شفافة (50% see-through)","الصورة حجمها النص","الصورة اتشالت من الـ layout"],correct:1,why:"0.5 = 50% see-through."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"Example 1: a job application form (personal + job information)",
 idea:"The form is split into groups with &lt;fieldset&gt;, each titled with &lt;legend&gt;. It adds new input types: email, tel, date, number (min/max) and file. Radio buttons sharing the same name form one group from which you pick one.",
 body:`<h3>Part A — Form + Personal Information</h3>
 <pre><code>&lt;form&gt;
  &lt;h2&gt;Job Application&lt;/h2&gt;
  &lt;fieldset&gt;
    &lt;legend&gt;Personal Information&lt;/legend&gt;
    &lt;label for="fullname"&gt;Full Name:&lt;/label&gt;
    &lt;input type="text" id="fullname" name="fullname" required&gt;
    &lt;br&gt;&lt;br&gt;
    &lt;label for="email"&gt;Email:&lt;/label&gt;
    &lt;input type="email" id="email" name="email" required&gt;
    &lt;br&gt;&lt;br&gt;
    &lt;label for="phone"&gt;Phone:&lt;/label&gt;
    &lt;input type="tel" id="phone" name="phone"&gt;
    &lt;br&gt;&lt;br&gt;
    &lt;label for="birthdate"&gt;Birth Date:&lt;/label&gt;
    &lt;input type="date" id="birthdate" name="birthdate"&gt;
  &lt;/fieldset&gt;</code></pre>
 <h3>Part B — Job Information</h3>
 <pre><code>&lt;fieldset&gt;
  &lt;legend&gt;Job Information&lt;/legend&gt;
  &lt;label for="position"&gt;Position:&lt;/label&gt;
  &lt;select id="position" name="position"&gt;
    &lt;option&gt;Frontend Developer&lt;/option&gt;
    &lt;option&gt;Backend Developer&lt;/option&gt;
    &lt;option&gt;AI Engineer&lt;/option&gt;
    &lt;option&gt;Data Scientist&lt;/option&gt;
  &lt;/select&gt;
  &lt;p&gt;Employment Type:&lt;/p&gt;
  &lt;input type="radio" id="fulltime" name="employment" value="full-time"&gt;
  &lt;label for="fulltime"&gt;Full Time&lt;/label&gt;
  &lt;input type="radio" id="parttime" name="employment" value="part-time"&gt;
  &lt;label for="parttime"&gt;Part Time&lt;/label&gt;
  &lt;label for="experience"&gt;Years of Experience:&lt;/label&gt;
  &lt;input type="number" id="experience" name="experience" min="0" max="30"&gt;
  &lt;label for="cv"&gt;Upload CV:&lt;/label&gt;
  &lt;input type="file" id="cv" name="cv"&gt;
&lt;/fieldset&gt;</code></pre>
 <table><tr><th>New here</th><th>What it does</th></tr>
 <tr><td><code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code></td><td>Group related fields (a frame around the group, with the legend as its title on the frame).</td></tr>
 <tr><td><code>type="email"</code></td><td>An email field</td></tr>
 <tr><td><code>type="tel"</code></td><td>A phone field</td></tr>
 <tr><td><code>type="date"</code></td><td>A date picker</td></tr>
 <tr><td><code>type="number" min="0" max="30"</code></td><td>A number between 0 and 30</td></tr>
 <tr><td><code>type="file"</code></td><td>A file upload (Upload CV)</td></tr>
 <tr><td><code>required</code></td><td>Forces a value: the form won't send while the field is empty</td></tr></table>
 <p>Note: both radio buttons share <code>name="employment"</code>, which makes them one group, and each has a different <code>value</code> (full-time / part-time), which is what gets sent.</p>`,
 example:"Like a bank application form: the \"personal details\" section in one box, the \"job details\" in another, each box titled (legend). And the employment type (full/part time) is a circle where you pick only one.",
 mistake:"Giving each radio button a different name. Then each is its own group and you can select them all. They need the same name to be a single choice, and different ids for label for.",
 linkback:"Lab 1 (part 13) covered form, label for, name/value, text, radio, checkbox, select and textarea. Here is a full, realistic form with new types and fieldset.",
 q:{text:"Why do the Full Time and Part Time radio buttons share name=\"employment\"?",opts:["So both are sent together","So they form one group with a single choice","So the label works","It's a bug"],correct:1,why:"radio = one choice: radios sharing a name form one group, and the selected one's value is what's sent."}},

{id:"p2",title:"Example 1: skills, about, the buttons, and the output",
 idea:"The Skills checkboxes share name=\"skills\" and you can tick several. textarea holds long text and has a placeholder. The terms checkbox is required. submit sends the form, reset clears it.",
 body:`<h3>Part C — Skills</h3>
 <pre><code>&lt;fieldset&gt;
  &lt;legend&gt;Skills&lt;/legend&gt;
  &lt;input type="checkbox" id="html" name="skills" value="html"&gt;
  &lt;label for="html"&gt;HTML&lt;/label&gt;
  &lt;input type="checkbox" id="css" name="skills" value="css"&gt;
  &lt;label for="css"&gt;CSS&lt;/label&gt;
  &lt;input type="checkbox" id="js" name="skills" value="javascript"&gt;
  &lt;label for="js"&gt;JavaScript&lt;/label&gt;
  &lt;input type="checkbox" id="python" name="skills" value="python"&gt;
  &lt;label for="python"&gt;Python&lt;/label&gt;
&lt;/fieldset&gt;</code></pre>
 <h3>Part D — About, Terms and Buttons</h3>
 <pre><code>&lt;label for="about"&gt;Tell us about yourself:&lt;/label&gt;
&lt;textarea id="about" name="about" rows="6" cols="50"
          placeholder="Write something about yourself..."&gt;&lt;/textarea&gt;
&lt;input type="checkbox" id="terms" name="terms" required&gt;
&lt;label for="terms"&gt;I agree to the terms and conditions.&lt;/label&gt;
&lt;input type="submit" value="Apply Now"&gt;
&lt;input type="reset" value="Reset"&gt;
&lt;/form&gt;</code></pre>
 <h3>Output in the browser (the slide's summary)</h3>
 <ul><li><code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code> group related fields</li>
 <li><code>&lt;label for="id"&gt;</code> is linked to its input by id</li>
 <li>Input types: text, email, tel, date, number, file</li>
 <li><code>&lt;select&gt;</code> gives a drop-down list</li>
 <li><strong>radio = one choice, checkbox = many choices</strong></li>
 <li><code>&lt;textarea&gt;</code> for long text; <code>required</code> forces a value</li>
 <li><strong>submit</strong> sends the form, <strong>reset</strong> clears it</li></ul>
 <p>The slide's output: a Job Application heading, three framed groups (Personal Information, Job Information, Skills), then the textarea, the terms checkbox and two buttons, Apply Now and Reset.</p>
 <h3>Which input?</h3>
 <div class="drill" data-drill="input"></div>`,
 example:"Reset is like tearing up the form and taking a blank one. Submit is like handing it to the clerk. A placeholder is the faint grey \"type here…\" text in a field that disappears as soon as you type.",
 mistake:"Thinking the placeholder is a value that gets sent. It's just a hint that vanishes as you type; leave the field empty and nothing is sent. value (like value=\"John\" in Lab 1) is a real value.",
 linkback:"checkbox = selecting zero or more of many choices, from Lab 1's input types table (part 13).",
 q:{text:"The user ticked HTML and Python under Skills. What does the form send for skills?",opts:["Only skills=html","skills=html and skills=python (both)","Only skills=python","Nothing"],correct:1,why:"checkbox = many choices: each ticked checkbox sends its name=value, so both are sent."}},

{id:"p3",title:"Example 2: a multi-page website",
 idea:"Put all files in one folder. Link the pages with &lt;a href=\"file.html\"&gt; in a &lt;nav&gt; repeated on every page. A single shared style.css is linked on every page with &lt;link rel=\"stylesheet\" href=\"style.css\"&gt;.",
 body:`<p>Put all files in <strong>ONE folder</strong>. Link them with <code>&lt;a href="file.html"&gt;</code>; the same <code>style.css</code> is shared by every page.</p>
 <pre><code>my-website/
├── index.html
├── home.html
├── contact.html
└── style.css</code></pre>
 <h3>index.html (home.html and contact.html follow the same pattern)</h3>
 <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;Index Page&lt;/title&gt;
  &lt;link rel="stylesheet" href="style.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;nav&gt;
    &lt;a href="index.html"&gt;Index&lt;/a&gt;
    &lt;a href="home.html"&gt;Home&lt;/a&gt;
    &lt;a href="contact.html"&gt;Contact&lt;/a&gt;
  &lt;/nav&gt;
  &lt;h1&gt;Index Page&lt;/h1&gt;
  &lt;p&gt;Welcome! Use the menu to move between pages.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
 <p>home.html has <code>&lt;h1&gt;Home Page&lt;/h1&gt;</code> and "This is the home page."; contact.html has <code>&lt;h1&gt;Contact Page&lt;/h1&gt;</code> and "Email: info@example.com". The nav is identical on all three.</p>
 <h3>style.css</h3>
 <pre><code>body { font-family: Arial, sans-serif; margin: 20px; }
nav { background-color: #c00000; padding: 10px; }
nav a { color: white; margin-right: 15px; text-decoration: none; }
h1 { color: #c00000; }</code></pre>
 <p>The output: each page has a red bar on top with Index, Home and Contact in white, and the heading in red. <strong>Click a link in the menu → the browser opens the page named in href.</strong></p>`,
 example:"Like branches of a shop with the same sign and décor (one style.css), each branch displaying the addresses of the others (nav). Change the sign's colour in the one file and every branch changes together.",
 mistake:"Copying the CSS into every page. The point is one shared style.css: edit once and every page changes. Also, href=\"home.html\" is relative, so all files must be in the same folder or the link breaks.",
 linkback:"The hrefs here are relative URLs (Week 2 part 11), and &lt;nav&gt; is the semantic element for navigation links (Week 2 part 4).",
 q:{text:"Why does &lt;link rel=\"stylesheet\" href=\"style.css\"&gt; appear on all three pages?",opts:["Accidental repetition","So one shared CSS file styles every page","So the nav works","So the links open"],correct:1,why:"The same style.css is shared by every page: edit once and all three change."}},

{id:"p4",title:"What CSS is, and why",
 idea:"CSS = Cascading Style Sheets: the language we style a page with. It describes how HTML elements are displayed on screen or paper. It saves work: one file controls the layout of many pages, and external stylesheets are saved as .css files.",
 body:`<ul><li>CSS stands for <strong>Cascading Style Sheets</strong>.</li>
 <li>It is the language we use to <strong>style</strong> a web page.</li>
 <li>Describes how HTML elements are displayed on screen, paper or other media.</li>
 <li>Saves a lot of work: <strong>one file can control the layout of many pages</strong> at once.</li>
 <li>External stylesheets are stored in <code>.css</code> files.</li></ul>
 <h3>Why Use CSS?</h3>
 <p>CSS defines the design, layout and variations in display for different devices and screen sizes.</p>
 <pre><code>body { background-color: lightblue; }
h1 { color: white; text-align: center; }
p { font-family: verdana; font-size: 20px; }</code></pre>
 <p>Output: a light blue background, a white centred heading, and a paragraph in verdana at 20px.</p>`,
 example:"HTML is the actors and the script of a play; CSS is the costumes, set and lighting. The same play can look completely different just by changing the CSS.",
 mistake:"Thinking CSS changes a page's content or structure. CSS changes only the <strong>presentation</strong> (colours, fonts, spacing, layout). Structure and meaning stay in HTML.",
 linkback:"This is exactly the limit Week 2 (part 15) named: HTML alone produces plain, unstyled pages… that's CSS. And it's the style.css from the previous example.",
 q:{text:"The biggest benefit of an external .css file?",opts:["It makes the page interactive","One file controls the layout of many pages at once","It defines the structure","It replaces HTML"],correct:1,why:"Saves a lot of work: one file can control the layout of many pages at once."}},

{id:"p5",title:"Adding CSS: external, internal and inline, and comments",
 idea:"Three ways: external (a .css file linked with &lt;link&gt; in head), internal (&lt;style&gt; in head for one page with a unique style), inline (a style attribute on one element). A CSS comment starts with /* and ends with */.",
 body:`<table><tr><th>#</th><th>Way</th><th>How</th></tr>
 <tr><td>1</td><td><strong>External CSS</strong></td><td>A separate <code>.css</code> file linked with <code>&lt;link&gt;</code></td></tr>
 <tr><td>2</td><td><strong>Internal CSS</strong></td><td>A <code>&lt;style&gt;</code> element inside <code>&lt;head&gt;</code></td></tr>
 <tr><td>3</td><td><strong>Inline CSS</strong></td><td>The <code>style</code> attribute on one element</td></tr></table>
 <h3>External CSS</h3>
 <ul><li>The <code>&lt;link&gt;</code> element goes inside <code>&lt;head&gt;</code>.</li>
 <li>Write the stylesheet in any text editor and save it with a <code>.css</code> extension.</li>
 <li>The <code>.css</code> file <strong>must not contain HTML tags</strong>.</li></ul>
 <pre><code>&lt;head&gt;
  &lt;link rel="stylesheet" href="style.css"&gt;
&lt;/head&gt;

/* style.css */
h1 { color: maroon; margin-left: 40px; }</code></pre>
 <h3>Internal CSS</h3>
 <ul><li>Use when <strong>a single page has a unique style</strong>.</li>
 <li>Defined inside a <code>&lt;style&gt;</code> element in <code>&lt;head&gt;</code>.</li></ul>
 <pre><code>&lt;head&gt;
  &lt;style&gt;
    body { background-color: linen; }
    h1 { color: maroon; margin-left: 40px; }
  &lt;/style&gt;
&lt;/head&gt;</code></pre>
 <h3>Inline CSS</h3>
 <ul><li>Applies a unique style to <strong>a single element</strong>.</li>
 <li>Add the <code>style</code> attribute to the element; it can hold any CSS property.</li></ul>
 <pre><code>&lt;h1 style="color:blue;text-align:center;"&gt;This is a heading&lt;/h1&gt;
&lt;p style="color:red;"&gt;This is a paragraph.&lt;/p&gt;</code></pre>
 <h3>CSS Comments</h3>
 <ul><li>Explain the code and help when you edit it later; also used to temporarily disable CSS code.</li>
 <li>Comments are ignored by browsers.</li>
 <li>A comment starts with <code>/*</code> and ends with <code>*/</code>.</li></ul>
 <pre><code>p {
  color: red;
  /* This is a single-line comment */
}
/* This is
a multi-line
comment */</code></pre>
 <h3>Which way?</h3>
 <div class="drill" data-drill="way"></div>`,
 example:"External is a company-wide uniform (one file for every page). Internal is a special uniform for one branch only. Inline is one employee wearing a red tie today.",
 mistake:"Mixing up HTML and CSS comments. HTML: &lt;!-- --&gt;; CSS: /* */. Write &lt;!-- --&gt; inside a .css file and it breaks, because the .css file must not contain HTML tags.",
 linkback:"Inline style is Lab 1's style attribute (part 15). External is what the previous example used (style.css).",
 q:{text:"Only one page on the site has a different style. The slide recommends:",opts:["External CSS","Internal CSS in &lt;style&gt; inside head","Inline on every element","&lt;link&gt; inside body"],correct:1,why:"Internal CSS: use when a single page has a unique style."}},

{id:"p6",title:"CSS syntax",
 idea:"A CSS rule = a selector + a declaration block. The selector points at the element. The declaration block sits in { } and holds declarations separated by ;. Each declaration = property: value.",
 body:`<ul><li>A CSS rule consists of a <strong>selector</strong> and a <strong>declaration block</strong>.</li>
 <li>The selector points to the HTML element you want to style.</li>
 <li>The declaration block holds one or more declarations separated by <strong>semicolons</strong>.</li>
 <li>Each declaration: a property name and a value, separated by a <strong>colon</strong>.</li></ul>
 <pre><code>h1 { color: blue; font-size: 12px; }</code></pre>
 <table><tr><th>Selector</th><th>Declaration</th><th>Declaration</th></tr>
 <tr><td><code>h1</code></td><td><code>color: blue;</code></td><td><code>font-size: 12px;</code></td></tr>
 <tr><td></td><td>property: value;</td><td>property: value;</td></tr></table>
 <h3>What is this part of the rule?</h3>
 <div class="drill" data-drill="syn"></div>`,
 example:"A rule is like an order to a tailor: \"the shirts (selector): colour blue, size 12 (declarations)\". The selector says who; the declarations say what.",
 mistake:"Mixing up :, ; and =. Inside a declaration, between property and value, use \":\"; between declarations use \";\". There's no \"=\" in CSS at all (that's for HTML attributes).",
 linkback:"The same property:value pairs separated by semicolons as Lab 1's inline style, now inside { } with a selector.",
 q:{text:"In p { color: red; }, the word color is the:",opts:["selector","property","value","declaration block"],correct:1,why:"Each declaration: a property name and a value. p is the selector and red is the value."}},

{id:"p7",title:"The class selector",
 idea:"The class selector picks elements with a given class: a dot + the class name (.two). You can limit it to one element type (p.two), and one element can carry several classes.",
 body:`<ul><li>The <strong>class selector</strong> selects elements with a specific class attribute.</li>
 <li>Write a <strong>period (.)</strong> followed by the class name.</li>
 <li>You can limit a class to one element type: <code>p.two</code>.</li>
 <li>An element can refer to more than one class.</li></ul>
 <pre><code>.two { color: red; }

&lt;div class="two"&gt;Lorem ipsum dolor sit amet&lt;/div&gt;
&lt;div class="three"&gt;Lorem ipsum dolor sit amet&lt;/div&gt;</code></pre>
 <p>Output: the first div (class="two") is red; the second (class="three") is unchanged.</p>
 <p>(Extra explanation) <code>p.two</code> selects only &lt;p&gt; elements with class="two", not a &lt;div class="two"&gt;.</p>`,
 example:".vip { color: gold; } is like saying \"everyone with a VIP card sits in the front row\". It doesn't matter who they are (men, women, children), only that they hold the card. And p.vip = \"only the men holding VIP\".",
 mistake:"Forgetting the dot: two { color: red; } looks for an element called &lt;two&gt; and finds nothing. Correct is .two. And the dot is CSS-only, not in the HTML: class=\"two\", not class=\".two\".",
 linkback:"The class attribute from Lab 1 (part 6): class = a group of elements. This is how CSS reaches that group.",
 q:{text:"You want to select &lt;p class=\"note\"&gt; only, not &lt;div class=\"note\"&gt;. The selector:",opts:[".note","p.note","note.p","#note"],correct:1,why:"You can limit a class to one element type: p.two."}},

{id:"p8",title:"Backgrounds and colours",
 idea:"background-color colours the background, and background-image sets a background picture (with background-repeat and background-position). Colours can be names, RGB, HEX, HSL, RGBA or HSLA: rgb(255, 99, 71) = #ff6347 = hsl(9, 100%, 64%) = Tomato.",
 body:`<h3>CSS Backgrounds</h3>
 <ul><li><code>background-color</code> sets the background colour of an element.</li>
 <li><code>background-image</code> sets an image as the background.</li></ul>
 <pre><code>div { background-color: lightgreen; }

body {
  background-image: url(img.jpg);
  background-repeat: no-repeat;
  background-position: center;
}</code></pre>
 <h3>CSS Color</h3>
 <ul><li>Colors can be given as <strong>names, RGB, HEX, HSL, RGBA or HSLA</strong> values.</li>
 <li>All three values below are the same as the color name <strong>"Tomato"</strong>:</li></ul>
 <table><tr><th>RGB</th><th>HEX</th><th>HSL</th></tr>
 <tr><td><code>rgb(255, 99, 71)</code></td><td><code>#ff6347</code></td><td><code>hsl(9, 100%, 64%)</code></td></tr>
 <tr><td colspan="3" style="background:#ff6347;color:#000">Tomato</td></tr></table>
 <p>(Extra explanation) In HEX each pair is one channel: ff = 255 red, 63 = 99 green, 47 = 71 blue. So #ff6347 is the same as rgb(255, 99, 71). The A in RGBA and HSLA = alpha (transparency).</p>`,
 example:"Like naming the same colour in different languages: \"tomato\" in English, its Arabic name, and its code at the paint shop. All are exactly the same colour.",
 mistake:"Thinking #ff6347 and rgb(255, 99, 71) are different colours because they're written differently. The slide: all three values are the same as Tomato. HEX is just the numbers written in hexadecimal.",
 linkback:"color: #c00000 in Example 2's style.css (part 3) was HEX.",
 q:{text:"rgb(255, 99, 71), #ff6347 and hsl(9, 100%, 64%) are:",opts:["Three different reds","The same colour (Tomato) in three formats","Only one is valid","Transparent colours"],correct:1,why:"All three values below are the same as the color name \"Tomato\"."}},

{id:"p9",title:"Margin, padding and border (the box)",
 idea:"Margin = space outside the border. Padding = space inside the border around the content. The four-value shorthand runs top right bottom left (clockwise). The border shorthand: border: 5px solid green (width, style, colour).",
 body:`${FIG_BOX("margin (outside the border)","border","padding (inside the border)","content")}<figcaption>(Our illustration) From outside in: margin → border → padding → content.</figcaption></figure>
 <h3>CSS Margins</h3>
 <ul><li>Margins create space around elements, <strong>outside any border</strong>.</li>
 <li>Set each side: <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, <code>margin-left</code>.</li>
 <li>Shorthand: <code>margin: 50px 100px 150px 80px;</code></li></ul>
 <pre><code>p {
  margin-top: 100px;
  margin-bottom: 100px;
  margin-right: 150px;
  margin-left: 80px;
}</code></pre>
 <h3>CSS Padding</h3>
 <ul><li>Padding creates space around the content, <strong>inside the border</strong>.</li>
 <li>Set each side: padding-top, -right, -bottom, -left.</li>
 <li>Shorthand: <code>padding: 50px 30px 50px 80px;</code></li></ul>
 <pre><code>div {
  padding-top: 50px;
  padding-right: 30px;
  padding-bottom: 50px;
  padding-left: 80px;
}</code></pre>
 <p>(Extra explanation) The order of the four shorthand values: <strong>top right bottom left</strong> (clockwise from the top). So <code>padding: 50px 30px 50px 80px</code> = exactly the four lines above.</p>
 <h3>CSS Borders</h3>
 <ul><li><code>border-style</code>: dotted, dashed, solid, double, groove, ridge, inset, outset, none, hidden.</li>
 <li><code>border-color</code> and <code>border-width</code> set colour and thickness.</li>
 <li>Shorthand: <code>border: 5px solid green;</code></li></ul>
 <pre><code>div {
  border-style: double;
  border-color: green;
  border: 5px solid green;
}</code></pre>
 <p>The slide's output: three boxes with green borders: double, dashed and dotted.</p>
 <h3>Margin or padding?</h3>
 <div class="drill" data-drill="mp"></div>`,
 example:"The box is like a framed picture on a wall: padding is the white card between picture and frame, the border is the frame itself, and margin is the gap between this frame and the next one on the wall.",
 mistake:"Confusing margin and padding. Padding is inside the border (a background colour shows in it); margin is outside the border (transparent). And the shorthand order is top right bottom left, not top bottom left right.",
 linkback:"Margin here is the \"browsers automatically add some space (a margin)\" around block elements in Lab 1 (part 14).",
 q:{text:"margin: 10px 20px 30px 40px. What is margin-left?",opts:["10px","20px","30px","40px"],correct:3,why:"Order is top right bottom left: 10 top, 20 right, 30 bottom, 40 left."}},

{id:"p10",title:"Text, font, and width/height",
 idea:"Text: text-align, color, letter-spacing, word-spacing, text-decoration. Font: font-family, font-size, font-weight, font-style. Size: width and height, and overflow: auto adds a scrollbar when the content is bigger than the box.",
 body:`<h3>CSS Text</h3>
 <pre><code>.text {
  text-align: center;
  color: red;
  letter-spacing: 5px;
  word-spacing: 10px;
  text-decoration: underline;
}</code></pre>
 <p>Output: "L o r e m   i p s u m" in red, centred and underlined, with spaced-out letters.</p>
 <h3>CSS Font</h3>
 <pre><code>.font {
  font-family: 'Gill Sans', Calibri, sans-serif;
  font-size: 20px;
  font-weight: bold;
  font-style: normal;
}</code></pre>
 <p>(Extra explanation) <code>font-family</code> is a list of fallbacks: if 'Gill Sans' isn't available it tries Calibri, then any sans-serif.</p>
 <h3>CSS Width &amp; Height</h3>
 <ul><li><code>width</code> and <code>height</code> set the size of an element.</li>
 <li><code>overflow: auto</code> adds a scrollbar when content is bigger than the box.</li></ul>
 <pre><code>.part {
  width: 100px;
  height: 100px;
  background-color: yellow;
  overflow: auto;
}</code></pre>
 <p>Output: a yellow 100×100 square holding "part part part…" with a scrollbar.</p>`,
 example:"letter-spacing is like the gaps between letters on a shop sign, and word-spacing the gaps between words. overflow: auto is like a phone's message list: many messages, small screen, so it scrolls.",
 mistake:"Mixing up letter-spacing and word-spacing: letter between characters, word between words. Also thinking font-weight: bold and &lt;strong&gt; are the same: the first is looks only (CSS), the second meaning (HTML).",
 linkback:"&lt;strong&gt; in Week 2 (part 7) shows bold by default: that default is itself CSS (font-weight) applied by the browser.",
 q:{text:"A box is 100px × 100px and its content is larger. To show a scrollbar:",opts:["overflow: auto","display: none","text-align: center","word-spacing: 10px"],correct:0,why:"overflow: auto adds a scrollbar when content is bigger than the box."}},

{id:"p11",title:"CSS for lists and tables",
 idea:"Lists: list-style-type (the marker shape), list-style-image (an image as the marker), list-style-position (marker position) and list-style (shorthand). Tables: width, height, border, padding and vertical-align, with border-collapse: collapse merging the borders.",
 body:`<h3>CSS List</h3>
 <ul><li><code>list-style-type</code> — type of list-item marker</li>
 <li><code>list-style-image</code> — an image as the marker</li>
 <li><code>list-style-position</code> — position of the markers</li>
 <li><code>list-style</code> — shorthand for the properties above</li></ul>
 <pre><code>ul {
  list-style-type: square;
  list-style-position: inside;
}</code></pre>
 <p>Output: Home, About and Contact with black square markers.</p>
 <h3>CSS Table</h3>
 <p>width, height, border, padding and vertical-align style tables and cells.</p>
 <pre><code>table { width: 250px; border-collapse: collapse; }
td, th {
  border: 1px solid #999;
  padding: 8px;
  vertical-align: middle;
}</code></pre>
 <p>Output: a 2×2 table (html, css, js, php) with grey lines.</p>
 <p>(Extra explanation) <code>td, th</code> with a comma means "both td and th" (one rule for several selectors). <code>border-collapse: collapse</code> makes cells share a single line instead of two.</p>`,
 example:"list-style-type: square is like choosing the bullet shape in Word (circles, squares, numbers). Now it's done with CSS, not an HTML type attribute.",
 mistake:"Thinking the bullet shape is set in HTML. Week 2 said explicitly: the exact bullet style is controlled by CSS (Week 4). list-style-type is how.",
 linkback:"Week 2 (part 10): by default, browsers render bullet points, but the exact bullet style is controlled by CSS. This is it.",
 q:{text:"You want the ul's markers to be squares. You write:",opts:["ul { list-style-type: square; }","&lt;ul type=\"A\"&gt;","ul { border: square; }","ul { list-style-image: square; }"],correct:0,why:"list-style-type — type of list-item marker; the slide's example is square."}},

{id:"p12",title:"display and visibility",
 idea:"display controls whether an element is block or inline. inline-block: sits in the line but accepts a width. display: none removes the element from the layout entirely (takes no space). visibility: hidden only hides it; it still takes its space.",
 body:`<h3>The display Property</h3>
 <ul><li><code>display</code> controls whether an element is block or inline.</li>
 <li><strong>Block-level</strong>: starts on a new line and takes the full width — <code>&lt;div&gt;</code>, <code>&lt;h1&gt;</code>-<code>&lt;h6&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;form&gt;</code>, <code>&lt;header&gt;</code>, <code>&lt;footer&gt;</code>, <code>&lt;section&gt;</code>.</li>
 <li><strong>Inline</strong>: only as wide as its content — <code>&lt;span&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;img&gt;</code>.</li></ul>
 <pre><code>div { display: block; }
span { display: inline; }</code></pre>
 <h3>Common display Values</h3>
 <ul><li>display has many values: <code>none</code>, <code>inline</code>, <code>block</code>, <code>inline-block</code>.</li>
 <li><code>display: none</code> <strong>removes the element completely</strong> from the layout — it takes up no space.</li></ul>
 <pre><code>.inline-block {
  display: inline-block;
  width: 100px;
  background-color: red;
}
.text { display: none; }</code></pre>
 <p>Output: box 1, box 2 and box 3 side by side on one line, each 100px wide.</p>
 <h3>The visibility Property</h3>
 <ul><li><code>visibility</code> specifies whether or not an element is visible.</li>
 <li>Hidden elements <strong>still take up space</strong>.</li>
 <li>Use <code>display</code> to both hide and remove an element from the layout.</li></ul>
 <pre><code>.text {
  width: 200px;
  height: 150px;
  background-color: brown;
  visibility: hidden;
}</code></pre>
 <p>Output: "visible box", then a gap, then "visible box (note the gap above)": the gap is the hidden element's place.</p>
 <table><tr><th></th><th>display: none</th><th>visibility: hidden</th></tr>
 <tr><td>Visible?</td><td>No</td><td>No</td></tr>
 <tr><td>Takes space?</td><td>No (removed from the layout)</td><td>Yes (still takes up space)</td></tr></table>
 <h3>none or hidden?</h3>
 <div class="drill" data-drill="hide"></div>`,
 example:"display: none is an absent student: their chair is removed and the row closes up. visibility: hidden is a student pretending not to be there: you can't see them, but their chair stays in place, empty.",
 mistake:"Thinking visibility: hidden removes the element from the page. It's only hidden and still takes up space (the gap remains). To remove it and close the gap: display: none.",
 linkback:"Block and inline are the split from Lab 1 (part 14) and Week 2 (part 8); here CSS can change it with display.",
 q:{text:"You want to hide an element and have its space close up as if it weren't there. You use:",opts:["visibility: hidden","display: none","opacity: 1","display: inline"],correct:1,why:"display: none removes the element completely from the layout — it takes up no space."}},

{id:"p13",title:"position and float",
 idea:"position controls where an element goes and can take it out of normal flow. Five values: static (default), relative (offset from its place), fixed (fixed in the viewport), absolute (relative to the nearest positioned ancestor), sticky (switches between relative and fixed on scroll). float floats content left or right, like an image beside text.",
 body:`<h3>The position Property</h3>
 <ul><li>Positioning controls where elements are placed and can <strong>override the normal document flow</strong>.</li>
 <li>The position property accepts five values:</li></ul>
 <table><tr><th>Value</th><th>Meaning</th></tr>
 <tr><td><code>static</code></td><td><strong>Default</strong> — normal flow</td></tr>
 <tr><td><code>relative</code></td><td>Offset from its normal place</td></tr>
 <tr><td><code>fixed</code></td><td>Stays fixed in the viewport</td></tr>
 <tr><td><code>absolute</code></td><td>Relative to nearest positioned ancestor</td></tr>
 <tr><td><code>sticky</code></td><td>Switches between relative and fixed on scroll</td></tr></table>
 <h3>CSS Float</h3>
 <p><code>float</code> positions and formats content, e.g. an image floating left of text in a container.</p>
 <pre><code>.item {
  float: left;
  width: 30%;
  margin: 10px;
  background-color: chartreuse;
  border: 1px solid black;
}</code></pre>
 <p>Output: green boxes side by side, each 30% of the width.</p>
 <h3>Which position?</h3>
 <div class="drill" data-drill="pos"></div>`,
 example:"fixed is like the green WhatsApp button in the corner of many sites: however you scroll, it stays put. sticky is like a frozen header row in Excel: it scrolls with the page until it reaches the top, then sticks. relative is like nudging your chair a little from its spot.",
 mistake:"Confusing absolute and fixed. absolute is relative to the nearest positioned ancestor (and scrolls with the page); fixed is relative to the viewport (the screen) and doesn't move. And the default is static, not relative.",
 linkback:"\"Normal document flow\" is the block/inline arrangement we've seen: each block on a new line. position and float break out of it.",
 q:{text:"The header must stay visible at the top of the screen however the user scrolls. The position:",opts:["static","relative","fixed","absolute"],correct:2,why:"fixed — stays fixed in the viewport."}},

{id:"p14",title:"opacity and pseudo-classes",
 idea:"opacity sets transparency: 1 = not transparent (default), 0.5 = half see-through, 0 = fully transparent. A pseudo-class styles a special state of an element: :hover when the mouse is over it, :active when it's being clicked.",
 body:`<h3>CSS opacity Property</h3>
 <ul><li><code>opacity</code> sets the transparency level of an element.</li>
 <li><strong>1</strong> = not transparent, <strong>0.5</strong> = 50% see-through, <strong>0</strong> = fully transparent.</li></ul>
 <pre><code>img { opacity: 0.2; } /* very transparent */
img { opacity: 0.5; } /* half transparent */
img { opacity: 1; }   /* default */</code></pre>
 <h3>CSS Pseudo-classes</h3>
 <ul><li>A pseudo-class defines the style of a <strong>special state</strong> of an element.</li>
 <li>For links: <code>:hover</code> styles on mouse-over, <code>:active</code> styles an activated link.</li></ul>
 <pre><code>.item:hover { background-color: blue; }
.item:active { background-color: green; }</code></pre>
 <table><tr><th><code>.item</code></th><th><code>.item:hover</code></th><th><code>.item:active</code></th></tr>
 <tr><td>normal</td><td>mouse over</td><td>clicked</td></tr></table>`,
 example:"The buttons on this very page: move the mouse over an option and its border changes colour; that's :hover. opacity is like a window curtain: 1 is a heavy curtain you can't see through (the element is fully solid), 0.5 is a sheer curtain, 0 is no curtain at all.",
 mistake:"Thinking opacity: 0 equals display: none. The element is fully transparent but still there, taking its space (and still clickable). Also thinking opacity: 1 is transparent: 1 = fully opaque (the default).",
 linkback:"opacity: 0 is closer to visibility: hidden (part 12) in that the space remains.",
 q:{text:"img { opacity: 0.5; } means:",opts:["The image is completely hidden","The image is half transparent (50% see-through)","The image is half size","The image is removed from the layout"],correct:1,why:"0.5 = 50% see-through."}}
];

const LECTURE={
key:"web-programming/lab02",
kind:"lab",
title:"Web Programming - Lab 2",
course:{ar:"Web & Network Programming",en:"Web & Network Programming"},
number:2,
meta:{
 ar:{title:"مذاكرة Web Programming · Lab 2",
     sub:"Examples on HTML (forms, multi-page site) + CSS basics · CSC3101 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">CSC3101 Lab 2: Examples on HTML + CSS</span> (ECU). الرسمة التوضيحية للـ box والشرح المتعلّم عليه "شرح إضافي" مننا.'},
 en:{title:"Web Programming · Lab 2",
     sub:"Examples on HTML (forms, multi-page site) + CSS basics · CSC3101 · study guide",
     foot:'All content comes from the <span class="en">CSC3101 Lab 2: Examples on HTML + CSS</span> slides (ECU). The box illustration and the parts marked "extra explanation" are ours.'}
},
parts:{ar:AR,en:EN},

drills:{
 input:{choices:[{v:"email",label:"email"},{v:"tel",label:"tel"},{v:"date",label:"date"},{v:"number",label:"number"},{v:"file",label:"file"},{v:"radio",label:"radio"},{v:"checkbox",label:"checkbox"}],
  ar:[
   {t:"تاريخ الميلاد",a:"date",why:"type=\"date\" id=\"birthdate\"."},
   {t:"رفع الـ CV",a:"file",why:"type=\"file\" id=\"cv\"."},
   {t:"سنين الخبرة من 0 لـ 30",a:"number",why:"type=\"number\" min=\"0\" max=\"30\"."},
   {t:"رقم الموبايل",a:"tel",why:"type=\"tel\" id=\"phone\"."},
   {t:"Full Time أو Part Time",a:"radio",why:"radio = one choice."},
   {t:"المهارات (HTML و CSS و JS و Python)",a:"checkbox",why:"checkbox = many choices."},
   {t:"الإيميل",a:"email",why:"type=\"email\" required."}],
  en:[
   {t:"Date of birth",a:"date",why:"type=\"date\" id=\"birthdate\"."},
   {t:"Uploading the CV",a:"file",why:"type=\"file\" id=\"cv\"."},
   {t:"Years of experience, 0 to 30",a:"number",why:"type=\"number\" min=\"0\" max=\"30\"."},
   {t:"Mobile number",a:"tel",why:"type=\"tel\" id=\"phone\"."},
   {t:"Full Time or Part Time",a:"radio",why:"radio = one choice."},
   {t:"Skills (HTML, CSS, JS, Python)",a:"checkbox",why:"checkbox = many choices."},
   {t:"Email address",a:"email",why:"type=\"email\" required."}]},
 way:{choices:[{v:"E",label:"External"},{v:"I",label:"Internal"},{v:"L",label:"Inline"}],
  ar:[
   {t:"ملف style.css واحد لكل صفحات الموقع",a:"E",why:"A separate .css file linked with &lt;link&gt;."},
   {t:"&lt;style&gt; جوه &lt;head&gt; لصفحة واحدة",a:"I",why:"Internal CSS."},
   {t:"&lt;p style=\"color:red;\"&gt;",a:"L",why:"The style attribute on one element."},
   {t:"صفحة \"عروض العيد\" لوحدها ليها ألوان مختلفة",a:"I",why:"a single page has a unique style."},
   {t:"عايز تغيّر لون كل العناوين في 20 صفحة بتعديل واحد",a:"E",why:"one file can control the layout of many pages."}],
  en:[
   {t:"One style.css for every page of the site",a:"E",why:"A separate .css file linked with &lt;link&gt;."},
   {t:"&lt;style&gt; inside &lt;head&gt; for one page",a:"I",why:"Internal CSS."},
   {t:"&lt;p style=\"color:red;\"&gt;",a:"L",why:"The style attribute on one element."},
   {t:"An \"Eid offers\" page alone has different colours",a:"I",why:"A single page has a unique style."},
   {t:"Change every heading's colour across 20 pages with one edit",a:"E",why:"One file can control the layout of many pages."}]},
 syn:{choices:[{v:"S",label:"Selector"},{v:"P",label:"Property"},{v:"V",label:"Value"}],
  ar:[
   {t:"h1 في: h1 { color: blue; }",a:"S",why:"The selector points to the HTML element."},
   {t:"font-size في: font-size: 12px;",a:"P",why:"property name."},
   {t:"12px في: font-size: 12px;",a:"V",why:"value بعد الـ :."},
   {t:".two في: .two { color: red; }",a:"S",why:"class selector."},
   {t:"color",a:"P",why:"property."},
   {t:"maroon في: color: maroon;",a:"V",why:"value."}],
  en:[
   {t:"h1 in: h1 { color: blue; }",a:"S",why:"The selector points to the HTML element."},
   {t:"font-size in: font-size: 12px;",a:"P",why:"Property name."},
   {t:"12px in: font-size: 12px;",a:"V",why:"The value after the colon."},
   {t:".two in: .two { color: red; }",a:"S",why:"A class selector."},
   {t:"color",a:"P",why:"Property."},
   {t:"maroon in: color: maroon;",a:"V",why:"Value."}]},
 mp:{choices:[{v:"M",label:"Margin"},{v:"P",label:"Padding"}],
  ar:[
   {t:"مسافة بين النص والإطار بتاعه",a:"P",why:"inside the border."},
   {t:"مسافة بين صندوقين جنب بعض",a:"M",why:"outside any border."},
   {t:"المساحة اللي لون الـ background بيبان فيها حوالين النص",a:"P",why:"الـ padding جوه الـ border، فالـ background بيبان فيه."},
   {t:"المسافة الشفافة برّه الإطار",a:"M",why:"outside the border."}],
  en:[
   {t:"Space between the text and its border",a:"P",why:"Inside the border."},
   {t:"Space between two boxes side by side",a:"M",why:"Outside any border."},
   {t:"The area around the text where the background colour shows",a:"P",why:"Padding is inside the border, so the background shows in it."},
   {t:"The transparent space outside the frame",a:"M",why:"Outside the border."}]},
 hide:{choices:[{v:"N",label:"display: none"},{v:"H",label:"visibility: hidden"}],
  ar:[
   {t:"تخفي رسالة خطأ ومكانها يتقفل",a:"N",why:"removes the element completely ... takes up no space."},
   {t:"تخفي صورة بس تسيب مكانها فاضي عشان الصفحة ماتتحركش",a:"H",why:"Hidden elements still take up space."},
   {t:"الـ element مش موجود في الـ layout خالص",a:"N",why:"display: none."},
   {t:"بيفضل فراغ مكان الـ element (note the gap)",a:"H",why:"visibility: hidden."}],
  en:[
   {t:"Hide an error message and close up its space",a:"N",why:"Removes the element completely … takes up no space."},
   {t:"Hide an image but keep its space so the page doesn't shift",a:"H",why:"Hidden elements still take up space."},
   {t:"The element is not in the layout at all",a:"N",why:"display: none."},
   {t:"A gap remains where the element was (note the gap)",a:"H",why:"visibility: hidden."}]},
 pos:{choices:[{v:"static",label:"static"},{v:"relative",label:"relative"},{v:"fixed",label:"fixed"},{v:"absolute",label:"absolute"},{v:"sticky",label:"sticky"}],
  ar:[
   {t:"الـ default: normal flow",a:"static",why:"Default — normal flow."},
   {t:"زرار شات ثابت في ركن الشاشة مهما عملت scroll",a:"fixed",why:"Stays fixed in the viewport."},
   {t:"تزق element 10px من مكانه العادي",a:"relative",why:"Offset from its normal place."},
   {t:"badge مكانه في ركن كارت معين (الكارت عليه position)",a:"absolute",why:"Relative to nearest positioned ancestor."},
   {t:"عنوان section بيمشي مع الصفحة وبعدين يثبت فوق",a:"sticky",why:"Switches between relative and fixed on scroll."}],
  en:[
   {t:"The default: normal flow",a:"static",why:"Default — normal flow."},
   {t:"A chat button fixed in the screen corner however you scroll",a:"fixed",why:"Stays fixed in the viewport."},
   {t:"Nudging an element 10px from its normal place",a:"relative",why:"Offset from its normal place."},
   {t:"A badge placed in the corner of a card (the card is positioned)",a:"absolute",why:"Relative to nearest positioned ancestor."},
   {t:"A section heading that scrolls with the page, then sticks at the top",a:"sticky",why:"Switches between relative and fixed on scroll."}]}
},

final:{
ar:[
 {text:"&lt;fieldset&gt; و &lt;legend&gt; بيعملوا إيه؟",opts:["بيبعتوا الفورم","group related fields، والـ legend عنوان المجموعة","بيعملوا drop-down","بيخفوا الحقول"],correct:1,part:"p1",why:"&lt;fieldset&gt; + &lt;legend&gt; group related fields."},
 {text:"&lt;input type=\"number\" min=\"0\" max=\"30\"&gt; بيقبل:",opts:["أي نص","أرقام من 0 لـ 30","30 حرف بالكتير","تواريخ"],correct:1,part:"p1",why:"Years of Experience: number بين min و max."},
 {text:"الـ required attribute بيعمل إيه؟",opts:["بيخلي الخانة اختيارية","forces a value: الفورم مش هيتبعت والخانة فاضية","بيخفي الخانة","بيمسح الفورم"],correct:1,part:"p2",why:"required forces a value."},
 {text:"&lt;input type=\"reset\"&gt;:",opts:["بيبعت الفورم","بيمسح الفورم (clears it)","بيعيد تحميل الصفحة","بيغيّر اللغة"],correct:1,part:"p2",why:"submit sends the form, reset clears it."},
 {text:"في الموقع متعدد الصفحات، ليه كل الملفات في folder واحد؟",opts:["عشان الأمان","عشان الـ links النسبية (href=\"home.html\") والـ style.css المشترك يشتغلوا","عشان VS Code","مش ضروري"],correct:1,part:"p3",why:"Put all files in ONE folder. Link them with &lt;a href=\"file.html\"&gt;; the same style.css is shared."},
 {text:"CSS اختصار لـ:",opts:["Computer Style Sheets","Cascading Style Sheets","Creative Styling System","Colorful Style Syntax"],correct:1,part:"p4",why:"CSS stands for Cascading Style Sheets."},
 {text:"فين بيتحط &lt;link rel=\"stylesheet\"&gt;؟",opts:["جوه &lt;body&gt;","جوه &lt;head&gt;","جوه ملف الـ .css","بعد &lt;/html&gt;"],correct:1,part:"p5",why:"The &lt;link&gt; element goes inside &lt;head&gt;."},
 {text:"أنهي واحد CSS comment صح؟",opts:["&lt;!-- comment --&gt;","// comment","/* comment */","# comment"],correct:2,part:"p5",why:"A comment starts with /* and ends with */."},
 {text:"في الـ CSS rule، الـ declarations بتتفصل بـ:",opts:["فاصلة ,","نقطتين :","semicolon ;","مسافة"],correct:2,part:"p6",why:"declarations separated by semicolons؛ والـ property والـ value بـ colon."},
 {text:"الـ class selector بيتكتب بـ:",opts:["# قبل الاسم","نقطة . قبل الاسم","@ قبل الاسم","من غير أي علامة"],correct:1,part:"p7",why:"Write a period (.) followed by the class name."},
 {text:"أنهي صيغة ألوان مش في قايمة السلايد؟",opts:["HEX","HSLA","RGB","CMYK"],correct:3,part:"p8",why:"names, RGB, HEX, HSL, RGBA or HSLA. مفيش CMYK."},
 {text:"padding: 50px 30px 50px 80px. الـ padding-right كام؟",opts:["50px","30px","80px","0"],correct:1,part:"p9",why:"top right bottom left: 50 فوق، 30 يمين، 50 تحت، 80 شمال."},
 {text:"الـ margin بيعمل مسافة فين؟",opts:["جوه الـ border حوالين المحتوى","برّه أي border","جوه النص","بين الحروف"],correct:1,part:"p9",why:"Margins create space around elements, outside any border."},
 {text:"display: inline-block بيسمح بإيه؟",opts:["الـ element يبدأ سطر جديد","الـ element يفضل في السطر وتقدر تديله width","الـ element يختفي","الـ element يثبت في الشاشة"],correct:1,part:"p12",why:"المثال: display: inline-block; width: 100px: الـ boxes جنب بعض بعرض محدد."},
 {text:"position: absolute بيتحدد مكانه نسبةً لـ:",opts:["الـ viewport","مكانه العادي","Nearest positioned ancestor","أول element في الصفحة"],correct:2,part:"p13",why:"absolute — Relative to nearest positioned ancestor. الـ viewport ده fixed."},
 {text:".item:hover بيشتغل امتى؟",opts:["لما الصفحة تحمّل","لما الماوس يعدّي على الـ element","لما يتداس عليه","دايماً"],correct:1,part:"p14",why:":hover styles on mouse-over. والـ click ده :active."}],
en:[
 {text:"What do &lt;fieldset&gt; and &lt;legend&gt; do?",opts:["Send the form","Group related fields, with legend as the group's title","Make a drop-down","Hide fields"],correct:1,part:"p1",why:"&lt;fieldset&gt; + &lt;legend&gt; group related fields."},
 {text:"&lt;input type=\"number\" min=\"0\" max=\"30\"&gt; accepts:",opts:["Any text","Numbers from 0 to 30","At most 30 characters","Dates"],correct:1,part:"p1",why:"Years of Experience: a number between min and max."},
 {text:"What does the required attribute do?",opts:["Makes the field optional","Forces a value: the form won't send while it's empty","Hides the field","Clears the form"],correct:1,part:"p2",why:"required forces a value."},
 {text:"&lt;input type=\"reset\"&gt;:",opts:["Sends the form","Clears the form","Reloads the page","Changes the language"],correct:1,part:"p2",why:"submit sends the form, reset clears it."},
 {text:"In the multi-page site, why are all files in one folder?",opts:["For security","So the relative links (href=\"home.html\") and the shared style.css work","For VS Code","It isn't necessary"],correct:1,part:"p3",why:"Put all files in ONE folder. Link them with &lt;a href=\"file.html\"&gt;; the same style.css is shared."},
 {text:"CSS stands for:",opts:["Computer Style Sheets","Cascading Style Sheets","Creative Styling System","Colorful Style Syntax"],correct:1,part:"p4",why:"CSS stands for Cascading Style Sheets."},
 {text:"Where does &lt;link rel=\"stylesheet\"&gt; go?",opts:["Inside &lt;body&gt;","Inside &lt;head&gt;","Inside the .css file","After &lt;/html&gt;"],correct:1,part:"p5",why:"The &lt;link&gt; element goes inside &lt;head&gt;."},
 {text:"Which is a correct CSS comment?",opts:["&lt;!-- comment --&gt;","// comment","/* comment */","# comment"],correct:2,part:"p5",why:"A comment starts with /* and ends with */."},
 {text:"In a CSS rule, declarations are separated by:",opts:["A comma ,","A colon :","A semicolon ;","A space"],correct:2,part:"p6",why:"Declarations separated by semicolons; property and value by a colon."},
 {text:"A class selector is written with:",opts:["# before the name","A period . before the name","@ before the name","No symbol"],correct:1,part:"p7",why:"Write a period (.) followed by the class name."},
 {text:"Which colour format is NOT on the slide's list?",opts:["HEX","HSLA","RGB","CMYK"],correct:3,part:"p8",why:"Names, RGB, HEX, HSL, RGBA or HSLA. No CMYK."},
 {text:"padding: 50px 30px 50px 80px. What is padding-right?",opts:["50px","30px","80px","0"],correct:1,part:"p9",why:"Top right bottom left: 50 top, 30 right, 50 bottom, 80 left."},
 {text:"Where does margin create space?",opts:["Inside the border around the content","Outside any border","Inside the text","Between letters"],correct:1,part:"p9",why:"Margins create space around elements, outside any border."},
 {text:"What does display: inline-block allow?",opts:["The element starts a new line","The element stays in the line and accepts a width","The element disappears","The element is fixed on screen"],correct:1,part:"p12",why:"The example: display: inline-block; width: 100px: boxes side by side with a set width."},
 {text:"position: absolute is placed relative to:",opts:["The viewport","Its normal place","The nearest positioned ancestor","The first element on the page"],correct:2,part:"p13",why:"absolute — relative to nearest positioned ancestor. The viewport is fixed."},
 {text:"When does .item:hover apply?",opts:["When the page loads","When the mouse is over the element","When it's clicked","Always"],correct:1,part:"p14",why:":hover styles on mouse-over. Clicking is :active."}]
},

keyPoints:{
ar:[
 "fieldset + legend للمجموعات. input types: text, email, tel, date, number (min/max), file. radio بنفس الـ name = اختيار واحد، checkbox = كذا اختيار.",
 "required بيجبر قيمة، placeholder تلميح مش قيمة، submit بيبعت، reset بيمسح.",
 "موقع متعدد الصفحات: folder واحد، nav بـ relative links، و style.css واحد مشترك بـ &lt;link&gt; في head.",
 "CSS = Cascading Style Sheets. 3 طرق: External (&lt;link&gt;)، Internal (&lt;style&gt; في head)، Inline (style attribute). Comment: /* */.",
 "Rule = selector { property: value; property: value; }. Class selector: .name و p.name.",
 "الألوان: names, RGB, HEX, HSL, RGBA, HSLA. rgb(255,99,71) = #ff6347 = Tomato.",
 "Margin برّه الـ border، padding جوه. Shorthand: top right bottom left. border: 5px solid green. overflow: auto = scrollbar.",
 "display: none بيشيل ومكانه بيتقفل، visibility: hidden بيخفي ومكانه بيفضل. position: static (default), relative, fixed, absolute, sticky. opacity 0→1. :hover و :active."],
en:[
 "fieldset + legend for groups. Input types: text, email, tel, date, number (min/max), file. Radios sharing a name = one choice; checkbox = many.",
 "required forces a value, placeholder is a hint not a value, submit sends, reset clears.",
 "A multi-page site: one folder, a nav of relative links, and one shared style.css linked in head.",
 "CSS = Cascading Style Sheets. Three ways: external (&lt;link&gt;), internal (&lt;style&gt; in head), inline (style attribute). Comment: /* */.",
 "Rule = selector { property: value; property: value; }. Class selector: .name and p.name.",
 "Colours: names, RGB, HEX, HSL, RGBA, HSLA. rgb(255,99,71) = #ff6347 = Tomato.",
 "Margin outside the border, padding inside. Shorthand: top right bottom left. border: 5px solid green. overflow: auto = scrollbar.",
 "display: none removes and closes the gap; visibility: hidden hides but keeps the space. position: static (default), relative, fixed, absolute, sticky. opacity 0→1. :hover and :active."]
},

glossary:[
 ["fieldset / legend","مجموعة حقول / عنوانها","A group of fields / its title"],
 ["required","الخانة لازم تتملي قبل الإرسال","The field must be filled before sending"],
 ["placeholder","تلميح رمادي بيختفي لما تكتب","A grey hint that vanishes as you type"],
 ["reset","زرار بيمسح الفورم","A button that clears the form"],
 ["CSS","Cascading Style Sheets: لغة الستايل","Cascading Style Sheets: the styling language"],
 ["External / Internal / Inline CSS","ملف .css / &lt;style&gt; في head / style attribute","A .css file / &lt;style&gt; in head / the style attribute"],
 ["Selector","بيحدد الـ elements اللي هتتستايل","Picks the elements to style"],
 ["Declaration","property: value","property: value"],
 ["Class selector","نقطة + اسم الـ class (.two)","A dot + the class name (.two)"],
 ["HEX / RGB / HSL","طرق كتابة الألوان","Ways of writing colours"],
 ["Margin","مسافة برّه الـ border","Space outside the border"],
 ["Padding","مسافة جوه الـ border حوالين المحتوى","Space inside the border around the content"],
 ["border shorthand","border: width style color","border: width style color"],
 ["overflow: auto","scrollbar لو المحتوى أكبر من الصندوق","A scrollbar when content exceeds the box"],
 ["list-style-type","شكل علامة الـ list","The list marker's shape"],
 ["border-collapse","دمج حدود خلايا الجدول","Merging table cell borders"],
 ["display","block / inline / inline-block / none","block / inline / inline-block / none"],
 ["visibility: hidden","مخفي بس لسه واخد مساحته","Hidden but still taking its space"],
 ["position","static, relative, fixed, absolute, sticky","static, relative, fixed, absolute, sticky"],
 ["float","بيطفّي المحتوى يمين أو شمال","Floats content left or right"],
 ["opacity","الشفافية من 0 لـ 1","Transparency from 0 to 1"],
 ["Pseudo-class","حالة خاصة للـ element (:hover, :active)","A special state of an element (:hover, :active)"]
],

tables:[
 {title:{ar:"قيم الـ position",en:"position values"},head:{ar:["Value","Meaning"],en:["Value","Meaning"]},en:[0],
  rows:[["static","Default — normal flow"],["relative","Offset from its normal place"],["fixed","Stays fixed in the viewport"],["absolute","Relative to nearest positioned ancestor"],["sticky","Switches between relative and fixed on scroll"]]},
 {title:{ar:"display: none مقابل visibility: hidden",en:"display: none vs visibility: hidden"},head:{ar:["","display: none","visibility: hidden"],en:["","display: none","visibility: hidden"]},en:[],
  rows:[[{ar:"ظاهر؟",en:"Visible?"},{ar:"لأ",en:"No"},{ar:"لأ",en:"No"}],[{ar:"بياخد مساحة؟",en:"Takes space?"},{ar:"لأ",en:"No"},{ar:"أيوه",en:"Yes"}]]},
 {title:{ar:"3 طرق لإضافة CSS",en:"Three ways to add CSS"},head:{ar:["Way","Where"],en:["Way","Where"]},en:[0],
  rows:[["External","A .css file + &lt;link&gt; in head"],["Internal","&lt;style&gt; in head"],["Inline","style attribute on one element"]]}
]
};
