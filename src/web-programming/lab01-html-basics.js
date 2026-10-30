/* Web & Network Programming (CSC3101) · Lab 1 · HTML5 Fundamentals & Environment Setup
   Source: "Lecture 1/lab1 web.pdf" (37 slides, Google Drive folder). */

const FIG_DOC=(head,body)=>`<figure class="fig"><svg viewBox="0 0 420 200" width="100%" style="max-width:440px" role="img" aria-label="html contains head and body">
 <g font-family="inherit" font-size="12" fill="currentColor">
  <text x="10" y="16" font-weight="700">&lt;!DOCTYPE html&gt;</text>
  <rect x="10" y="24" width="400" height="168" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="22" y="44" font-weight="700">&lt;html&gt;</text><text x="398" y="44" text-anchor="end" font-size="11">root element</text>
  <rect x="22" y="54" width="180" height="128" rx="8" fill="var(--surface-2)" stroke="currentColor"/>
  <text x="32" y="72" font-weight="700">&lt;head&gt;</text><text x="194" y="72" text-anchor="end" font-size="11">${head}</text>
  <text x="32" y="96" font-size="11">&lt;meta charset&gt;</text><text x="32" y="116" font-size="11">&lt;title&gt;</text>
  <text x="32" y="150" font-size="11">Metadata: encoding,</text><text x="32" y="166" font-size="11">title, CSS links</text>
  <rect x="218" y="54" width="180" height="128" rx="8" fill="var(--accent-soft)" stroke="currentColor"/>
  <text x="228" y="72" font-weight="700">&lt;body&gt;</text><text x="390" y="72" text-anchor="end" font-size="11">${body}</text>
  <text x="228" y="96" font-size="11">&lt;h1&gt; Hello, Web!</text><text x="228" y="116" font-size="11">&lt;p&gt; My first page</text>
  <text x="228" y="150" font-size="11">Text, images,</text><text x="228" y="166" font-size="11">links, forms</text>
 </g></svg>`;

const FIG_LAYOUT=`<figure class="fig"><svg viewBox="0 0 320 190" width="100%" style="max-width:340px" role="img" aria-label="header, nav, article, aside, footer layout">
 <g font-family="inherit" font-size="12" fill="currentColor" text-anchor="middle">
  <rect x="10" y="8" width="300" height="32" rx="6" fill="var(--accent-soft)" stroke="currentColor"/><text x="160" y="29">header</text>
  <rect x="10" y="48" width="64" height="94" rx="6" fill="var(--surface-2)" stroke="currentColor"/><text x="42" y="99">nav</text>
  <rect x="82" y="48" width="156" height="94" rx="6" fill="none" stroke="currentColor"/><text x="160" y="99">article</text>
  <rect x="246" y="48" width="64" height="94" rx="6" fill="var(--surface-2)" stroke="currentColor"/><text x="278" y="99">aside</text>
  <rect x="10" y="150" width="300" height="32" rx="6" fill="var(--accent-soft)" stroke="currentColor"/><text x="160" y="171">footer</text>
 </g></svg>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الـ HTML إيه، والـ Editors",
 idea:"HTML = Hyper Text Markup Language: لغة الـ markup القياسية لعمل صفحات الويب. بتوصف هيكل الصفحة كسلسلة elements بتقول للـ browser \"ده heading، ده paragraph، ده link\". والـ editor المعتمد في الكورس VS Code.",
 body:`<ul><li>HTML stands for <strong>Hyper Text Markup Language</strong>.</li>
 <li>HTML is the standard markup language for creating Web pages.</li>
 <li>HTML describes the <strong>structure</strong> of a Web page.</li>
 <li>HTML consists of a series of <strong>elements</strong>.</li>
 <li>HTML elements tell the browser how to display the content.</li>
 <li>HTML elements label pieces of content such as "this is a heading", "this is a paragraph", "this is a link", etc.</li></ul>
 <h3>HTML Editors</h3>
 <p>السلايد بيعد 5: <span class="en">Atom</span>، <span class="en">Notepad++</span>، <span class="en">Sublime Text</span>، <span class="en">Adobe Dreamweaver CC</span>، و <span class="en">Visual Studio Code</span> (The editor we use in this course).</p>
 <h3>درجات الكورس (السلايد بيكررها)</h3>
 <table><tr><th>Component</th><th>Marks</th></tr>
 <tr><td>Final Exam</td><td>40</td></tr><tr><td>Midterm</td><td>20</td></tr><tr><td>Project</td><td>15</td></tr>
 <tr><td>Attendance</td><td>10</td></tr><tr><td>Quiz</td><td>10</td></tr><tr><td>Sheet</td><td>5</td></tr></table>
 <p>TOTAL 100 marks: <strong>Exams 60 · Coursework 40</strong>.</p>`,
 example:"الـ HTML زي إنك تعلّم على كشكول بقلم فسفوري: \"ده عنوان\"، \"ده شرح\"، \"ده مرجع\". الكلام نفسه ما اتغيرش، بس بقى ليه معنى وهيكل، والـ browser بيقرا العلامات دي ويعرض كل حاجة بشكلها.",
 mistake:"افتكار إن HTML لغة برمجة. هي <strong>Markup</strong> Language: بتوصف هيكل المحتوى وبتعلّم عليه، مفيهاش if ولا loops. ده نفس تحذير Week 1: HTML is not \"executed\".",
 linkback:"في Week 1 (جزء 10) شفنا أبسط HTML document. هنا بنبدأ نفهم كل element فيه.",
 q:{text:"الـ M في HTML معناها إيه، وده بيقول إيه عن اللغة؟",opts:["Machine: بتتنفذ على الجهاز","Markup: بتعلّم على أجزاء المحتوى وبتوصف هيكلها","Method: بتعرّف functions","Media: للصور والفيديو بس"],correct:1,why:"Hyper Text Markup Language. HTML elements label pieces of content: بتعلّم مش بتنفذ."}},

{id:"p2",title:"تجهيز VS Code وأول ملف",
 idea:"نزّل VS Code من code.visualstudio.com. اعمل folder للمشروع وافتحه كله (File > Open Folder)، واعمل جواه index.html: ده الاسم الافتراضي اللي السيرفر بيدوّر عليه لو محدش طلب صفحة معينة.",
 body:`<h3>1. Install Visual Studio Code</h3>
 <ul><li>روح <code>code.visualstudio.com</code> ونزّل الـ installer بتاع نظامك.</li>
 <li>شغّل الـ installer بالـ default options.</li>
 <li>على Windows علّم على <strong>'Add to PATH'</strong> و <strong>'Open with Code'</strong> لو ظهروا.</li>
 <li>افتح VS Code بعد التسطيب تتأكد إنه شغال. (TIP: لو متسطب أصلاً، اتأكد بس إنه بيفتح.)</li></ul>
 <h3>A Quick Tour of VS Code</h3>
 <table><tr><th>Part</th><th>مكانه</th><th>بيعمل إيه</th></tr>
 <tr><td class="en">Explorer</td><td>left sidebar</td><td>Shows the files and folders in your open project.</td></tr>
 <tr><td class="en">Editor</td><td>center</td><td>Where you write and edit code; supports tabs.</td></tr>
 <tr><td class="en">Integrated Terminal</td><td>bottom panel</td><td>A full command-line shell without leaving the editor.</td></tr>
 <tr><td class="en">Extensions</td><td>left sidebar, puzzle-piece icon</td><td>Where we install 'Live Server'.</td></tr></table>
 <h3>How To Create a File</h3>
 <ol><li>Create a folder for your project first.</li>
 <li>Open the folder in VS Code (<strong>File &gt; Open Folder</strong>).</li>
 <li>Use the Explorer panel to create new files.</li>
 <li>Right-click in the Explorer panel → "New File" → name it with <code>.html</code> extension.</li></ol>
 <div class="box idea"><strong>TIP</strong>: Always open the whole project folder, not a single file — Live Server and relative links depend on it.</div>
 <h3>Create Your First File: index.html</h3>
 <ul><li>اعمل ملف اسمه بالظبط <code>index.html</code>.</li>
 <li><code>index.html</code> is the conventional default filename a web server looks for when no specific page is requested.</li>
 <li>اكتب الـ skeleton بإيدك (don't copy-paste): muscle memory matters more than speed today.</li>
 <li>احفظ (Ctrl+S / Cmd+S) قبل ما تكمل.</li></ul>
 <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;My First Page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>`,
 example:"index.html زي باب العمارة الرئيسي: لو حد جه وقال \"عايز أروح العمارة دي\" من غير ما يحدد شقة، البواب بيدخّله من الباب الرئيسي. لو كتبت example.com من غير اسم صفحة، السيرفر بيدوّر على index.html.",
 mistake:"إنك تفتح ملف HTML لوحده بدل الـ folder كله. الـ TIP صريح: Live Server والـ relative links بيعتمدوا على إن الـ folder كله مفتوح. لو فتحت ملف واحد، الصور والصفحات التانية ممكن متتلاقاش.",
 linkback:"الأدوات دي هي نفس الـ Required Tools من Week 1 (جزء 1): VS Code كـ editor والـ browser بالـ DevTools.",
 q:{text:"ليه اسم الملف الأول بالظبط index.html؟",opts:["عشان VS Code مش بيقبل أسماء تانية","لأنه الاسم الافتراضي اللي السيرفر بيدوّر عليه لما محدش يطلب صفحة معينة","عشان الـ CSS يشتغل","مفيش سبب، أي اسم زيه"],correct:1,why:"index.html is the conventional default filename a web server looks for when no specific page is requested."}},

{id:"p3",title:"تشريح الـ HTML Document، و Live Server",
 idea:"&lt;!DOCTYPE html&gt; = مستند HTML5. &lt;html&gt; = الـ root اللي فيه كل حاجة. &lt;head&gt; = metadata مش ظاهرة. &lt;body&gt; = كل اللي المستخدم بيشوفه. ولو العنوان http://127.0.0.1:5500 يبقى الصفحة جاية من local server (Live Server) مش من الملف مباشرة.",
 body:`<table><tr><th>Element</th><th>دوره</th></tr>
 <tr><td><code>&lt;!DOCTYPE html&gt;</code></td><td>Tells the browser this is a modern HTML5 document.</td></tr>
 <tr><td><code>&lt;html&gt;</code></td><td>The <strong>root element</strong> that contains everything else on the page.</td></tr>
 <tr><td><code>&lt;head&gt;</code></td><td>Holds metadata: character encoding, the page title, links to CSS — nothing the user sees directly rendered as content.</td></tr>
 <tr><td><code>&lt;body&gt;</code></td><td>Holds everything the user actually sees: text, images, links, and (starting Week 6) interactive elements.</td></tr></table>
 ${FIG_DOC("not shown","what users see")}<figcaption>رسمة السلايد: صندوق &lt;html&gt; جواه &lt;head&gt; (not shown) و &lt;body&gt; (what users see).</figcaption></figure>
 <h3>A Simple HTML Document</h3>
 <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;title&gt;Page Title&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;

&lt;h1&gt;My First Heading&lt;/h1&gt;
&lt;p&gt;My first paragraph.&lt;/p&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>
 <p>السلايد بيعرض الناتج في browser عنوانه <code>127.0.0.1:5500/index.html</code>: "My First Heading" كبير وتحته "My first paragraph.". والتاب مكتوب عليه <strong>Page Title</strong> (من الـ &lt;title&gt;).</p>
 <h3>Checkpoint (من آخر الـ Lab)</h3>
 <p>Your browser's address bar shows <code>http://127.0.0.1:5500/index.html</code> instead of <code>file:///.../index.html</code>. What does this tell you? الإجابة: <strong>B</strong>. You are viewing the page through a local web server (Live Server), not opening the raw file.</p>`,
 example:"الفرق بين file:/// و http://127.0.0.1:5500 زي الفرق بين إنك تقرا الجواب من درجك، وإنك تطلبه من موظف في نفس المكتب. النتيجة شكلها واحد، بس في الحالة التانية فيه request و response حقيقيين (زي الإنترنت بالظبط بس على جهازك).",
 mistake:"افتكار إن 127.0.0.1 معناه إن الصفحة جاية من الإنترنت. 127.0.0.1 هو جهازك نفسه (local). Live Server بيشغّل سيرفر صغير على جهازك على port 5500، فمفيش إنترنت بيتستخدم ومفيش حاجة باظت.",
 linkback:"الـ head و body هنا نفس Week 1 (جزء 10). والـ Live Server بيحقق الـ client-server model (جزء 11) على جهازك: الـ browser client، و Live Server هو الـ server.",
 q:{text:"العنوان بيقول http://127.0.0.1:5500/index.html بدل file:///.../index.html. ده معناه إيه؟",opts:["الصفحة فشلت تحمّل","بتشوف الصفحة عن طريق local web server (Live Server) مش بتفتح الملف الخام","الإنترنت بيتستخدم","ملف الـ HTML باظ"],correct:1,why:"Checkpoint: B. 127.0.0.1 هو جهازك، و 5500 port بتاع Live Server."}},

{id:"p4",title:"HTML5 Semantic & Structural Elements",
 idea:"Semantic = له معنى. Semantic HTML بيستخدم tags أساميها بتوصف دورها (header، nav، section، article، aside، footer) بدل &lt;div&gt; عام. فايدته: كود أنضف، accessible أكتر، و search engine friendly (ودي لسه محل نقاش).",
 body:`<h3>Semantic Means</h3>
 <ul><li>When people say they want to make something more semantic, they simply want to make that thing more <strong>meaningful</strong>.</li>
 <li>Semantic HTML is using HTML to reinforce structural meaning. It's about using tags, class names, and ids that reinforce the meaning of the content within the tags.</li></ul>
 <h3>Why Semantic HTML is Important</h3>
 <table><tr><th></th><th>ليه</th></tr>
 <tr><td><strong>Clean</strong></td><td>It's easier to read and edit, which saves time and money during maintenance.</td></tr>
 <tr><td><strong>More accessible</strong></td><td>It can be better understood by a greater variety of devices.</td></tr>
 <tr><td><strong>Search engine friendly</strong></td><td>This is still <em>debatable</em> as search engines rank content and not code.</td></tr></table>
 <h3>Structural Semantic Elements</h3>
 <p><code>&lt;header&gt;</code> · <code>&lt;nav&gt;</code> · <code>&lt;section&gt;</code> · <code>&lt;article&gt;</code> · <code>&lt;aside&gt;</code> · <code>&lt;footer&gt;</code></p>
 ${FIG_LAYOUT}<figcaption>رسمة السلايد: header فوق، و nav و article و aside جنب بعض في النص، و footer تحت.</figcaption></figure>
 <h3>Structural Semantic Usage</h3>
 <table><tr><th>Typical HTML4</th><th>Typical HTML5</th></tr>
 <tr><td><code>&lt;div id="header"&gt;</code></td><td><code>&lt;header&gt;</code></td></tr>
 <tr><td><code>&lt;div id="menu"&gt;</code></td><td><code>&lt;nav&gt;</code></td></tr>
 <tr><td><code>&lt;div id="content"&gt;</code></td><td><code>&lt;section&gt;</code></td></tr>
 <tr><td><code>&lt;div id="post"&gt;</code></td><td><code>&lt;article&gt;</code></td></tr>
 <tr><td><code>&lt;div id="footer"&gt;</code></td><td><code>&lt;footer&gt;</code></td></tr></table>
 <div class="box idea"><strong>NOTE</strong>: HTML5 semantic tags replace generic &lt;div&gt; wrappers with elements whose names describe their role on the page.</div>
 <h3>بدّل الـ div بالـ semantic tag</h3>
 <div class="drill" data-drill="sem"></div>`,
 example:"زي يافطات المستشفى: بدل ما كل الأبواب مكتوب عليها \"غرفة\" (div)، مكتوب \"استقبال\" و\"طوارئ\" و\"صيدلية\". الأوض نفسها ما اتغيرتش، بس أي حد (حتى الكفيف بقارئ الشاشة) بيعرف يوصل.",
 mistake:"افتكار إن الـ semantic tags بتغيّر شكل الصفحة. &lt;nav&gt; و &lt;div id=\"menu\"&gt; شكلهم واحد في الـ browser. الفرق في المعنى: للمطوّر وللأجهزة وقارئات الشاشة. وكمان SEO هنا \"still debatable\" مش ميزة مضمونة.",
 linkback:"&lt;header&gt; و &lt;footer&gt; و غيرهم كلهم جوه &lt;body&gt; من الجزء اللي فات، لأنهم محتوى المستخدم بيشوفه.",
 q:{text:"في HTML5، &lt;div id=\"menu\"&gt; بيتبدل بـ:",opts:["&lt;header&gt;","&lt;nav&gt;","&lt;aside&gt;","&lt;menu-bar&gt;"],correct:1,why:"Structural Semantic Usage: &lt;div id=\"menu\"&gt; → &lt;nav&gt;."}},

{id:"p5",title:"الـ HTML Element: start tag و content و end tag",
 idea:"الـ element = start tag + content + end tag، وهو كل حاجة من الـ start tag للـ end tag. وفيه empty elements (زي &lt;br&gt; و &lt;img&gt;) ملهاش content ولا end tag.",
 body:`<ul><li>An HTML element is defined by a <strong>start tag</strong>, some <strong>content</strong>, and an <strong>end tag</strong>:</li>
 <li>The HTML element is everything from the start tag to the end tag.</li></ul>
 <pre><code>&lt;tagname&gt; Content goes here... &lt;/tagname&gt;

&lt;h1&gt;My First Heading&lt;/h1&gt;
&lt;p&gt;My first paragraph.&lt;/p&gt;</code></pre>
 <table><tr><th>start tag</th><th>content</th><th>end tag</th></tr>
 <tr><td><code>&lt;h1&gt;</code></td><td>My First Heading</td><td><code>&lt;/h1&gt;</code></td></tr></table>
 <div class="box idea"><strong>NOTE</strong>: Some elements have no content and no end tag — e.g. <code>&lt;br&gt;</code> and <code>&lt;img&gt;</code>. These are called <strong>empty elements</strong>.</div>`,
 example:"الـ element زي ساندوتش: الرغيف من فوق (start tag) والحشو (content) والرغيف من تحت (end tag). الـ empty element زي حباية بسكويت: قطعة واحدة ملهاش فتح وقفل.",
 mistake:"افتكار إن الـ element هو الـ tag. الـ tag هو &lt;h1&gt; أو &lt;/h1&gt; بس، والـ element هو الحاجة كلها: &lt;h1&gt;My First Heading&lt;/h1&gt;. وكمان الـ end tag بيبدأ بـ / .",
 linkback:"Week 1 قالت HTML consists of a series of elements؛ هنا شكل الـ element الواحد من جوه.",
 q:{text:"أنهي واحد empty element (ملوش content ولا end tag)؟",opts:["&lt;p&gt;","&lt;h1&gt;","&lt;img&gt;","&lt;title&gt;"],correct:2,why:"Some elements have no content and no end tag — e.g. &lt;br&gt; and &lt;img&gt;."}},

{id:"p6",title:"الـ Attributes والـ Comments",
 idea:"الـ attribute بيدّي معلومات زيادة عن الـ element، بيتكتب دايماً في الـ opening tag كـ name=\"value\". id = element واحد مميز، class = مجموعة elements، style = CSS inline. والـ comments &lt;!-- --&gt; الـ browser بيتجاهلها.",
 body:`<p>An <strong>HTML attribute</strong> provides additional information about an HTML element. Attributes are always specified in the <strong>opening tag</strong> and usually come in name/value pairs like: <code>name="value"</code>.</p>
 <pre><code>&lt;!-- id attribute - unique identifier --&gt;
&lt;div id="header"&gt;This is a header&lt;/div&gt;

&lt;!-- class attribute - for styling multiple elements --&gt;
&lt;p class="important text-red"&gt;This is important text&lt;/p&gt;

&lt;!-- style attribute - inline CSS --&gt;
&lt;h1 style="color: blue; font-size: 24px;"&gt;Colored Heading&lt;/h1&gt;</code></pre>
 <div class="box idea"><strong>REMEMBER</strong>: <code>id</code> = one unique element · <code>class</code> = a group of elements · <code>style</code> = inline CSS on that element</div>
 <p>لاحظ إن <code>class="important text-red"</code> فيها اسمين مفصولين بمسافة: الـ element عليه الـ class الاتنين.</p>
 <h3>HTML Comments</h3>
 <p>HTML comments are non-executable text within your HTML code that are <strong>ignored by web browsers</strong>. They are used to add notes, explanations, or temporarily disable code without deleting it.</p>
 <pre><code>&lt;!-- This is a single-line comment --&gt;

&lt;!--
    This is a
    multi-line comment
--&gt;</code></pre>
 <p><strong>Comments are for</strong>: Notes to yourself or teammates · Explaining tricky sections · Temporarily disabling code.</p>`,
 example:"id زي رقم البطاقة (مفيش اتنين زي بعض)، و class زي \"دفعة 2026\" (ناس كتير فيها)، و style زي إنك تلبس لبس مميز النهارده بس. والـ comment زي ملاحظة بالقلم الرصاص في هامش الكتاب: انت بتقراها، بس مش جزء من الكتاب.",
 mistake:"إنك تدّي نفس الـ id لأكتر من element. الـ id = one unique element. لو عايز تستايل مجموعة، استخدم class. وكمان الـ attribute مكانه الـ opening tag، مش الـ closing tag.",
 linkback:"الـ attributes بتتكتب جوه الـ start tag بتاع الـ element من الجزء اللي فات، زي lang=\"en\" في &lt;html lang=\"en\"&gt; من Week 1.",
 q:{text:"عايز تدّي نفس الشكل لـ 10 paragraphs. تستخدم:",opts:["id","class","comment","DOCTYPE"],correct:1,why:"class = a group of elements. الـ id لـ element واحد مميز بس."}},

{id:"p7",title:"الـ charset: UTF-8",
 idea:"الـ browser لازم يعرف الـ character set عشان يعرض الصفحة صح. &lt;meta charset=\"UTF-8\"&gt; بيدعم كل الحروف والرموز في العالم (عربي، إيموجي، €). من غيره العربي بيطلع رموز غريبة.",
 body:`<ul><li>To display an HTML page correctly, a web browser must know the <strong>character set</strong> used in the page.</li>
 <li>UTF-8 supports all characters and symbols worldwide.</li>
 <li>Includes emojis, special characters, multiple languages.</li></ul>
 <pre><code>&lt;head&gt;
  &lt;title&gt;Page Title&lt;/title&gt;
  &lt;meta charset="UTF-8"&gt;
&lt;/head&gt;</code></pre>
 <table><tr><th>WITH charset="UTF-8"</th><th>WITHOUT a charset</th></tr>
 <tr><td>✓ · € · ñ · مرحبا</td><td><code>Ù…Ø±Ø­Ø¨Ø§ · Ã± · â‚¬ · âœ“</code></td></tr></table>
 <div class="box idea"><strong>TIP</strong>: Put <code>&lt;meta charset="UTF-8"&gt;</code> as the first line inside <code>&lt;head&gt;</code> — UTF-8 covers every language and emoji you will ever need.</div>`,
 example:"لو بعتّ رسالة عربي من موبايل قديم وطلعت عند صاحبك \"Ù…Ø±Ø­Ø¨Ø§\"، ده بالظبط اللي بيحصل لما الـ browser ميعرفش الـ charset: الحروف موجودة بس بيقرأها بجدول غلط.",
 mistake:"افتكار إن الـ charset بيترجم الصفحة أو بيغيّر لغتها. الـ charset بيقول للـ browser يقرا البايتات بأنهي جدول حروف بس. واللغة نفسها بيحددها lang=\"en\" (Week 1).",
 linkback:"&lt;meta charset&gt; واحد من الـ metadata اللي جوه &lt;head&gt; من الجزء 3: مش ظاهر، بس بيأثر على كل اللي ظاهر.",
 q:{text:"صفحة عربي ظهر فيها \"Ù…Ø±Ø­Ø¨Ø§\" بدل \"مرحبا\". الحل:",opts:["تغيير الـ font","إضافة &lt;meta charset=\"UTF-8\"&gt; في الـ head","إضافة lang=\"ar\" بس","استخدام &lt;b&gt;"],correct:1,why:"WITHOUT a charset الحروف بتطلع كده. UTF-8 supports all characters ... multiple languages."}},

{id:"p8",title:"Headings و Paragraphs و &lt;hr&gt; و &lt;br&gt;",
 idea:"&lt;h1&gt; لـ &lt;h6&gt; عناوين من الأكبر للأصغر. &lt;p&gt; paragraph. &lt;hr&gt; خط أفقي ومن غير closing tag. &lt;br&gt; بيكسر السطر من غير ما يبدأ paragraph جديد، وكل &lt;br&gt; زيادة بيضيف سطر فاضي.",
 body:`<h3>HTML Headings</h3>
 <pre><code>&lt;h1&gt;Web and Network&lt;/h1&gt;
&lt;h2&gt;Web and Network&lt;/h2&gt;
&lt;h3&gt;Web and Network&lt;/h3&gt;
&lt;h4&gt;Web and Network&lt;/h4&gt;
&lt;h5&gt;Web and Network&lt;/h5&gt;
&lt;h6&gt;Web and Network&lt;/h6&gt;</code></pre>
 <p>الناتج في السلايد: نفس الجملة 6 مرات، كل مرة أصغر من اللي قبلها (h1 الأكبر، h6 الأصغر).</p>
 <h3>HTML Paragraphs</h3>
 <pre><code>&lt;p&gt;This is a paragraph.&lt;/p&gt;
&lt;p&gt;This is another paragraph.&lt;/p&gt;</code></pre>
 <h3>Horizontal Rule, &lt;hr&gt;</h3>
 <ul><li>The <code>&lt;hr&gt;</code> element causes the browser to display a horizontal line (rule) in your document.</li>
 <li><code>&lt;hr&gt;</code> does not use a closing tag, <code>&lt;/hr&gt;</code>.</li></ul>
 <pre><code>&lt;h1&gt;hello&lt;/h1&gt;
&lt;p&gt;line 1&lt;/p&gt;
&lt;hr&gt;
&lt;hr&gt;
&lt;p&gt;line2&lt;/p&gt;</code></pre>
 <p>الناتج: hello، line 1، خطين أفقيين، line2.</p>
 <h3>The &lt;br&gt; Tag</h3>
 <p>The <code>&lt;br&gt;</code> tag (Line Break) creates a line break in text. It's used to start a new line <strong>without starting a new paragraph</strong>.</p>
 <pre><code>Text before break&lt;br&gt; Text after break
&lt;br&gt;
&lt;br&gt;
Text before break&lt;br&gt; &lt;br&gt; &lt;br&gt;Text after break</code></pre>
 <div class="box idea"><strong>READ THE OUTPUT</strong>: One &lt;br&gt; ends the line. Each extra &lt;br&gt; adds one empty line — no new paragraph, no extra margin.</div>`,
 example:"&lt;p&gt; زي إنك تبدأ فقرة جديدة في موضوع التعبير (بمسافة قبلها وبعدها). &lt;br&gt; زي إنك تنزل سطر في نفس الفقرة، زي العنوان على ظرف جواب: كل سطر تحت التاني من غير مسافات كبيرة.",
 mistake:"إنك تكتب &lt;/hr&gt; أو &lt;/br&gt;. الاتنين empty elements: &lt;hr&gt; does not use a closing tag. وكمان استخدام &lt;br&gt;&lt;br&gt; بدل &lt;p&gt; جديد: الـ &lt;br&gt; مش بيعمل paragraph.",
 linkback:"&lt;br&gt; هو نفس مثال الـ empty element من الجزء 5.",
 q:{text:"Text before break&lt;br&gt; &lt;br&gt; &lt;br&gt;Text after break. بين السطرين هيبقى كام سطر فاضي؟",opts:["0","1","2","3"],correct:2,why:"One &lt;br&gt; ends the line. Each extra &lt;br&gt; adds one empty line: أول واحد بيكسر السطر، والاتنين الزيادة = سطرين فاضيين."}},

{id:"p9",title:"Links و Images",
 idea:"&lt;a href=\"...\"&gt; بيعمل link، و target=\"_blank\" بيفتحه في تاب جديد، والـ default هو _self. والـ &lt;img&gt; بياخد src (مسار الصورة) و alt (نص بديل لو الصورة متحملتش ولقارئات الشاشة) و width و height بالـ pixels.",
 body:`<h3>HTML Links</h3>
 <pre><code>&lt;a href="https://www.w3schools.com"&gt;This is a link&lt;/a&gt;
&lt;a href="https://www.w3schools.com"
   target="_blank"&gt;This is a link&lt;/a&gt;</code></pre>
 <table><tr><th>The target attribute</th><th>المعنى</th></tr>
 <tr><td><code>_self</code></td><td><strong>Default</strong>. Opens the document in the same window/tab as it was clicked.</td></tr>
 <tr><td><code>_blank</code></td><td>Opens the document in a new window or tab.</td></tr></table>
 <h3>Image in HTML</h3>
 <pre><code>&lt;!-- HTML images are defined with the &lt;img&gt; tag. --&gt;
&lt;!-- The source file (src), alternative text (alt), width, --&gt;
&lt;!-- and height are provided as attributes: --&gt;
&lt;img src="image.webp" alt="W3Schools.com" width="104" height="142"&gt;</code></pre>
 <table><tr><th>Attribute</th><th>المعنى</th></tr>
 <tr><td><code>src</code></td><td>Source file — path or URL of the image</td></tr>
 <tr><td><code>alt</code></td><td>Alternative text — shown if the image fails, read by screen readers</td></tr>
 <tr><td><code>width</code></td><td>Width in pixels</td></tr>
 <tr><td><code>height</code></td><td>Height in pixels</td></tr></table>`,
 example:"الـ alt زي إنك تكتب على ظهر صورة في ألبوم \"عيد ميلاد سارة 2024\": لو الصورة باهتت أو حد مش شايف، لسه عارف هي إيه. قارئ الشاشة بيقرا الـ alt بصوت عالي للكفيف.",
 mistake:"افتكار إن الـ alt هو اسم الملف أو إنه اختياري ومش مهم. الـ alt نص يوصف الصورة، بيظهر لو فشلت وبيقراه screen reader. والـ default بتاع target هو _self (نفس التاب) مش _blank.",
 linkback:"href و src و alt و target كلهم attributes (جزء 6) بـ name=\"value\". والـ link هو الـ Hyperlink من Week 1 (جزء 8).",
 q:{text:"عايز اللينك يفتح في تاب جديد. تكتب:",opts:["target=\"_self\"","target=\"_blank\"","href=\"_new\"","alt=\"_blank\""],correct:1,why:"_blank — Opens the document in a new window or tab. و _self هو الـ default."}},

{id:"p10",title:"Formatting Elements",
 idea:"9 tags لعرض أنواع خاصة من النص: &lt;b&gt; bold، &lt;strong&gt; important، &lt;i&gt; italic، &lt;mark&gt; marked، &lt;small&gt; smaller، &lt;del&gt; deleted، &lt;ins&gt; inserted، &lt;sub&gt; subscript، &lt;sup&gt; superscript.",
 body:`<p>Formatting elements were designed to display special types of text:</p>
 <table><tr><th>Tag</th><th>Meaning</th><th>Shows as</th></tr>
 <tr><td><code>&lt;b&gt;</code></td><td>Bold text</td><td><b>sample</b></td></tr>
 <tr><td><code>&lt;strong&gt;</code></td><td>Important text</td><td><strong>sample</strong></td></tr>
 <tr><td><code>&lt;i&gt;</code></td><td>Italic text</td><td><i>sample</i></td></tr>
 <tr><td><code>&lt;mark&gt;</code></td><td>Marked text</td><td><mark>sample</mark></td></tr>
 <tr><td><code>&lt;small&gt;</code></td><td>Smaller text</td><td><small>sample</small></td></tr>
 <tr><td><code>&lt;del&gt;</code></td><td>Deleted text</td><td><del>sample</del></td></tr>
 <tr><td><code>&lt;ins&gt;</code></td><td>Inserted text</td><td><ins>sample</ins></td></tr>
 <tr><td><code>&lt;sub&gt;</code></td><td>Subscript text</td><td>x<sub>sample</sub></td></tr>
 <tr><td><code>&lt;sup&gt;</code></td><td>Superscript text</td><td>x<sup>sample</sup></td></tr></table>
 <h3>اختار الـ tag</h3>
 <div class="drill" data-drill="fmt"></div>`,
 example:"H₂O محتاجة &lt;sub&gt; (الـ 2 تحت)، و x² محتاجة &lt;sup&gt; (الـ 2 فوق). وعرض \"السعر: <del>500</del> <ins>350</ins>\" في عروض المحلات هو &lt;del&gt; و &lt;ins&gt; بالظبط.",
 mistake:"افتكار إن &lt;b&gt; و &lt;strong&gt; نفس الحاجة لأن شكلهم واحد (bold). السلايد بيفرّق: &lt;b&gt; = Bold text (شكل بس)، &lt;strong&gt; = Important text (معنى: النص ده مهم). ده نفس فكرة الـ semantic من الجزء 4.",
 linkback:"&lt;strong&gt; مقابل &lt;b&gt; هو نفس مبدأ الـ semantic HTML (جزء 4): اختار الـ tag حسب المعنى مش الشكل.",
 q:{text:"عايز تكتب الأس في x² (الـ 2 مرفوعة لفوق). تستخدم:",opts:["&lt;sub&gt;","&lt;sup&gt;","&lt;small&gt;","&lt;mark&gt;"],correct:1,why:"&lt;sup&gt; = Superscript text (فوق). &lt;sub&gt; = Subscript (تحت، زي H₂O)."}},

{id:"p11",title:"الـ Tables",
 idea:"&lt;table&gt; فيه صفوف &lt;tr&gt;، وكل صف فيه خلايا &lt;td&gt;. &lt;th&gt; خلية header بيترسم bold و centered. و border=\"1\" بيرسم الحدود (من غيره الجدول من غير خطوط).",
 body:`<pre><code>&lt;table border="1"&gt;
  &lt;tr&gt;
    &lt;th&gt;Person 1&lt;/th&gt;
    &lt;th&gt;Person 2&lt;/th&gt;
    &lt;th&gt;Person 3&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Emil&lt;/td&gt;
    &lt;td&gt;Tobias&lt;/td&gt;
    &lt;td&gt;Linus&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;16&lt;/td&gt;
    &lt;td&gt;14&lt;/td&gt;
    &lt;td&gt;10&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
 <table><tr><th>Tag</th><th>المعنى</th></tr>
 <tr><td><code>&lt;table&gt;</code></td><td>الجدول كله</td></tr>
 <tr><td><code>&lt;tr&gt;</code></td><td>table row: صف</td></tr>
 <tr><td><code>&lt;td&gt;</code></td><td>table data: خلية عادية</td></tr>
 <tr><td><code>&lt;th&gt;</code></td><td>Table header cells — browsers render them <strong>bold and centered</strong> by default.</td></tr></table>
 <p>السلايد بيعرض نفس الجدول (Emil، Tobias، Linus مرتين) مرة بـ <code>&lt;table border="1"&gt;</code> (بخطوط) ومرة بـ <code>&lt;table&gt;</code> (table without border).</p>`,
 example:"جدول الحصص في المدرسة: الصف الأول فيه أسماء الأيام (th، bold في النص)، وكل صف بعده فيه حصة (td). كل &lt;tr&gt; سطر في الجدول، وكل &lt;td&gt; مربع.",
 mistake:"افتكار إن الأعمدة بتتعرّف بـ tag زي الصفوف. مفيش &lt;tc&gt;: الجدول بيتبني صف صف بـ &lt;tr&gt;، وعدد الأعمدة = عدد الـ &lt;td&gt; في كل صف.",
 linkback:"border=\"1\" attribute (جزء 6) على &lt;table&gt;. وفي Week 3 هتاخد caption و thead و tbody.",
 q:{text:"جدول فيه &lt;tr&gt; واحد للـ headers و 2 &lt;tr&gt; للبيانات، وكل صف فيه 3 خلايا. عدد الصفوف والأعمدة:",opts:["3 صفوف × 3 أعمدة","2 صفوف × 3 أعمدة","3 صفوف × 2 أعمدة","9 صفوف"],correct:0,why:"كل &lt;tr&gt; صف (3 صفوف، منهم صف &lt;th&gt;)، وكل صف فيه 3 خلايا يعني 3 أعمدة."}},

{id:"p12",title:"الـ Lists",
 idea:"4 أنواع: &lt;ol&gt; مترتبة (type: 1, A, a, I, i)، &lt;ul&gt; مش مترتبة (disc الـ default، circle، square، none)، &lt;dl&gt; مصطلحات ووصفها (&lt;dt&gt; و &lt;dd&gt;)، و nested lists (list جوه list).",
 body:`<table><tr><th>Type</th><th>Used for</th><th>Details</th></tr>
 <tr><td>1. Ordered Lists <code>&lt;ol&gt;</code></td><td>Items that have a specific order or sequence.</td><td><code>type</code> — Numbering style (1, A, a, I, i)</td></tr>
 <tr><td>2. Unordered Lists <code>&lt;ul&gt;</code></td><td>Items without a specific order.</td><td>List Style Types: <code>disc</code> — ● Filled circle (default) · <code>circle</code> — ○ Hollow circle · <code>square</code> — ■ Square · <code>none</code> — No marker</td></tr>
 <tr><td>3. Description Lists <code>&lt;dl&gt;</code></td><td>Terms and their descriptions.</td><td><code>&lt;dt&gt;</code> = term، <code>&lt;dd&gt;</code> = description</td></tr>
 <tr><td>4. Nested Lists</td><td>Lists can be nested inside other lists.</td><td>—</td></tr></table>
 <pre><code>&lt;ul&gt;
  &lt;li&gt;Coffee&lt;/li&gt;
  &lt;li&gt;Tea&lt;/li&gt;
  &lt;li&gt;Milk&lt;/li&gt;
&lt;/ul&gt;

&lt;ol&gt;
  &lt;li&gt;Coffee&lt;/li&gt;
  &lt;li&gt;Tea&lt;/li&gt;
  &lt;li&gt;Milk&lt;/li&gt;
&lt;/ol&gt;

&lt;dl&gt;
  &lt;dt&gt;Term 1&lt;/dt&gt;
  &lt;dd&gt;Description 1&lt;/dd&gt;
  &lt;dt&gt;Term 2&lt;/dt&gt;
  &lt;dd&gt;Description 2&lt;/dd&gt;
&lt;/dl&gt;</code></pre>
 <p>الناتج في السلايد: الـ ul بنقط (• Coffee)، والـ ol بأرقام (1. Coffee)، والـ dl بالـ Term وتحته الـ Description مزاحة لجوه.</p>`,
 example:"خطوات وصفة كيكة = &lt;ol&gt; (الترتيب مهم: متخبزش قبل ما تخلط). قائمة مشتريات = &lt;ul&gt; (مش فارق تشتري إيه الأول). قاموس مصطلحات المادة = &lt;dl&gt; (المصطلح وشرحه).",
 mistake:"الخلط في type: الـ type بتاع &lt;ol&gt; أرقام وحروف (1, A, a, I, i)، والـ list style types بتاعة &lt;ul&gt; أشكال (disc, circle, square, none). والـ default في ul هو disc (دايرة مليانة) مش circle.",
 linkback:"الـ &lt;li&gt; element عادي (جزء 5) بس لازم يبقى جوه &lt;ol&gt; أو &lt;ul&gt;.",
 q:{text:"عايز list مترقمة بأرقام رومانية صغيرة (i, ii, iii). تكتب:",opts:["&lt;ul type=\"i\"&gt;","&lt;ol type=\"i\"&gt;","&lt;ol type=\"I\"&gt;","&lt;dl type=\"i\"&gt;"],correct:1,why:"Ordered list: type — Numbering style (1, A, a, I, i). الـ i الصغيرة = رومانية صغيرة، و I الكبيرة = رومانية كبيرة."}},

{id:"p13",title:"الـ Forms",
 idea:"&lt;form action=\"...\"&gt; بيبعت الداتا للـ URL ده. كل &lt;input&gt; ليه name، ولما تدوس Submit الـ browser بيبعت أزواج name=value. &lt;label for&gt; بيربط النص بالـ input عن طريق الـ id. وفيه textarea (نص متعدد السطور) و select (قائمة منسدلة).",
 body:`<pre><code>&lt;form action="/action_page.php"&gt;
  &lt;label for="fname"&gt;First name:&lt;/label&gt;&lt;br&gt;
  &lt;input type="text" id="fname" name="fname" value="John"&gt;&lt;br&gt;
  &lt;label for="lname"&gt;Last name:&lt;/label&gt;&lt;br&gt;
  &lt;input type="text" id="lname" name="lname" value="Doe"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="submit" value="Submit"&gt;
&lt;/form&gt;</code></pre>
 <div class="box idea"><strong>HOW IT WORKS</strong>: Each &lt;input&gt; has a name; on Submit the browser sends <strong>name=value</strong> pairs to the action URL (/action_page.php).</div>
 <table><tr><th></th><th>المعنى</th></tr>
 <tr><td><code>action</code></td><td>Where the form data is sent</td></tr>
 <tr><td><code>&lt;label for="…"&gt;</code></td><td>Links the label text to an input by its id</td></tr>
 <tr><td><code>name / value</code></td><td>The key and the current value sent on submit</td></tr></table>
 <h3>Input Types</h3>
 <table><tr><th>Type</th><th>Description</th></tr>
 <tr><td><code>&lt;input type="text"&gt;</code></td><td>Displays a single-line text input field</td></tr>
 <tr><td><code>&lt;input type="radio"&gt;</code></td><td>Displays a radio button (for selecting <strong>one</strong> of many choices)</td></tr>
 <tr><td><code>&lt;input type="checkbox"&gt;</code></td><td>Displays a checkbox (for selecting <strong>zero or more</strong> of many choices)</td></tr>
 <tr><td><code>&lt;input type="submit"&gt;</code></td><td>Displays a submit button (for submitting the form)</td></tr>
 <tr><td><code>&lt;input type="button"&gt;</code></td><td>Displays a clickable button</td></tr></table>
 <h3>Textarea &amp; Select</h3>
 <pre><code>&lt;textarea rows="10" cols="15"&gt;Lorem ipsum dolor sit amet ...&lt;/textarea&gt;
&lt;br&gt;
&lt;select&gt;
  &lt;option hidden&gt;language&lt;/option&gt;
  &lt;option&gt;html&lt;/option&gt;
  &lt;option&gt;css&lt;/option&gt;
  &lt;option&gt;js&lt;/option&gt;
&lt;/select&gt;</code></pre>
 <table><tr><th></th><th>المعنى</th></tr>
 <tr><td><code>&lt;textarea&gt;</code></td><td>Multi-line text box. <code>rows</code> / <code>cols</code> set its visible size.</td></tr>
 <tr><td><code>&lt;select&gt;</code></td><td>Drop-down list of <code>&lt;option&gt;</code>s.</td></tr>
 <tr><td><code>&lt;option hidden&gt;</code></td><td>Makes a placeholder entry that cannot be chosen.</td></tr></table>
 <h3>أنهي input type؟</h3>
 <div class="drill" data-drill="input"></div>`,
 example:"استمارة التقديم في الكلية: الاسم = text، النوع (ذكر/أنثى) = radio (واحد بس)، الأنشطة اللي عايز تشترك فيها = checkbox (صفر أو أكتر)، المحافظة = select، \"اكتب عن نفسك\" = textarea، وزرار \"إرسال\" = submit.",
 mistake:"افتكار إن الـ id هو اللي بيتبعت للسيرفر. اللي بيتبعت هو الـ <strong>name</strong> (name=value pairs). الـ id بيستخدمه &lt;label for&gt; عشان يربط النص بالخانة. input من غير name مش هيتبعت.",
 linkback:"الـ action بيبعت الداتا للسيرفر: ده الـ HTTP request من Week 1 (جزء 12) بس المرة دي فيه داتا من المستخدم.",
 q:{text:"لما تدوس Submit، الـ browser بيبعت إيه للـ action URL؟",opts:["الـ id بتاع كل input","أزواج name=value لكل input","الـ label text","الـ HTML كله"],correct:1,why:"Each &lt;input&gt; has a name; on Submit the browser sends name=value pairs to the action URL."}},

{id:"p14",title:"Block و Inline Elements",
 idea:"الـ block element بيبدأ في سطر جديد، وبياخد العرض كله، وحواليه margin (زي &lt;p&gt; و &lt;div&gt;). الـ inline element مش بيبدأ سطر جديد وبياخد العرض اللي محتاجه بس (زي &lt;span&gt; و &lt;a&gt;).",
 body:`<table><tr><th>Block-level Elements</th><th>Inline Elements</th></tr>
 <tr><td>A block-level element <strong>always starts on a new line</strong>, and the browsers automatically add some space (a margin) before and after the element.</td><td>An inline element <strong>does not start on a new line</strong>.</td></tr>
 <tr><td>A block-level element always takes up the <strong>full width</strong> available (stretches out to the left and right as far as it can).</td><td>An inline element only takes up <strong>as much width as necessary</strong>.</td></tr>
 <tr><td>Two commonly used block elements are: <code>&lt;p&gt;</code> and <code>&lt;div&gt;</code>.</td><td>This is a <code>&lt;span&gt;</code> element inside a paragraph.</td></tr></table>
 <p>السلايد بيرسم &lt;p&gt; و &lt;div&gt; كشريطين بعرض الصفحة كله، وفي الناحية التانية سطر نص فيه &lt;span&gt; و &lt;a&gt; كفقاعات صغيرة جوه السطر: <em>inline elements sit inside the line of text — only as wide as their content</em>.</p>
 <h3>Block ولا Inline؟</h3>
 <div class="drill" data-drill="bi"></div>`,
 example:"الـ block زي عربية نقل في حارة ضيقة: بتاخد الحارة كلها، واللي بعدها لازم يقف وراها. الـ inline زي موتوسيكلات جنب بعض في نفس الحارة: كل واحد بياخد مساحته بس.",
 mistake:"افتكار إن &lt;a&gt; أو &lt;span&gt; بيبدأوا سطر جديد. هما inline: بيقعدوا جوه السطر. ولو حطيت &lt;p&gt; جوه سطر، هيكسره ويبدأ سطر جديد لأنه block.",
 linkback:"الـ &lt;br&gt; (جزء 8) بيكسر السطر جوه نفس الـ block، أما &lt;p&gt; نفسه block بيعمل سطر جديد بـ margin.",
 q:{text:"أنهي واحد inline element؟",opts:["&lt;p&gt;","&lt;div&gt;","&lt;span&gt;","&lt;h1&gt;"],correct:2,why:"This is a &lt;span&gt; element inside a paragraph: inline. &lt;p&gt; و &lt;div&gt; block من السلايد."}},

{id:"p15",title:"HTML Styles: الـ style attribute",
 idea:"الـ style attribute بيحط CSS inline على element واحد: أزواج property:value مفصولة بـ ;. زي style=\"color:red;\" أو style=\"font-size:50px;\". والـ CSS الحقيقي بيبدأ في lab بعدين.",
 body:`<pre><code>&lt;p&gt;I am normal&lt;/p&gt;
&lt;p style="color:red;"&gt;I am red&lt;/p&gt;
&lt;p style="color:blue;"&gt;I am blue&lt;/p&gt;
&lt;p style="font-size:50px;"&gt;I am big&lt;/p&gt;</code></pre>
 <p>الناتج: "I am normal" عادي، "I am red" أحمر، "I am blue" أزرق، و"I am big" كبير جداً.</p>
 <div class="box idea"><strong>NOTE</strong>: The style attribute holds inline CSS — <strong>property:value</strong> pairs separated by semicolons. CSS proper starts in a later lab.</div>`,
 example:"الـ style inline زي إنك تلوّن كلمة واحدة بقلم أحمر في الكشكول. حلو لحاجة واحدة، بس لو عايز كل العناوين حمرا هتلوّنهم واحد واحد. عشان كده بعدين هتاخد CSS في ملف لوحده.",
 mistake:"إنك تكتب style=\"color=red\" بعلامة يساوي. الصح property<strong>:</strong>value (بنقطتين)، والفصل بين أكتر من property بـ ; زي style=\"color: blue; font-size: 24px;\".",
 linkback:"style واحد من التلات attributes في الـ REMEMBER box (جزء 6): style = inline CSS on that element.",
 q:{text:"أنهي كتابة صح لـ inline style؟",opts:["style=\"color=red\"","style=\"color:red; font-size:20px;\"","style=\"red\"","css=\"color:red\""],correct:1,why:"property:value pairs separated by semicolons."}},

{id:"p16",title:"عناصر مهمة للـ SEO",
 idea:"أهم حاجة &lt;title&gt;: أول حاجة محركات البحث بتشوفها وبيظهر كـ link في النتايج (50–60 حرف، والكلمة المهمة في الأول). بعده meta description (أقل من 160 حرف، مش بيأثر على الترتيب مباشرة بس بيأثر على الضغطات). وبعدهم H1 واحد بس في الصفحة.",
 body:`<h3>1. Title Tag (&lt;title&gt;) — MOST IMPORTANT</h3>
 <pre><code>&lt;title&gt;Primary Keyword - Secondary Keyword | Brand Name&lt;/title&gt;</code></pre>
 <ul><li>First thing search engines see.</li>
 <li>Appears as clickable link in search results.</li>
 <li>Should be <strong>50-60 characters max</strong>.</li>
 <li>Place primary keyword at the beginning.</li></ul>
 <h3>2. Meta Description Tag</h3>
 <pre><code>&lt;meta name="description" content="Clear, compelling description with keywords.
  Keep it under 160 characters to avoid truncation in search results."&gt;</code></pre>
 <ul><li>Doesn't directly affect rankings but influences <strong>click-through rates</strong>.</li>
 <li>Should be compelling and include primary keywords.</li></ul>
 <div class="box idea"><strong>IN PRACTICE</strong>: The title and meta description are exactly what people see in a Google result — write them for humans first, keywords second.</div>
 <h3>3. Heading Tags (H1–H6)</h3>
 <pre><code>&lt;h1&gt;Main Page Title - Most Important&lt;/h1&gt;
&lt;h2&gt;Section Heading&lt;/h2&gt;
&lt;h3&gt;Sub-section Heading&lt;/h3&gt;</code></pre>
 <ul><li>H1 is <strong>second most important</strong> after title tag.</li>
 <li>Create proper content hierarchy.</li>
 <li>Use keywords naturally in headings.</li>
 <li><strong>Only ONE H1 per page</strong>.</li></ul>
 <table><tr><th>Level</th><th>Use</th></tr><tr><td>H1</td><td>Main page title — only one per page</td></tr><tr><td>H2</td><td>Section heading</td></tr><tr><td>H3</td><td>Sub-section heading</td></tr></table>`,
 example:"لما تدوّر في جوجل على \"مطعم كشري في المعادي\"، السطر الأزرق اللي بتدوس عليه هو الـ &lt;title&gt;، والكلام الرمادي تحته هو الـ meta description. لو الوصف حلو هتدوس عليه حتى لو مش أول نتيجة.",
 mistake:"افتكار إن الـ meta description بيرفع ترتيب الصفحة في جوجل. السلايد: Doesn't directly affect rankings but influences click-through rates. وكمان استخدام أكتر من H1: Only ONE H1 per page.",
 linkback:"&lt;title&gt; و &lt;meta&gt; جوه &lt;head&gt; (جزء 3): مش ظاهرين في الصفحة نفسها، بس ظاهرين في نتايج البحث وفي التاب.",
 q:{text:"حسب السلايد، أهم element للـ SEO:",opts:["&lt;h1&gt;","&lt;meta name=\"description\"&gt;","&lt;title&gt;","&lt;footer&gt;"],correct:2,why:"Title Tag — MOST IMPORTANT. والـ H1 is second most important after title tag."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"What HTML is, and editors",
 idea:"HTML = Hyper Text Markup Language: the standard markup language for web pages. It describes a page's structure as a series of elements that tell the browser \"this is a heading, this is a paragraph, this is a link\". The course's editor is VS Code.",
 body:`<ul><li>HTML stands for <strong>Hyper Text Markup Language</strong>.</li>
 <li>HTML is the standard markup language for creating Web pages.</li>
 <li>HTML describes the <strong>structure</strong> of a Web page.</li>
 <li>HTML consists of a series of <strong>elements</strong>.</li>
 <li>HTML elements tell the browser how to display the content.</li>
 <li>HTML elements label pieces of content such as "this is a heading", "this is a paragraph", "this is a link", etc.</li></ul>
 <h3>HTML Editors</h3>
 <p>The slide lists five: <span class="en">Atom</span>, <span class="en">Notepad++</span>, <span class="en">Sublime Text</span>, <span class="en">Adobe Dreamweaver CC</span>, and <span class="en">Visual Studio Code</span> (the editor we use in this course).</p>
 <h3>Course marks (repeated on the slide)</h3>
 <table><tr><th>Component</th><th>Marks</th></tr>
 <tr><td>Final Exam</td><td>40</td></tr><tr><td>Midterm</td><td>20</td></tr><tr><td>Project</td><td>15</td></tr>
 <tr><td>Attendance</td><td>10</td></tr><tr><td>Quiz</td><td>10</td></tr><tr><td>Sheet</td><td>5</td></tr></table>
 <p>TOTAL 100 marks: <strong>Exams 60 · Coursework 40</strong>.</p>`,
 example:"HTML is like marking up a notebook with a highlighter: \"this is a title\", \"this is an explanation\", \"this is a reference\". The words don't change, but they gain meaning and structure, and the browser reads those marks and shows each piece in its form.",
 mistake:"Thinking HTML is a programming language. It's a <strong>Markup</strong> Language: it describes and labels the structure of content, with no ifs or loops. That's Week 1's warning: HTML is not \"executed\".",
 linkback:"Week 1 (part 10) showed the simplest HTML document. Here we start understanding each element in it.",
 q:{text:"What does the M in HTML stand for, and what does that say about the language?",opts:["Machine: it runs on the hardware","Markup: it labels pieces of content and describes their structure","Method: it defines functions","Media: it's only for images and video"],correct:1,why:"Hyper Text Markup Language. HTML elements label pieces of content: they mark up, they don't run."}},

{id:"p2",title:"Setting up VS Code and your first file",
 idea:"Download VS Code from code.visualstudio.com. Make a project folder and open the whole folder (File > Open Folder), then create index.html inside: the default name a server looks for when no specific page is requested.",
 body:`<h3>1. Install Visual Studio Code</h3>
 <ul><li>Go to <code>code.visualstudio.com</code> and download the installer for your operating system.</li>
 <li>Run the installer, accepting the default options.</li>
 <li>On Windows, check <strong>'Add to PATH'</strong> and <strong>'Open with Code'</strong> if offered.</li>
 <li>Launch VS Code once installed to confirm it opens. (TIP: if it's already installed, just confirm it opens.)</li></ul>
 <h3>A Quick Tour of VS Code</h3>
 <table><tr><th>Part</th><th>Where</th><th>What it does</th></tr>
 <tr><td class="en">Explorer</td><td>left sidebar</td><td>Shows the files and folders in your open project.</td></tr>
 <tr><td class="en">Editor</td><td>center</td><td>Where you write and edit code; supports tabs.</td></tr>
 <tr><td class="en">Integrated Terminal</td><td>bottom panel</td><td>A full command-line shell without leaving the editor.</td></tr>
 <tr><td class="en">Extensions</td><td>left sidebar, puzzle-piece icon</td><td>Where we install 'Live Server'.</td></tr></table>
 <h3>How To Create a File</h3>
 <ol><li>Create a folder for your project first.</li>
 <li>Open the folder in VS Code (<strong>File &gt; Open Folder</strong>).</li>
 <li>Use the Explorer panel to create new files.</li>
 <li>Right-click in the Explorer panel → "New File" → name it with the <code>.html</code> extension.</li></ol>
 <div class="box idea"><strong>TIP</strong>: Always open the whole project folder, not a single file — Live Server and relative links depend on it.</div>
 <h3>Create Your First File: index.html</h3>
 <ul><li>Create a file named exactly <code>index.html</code>.</li>
 <li><code>index.html</code> is the conventional default filename a web server looks for when no specific page is requested.</li>
 <li>Type the skeleton yourself (don't copy-paste): muscle memory matters more than speed today.</li>
 <li>Save (Ctrl+S / Cmd+S) before moving on.</li></ul>
 <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;My First Page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>`,
 example:"index.html is like a building's main entrance: if someone says \"take me to that building\" without naming a flat, the doorman lets them in through the main door. Type example.com with no page name and the server looks for index.html.",
 mistake:"Opening a single HTML file instead of the whole folder. The TIP is explicit: Live Server and relative links depend on the whole folder being open. Open one file and images and other pages may not be found.",
 linkback:"These are Week 1's Required Tools (part 1): VS Code as the editor and the browser with DevTools.",
 q:{text:"Why is the first file named exactly index.html?",opts:["VS Code rejects other names","It's the default name a server looks for when no specific page is requested","So CSS works","No reason; any name is the same"],correct:1,why:"index.html is the conventional default filename a web server looks for when no specific page is requested."}},

{id:"p3",title:"Anatomy of an HTML document, and Live Server",
 idea:"&lt;!DOCTYPE html&gt; = an HTML5 document. &lt;html&gt; = the root containing everything. &lt;head&gt; = metadata, not shown. &lt;body&gt; = everything the user sees. An address of http://127.0.0.1:5500 means the page comes from a local server (Live Server), not straight from the file.",
 body:`<table><tr><th>Element</th><th>Role</th></tr>
 <tr><td><code>&lt;!DOCTYPE html&gt;</code></td><td>Tells the browser this is a modern HTML5 document.</td></tr>
 <tr><td><code>&lt;html&gt;</code></td><td>The <strong>root element</strong> that contains everything else on the page.</td></tr>
 <tr><td><code>&lt;head&gt;</code></td><td>Holds metadata: character encoding, the page title, links to CSS — nothing the user sees directly rendered as content.</td></tr>
 <tr><td><code>&lt;body&gt;</code></td><td>Holds everything the user actually sees: text, images, links, and (starting Week 6) interactive elements.</td></tr></table>
 ${FIG_DOC("not shown","what users see")}<figcaption>The slide's figure: an &lt;html&gt; box containing &lt;head&gt; (not shown) and &lt;body&gt; (what users see).</figcaption></figure>
 <h3>A Simple HTML Document</h3>
 <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;title&gt;Page Title&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;

&lt;h1&gt;My First Heading&lt;/h1&gt;
&lt;p&gt;My first paragraph.&lt;/p&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>
 <p>The slide shows the result in a browser at <code>127.0.0.1:5500/index.html</code>: "My First Heading" in large type with "My first paragraph." below, and the tab reading <strong>Page Title</strong> (from &lt;title&gt;).</p>
 <h3>Checkpoint (from the end of the lab)</h3>
 <p>Your browser's address bar shows <code>http://127.0.0.1:5500/index.html</code> instead of <code>file:///.../index.html</code>. What does this tell you? Answer: <strong>B</strong>. You are viewing the page through a local web server (Live Server), not opening the raw file.</p>`,
 example:"The difference between file:/// and http://127.0.0.1:5500 is like reading a letter from your own drawer versus asking a clerk in the same office for it. The result looks the same, but in the second case a real request and response happen (just like the Internet, only on your machine).",
 mistake:"Thinking 127.0.0.1 means the page comes from the Internet. 127.0.0.1 is your own machine (local). Live Server runs a small server on your machine on port 5500, so no Internet is used and nothing is broken.",
 linkback:"head and body are as in Week 1 (part 10). Live Server realises the client-server model (part 11) on your machine: the browser is the client and Live Server the server.",
 q:{text:"The address bar shows http://127.0.0.1:5500/index.html instead of file:///.../index.html. What does this tell you?",opts:["The page failed to load","You are viewing the page through a local web server (Live Server), not opening the raw file","Your internet connection is being used","The HTML file is corrupted"],correct:1,why:"Checkpoint: B. 127.0.0.1 is your machine, and 5500 is Live Server's port."}},

{id:"p4",title:"HTML5 semantic and structural elements",
 idea:"Semantic = meaningful. Semantic HTML uses tags whose names describe their role (header, nav, section, article, aside, footer) instead of a generic &lt;div&gt;. Benefits: cleaner code, more accessible, and search-engine friendly (still debatable).",
 body:`<h3>Semantic Means</h3>
 <ul><li>When people say they want to make something more semantic, they simply want to make that thing more <strong>meaningful</strong>.</li>
 <li>Semantic HTML is using HTML to reinforce structural meaning. It's about using tags, class names, and ids that reinforce the meaning of the content within the tags.</li></ul>
 <h3>Why Semantic HTML is Important</h3>
 <table><tr><th></th><th>Why</th></tr>
 <tr><td><strong>Clean</strong></td><td>It's easier to read and edit, which saves time and money during maintenance.</td></tr>
 <tr><td><strong>More accessible</strong></td><td>It can be better understood by a greater variety of devices.</td></tr>
 <tr><td><strong>Search engine friendly</strong></td><td>This is still <em>debatable</em> as search engines rank content and not code.</td></tr></table>
 <h3>Structural Semantic Elements</h3>
 <p><code>&lt;header&gt;</code> · <code>&lt;nav&gt;</code> · <code>&lt;section&gt;</code> · <code>&lt;article&gt;</code> · <code>&lt;aside&gt;</code> · <code>&lt;footer&gt;</code></p>
 ${FIG_LAYOUT}<figcaption>The slide's figure: header on top, nav, article and aside side by side in the middle, footer at the bottom.</figcaption></figure>
 <h3>Structural Semantic Usage</h3>
 <table><tr><th>Typical HTML4</th><th>Typical HTML5</th></tr>
 <tr><td><code>&lt;div id="header"&gt;</code></td><td><code>&lt;header&gt;</code></td></tr>
 <tr><td><code>&lt;div id="menu"&gt;</code></td><td><code>&lt;nav&gt;</code></td></tr>
 <tr><td><code>&lt;div id="content"&gt;</code></td><td><code>&lt;section&gt;</code></td></tr>
 <tr><td><code>&lt;div id="post"&gt;</code></td><td><code>&lt;article&gt;</code></td></tr>
 <tr><td><code>&lt;div id="footer"&gt;</code></td><td><code>&lt;footer&gt;</code></td></tr></table>
 <div class="box idea"><strong>NOTE</strong>: HTML5 semantic tags replace generic &lt;div&gt; wrappers with elements whose names describe their role on the page.</div>
 <h3>Swap the div for the semantic tag</h3>
 <div class="drill" data-drill="sem"></div>`,
 example:"Like hospital door signs: instead of every door saying \"Room\" (div), they say \"Reception\", \"Emergency\" and \"Pharmacy\". The rooms haven't changed, but anyone (even a blind visitor with a screen reader) can find their way.",
 mistake:"Thinking semantic tags change how the page looks. &lt;nav&gt; and &lt;div id=\"menu\"&gt; look identical in the browser. The difference is meaning: for the developer, devices and screen readers. And SEO here is \"still debatable\", not a guaranteed benefit.",
 linkback:"&lt;header&gt;, &lt;footer&gt; and the rest all go inside &lt;body&gt; from the previous part, because they are content the user sees.",
 q:{text:"In HTML5, &lt;div id=\"menu\"&gt; is replaced by:",opts:["&lt;header&gt;","&lt;nav&gt;","&lt;aside&gt;","&lt;menu-bar&gt;"],correct:1,why:"Structural Semantic Usage: &lt;div id=\"menu\"&gt; → &lt;nav&gt;."}},

{id:"p5",title:"The HTML element: start tag, content, end tag",
 idea:"An element = start tag + content + end tag; it is everything from the start tag to the end tag. Empty elements (like &lt;br&gt; and &lt;img&gt;) have no content and no end tag.",
 body:`<ul><li>An HTML element is defined by a <strong>start tag</strong>, some <strong>content</strong>, and an <strong>end tag</strong>.</li>
 <li>The HTML element is everything from the start tag to the end tag.</li></ul>
 <pre><code>&lt;tagname&gt; Content goes here... &lt;/tagname&gt;

&lt;h1&gt;My First Heading&lt;/h1&gt;
&lt;p&gt;My first paragraph.&lt;/p&gt;</code></pre>
 <table><tr><th>start tag</th><th>content</th><th>end tag</th></tr>
 <tr><td><code>&lt;h1&gt;</code></td><td>My First Heading</td><td><code>&lt;/h1&gt;</code></td></tr></table>
 <div class="box idea"><strong>NOTE</strong>: Some elements have no content and no end tag — e.g. <code>&lt;br&gt;</code> and <code>&lt;img&gt;</code>. These are called <strong>empty elements</strong>.</div>`,
 example:"An element is like a sandwich: the top slice (start tag), the filling (content) and the bottom slice (end tag). An empty element is like a biscuit: one piece, nothing to open or close.",
 mistake:"Thinking the element is the tag. The tag is just &lt;h1&gt; or &lt;/h1&gt;; the element is the whole thing: &lt;h1&gt;My First Heading&lt;/h1&gt;. And the end tag starts with /.",
 linkback:"Week 1 said HTML consists of a series of elements; here is what a single element looks like inside.",
 q:{text:"Which is an empty element (no content and no end tag)?",opts:["&lt;p&gt;","&lt;h1&gt;","&lt;img&gt;","&lt;title&gt;"],correct:2,why:"Some elements have no content and no end tag — e.g. &lt;br&gt; and &lt;img&gt;."}},

{id:"p6",title:"Attributes and comments",
 idea:"An attribute gives extra information about an element and always goes in the opening tag as name=\"value\". id = one unique element, class = a group of elements, style = inline CSS. Comments &lt;!-- --&gt; are ignored by the browser.",
 body:`<p>An <strong>HTML attribute</strong> provides additional information about an HTML element. Attributes are always specified in the <strong>opening tag</strong> and usually come in name/value pairs like <code>name="value"</code>.</p>
 <pre><code>&lt;!-- id attribute - unique identifier --&gt;
&lt;div id="header"&gt;This is a header&lt;/div&gt;

&lt;!-- class attribute - for styling multiple elements --&gt;
&lt;p class="important text-red"&gt;This is important text&lt;/p&gt;

&lt;!-- style attribute - inline CSS --&gt;
&lt;h1 style="color: blue; font-size: 24px;"&gt;Colored Heading&lt;/h1&gt;</code></pre>
 <div class="box idea"><strong>REMEMBER</strong>: <code>id</code> = one unique element · <code>class</code> = a group of elements · <code>style</code> = inline CSS on that element</div>
 <p>Note that <code>class="important text-red"</code> holds two names separated by a space: the element has both classes.</p>
 <h3>HTML Comments</h3>
 <p>HTML comments are non-executable text within your HTML code that are <strong>ignored by web browsers</strong>. They are used to add notes, explanations, or temporarily disable code without deleting it.</p>
 <pre><code>&lt;!-- This is a single-line comment --&gt;

&lt;!--
    This is a
    multi-line comment
--&gt;</code></pre>
 <p><strong>Comments are for</strong>: notes to yourself or teammates · explaining tricky sections · temporarily disabling code.</p>`,
 example:"id is like a national ID number (no two alike), class is like \"Class of 2026\" (many people in it), and style is like wearing a special outfit just today. A comment is like a pencil note in a book's margin: you read it, but it isn't part of the book.",
 mistake:"Giving the same id to more than one element. id = one unique element; to style a group use class. Also, attributes belong in the opening tag, not the closing tag.",
 linkback:"Attributes are written inside the previous part's start tag, like lang=\"en\" in &lt;html lang=\"en\"&gt; from Week 1.",
 q:{text:"You want the same look on 10 paragraphs. You use:",opts:["id","class","a comment","DOCTYPE"],correct:1,why:"class = a group of elements. id is for one unique element only."}},

{id:"p7",title:"The charset: UTF-8",
 idea:"The browser must know the character set to display the page correctly. &lt;meta charset=\"UTF-8\"&gt; supports every character and symbol in the world (Arabic, emoji, €). Without it, Arabic comes out as garbled symbols.",
 body:`<ul><li>To display an HTML page correctly, a web browser must know the <strong>character set</strong> used in the page.</li>
 <li>UTF-8 supports all characters and symbols worldwide.</li>
 <li>Includes emojis, special characters, multiple languages.</li></ul>
 <pre><code>&lt;head&gt;
  &lt;title&gt;Page Title&lt;/title&gt;
  &lt;meta charset="UTF-8"&gt;
&lt;/head&gt;</code></pre>
 <table><tr><th>WITH charset="UTF-8"</th><th>WITHOUT a charset</th></tr>
 <tr><td>✓ · € · ñ · مرحبا</td><td><code>Ù…Ø±Ø­Ø¨Ø§ · Ã± · â‚¬ · âœ“</code></td></tr></table>
 <div class="box idea"><strong>TIP</strong>: Put <code>&lt;meta charset="UTF-8"&gt;</code> as the first line inside <code>&lt;head&gt;</code> — UTF-8 covers every language and emoji you will ever need.</div>`,
 example:"If you sent an Arabic message from an old phone and your friend saw \"Ù…Ø±Ø­Ø¨Ø§\", that's exactly what happens when the browser doesn't know the charset: the letters are there, but read with the wrong table.",
 mistake:"Thinking the charset translates the page or changes its language. The charset only tells the browser which character table to read the bytes with. The language itself is set by lang=\"en\" (Week 1).",
 linkback:"&lt;meta charset&gt; is one of the metadata items inside &lt;head&gt; from part 3: not visible, but it affects everything that is.",
 q:{text:"An Arabic page shows \"Ù…Ø±Ø­Ø¨Ø§\" instead of \"مرحبا\". The fix:",opts:["Change the font","Add &lt;meta charset=\"UTF-8\"&gt; in the head","Only add lang=\"ar\"","Use &lt;b&gt;"],correct:1,why:"Without a charset the letters come out like that. UTF-8 supports all characters … multiple languages."}},

{id:"p8",title:"Headings, paragraphs, &lt;hr&gt; and &lt;br&gt;",
 idea:"&lt;h1&gt; to &lt;h6&gt; are headings from largest to smallest. &lt;p&gt; is a paragraph. &lt;hr&gt; draws a horizontal line and has no closing tag. &lt;br&gt; breaks the line without starting a new paragraph, and each extra &lt;br&gt; adds one empty line.",
 body:`<h3>HTML Headings</h3>
 <pre><code>&lt;h1&gt;Web and Network&lt;/h1&gt;
&lt;h2&gt;Web and Network&lt;/h2&gt;
&lt;h3&gt;Web and Network&lt;/h3&gt;
&lt;h4&gt;Web and Network&lt;/h4&gt;
&lt;h5&gt;Web and Network&lt;/h5&gt;
&lt;h6&gt;Web and Network&lt;/h6&gt;</code></pre>
 <p>The slide's output: the same sentence six times, each smaller than the last (h1 largest, h6 smallest).</p>
 <h3>HTML Paragraphs</h3>
 <pre><code>&lt;p&gt;This is a paragraph.&lt;/p&gt;
&lt;p&gt;This is another paragraph.&lt;/p&gt;</code></pre>
 <h3>Horizontal Rule, &lt;hr&gt;</h3>
 <ul><li>The <code>&lt;hr&gt;</code> element causes the browser to display a horizontal line (rule) in your document.</li>
 <li><code>&lt;hr&gt;</code> does not use a closing tag, <code>&lt;/hr&gt;</code>.</li></ul>
 <pre><code>&lt;h1&gt;hello&lt;/h1&gt;
&lt;p&gt;line 1&lt;/p&gt;
&lt;hr&gt;
&lt;hr&gt;
&lt;p&gt;line2&lt;/p&gt;</code></pre>
 <p>Output: hello, line 1, two horizontal lines, line2.</p>
 <h3>The &lt;br&gt; Tag</h3>
 <p>The <code>&lt;br&gt;</code> tag (Line Break) creates a line break in text. It's used to start a new line <strong>without starting a new paragraph</strong>.</p>
 <pre><code>Text before break&lt;br&gt; Text after break
&lt;br&gt;
&lt;br&gt;
Text before break&lt;br&gt; &lt;br&gt; &lt;br&gt;Text after break</code></pre>
 <div class="box idea"><strong>READ THE OUTPUT</strong>: One &lt;br&gt; ends the line. Each extra &lt;br&gt; adds one empty line — no new paragraph, no extra margin.</div>`,
 example:"&lt;p&gt; is like starting a new paragraph in an essay (with space before and after). &lt;br&gt; is like moving to the next line within the same paragraph, like an address on an envelope: each line under the last with no big gaps.",
 mistake:"Writing &lt;/hr&gt; or &lt;/br&gt;. Both are empty elements: &lt;hr&gt; does not use a closing tag. Also using &lt;br&gt;&lt;br&gt; instead of a new &lt;p&gt;: &lt;br&gt; does not make a paragraph.",
 linkback:"&lt;br&gt; is the empty-element example from part 5.",
 q:{text:"Text before break&lt;br&gt; &lt;br&gt; &lt;br&gt;Text after break. How many empty lines appear between the two texts?",opts:["0","1","2","3"],correct:2,why:"One &lt;br&gt; ends the line. Each extra &lt;br&gt; adds one empty line: the first breaks the line, the two extra give two empty lines."}},

{id:"p9",title:"Links and images",
 idea:"&lt;a href=\"...\"&gt; makes a link, and target=\"_blank\" opens it in a new tab (_self is the default). &lt;img&gt; takes src (the image path), alt (alternative text for a failed image and for screen readers), and width and height in pixels.",
 body:`<h3>HTML Links</h3>
 <pre><code>&lt;a href="https://www.w3schools.com"&gt;This is a link&lt;/a&gt;
&lt;a href="https://www.w3schools.com"
   target="_blank"&gt;This is a link&lt;/a&gt;</code></pre>
 <table><tr><th>The target attribute</th><th>Meaning</th></tr>
 <tr><td><code>_self</code></td><td><strong>Default</strong>. Opens the document in the same window/tab as it was clicked.</td></tr>
 <tr><td><code>_blank</code></td><td>Opens the document in a new window or tab.</td></tr></table>
 <h3>Image in HTML</h3>
 <pre><code>&lt;!-- HTML images are defined with the &lt;img&gt; tag. --&gt;
&lt;!-- The source file (src), alternative text (alt), width, --&gt;
&lt;!-- and height are provided as attributes: --&gt;
&lt;img src="image.webp" alt="W3Schools.com" width="104" height="142"&gt;</code></pre>
 <table><tr><th>Attribute</th><th>Meaning</th></tr>
 <tr><td><code>src</code></td><td>Source file — path or URL of the image</td></tr>
 <tr><td><code>alt</code></td><td>Alternative text — shown if the image fails, read by screen readers</td></tr>
 <tr><td><code>width</code></td><td>Width in pixels</td></tr>
 <tr><td><code>height</code></td><td>Height in pixels</td></tr></table>`,
 example:"alt is like writing on the back of an album photo \"Sara's birthday 2024\": if the photo fades or someone can't see it, they still know what it was. A screen reader reads alt aloud to a blind user.",
 mistake:"Thinking alt is the file name, or optional and unimportant. alt is text describing the image, shown if it fails and read by screen readers. And target's default is _self (same tab), not _blank.",
 linkback:"href, src, alt and target are all attributes (part 6) in name=\"value\" form. And the link is Week 1's Hyperlink (part 8).",
 q:{text:"You want the link to open in a new tab. You write:",opts:["target=\"_self\"","target=\"_blank\"","href=\"_new\"","alt=\"_blank\""],correct:1,why:"_blank — opens the document in a new window or tab. _self is the default."}},

{id:"p10",title:"Formatting elements",
 idea:"Nine tags for special kinds of text: &lt;b&gt; bold, &lt;strong&gt; important, &lt;i&gt; italic, &lt;mark&gt; marked, &lt;small&gt; smaller, &lt;del&gt; deleted, &lt;ins&gt; inserted, &lt;sub&gt; subscript, &lt;sup&gt; superscript.",
 body:`<p>Formatting elements were designed to display special types of text:</p>
 <table><tr><th>Tag</th><th>Meaning</th><th>Shows as</th></tr>
 <tr><td><code>&lt;b&gt;</code></td><td>Bold text</td><td><b>sample</b></td></tr>
 <tr><td><code>&lt;strong&gt;</code></td><td>Important text</td><td><strong>sample</strong></td></tr>
 <tr><td><code>&lt;i&gt;</code></td><td>Italic text</td><td><i>sample</i></td></tr>
 <tr><td><code>&lt;mark&gt;</code></td><td>Marked text</td><td><mark>sample</mark></td></tr>
 <tr><td><code>&lt;small&gt;</code></td><td>Smaller text</td><td><small>sample</small></td></tr>
 <tr><td><code>&lt;del&gt;</code></td><td>Deleted text</td><td><del>sample</del></td></tr>
 <tr><td><code>&lt;ins&gt;</code></td><td>Inserted text</td><td><ins>sample</ins></td></tr>
 <tr><td><code>&lt;sub&gt;</code></td><td>Subscript text</td><td>x<sub>sample</sub></td></tr>
 <tr><td><code>&lt;sup&gt;</code></td><td>Superscript text</td><td>x<sup>sample</sup></td></tr></table>
 <h3>Pick the tag</h3>
 <div class="drill" data-drill="fmt"></div>`,
 example:"H₂O needs &lt;sub&gt; (the 2 below), and x² needs &lt;sup&gt; (the 2 above). A shop's \"Price: <del>500</del> <ins>350</ins>\" offer is exactly &lt;del&gt; and &lt;ins&gt;.",
 mistake:"Thinking &lt;b&gt; and &lt;strong&gt; are the same because they look the same (bold). The slide separates them: &lt;b&gt; = Bold text (appearance only), &lt;strong&gt; = Important text (meaning: this text matters). That's the semantic idea from part 4.",
 linkback:"&lt;strong&gt; versus &lt;b&gt; is the same principle as semantic HTML (part 4): choose a tag by meaning, not appearance.",
 q:{text:"You want the exponent in x² (the 2 raised). You use:",opts:["&lt;sub&gt;","&lt;sup&gt;","&lt;small&gt;","&lt;mark&gt;"],correct:1,why:"&lt;sup&gt; = superscript (above). &lt;sub&gt; = subscript (below, as in H₂O)."}},

{id:"p11",title:"Tables",
 idea:"&lt;table&gt; holds rows &lt;tr&gt;, and each row holds cells &lt;td&gt;. &lt;th&gt; is a header cell drawn bold and centred. border=\"1\" draws the borders (without it the table has no lines).",
 body:`<pre><code>&lt;table border="1"&gt;
  &lt;tr&gt;
    &lt;th&gt;Person 1&lt;/th&gt;
    &lt;th&gt;Person 2&lt;/th&gt;
    &lt;th&gt;Person 3&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Emil&lt;/td&gt;
    &lt;td&gt;Tobias&lt;/td&gt;
    &lt;td&gt;Linus&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;16&lt;/td&gt;
    &lt;td&gt;14&lt;/td&gt;
    &lt;td&gt;10&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
 <table><tr><th>Tag</th><th>Meaning</th></tr>
 <tr><td><code>&lt;table&gt;</code></td><td>The whole table</td></tr>
 <tr><td><code>&lt;tr&gt;</code></td><td>Table row</td></tr>
 <tr><td><code>&lt;td&gt;</code></td><td>Table data: an ordinary cell</td></tr>
 <tr><td><code>&lt;th&gt;</code></td><td>Table header cells — browsers render them <strong>bold and centered</strong> by default.</td></tr></table>
 <p>The slide shows the same table (Emil, Tobias, Linus twice) once with <code>&lt;table border="1"&gt;</code> (lined) and once with <code>&lt;table&gt;</code> (table without border).</p>`,
 example:"A school timetable: the first row holds the day names (th, bold and centred), and each following row holds a period (td). Each &lt;tr&gt; is a line of the table and each &lt;td&gt; a box.",
 mistake:"Thinking columns are defined by a tag like rows are. There's no &lt;tc&gt;: a table is built row by row with &lt;tr&gt;, and the number of columns = the number of &lt;td&gt; in each row.",
 linkback:"border=\"1\" is an attribute (part 6) on &lt;table&gt;. Week 3 adds caption, thead and tbody.",
 q:{text:"A table has one &lt;tr&gt; of headers and two &lt;tr&gt; of data, each with three cells. Rows × columns:",opts:["3 rows × 3 columns","2 rows × 3 columns","3 rows × 2 columns","9 rows"],correct:0,why:"Each &lt;tr&gt; is a row (3 rows, one of them the &lt;th&gt; row), and each row has 3 cells, so 3 columns."}},

{id:"p12",title:"Lists",
 idea:"Four kinds: &lt;ol&gt; ordered (type: 1, A, a, I, i), &lt;ul&gt; unordered (disc default, circle, square, none), &lt;dl&gt; terms with descriptions (&lt;dt&gt; and &lt;dd&gt;), and nested lists (a list inside a list).",
 body:`<table><tr><th>Type</th><th>Used for</th><th>Details</th></tr>
 <tr><td>1. Ordered Lists <code>&lt;ol&gt;</code></td><td>Items that have a specific order or sequence.</td><td><code>type</code> — Numbering style (1, A, a, I, i)</td></tr>
 <tr><td>2. Unordered Lists <code>&lt;ul&gt;</code></td><td>Items without a specific order.</td><td>List Style Types: <code>disc</code> — ● Filled circle (default) · <code>circle</code> — ○ Hollow circle · <code>square</code> — ■ Square · <code>none</code> — No marker</td></tr>
 <tr><td>3. Description Lists <code>&lt;dl&gt;</code></td><td>Terms and their descriptions.</td><td><code>&lt;dt&gt;</code> = term, <code>&lt;dd&gt;</code> = description</td></tr>
 <tr><td>4. Nested Lists</td><td>Lists can be nested inside other lists.</td><td>—</td></tr></table>
 <pre><code>&lt;ul&gt;
  &lt;li&gt;Coffee&lt;/li&gt;
  &lt;li&gt;Tea&lt;/li&gt;
  &lt;li&gt;Milk&lt;/li&gt;
&lt;/ul&gt;

&lt;ol&gt;
  &lt;li&gt;Coffee&lt;/li&gt;
  &lt;li&gt;Tea&lt;/li&gt;
  &lt;li&gt;Milk&lt;/li&gt;
&lt;/ol&gt;

&lt;dl&gt;
  &lt;dt&gt;Term 1&lt;/dt&gt;
  &lt;dd&gt;Description 1&lt;/dd&gt;
  &lt;dt&gt;Term 2&lt;/dt&gt;
  &lt;dd&gt;Description 2&lt;/dd&gt;
&lt;/dl&gt;</code></pre>
 <p>The slide's output: the ul with bullets (• Coffee), the ol with numbers (1. Coffee), and the dl with each Term and its Description indented below.</p>`,
 example:"Cake recipe steps = &lt;ol&gt; (order matters: don't bake before mixing). A shopping list = &lt;ul&gt; (it doesn't matter what you buy first). The course glossary = &lt;dl&gt; (the term and its explanation).",
 mistake:"Mixing up type: &lt;ol&gt;'s type is numbers and letters (1, A, a, I, i), while &lt;ul&gt;'s list style types are shapes (disc, circle, square, none). And ul's default is disc (filled circle), not circle.",
 linkback:"&lt;li&gt; is an ordinary element (part 5) but must sit inside &lt;ol&gt; or &lt;ul&gt;.",
 q:{text:"You want a list numbered in small Roman numerals (i, ii, iii). You write:",opts:["&lt;ul type=\"i\"&gt;","&lt;ol type=\"i\"&gt;","&lt;ol type=\"I\"&gt;","&lt;dl type=\"i\"&gt;"],correct:1,why:"Ordered list: type — numbering style (1, A, a, I, i). Lower-case i = small Roman numerals; upper-case I = capital Roman numerals."}},

{id:"p13",title:"Forms",
 idea:"&lt;form action=\"...\"&gt; sends data to that URL. Every &lt;input&gt; has a name, and on Submit the browser sends name=value pairs. &lt;label for&gt; links the text to the input by its id. There are also textarea (multi-line text) and select (a drop-down).",
 body:`<pre><code>&lt;form action="/action_page.php"&gt;
  &lt;label for="fname"&gt;First name:&lt;/label&gt;&lt;br&gt;
  &lt;input type="text" id="fname" name="fname" value="John"&gt;&lt;br&gt;
  &lt;label for="lname"&gt;Last name:&lt;/label&gt;&lt;br&gt;
  &lt;input type="text" id="lname" name="lname" value="Doe"&gt;&lt;br&gt;&lt;br&gt;
  &lt;input type="submit" value="Submit"&gt;
&lt;/form&gt;</code></pre>
 <div class="box idea"><strong>HOW IT WORKS</strong>: Each &lt;input&gt; has a name; on Submit the browser sends <strong>name=value</strong> pairs to the action URL (/action_page.php).</div>
 <table><tr><th></th><th>Meaning</th></tr>
 <tr><td><code>action</code></td><td>Where the form data is sent</td></tr>
 <tr><td><code>&lt;label for="…"&gt;</code></td><td>Links the label text to an input by its id</td></tr>
 <tr><td><code>name / value</code></td><td>The key and the current value sent on submit</td></tr></table>
 <h3>Input Types</h3>
 <table><tr><th>Type</th><th>Description</th></tr>
 <tr><td><code>&lt;input type="text"&gt;</code></td><td>Displays a single-line text input field</td></tr>
 <tr><td><code>&lt;input type="radio"&gt;</code></td><td>Displays a radio button (for selecting <strong>one</strong> of many choices)</td></tr>
 <tr><td><code>&lt;input type="checkbox"&gt;</code></td><td>Displays a checkbox (for selecting <strong>zero or more</strong> of many choices)</td></tr>
 <tr><td><code>&lt;input type="submit"&gt;</code></td><td>Displays a submit button (for submitting the form)</td></tr>
 <tr><td><code>&lt;input type="button"&gt;</code></td><td>Displays a clickable button</td></tr></table>
 <h3>Textarea &amp; Select</h3>
 <pre><code>&lt;textarea rows="10" cols="15"&gt;Lorem ipsum dolor sit amet ...&lt;/textarea&gt;
&lt;br&gt;
&lt;select&gt;
  &lt;option hidden&gt;language&lt;/option&gt;
  &lt;option&gt;html&lt;/option&gt;
  &lt;option&gt;css&lt;/option&gt;
  &lt;option&gt;js&lt;/option&gt;
&lt;/select&gt;</code></pre>
 <table><tr><th></th><th>Meaning</th></tr>
 <tr><td><code>&lt;textarea&gt;</code></td><td>Multi-line text box. <code>rows</code> / <code>cols</code> set its visible size.</td></tr>
 <tr><td><code>&lt;select&gt;</code></td><td>Drop-down list of <code>&lt;option&gt;</code>s.</td></tr>
 <tr><td><code>&lt;option hidden&gt;</code></td><td>Makes a placeholder entry that cannot be chosen.</td></tr></table>
 <h3>Which input type?</h3>
 <div class="drill" data-drill="input"></div>`,
 example:"A university application form: name = text, gender = radio (one only), activities you want to join = checkbox (zero or more), governorate = select, \"tell us about yourself\" = textarea, and the \"Send\" button = submit.",
 mistake:"Thinking the id is what's sent to the server. What's sent is the <strong>name</strong> (name=value pairs). The id is used by &lt;label for&gt; to link the text to the field. An input without a name isn't sent.",
 linkback:"action sends the data to the server: Week 1's HTTP request (part 12), this time carrying the user's data.",
 q:{text:"When you press Submit, what does the browser send to the action URL?",opts:["Each input's id","name=value pairs for each input","The label text","The whole HTML"],correct:1,why:"Each &lt;input&gt; has a name; on Submit the browser sends name=value pairs to the action URL."}},

{id:"p14",title:"Block and inline elements",
 idea:"A block element starts on a new line, takes the full width and has a margin around it (like &lt;p&gt; and &lt;div&gt;). An inline element doesn't start a new line and takes only the width it needs (like &lt;span&gt; and &lt;a&gt;).",
 body:`<table><tr><th>Block-level Elements</th><th>Inline Elements</th></tr>
 <tr><td>A block-level element <strong>always starts on a new line</strong>, and browsers automatically add some space (a margin) before and after it.</td><td>An inline element <strong>does not start on a new line</strong>.</td></tr>
 <tr><td>A block-level element always takes up the <strong>full width</strong> available (stretches out left and right as far as it can).</td><td>An inline element only takes up <strong>as much width as necessary</strong>.</td></tr>
 <tr><td>Two commonly used block elements are <code>&lt;p&gt;</code> and <code>&lt;div&gt;</code>.</td><td>This is a <code>&lt;span&gt;</code> element inside a paragraph.</td></tr></table>
 <p>The slide draws &lt;p&gt; and &lt;div&gt; as two full-width bars, and on the other side a line of text with &lt;span&gt; and &lt;a&gt; as small bubbles inside it: <em>inline elements sit inside the line of text — only as wide as their content</em>.</p>
 <h3>Block or inline?</h3>
 <div class="drill" data-drill="bi"></div>`,
 example:"A block is like a lorry in a narrow lane: it takes the whole lane and whatever follows must queue behind it. Inline elements are like motorbikes side by side in the same lane: each takes only its own space.",
 mistake:"Thinking &lt;a&gt; or &lt;span&gt; starts a new line. They're inline: they sit within the line. And a &lt;p&gt; placed mid-line breaks it and starts a new line because it's a block.",
 linkback:"&lt;br&gt; (part 8) breaks the line within the same block, whereas &lt;p&gt; itself is a block making a new line with a margin.",
 q:{text:"Which is an inline element?",opts:["&lt;p&gt;","&lt;div&gt;","&lt;span&gt;","&lt;h1&gt;"],correct:2,why:"This is a &lt;span&gt; element inside a paragraph: inline. &lt;p&gt; and &lt;div&gt; are the slide's block examples."}},

{id:"p15",title:"HTML styles: the style attribute",
 idea:"The style attribute puts inline CSS on a single element: property:value pairs separated by ;. For example style=\"color:red;\" or style=\"font-size:50px;\". Proper CSS starts in a later lab.",
 body:`<pre><code>&lt;p&gt;I am normal&lt;/p&gt;
&lt;p style="color:red;"&gt;I am red&lt;/p&gt;
&lt;p style="color:blue;"&gt;I am blue&lt;/p&gt;
&lt;p style="font-size:50px;"&gt;I am big&lt;/p&gt;</code></pre>
 <p>Output: "I am normal" plain, "I am red" in red, "I am blue" in blue, and "I am big" very large.</p>
 <div class="box idea"><strong>NOTE</strong>: The style attribute holds inline CSS — <strong>property:value</strong> pairs separated by semicolons. CSS proper starts in a later lab.</div>`,
 example:"Inline style is like colouring one word red in your notebook. Fine for one thing, but if you want every heading red you'll colour them one by one. That's why you'll later put CSS in its own file.",
 mistake:"Writing style=\"color=red\" with an equals sign. It's property<strong>:</strong>value (a colon), with ; between properties, as in style=\"color: blue; font-size: 24px;\".",
 linkback:"style is one of the three attributes in the REMEMBER box (part 6): style = inline CSS on that element.",
 q:{text:"Which is a correct inline style?",opts:["style=\"color=red\"","style=\"color:red; font-size:20px;\"","style=\"red\"","css=\"color:red\""],correct:1,why:"property:value pairs separated by semicolons."}},

{id:"p16",title:"Elements important for SEO",
 idea:"Most important is &lt;title&gt;: the first thing search engines see and the clickable link in results (50–60 characters, primary keyword first). Next the meta description (under 160 characters; doesn't directly affect ranking but affects clicks). Then a single H1 per page.",
 body:`<h3>1. Title Tag (&lt;title&gt;) — MOST IMPORTANT</h3>
 <pre><code>&lt;title&gt;Primary Keyword - Secondary Keyword | Brand Name&lt;/title&gt;</code></pre>
 <ul><li>First thing search engines see.</li>
 <li>Appears as clickable link in search results.</li>
 <li>Should be <strong>50-60 characters max</strong>.</li>
 <li>Place primary keyword at the beginning.</li></ul>
 <h3>2. Meta Description Tag</h3>
 <pre><code>&lt;meta name="description" content="Clear, compelling description with keywords.
  Keep it under 160 characters to avoid truncation in search results."&gt;</code></pre>
 <ul><li>Doesn't directly affect rankings but influences <strong>click-through rates</strong>.</li>
 <li>Should be compelling and include primary keywords.</li></ul>
 <div class="box idea"><strong>IN PRACTICE</strong>: The title and meta description are exactly what people see in a Google result — write them for humans first, keywords second.</div>
 <h3>3. Heading Tags (H1–H6)</h3>
 <pre><code>&lt;h1&gt;Main Page Title - Most Important&lt;/h1&gt;
&lt;h2&gt;Section Heading&lt;/h2&gt;
&lt;h3&gt;Sub-section Heading&lt;/h3&gt;</code></pre>
 <ul><li>H1 is <strong>second most important</strong> after the title tag.</li>
 <li>Create proper content hierarchy.</li>
 <li>Use keywords naturally in headings.</li>
 <li><strong>Only ONE H1 per page</strong>.</li></ul>
 <table><tr><th>Level</th><th>Use</th></tr><tr><td>H1</td><td>Main page title — only one per page</td></tr><tr><td>H2</td><td>Section heading</td></tr><tr><td>H3</td><td>Sub-section heading</td></tr></table>`,
 example:"Search Google for \"koshary restaurant in Maadi\": the blue line you click is the &lt;title&gt;, and the grey text under it is the meta description. A good description gets your click even if it isn't the top result.",
 mistake:"Thinking the meta description raises a page's Google ranking. The slide: doesn't directly affect rankings but influences click-through rates. Also using more than one H1: only ONE H1 per page.",
 linkback:"&lt;title&gt; and &lt;meta&gt; live in &lt;head&gt; (part 3): invisible on the page itself, but visible in search results and on the tab.",
 q:{text:"According to the slide, the most important element for SEO is:",opts:["&lt;h1&gt;","&lt;meta name=\"description\"&gt;","&lt;title&gt;","&lt;footer&gt;"],correct:2,why:"Title Tag — MOST IMPORTANT. H1 is second most important after the title tag."}}
];

const LECTURE={
key:"web-programming/lab01",
kind:"lab",
title:"Web Programming - Lab 1",
course:{ar:"Web & Network Programming",en:"Web & Network Programming"},
number:1,
meta:{
 ar:{title:"مذاكرة Web Programming · Lab 1",
     sub:"HTML5 Fundamentals &amp; Environment Setup · CSC3101 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">CSC3101 Lab 1: HTML5 Fundamentals &amp; Environment Setup</span> (ECU).'},
 en:{title:"Web Programming · Lab 1",
     sub:"HTML5 Fundamentals &amp; Environment Setup · CSC3101 · study guide",
     foot:'All content comes from the <span class="en">CSC3101 Lab 1: HTML5 Fundamentals &amp; Environment Setup</span> slides (ECU).'}
},
parts:{ar:AR,en:EN},

drills:{
 sem:{choices:[{v:"header",label:"&lt;header&gt;"},{v:"nav",label:"&lt;nav&gt;"},{v:"section",label:"&lt;section&gt;"},{v:"article",label:"&lt;article&gt;"},{v:"aside",label:"&lt;aside&gt;"},{v:"footer",label:"&lt;footer&gt;"}],
  ar:[
   {t:"&lt;div id=\"header\"&gt; (اللوجو واسم الموقع فوق)",a:"header",why:"&lt;div id=\"header\"&gt; → &lt;header&gt;."},
   {t:"&lt;div id=\"menu\"&gt; (روابط الصفحات)",a:"nav",why:"&lt;div id=\"menu\"&gt; → &lt;nav&gt;."},
   {t:"&lt;div id=\"content\"&gt; (المحتوى الأساسي)",a:"section",why:"&lt;div id=\"content\"&gt; → &lt;section&gt;."},
   {t:"&lt;div id=\"post\"&gt; (بوست واحد في مدونة)",a:"article",why:"&lt;div id=\"post\"&gt; → &lt;article&gt;."},
   {t:"&lt;div id=\"footer\"&gt; (حقوق النشر تحت)",a:"footer",why:"&lt;div id=\"footer\"&gt; → &lt;footer&gt;."},
   {t:"عمود جانبي فيه \"مقالات ذات صلة\"",a:"aside",why:"الـ aside في رسمة السلايد جنب الـ article."}],
  en:[
   {t:"&lt;div id=\"header\"&gt; (logo and site name on top)",a:"header",why:"&lt;div id=\"header\"&gt; → &lt;header&gt;."},
   {t:"&lt;div id=\"menu\"&gt; (page links)",a:"nav",why:"&lt;div id=\"menu\"&gt; → &lt;nav&gt;."},
   {t:"&lt;div id=\"content\"&gt; (the main content)",a:"section",why:"&lt;div id=\"content\"&gt; → &lt;section&gt;."},
   {t:"&lt;div id=\"post\"&gt; (one blog post)",a:"article",why:"&lt;div id=\"post\"&gt; → &lt;article&gt;."},
   {t:"&lt;div id=\"footer\"&gt; (copyright at the bottom)",a:"footer",why:"&lt;div id=\"footer\"&gt; → &lt;footer&gt;."},
   {t:"A side column with \"related articles\"",a:"aside",why:"aside sits beside the article in the slide's figure."}]},
 fmt:{choices:[{v:"strong",label:"&lt;strong&gt;"},{v:"mark",label:"&lt;mark&gt;"},{v:"del",label:"&lt;del&gt;"},{v:"ins",label:"&lt;ins&gt;"},{v:"sub",label:"&lt;sub&gt;"},{v:"sup",label:"&lt;sup&gt;"}],
  ar:[
   {t:"الـ 2 في H₂O",a:"sub",why:"Subscript text: تحت السطر."},
   {t:"الـ 3 في 10³",a:"sup",why:"Superscript text: فوق السطر."},
   {t:"السعر القديم المشطوب في عرض",a:"del",why:"Deleted text."},
   {t:"السعر الجديد المضاف",a:"ins",why:"Inserted text (بيتعرض underlined)."},
   {t:"\"تحذير: الامتحان يوم السبت\" (نص مهم)",a:"strong",why:"Important text."},
   {t:"تظليل كلمة كأنها بقلم فسفوري",a:"mark",why:"Marked text."}],
  en:[
   {t:"The 2 in H₂O",a:"sub",why:"Subscript text: below the line."},
   {t:"The 3 in 10³",a:"sup",why:"Superscript text: above the line."},
   {t:"The struck-out old price in an offer",a:"del",why:"Deleted text."},
   {t:"The newly added price",a:"ins",why:"Inserted text (shown underlined)."},
   {t:"\"Warning: the exam is on Saturday\" (important text)",a:"strong",why:"Important text."},
   {t:"Highlighting a word like a highlighter pen",a:"mark",why:"Marked text."}]},
 input:{choices:[{v:"text",label:"text"},{v:"radio",label:"radio"},{v:"checkbox",label:"checkbox"},{v:"submit",label:"submit"},{v:"textarea",label:"&lt;textarea&gt;"},{v:"select",label:"&lt;select&gt;"}],
  ar:[
   {t:"اسم الطالب",a:"text",why:"single-line text input field."},
   {t:"السنة الدراسية: أولى أو تانية أو تالتة أو رابعة (واحدة بس)",a:"radio",why:"selecting one of many choices."},
   {t:"اللغات اللي بتعرفها (ممكن ولا واحدة أو أكتر)",a:"checkbox",why:"selecting zero or more of many choices."},
   {t:"زرار \"إرسال الاستمارة\"",a:"submit",why:"for submitting the form."},
   {t:"\"اكتب شكوتك بالتفصيل\" (كذا سطر)",a:"textarea",why:"multi-line text box."},
   {t:"اختيار المحافظة من قائمة منسدلة",a:"select",why:"drop-down list of options."}],
  en:[
   {t:"The student's name",a:"text",why:"A single-line text input field."},
   {t:"Academic year: first, second, third or fourth (one only)",a:"radio",why:"Selecting one of many choices."},
   {t:"Languages you know (none, one or more)",a:"checkbox",why:"Selecting zero or more of many choices."},
   {t:"The \"Send form\" button",a:"submit",why:"For submitting the form."},
   {t:"\"Describe your complaint in detail\" (several lines)",a:"textarea",why:"A multi-line text box."},
   {t:"Choosing your governorate from a drop-down",a:"select",why:"A drop-down list of options."}]},
 bi:{choices:[{v:"B",label:"Block"},{v:"I",label:"Inline"}],
  ar:[
   {t:"&lt;p&gt;",a:"B",why:"commonly used block element."},
   {t:"&lt;span&gt;",a:"I",why:"inline element inside a paragraph."},
   {t:"&lt;div&gt;",a:"B",why:"commonly used block element."},
   {t:"&lt;a&gt;",a:"I",why:"السلايد بيرسمه inline جوه السطر."},
   {t:"&lt;h1&gt;",a:"B",why:"العنوان بياخد سطر لوحده بالعرض كله."},
   {t:"&lt;strong&gt;",a:"I",why:"بيقعد جوه السطر وبعرض الكلمة بس."}],
  en:[
   {t:"&lt;p&gt;",a:"B",why:"A commonly used block element."},
   {t:"&lt;span&gt;",a:"I",why:"An inline element inside a paragraph."},
   {t:"&lt;div&gt;",a:"B",why:"A commonly used block element."},
   {t:"&lt;a&gt;",a:"I",why:"The slide draws it inline within the line."},
   {t:"&lt;h1&gt;",a:"B",why:"A heading takes a full-width line of its own."},
   {t:"&lt;strong&gt;",a:"I",why:"It sits within the line, as wide as the word."}]}
},

final:{
ar:[
 {text:"HTML بتوصف إيه في صفحة الويب؟",opts:["الشكل والألوان","الـ structure (الهيكل)","الـ logic والحسابات","قاعدة البيانات"],correct:1,part:"p1",why:"HTML describes the structure of a Web page. الشكل CSS والـ logic JavaScript."},
 {text:"في VS Code، الـ Integrated Terminal مكانه فين؟",opts:["Left sidebar","Center","Bottom panel","Top bar"],correct:2,part:"p2",why:"Integrated Terminal (bottom panel): a full command-line shell."},
 {text:"ليه لازم تفتح الـ folder كله مش ملف واحد؟",opts:["عشان VS Code يبقى أسرع","لأن Live Server والـ relative links بيعتمدوا عليه","عشان الـ comments تشتغل","مش لازم"],correct:1,part:"p2",why:"TIP: Live Server and relative links depend on it."},
 {text:"الـ root element اللي فيه كل حاجة في الصفحة:",opts:["&lt;head&gt;","&lt;body&gt;","&lt;html&gt;","&lt;!DOCTYPE html&gt;"],correct:2,part:"p3",why:"&lt;html&gt; is the root element that contains everything else on the page."},
 {text:"أنهي سبب لأهمية الـ semantic HTML السلايد بيقول عليه \"still debatable\"؟",opts:["Clean","More accessible","Search engine friendly","Faster loading"],correct:2,part:"p4",why:"Search engine friendly — This is still debatable as search engines rank content and not code."},
 {text:"&lt;div id=\"post\"&gt; في HTML4 بيقابله في HTML5:",opts:["&lt;section&gt;","&lt;article&gt;","&lt;aside&gt;","&lt;main&gt;"],correct:1,part:"p4",why:"&lt;div id=\"post\"&gt; → &lt;article&gt;، و &lt;div id=\"content\"&gt; → &lt;section&gt;."},
 {text:"الـ attributes بتتكتب فين؟",opts:["في الـ end tag","في الـ opening tag","في الـ content","في الـ head بس"],correct:1,part:"p6",why:"Attributes are always specified in the opening tag."},
 {text:"الـ HTML comments:",opts:["بتظهر في الصفحة بخط صغير","non-executable وبيتجاهلها الـ browser","بتتبعت للسيرفر","بتعمل error"],correct:1,part:"p6",why:"non-executable text ... ignored by web browsers."},
 {text:"فين المكان المقترح لـ &lt;meta charset=\"UTF-8\"&gt;؟",opts:["آخر سطر في body","أول سطر جوه head","جوه title","بعد &lt;/html&gt;"],correct:1,part:"p7",why:"TIP: Put &lt;meta charset=\"UTF-8\"&gt; as the first line inside &lt;head&gt;."},
 {text:"الفرق بين &lt;br&gt; و &lt;p&gt;:",opts:["مفيش فرق","&lt;br&gt; بيكسر السطر من غير paragraph جديد ولا margin","&lt;br&gt; بيعمل خط أفقي","&lt;p&gt; empty element"],correct:1,part:"p8",why:"&lt;br&gt; starts a new line without starting a new paragraph — no extra margin."},
 {text:"الـ default بتاع الـ target attribute في الـ links:",opts:["_blank","_self","_new","_top"],correct:1,part:"p9",why:"_self — Default. Opens the document in the same window/tab."},
 {text:"خلايا &lt;th&gt; بتترسم إزاي by default؟",opts:["Italic و left","Bold و centered","Underlined","Red"],correct:1,part:"p11",why:"Table header cells — browsers render them bold and centered by default."},
 {text:"الـ default list style في &lt;ul&gt;:",opts:["circle","square","disc","none"],correct:2,part:"p12",why:"disc — ● Filled circle (default)."},
 {text:"عايز المستخدم يختار لغة واحدة أو أكتر (أو ولا واحدة) من قائمة اختيارات:",opts:["radio","checkbox","submit","text"],correct:1,part:"p13",why:"checkbox: for selecting zero or more of many choices. الـ radio لاختيار واحد بس."},
 {text:"&lt;option hidden&gt;language&lt;/option&gt; جوه select بيعمل إيه؟",opts:["بيخفي الـ select كله","placeholder entry that cannot be chosen","اختيار default بيتبعت","بيمسح باقي الاختيارات"],correct:1,part:"p13",why:"&lt;option hidden&gt; makes a placeholder entry that cannot be chosen."},
 {text:"الـ meta description بيأثر على إيه حسب السلايد؟",opts:["الترتيب في جوجل مباشرة","Click-through rates","سرعة الصفحة","حجم الخط"],correct:1,part:"p16",why:"Doesn't directly affect rankings but influences click-through rates."}],
en:[
 {text:"What does HTML describe in a web page?",opts:["The look and colours","The structure","The logic and calculations","The database"],correct:1,part:"p1",why:"HTML describes the structure of a Web page. Looks are CSS and logic is JavaScript."},
 {text:"In VS Code, where is the Integrated Terminal?",opts:["Left sidebar","Center","Bottom panel","Top bar"],correct:2,part:"p2",why:"Integrated Terminal (bottom panel): a full command-line shell."},
 {text:"Why open the whole folder rather than a single file?",opts:["To make VS Code faster","Because Live Server and relative links depend on it","So comments work","You don't need to"],correct:1,part:"p2",why:"TIP: Live Server and relative links depend on it."},
 {text:"The root element containing everything on the page:",opts:["&lt;head&gt;","&lt;body&gt;","&lt;html&gt;","&lt;!DOCTYPE html&gt;"],correct:2,part:"p3",why:"&lt;html&gt; is the root element that contains everything else on the page."},
 {text:"Which benefit of semantic HTML does the slide call \"still debatable\"?",opts:["Clean","More accessible","Search engine friendly","Faster loading"],correct:2,part:"p4",why:"Search engine friendly — this is still debatable as search engines rank content and not code."},
 {text:"HTML4's &lt;div id=\"post\"&gt; corresponds in HTML5 to:",opts:["&lt;section&gt;","&lt;article&gt;","&lt;aside&gt;","&lt;main&gt;"],correct:1,part:"p4",why:"&lt;div id=\"post\"&gt; → &lt;article&gt;, and &lt;div id=\"content\"&gt; → &lt;section&gt;."},
 {text:"Where are attributes written?",opts:["In the end tag","In the opening tag","In the content","Only in the head"],correct:1,part:"p6",why:"Attributes are always specified in the opening tag."},
 {text:"HTML comments are:",opts:["Shown on the page in small type","Non-executable and ignored by the browser","Sent to the server","An error"],correct:1,part:"p6",why:"Non-executable text … ignored by web browsers."},
 {text:"Where is &lt;meta charset=\"UTF-8\"&gt; recommended to go?",opts:["The last line of body","The first line inside head","Inside title","After &lt;/html&gt;"],correct:1,part:"p7",why:"TIP: put &lt;meta charset=\"UTF-8\"&gt; as the first line inside &lt;head&gt;."},
 {text:"The difference between &lt;br&gt; and &lt;p&gt;:",opts:["None","&lt;br&gt; breaks the line without a new paragraph or margin","&lt;br&gt; draws a horizontal line","&lt;p&gt; is an empty element"],correct:1,part:"p8",why:"&lt;br&gt; starts a new line without starting a new paragraph — no extra margin."},
 {text:"The default value of a link's target attribute:",opts:["_blank","_self","_new","_top"],correct:1,part:"p9",why:"_self — default. Opens the document in the same window/tab."},
 {text:"How are &lt;th&gt; cells drawn by default?",opts:["Italic and left-aligned","Bold and centred","Underlined","Red"],correct:1,part:"p11",why:"Table header cells — browsers render them bold and centered by default."},
 {text:"The default list style of &lt;ul&gt;:",opts:["circle","square","disc","none"],correct:2,part:"p12",why:"disc — ● filled circle (default)."},
 {text:"You want the user to pick one or more languages (or none) from a set of options:",opts:["radio","checkbox","submit","text"],correct:1,part:"p13",why:"checkbox: for selecting zero or more of many choices. radio picks exactly one."},
 {text:"What does &lt;option hidden&gt;language&lt;/option&gt; inside a select do?",opts:["Hides the whole select","A placeholder entry that cannot be chosen","A default choice that gets sent","Deletes the other options"],correct:1,part:"p13",why:"&lt;option hidden&gt; makes a placeholder entry that cannot be chosen."},
 {text:"According to the slide, what does the meta description affect?",opts:["Google ranking directly","Click-through rates","Page speed","Font size"],correct:1,part:"p16",why:"Doesn't directly affect rankings but influences click-through rates."}]
},

keyPoints:{
ar:[
 "HTML = Hyper Text Markup Language: بتوصف structure الصفحة كسلسلة elements. والـ editor بتاع الكورس VS Code.",
 "افتح الـ folder كله، والملف الأول index.html (الاسم الافتراضي للسيرفر). http://127.0.0.1:5500 = Live Server (local server).",
 "&lt;html&gt; root · &lt;head&gt; metadata مش ظاهرة · &lt;body&gt; كل اللي بيظهر · &lt;meta charset=\"UTF-8\"&gt; أول سطر في head.",
 "Semantic: header, nav, section, article, aside, footer بدل div. Clean + accessible + (SEO debatable).",
 "Element = start tag + content + end tag. Empty elements: &lt;br&gt;, &lt;img&gt;, &lt;hr&gt;. Attributes في الـ opening tag: id واحد، class مجموعة، style inline CSS.",
 "&lt;a href target=\"_blank\"&gt; (default _self) · &lt;img src alt width height&gt; · &lt;b&gt; شكل و &lt;strong&gt; معنى.",
 "Tables: tr صف، td خلية، th header (bold, centered). Lists: ol (type 1 A a I i)، ul (disc default)، dl (dt/dd).",
 "Forms: action = فين، name=value بيتبعت، label for = id. radio واحد، checkbox صفر أو أكتر. Block (p, div) مقابل inline (span, a). SEO: title أهم، ثم H1 واحد."],
en:[
 "HTML = Hyper Text Markup Language: it describes a page's structure as a series of elements. The course editor is VS Code.",
 "Open the whole folder; the first file is index.html (the server's default name). http://127.0.0.1:5500 = Live Server (a local server).",
 "&lt;html&gt; root · &lt;head&gt; metadata, not shown · &lt;body&gt; everything visible · &lt;meta charset=\"UTF-8\"&gt; first line in head.",
 "Semantic: header, nav, section, article, aside, footer instead of div. Clean + accessible + (SEO debatable).",
 "Element = start tag + content + end tag. Empty elements: &lt;br&gt;, &lt;img&gt;, &lt;hr&gt;. Attributes go in the opening tag: id one, class a group, style inline CSS.",
 "&lt;a href target=\"_blank\"&gt; (default _self) · &lt;img src alt width height&gt; · &lt;b&gt; is looks, &lt;strong&gt; is meaning.",
 "Tables: tr row, td cell, th header (bold, centred). Lists: ol (type 1 A a I i), ul (disc default), dl (dt/dd).",
 "Forms: action = where, name=value is sent, label for = id. radio one, checkbox zero or more. Block (p, div) vs inline (span, a). SEO: title first, then a single H1."]
},

glossary:[
 ["HTML","Hyper Text Markup Language: بتوصف هيكل الصفحة","Hyper Text Markup Language: describes a page's structure"],
 ["VS Code","الـ code editor المعتمد في الكورس","The course's standard code editor"],
 ["Live Server","extension بيشغّل local server (127.0.0.1:5500)","An extension running a local server (127.0.0.1:5500)"],
 ["index.html","الاسم الافتراضي اللي السيرفر بيدوّر عليه","The default file name a server looks for"],
 ["Root element","&lt;html&gt;: فيه كل حاجة في الصفحة","&lt;html&gt;: contains everything on the page"],
 ["Semantic HTML","tags أساميها بتوصف دورها","Tags whose names describe their role"],
 ["Element","start tag + content + end tag","Start tag + content + end tag"],
 ["Empty element","element من غير content ولا end tag (br, img)","An element with no content or end tag (br, img)"],
 ["Attribute","معلومة زيادة في الـ opening tag: name=\"value\"","Extra information in the opening tag: name=\"value\""],
 ["id / class","element واحد مميز / مجموعة elements","One unique element / a group of elements"],
 ["Comment","&lt;!-- --&gt;: نص الـ browser بيتجاهله","&lt;!-- --&gt;: text the browser ignores"],
 ["charset / UTF-8","جدول الحروف؛ UTF-8 بيدعم كل اللغات","The character table; UTF-8 supports every language"],
 ["&lt;hr&gt; / &lt;br&gt;","خط أفقي / كسر سطر","Horizontal rule / line break"],
 ["href / target","مسار الـ link / يفتح فين (_self، _blank)","The link address / where it opens (_self, _blank)"],
 ["src / alt","مسار الصورة / النص البديل","Image path / alternative text"],
 ["tr / td / th","صف / خلية / خلية header","Row / cell / header cell"],
 ["ol / ul / dl","list مترتبة / مش مترتبة / مصطلحات","Ordered / unordered / description list"],
 ["action","الـ URL اللي الفورم بيتبعتله","The URL the form is sent to"],
 ["name=value","الداتا اللي بتتبعت مع الـ submit","The data sent on submit"],
 ["radio / checkbox","اختيار واحد / صفر أو أكتر","Pick one / zero or more"],
 ["textarea / select","نص متعدد السطور / قائمة منسدلة","Multi-line text / drop-down list"],
 ["Block / Inline","بيبدأ سطر جديد بالعرض كله / جوه السطر بعرض محتواه","Starts a new full-width line / sits in the line at content width"],
 ["Meta description","الوصف اللي بيظهر في نتايج البحث (أقل من 160 حرف)","The description shown in search results (under 160 characters)"]
],

tables:[
 {title:{ar:"Input types",en:"Input types"},head:{ar:["Type","Description"],en:["Type","Description"]},en:[0],
  rows:[["text","Single-line text input field"],["radio","Select one of many choices"],["checkbox","Select zero or more of many choices"],["submit","Submit button"],["button","Clickable button"]]},
 {title:{ar:"HTML4 ← HTML5",en:"HTML4 → HTML5"},head:{ar:["Typical HTML4","Typical HTML5"],en:["Typical HTML4","Typical HTML5"]},en:[0,1],
  rows:[["div id=\"header\"","header"],["div id=\"menu\"","nav"],["div id=\"content\"","section"],["div id=\"post\"","article"],["div id=\"footer\"","footer"]]},
 {title:{ar:"Formatting elements",en:"Formatting elements"},head:{ar:["Tag","Meaning"],en:["Tag","Meaning"]},en:[0],
  rows:[["b","Bold text"],["strong","Important text"],["i","Italic text"],["mark","Marked text"],["small","Smaller text"],["del","Deleted text"],["ins","Inserted text"],["sub","Subscript text"],["sup","Superscript text"]]}
]
};
