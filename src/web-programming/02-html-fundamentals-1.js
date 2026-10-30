/* Web & Network Programming (CSC3101) · Week 2 · HTML Fundamentals I: structure, text, lists, links, images
   Source: "Lecture 2/CSC3101_Week02_Lecture_.pdf" + "Lecture 2/Week02_Worksheet.pdf" (Google Drive folder). */

const FIG_PIPE=(cap)=>`<figure class="fig"><svg viewBox="0 0 420 92" width="100%" style="max-width:460px" role="img" aria-label="Parse, Apply CSS, Layout, Paint">
 <defs><marker id="pa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>
 <g font-family="inherit" fill="currentColor" stroke="currentColor">
  <rect x="4" y="10" width="88" height="56" rx="8" fill="var(--accent-soft)"/><text x="48" y="34" text-anchor="middle" stroke="none" font-size="13" font-weight="700">1 Parse</text><text x="48" y="52" text-anchor="middle" stroke="none" font-size="10.5">builds DOM tree</text>
  <rect x="112" y="10" width="88" height="56" rx="8" fill="var(--surface-2)"/><text x="156" y="34" text-anchor="middle" stroke="none" font-size="13" font-weight="700">2 Apply CSS</text><text x="156" y="52" text-anchor="middle" stroke="none" font-size="10.5">rules → elements</text>
  <rect x="220" y="10" width="88" height="56" rx="8" fill="var(--accent-soft)"/><text x="264" y="34" text-anchor="middle" stroke="none" font-size="13" font-weight="700">3 Layout</text><text x="264" y="52" text-anchor="middle" stroke="none" font-size="10.5">size &amp; position</text>
  <rect x="328" y="10" width="88" height="56" rx="8" fill="var(--surface-2)"/><text x="372" y="34" text-anchor="middle" stroke="none" font-size="13" font-weight="700">4 Paint</text><text x="372" y="52" text-anchor="middle" stroke="none" font-size="10.5">pixels on screen</text>
  <line x1="92" y1="38" x2="110" y2="38" marker-end="url(#pa)"/><line x1="200" y1="38" x2="218" y2="38" marker-end="url(#pa)"/><line x1="308" y1="38" x2="326" y2="38" marker-end="url(#pa)"/>
  <text x="210" y="86" text-anchor="middle" stroke="none" font-size="11">The whole pipeline runs in milliseconds.</text>
 </g></svg><figcaption>${cap}</figcaption></figure>`;

const FIG_SEM=(cap)=>`<figure class="fig"><svg viewBox="0 0 320 210" width="100%" style="max-width:340px" role="img" aria-label="header, nav, main with section and article, aside, footer">
 <g font-family="inherit" font-size="11.5" fill="currentColor" text-anchor="middle">
  <rect x="8" y="6" width="304" height="28" rx="5" fill="var(--surface-2)" stroke="currentColor"/><text x="160" y="24">&lt;header&gt; logo &amp; site title</text>
  <rect x="8" y="40" width="304" height="24" rx="5" fill="var(--accent-soft)" stroke="currentColor"/><text x="160" y="56">&lt;nav&gt; links</text>
  <rect x="8" y="70" width="216" height="100" rx="5" fill="none" stroke="currentColor"/><text x="34" y="84">&lt;main&gt;</text>
  <rect x="18" y="90" width="196" height="34" rx="5" fill="var(--accent-soft)" stroke="currentColor"/><text x="116" y="111">&lt;section&gt;</text>
  <rect x="18" y="130" width="196" height="34" rx="5" fill="var(--accent-soft)" stroke="currentColor"/><text x="116" y="151">&lt;article&gt;</text>
  <rect x="232" y="70" width="80" height="100" rx="5" fill="var(--surface-2)" stroke="currentColor"/><text x="272" y="118">&lt;aside&gt;</text><text x="272" y="134">related</text>
  <rect x="8" y="176" width="304" height="28" rx="5" fill="var(--surface-2)" stroke="currentColor"/><text x="160" y="194">&lt;footer&gt; copyright, contact</text>
 </g></svg><figcaption>${cap}</figcaption></figure>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الـ HTML إيه (recap + جديد)",
 idea:"HTML بتوصف الـ structure والـ meaning بتاع المحتوى، مش شكله. Markup = تلف المحتوى في tags بتقول هو إيه (heading، paragraph، list، link). ومفيهاش variables ولا loops ولا logic، فهي مش لغة برمجة.",
 body:`<h3>Week 2 at a glance</h3>
 <ul><li><strong>Engineering principle</strong>: اختار الـ tags بالمعنى الأول: heading، section، article، nav، footer. استخدم <code>div</code> بس لما مفيش حاجة تانية مناسبة.</li>
 <li><strong>Accessibility link</strong>: الـ screen readers بتعتمد على الـ structure والـ labels. العناوين الكويسة بتدّي outline تتنقل فيه.</li>
 <li><strong>You will build</strong>: صفحة HTML valid فيها sections واضحة، و alt text له معنى، و no validator errors.</li>
 <li><strong>Watch out</strong>: Heading levels chosen for size instead of hierarchy؛ missing or generic alt text.</li>
 <li><strong>By the end of the week</strong>: Write pages that communicate meaning before appearance.</li></ul>
 <h3>What Is HTML?</h3>
 <ul><li>HTML (HyperText Markup Language) describes the <strong>structure and meaning</strong> of content on a web page — <strong>not its visual appearance</strong>.</li>
 <li>'Markup' means wrapping content in tags that describe what it is: a heading, a paragraph, a list, a link.</li>
 <li>HTML is <strong>not a programming language</strong> — it has no variables, loops, or logic; it is a markup/structuring language.</li>
 <li>Every page you've ever visited is, at its core, an HTML document interpreted by a browser.</li></ul>
 <p>السلايد بيحط نص عادي (My Trip / Things to pack / passport, charger / Read more) وتحته نفس النص بالـ tags:</p>
 <pre><code>&lt;h1&gt;My Trip&lt;/h1&gt;
&lt;h2&gt;Things to pack&lt;/h2&gt;
&lt;ul&gt;
  &lt;li&gt;passport&lt;/li&gt;
  &lt;li&gt;charger&lt;/li&gt;
&lt;/ul&gt;
&lt;a href="trip.html"&gt;Read more&lt;/a&gt;</code></pre>
 <div class="box idea">Markup adds <strong>meaning</strong> (heading, list, link) — not appearance.</div>`,
 example:"زي ورقة الامتحان: \"السؤال الأول\" عنوان، و\"أ، ب، ج\" اختيارات، و\"ملحوظة\" تنبيه. المراقب بيعرف كل حتة دورها من مكانها ونوعها، مش من حجم الخط. ده اللي HTML بيعمله للـ browser.",
 mistake:"افتكار إن HTML هي اللي بتحدد إن العنوان كبير وأزرق. HTML بتقول \"ده heading\" بس (المعنى). الحجم واللون شغل CSS (Week 4). وده سؤال Worksheet: HTML describes structure and meaning, not visual appearance.",
 linkback:"Lab 1 (جزء 1) قال HTML describes the structure. هنا الإضافة: structure <strong>and meaning</strong>، ومش appearance.",
 q:{text:"أنهي جملة عن HTML صح؟",opts:["HTML لغة برمجة فيها variables و loops","HTML بتوصف الـ structure والـ meaning مش الشكل","HTML و CSS نفس التكنولوجيا","HTML مينفعش تتعدّل غير من الـ browser"],correct:1,why:"HTML describes the structure and meaning of content — not its visual appearance. ومفيهاش variables ولا loops."}},

{id:"p2",title:"الـ browser بيحوّل HTML لصفحة إزاي",
 idea:"4 خطوات بالترتيب: Parse (يقرا الـ HTML من فوق لتحت ويبني DOM tree) ← Apply CSS ← Layout (يحسب المقاسات والأماكن) ← Paint (يرسم البكسلات). وكل ده في ملّي ثواني.",
 body:`<ul><li>The browser reads your HTML file from <strong>top to bottom</strong> (parsing).</li>
 <li>It builds an in-memory tree representation of the page called the <strong>DOM</strong> (Document Object Model).</li>
 <li>It combines the DOM with CSS rules to compute the visual layout of every element.</li>
 <li>Finally, it <strong>paints</strong> pixels to the screen — this whole pipeline runs in milliseconds for most pages.</li>
 <li>هنتعامل مع الـ DOM مباشرة بـ JavaScript من Week 7؛ النهارده بنركز على كتابة HTML كويس.</li></ul>
 ${FIG_PIPE("رسمة السلايد: 4 مربعات بأسهم: Parse HTML (builds the DOM tree) ← Apply CSS (matches rules to elements) ← Layout (computes size &amp; position) ← Paint (draws pixels on screen). Today we write step 1 well.")}
 <h3>رتّب الـ pipeline</h3>
 <div class="drill" data-drill="pipe"></div>`,
 example:"زي بناء بيت من رسم هندسي: تقرا الرسم وتعرف الأوض وعلاقتها ببعض (Parse/DOM)، تقرر لون ودهان كل أوضة (CSS)، تحدد مقاس ومكان كل حيطة (Layout)، وبعدين الدهّان يدهن فعلاً (Paint).",
 mistake:"افتكار إن الـ CSS بيتطبق قبل ما الـ DOM يتبني، أو إن الرسم بيحصل قبل الـ parsing. الترتيب: DOM من HTML الأول، بعدين CSS، بعدين paint. (ده بالظبط سؤال 10 في الـ Worksheet.)",
 linkback:"ده تفصيل خطوة \"the browser renders the page\" (⑤) من Anatomy of a Web Request في Week 1.",
 q:{text:"إيه الترتيب الصح لـ rendering pipeline؟",opts:["CSS ← DOM ← Paint","Parse HTML (DOM) ← Apply CSS ← Layout ← Paint","Paint ← Parse ← CSS","JavaScript ← HTML ← Paint"],correct:1,why:"The DOM is parsed from HTML first, then CSS is applied, then layout, then the page is painted."}},

{id:"p3",title:"تشريح الـ Element والـ Void Elements",
 idea:"أغلب الـ elements: opening tag + content + closing tag. الـ attributes بتتكتب في الـ opening tag كـ name=\"value\" والـ value دايماً بين quotes. الـ void elements (br، hr، img، meta، input) ملهاش closing tag ولا content. والـ tags مش case-sensitive بس الـ convention lowercase.",
 body:`<ul><li>Most elements have an <strong>opening tag</strong>, <strong>content</strong>, and a <strong>closing tag</strong>: <code>&lt;p&gt;Content here&lt;/p&gt;</code>.</li>
 <li>Tags can carry <strong>attributes</strong> — extra information written inside the opening tag, as <code>name="value"</code> pairs.</li>
 <li>Some elements are <strong>void/self-closing</strong> and never wrap content, such as <code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;img&gt;</code>, and <code>&lt;meta&gt;</code>.</li>
 <li>HTML is <strong>not case-sensitive</strong> for tag names, but the universal convention is <strong>lowercase</strong>.</li></ul>
 <pre><code>&lt;p class="intro"&gt;
  Hello, web!
&lt;/p&gt;</code></pre>
 <table><tr><th>Part</th><th>In the example</th><th>Meaning</th></tr>
 <tr><td>opening tag</td><td><code>&lt;p</code> … <code>&gt;</code></td><td>starts the element</td></tr>
 <tr><td>attribute name</td><td><code>class</code></td><td>extra information</td></tr>
 <tr><td>attribute value</td><td><code>"intro"</code></td><td>always in quotes</td></tr>
 <tr><td>content</td><td>Hello, web!</td><td>what the user sees</td></tr>
 <tr><td>closing tag</td><td><code>&lt;/p&gt;</code></td><td>ends the element</td></tr></table>
 <h3>Common Void (Self-Closing) Elements</h3>
 <table><tr><th>Element</th><th>Purpose</th></tr>
 <tr><td><code>&lt;br&gt;</code></td><td>Line break within text</td></tr>
 <tr><td><code>&lt;hr&gt;</code></td><td>Thematic break / horizontal rule</td></tr>
 <tr><td><code>&lt;img&gt;</code></td><td>Embeds an image (<code>src</code> (Source), <code>alt</code> (Alternative Text) required)</td></tr>
 <tr><td><code>&lt;meta&gt;</code></td><td>Page metadata: <strong>charset</strong> defines the text character encoding · <strong>description</strong> summarizes the page for search engine results · <strong>viewport</strong> controls responsive scaling on mobile screens.</td></tr>
 <tr><td><code>&lt;input&gt;</code></td><td>A form control (studied in Week 3)</td></tr></table>
 <div class="box idea">Void elements never have a closing tag or wrapped content.</div>
 <h3>Void ولا لأ؟</h3>
 <div class="drill" data-drill="void"></div>`,
 example:"الـ element العادي زي علبة ليها غطا وقاع وجواها حاجة. الـ void element زي ختم: بتحطه مرة واحدة وخلاص، مفيش حاجة جواه تقفل عليها. &lt;img&gt; مش بيلف حاجة؛ هو نفسه الصورة.",
 mistake:"افتكار إن &lt;IMG&gt; بالكابيتال غلط ومش هيشتغل. HTML is not case-sensitive for tag names، فهيشتغل، بس الـ convention lowercase. والغلط الحقيقي هو إنك تكتب &lt;/img&gt; أو &lt;/br&gt;.",
 linkback:"نفس تعريف Lab 1 (جزء 5 و 6)، والجديد: الـ attribute value always in quotes، وقايمة الـ void elements كاملة مع meta و input، والـ viewport.",
 q:{text:"أنهي واحد من دول void element؟",opts:["&lt;p&gt;","&lt;meta&gt;","&lt;ul&gt;","&lt;a&gt;"],correct:1,why:"Void elements: &lt;br&gt;, &lt;hr&gt;, &lt;img&gt;, &lt;meta&gt;, &lt;input&gt;. الباقي بيلفوا content."}},

{id:"p4",title:"Semantic Structural Elements: div soup مقابل semantic",
 idea:"HTML5 جاب elements بتوصف دور الـ section (header، nav، main، section، article، aside، footer). فايدتها: accessibility و SEO و readability. والـ screen reader يقدر ينط لـ nav أو main على طول. Rule of thumb: semantic الأول، و div بس لما مفيش حاجة أدق.",
 body:`<ul><li>HTML5 introduced elements that describe the <strong>ROLE</strong> of a section, not just a generic box.</li>
 <li>Using semantic tags instead of generic <code>&lt;div&gt;</code>s everywhere improves <strong>accessibility</strong> (screen readers), <strong>Search Engine Optimization (SEO)</strong>, and code <strong>readability</strong> for other developers.</li>
 <li>We'll use these throughout the term instead of defaulting to <code>&lt;div&gt;</code> for every container.</li>
 <li><code>&lt;div&gt;</code> and <code>&lt;span&gt;</code> still exist for cases with no semantic meaning — we'll cover them in Week 3.</li></ul>
 ${FIG_SEM("رسمة السلايد: header فوق، و nav تحته، و main جواه section و article، وجنبه aside (related)، و footer (copyright, contact) تحت. Each tag names the <strong>role</strong> of a region — not how it looks.")}
 <h3>Semantic HTML in Practice</h3>
 <pre><code>&lt;!-- Before: meaningless "div soup" --&gt;
&lt;div class="header"&gt;...&lt;/div&gt;
&lt;div class="nav"&gt;...&lt;/div&gt;
&lt;div class="main"&gt;...&lt;/div&gt;

&lt;!-- After: semantic elements --&gt;
&lt;header&gt;...&lt;/header&gt;
&lt;nav&gt;...&lt;/nav&gt;
&lt;main&gt;
  &lt;article&gt;...&lt;/article&gt;
&lt;/main&gt;
&lt;footer&gt;...&lt;/footer&gt;</code></pre>
 <ul><li>A <code>&lt;div&gt;</code> tells the browser and screen readers <strong>nothing</strong> about what it contains — semantic tags describe their purpose.</li>
 <li>Screen reader users can <strong>jump straight to</strong> <code>&lt;nav&gt;</code> or <code>&lt;main&gt;</code>, skipping repeated content — impossible with generic divs.</li>
 <li>Search engines weigh content inside <code>&lt;article&gt;</code> and <code>&lt;main&gt;</code> more heavily, which can meaningfully improve SEO.</li>
 <li><strong>Rule of thumb</strong>: reach for a semantic element first, and only fall back to <code>&lt;div&gt;</code> when nothing more specific fits.</li></ul>
 <h3>أنهي semantic element؟</h3>
 <div class="drill" data-drill="sem"></div>`,
 example:"تخيّل كفيف بيستخدم موقع الكلية بقارئ شاشة. لو كله div، لازم يسمع اللوجو والقايمة كل مرة قبل المحتوى. لو فيه &lt;main&gt;، بيدوس اختصار ويروح للمحتوى على طول، زي ما انت بتبص على نص الصفحة على طول.",
 mistake:"افتكار إن &lt;div&gt; اتلغى في HTML5. لسه موجود للحاجات اللي ملهاش معنى semantic (Week 3). القاعدة مش \"ممنوع div\"، القاعدة \"semantic الأول، و div لو مفيش أدق\".",
 linkback:"Lab 1 (جزء 4) قال إن الـ SEO ميزة \"still debatable\". السلايد هنا أقوى: search engines weigh content inside article and main more heavily. وفيه element جديد: &lt;main&gt;.",
 q:{text:"ليه &lt;nav&gt; أحسن من &lt;div class=\"nav\"&gt; لمستخدم screen reader؟",opts:["لأنه بيظهر بلون مختلف","لأن المستخدم يقدر ينط له على طول ويتخطى المحتوى المتكرر","لأنه بيحمّل أسرع","مفيش فرق"],correct:1,why:"Screen reader users can jump straight to &lt;nav&gt; or &lt;main&gt; — impossible with generic divs."}},

{id:"p5",title:"العناوين: من &lt;h1&gt; لـ &lt;h6&gt;",
 idea:"6 مستويات، h1 الأهم و h6 الأقل. h1 واحد بس في الصفحة يوصف موضوعها. اختار المستوى حسب مكانه في الـ outline مش حسب حجم الخط (ده شغل CSS)، ومتنطّش مستويات (h1 لـ h4 على طول).",
 body:`<ul><li>HTML provides six levels of section headings, <code>&lt;h1&gt;</code> (most important) to <code>&lt;h6&gt;</code> (least important).</li>
 <li>Use <strong>exactly one</strong> <code>&lt;h1&gt;</code> per page — it should describe the page's main topic, much like a document title.</li>
 <li><strong>Never choose a heading level for its font size</strong> — that's CSS's job (Week 4). Choose it for its place in the document's outline.</li>
 <li><strong>Skipping levels</strong> (e.g., <code>&lt;h1&gt;</code> straight to <code>&lt;h4&gt;</code>) hurts accessibility and SEO — keep the hierarchy logical.</li></ul>
 <pre><code>&lt;h1&gt;Page Title&lt;/h1&gt;
&lt;h2&gt;Major Section&lt;/h2&gt;
&lt;h3&gt;Subsection&lt;/h3&gt;
&lt;h4&gt;Minor heading&lt;/h4&gt;</code></pre>
 <h3>الترتيب ده سليم؟</h3>
 <div class="drill" data-drill="head"></div>`,
 example:"العناوين زي فهرس كتاب: الباب (h1)، الفصل (h2)، الجزء (h3). مينفعش يبقى فيه \"الجزء 1.1.1\" من غير \"الفصل 1\"، ومينفعش الكتاب يبقى ليه عنوانين رئيسيين على الغلاف.",
 mistake:"إنك تستخدم &lt;h4&gt; عشان \"عايز الكلام أصغر شوية\". ده بالظبط الـ Watch out: Heading levels chosen for size instead of hierarchy. الحجم يتظبط بـ CSS، والمستوى بيقول مكان العنوان في الـ outline.",
 linkback:"Lab 1 (جزء 16) قال Only ONE H1 per page من ناحية SEO؛ هنا السبب كمان accessibility: العناوين outline للـ screen reader.",
 q:{text:"صفحة فيها &lt;h1&gt; وبعده على طول &lt;h4&gt;. المشكلة:",opts:["مفيش مشكلة","Skipping levels hurts accessibility and SEO","&lt;h4&gt; مش موجود في HTML5","لازم يبقى فيه 2 h1"],correct:1,why:"Skipping levels (e.g., &lt;h1&gt; straight to &lt;h4&gt;) hurts accessibility and SEO."}},

{id:"p6",title:"Paragraphs و &lt;br&gt; و &lt;hr&gt;، والمسافات",
 idea:"&lt;p&gt; فقرة بمسافة قبلها وبعدها. &lt;br&gt; كسر سطر جوه نفس الفقرة (sparingly). &lt;hr&gt; thematic break: شكلاً خط، ومعنىً تغيير موضوع. والـ browser بيدمج المسافات وسطور الكود الزيادة: المسافات بتيجي من الـ tags والـ CSS.",
 body:`<ul><li><code>&lt;p&gt;</code> defines a paragraph — browsers automatically add space before and after it.</li>
 <li><code>&lt;br&gt;</code> forces a single line break within a paragraph, without starting a new paragraph (use <strong>sparingly</strong>).</li>
 <li><code>&lt;hr&gt;</code> inserts a <strong>thematic break</strong> — visually a horizontal line, semantically a topic shift.</li>
 <li>HTML <strong>collapses extra whitespace</strong> and line breaks in your source code — spacing in the browser comes from tags and CSS, not from how you format your source file.</li></ul>
 <pre><code>&lt;p&gt;
  First line of text.&lt;br&gt;
  Second line, same paragraph.
&lt;/p&gt;
&lt;hr&gt;
&lt;p&gt;A new topic starts here.&lt;/p&gt;</code></pre>`,
 example:"لو كتبت في الكود \"أهلاً          بيك\" بعشر مسافات، الـ browser هيعرضها \"أهلاً بيك\" بمسافة واحدة. زي إنك تملي جواب لحد في التليفون: مهما سكتت بين الكلمتين، هو بيكتبهم بمسافة عادية.",
 mistake:"إنك تضغط Enter كتير في الكود عشان تعمل مسافات بين السطور. HTML collapses extra whitespace and line breaks: مش هيظهر. المسافة تيجي من &lt;p&gt; أو CSS (و &lt;br&gt; sparingly).",
 linkback:"&lt;hr&gt; و &lt;br&gt; من Lab 1 (جزء 8). الجديد إن &lt;hr&gt; ليه معنى: semantically a topic shift.",
 q:{text:"كتبت 5 سطور فاضية بين فقرتين في الكود. هيظهروا في الصفحة؟",opts:["أيوه، 5 سطور فاضية","لأ، HTML بيدمج الـ whitespace الزيادة","هيظهروا كـ &lt;hr&gt;","هيعملوا error"],correct:1,why:"HTML collapses extra whitespace and line breaks in your source code."}},

{id:"p7",title:"Inline Text Semantics",
 idea:"&lt;strong&gt; = أهمية قوية (bold by default)، &lt;em&gt; = تأكيد في النطق (italic by default)، &lt;mark&gt; = تظليل كأنه قلم فسفوري، و &lt;small&gt; للطبع الصغير، و &lt;sub&gt; و &lt;sup&gt; للـ subscript والـ superscript. استخدمهم للمعنى مش للشكل.",
 body:`<ul><li><code>&lt;strong&gt;</code> marks text of <strong>strong importance</strong> (rendered bold by default) — use for meaning, not just looks.</li>
 <li><code>&lt;em&gt;</code> marks <strong>stressed emphasis</strong> (rendered italic by default).</li>
 <li><code>&lt;mark&gt;</code> highlights text as relevant in the current context, like a highlighter pen.</li>
 <li><code>&lt;small&gt;</code>, <code>&lt;sub&gt;</code>, and <code>&lt;sup&gt;</code> handle fine print, subscript, and superscript respectively (e.g., H<sub>2</sub>O, x<sup>2</sup>).</li></ul>
 <pre><code>&lt;p&gt;
  This is &lt;strong&gt;very important&lt;/strong&gt;,
  this is &lt;em&gt;emphasized&lt;/em&gt;, and
  water is H&lt;sub&gt;2&lt;/sub&gt;O.
&lt;/p&gt;</code></pre>`,
 example:"\"أنا <em>قلت</em> إن الامتحان السبت\" (تأكيد في نبرة الصوت: em). \"<strong>ممنوع دخول الموبايل اللجنة</strong>\" (حاجة مهمة: strong). وشروط العرض الصغيرة تحت الإعلان: small.",
 mistake:"افتكار إن &lt;em&gt; و &lt;i&gt; نفس الحاجة لإن الاتنين italic. &lt;em&gt; ليه معنى (stressed emphasis)، زي ما &lt;strong&gt; ليه معنى (importance) مقابل &lt;b&gt;. الشكل default بس.",
 linkback:"Lab 1 (جزء 10) عرض formatting elements كشكل. هنا المحاضرة بتشدّد: use for meaning, not just looks، نفس مبدأ الـ semantic في جزء 4.",
 q:{text:"عايز تأكد على كلمة كأنك بتشدد عليها في الكلام. الـ tag المناسب:",opts:["&lt;strong&gt;","&lt;em&gt;","&lt;mark&gt;","&lt;small&gt;"],correct:1,why:"&lt;em&gt; marks stressed emphasis. &lt;strong&gt; = strong importance، و &lt;mark&gt; = relevant/highlighted."}},

{id:"p8",title:"Block-Level و Inline",
 idea:"Block: بيبدأ سطر جديد وبياخد العرض كله (p، h1–h6، div، ul، section). Inline: ماشي جوه النص وبعرض محتواه بس (strong، em، a، span، img).",
 body:`<table><tr><th>Block-Level</th><th>Inline</th></tr>
 <tr><td>Starts on a new line</td><td>Flows within the surrounding text</td></tr>
 <tr><td>Takes up the full available width by default</td><td>Only as wide as its content</td></tr>
 <tr><td>Examples: <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>-<code>&lt;h6&gt;</code>, <code>&lt;div&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;section&gt;</code></td><td>Examples: <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;span&gt;</code>, <code>&lt;img&gt;</code></td></tr></table>
 <h3>Block ولا Inline؟</h3>
 <div class="drill" data-drill="bi"></div>`,
 example:"الـ block زي فقرة في الجورنال: كل واحدة في سطر جديد وبعرض العمود. الـ inline زي كلمة مكتوبة bold جوه الفقرة: بتفضل في مكانها في السطر.",
 mistake:"افتكار إن &lt;img&gt; block عشان الصور عادةً بتبان لوحدها. السلايد حاططها في الـ Inline: بتمشي جوه السطر زي كلمة كبيرة.",
 linkback:"نفس تقسيمة Lab 1 (جزء 14)، والجديد أمثلة أكتر: h1–h6 و ul و section block، و em و img inline.",
 q:{text:"أنهي واحد block-level حسب السلايد؟",opts:["&lt;em&gt;","&lt;img&gt;","&lt;section&gt;","&lt;a&gt;"],correct:2,why:"Block examples: &lt;p&gt;, &lt;h1&gt;-&lt;h6&gt;, &lt;div&gt;, &lt;ul&gt;, &lt;section&gt;."}},

{id:"p9",title:"HTML Entities (الرموز الخاصة)",
 idea:"لو عايز تعرض رمز HTML بيفهمه كـ markup (زي < أو &)، لازم تكتبه كـ entity: &amp;lt; و &amp;gt; و &amp;amp;. وفيه &amp;nbsp; لمسافة مش بتتقسم، و &amp;copy; لعلامة ©.",
 body:`<table><tr><th>You Want</th><th>Entity Code</th><th>Renders As</th></tr>
 <tr><td>Literal less-than sign</td><td><code>&amp;lt;</code></td><td>&lt;</td></tr>
 <tr><td>Literal greater-than sign</td><td><code>&amp;gt;</code></td><td>&gt;</td></tr>
 <tr><td>Ampersand</td><td><code>&amp;amp;</code></td><td>&amp;</td></tr>
 <tr><td>Non-breaking space</td><td><code>&amp;nbsp;</code></td><td>(a space that won't wrap)</td></tr>
 <tr><td>Copyright symbol</td><td><code>&amp;copy;</code></td><td>&copy;</td></tr></table>
 <div class="box idea">Entities are required whenever you need a character HTML would otherwise interpret as markup syntax.</div>
 <h3>اختار الـ entity</h3>
 <div class="drill" data-drill="ent"></div>`,
 example:"لو بتكتب درس عن HTML وعايز تعرض &lt;p&gt; كنص، لو كتبتها عادي الـ browser هيفتكرها paragraph فعلاً ويختفي الكلام. لازم تكتب &amp;lt;p&amp;gt;. (الصفحة اللي انت بتقراها دي نفسها مليانة entities عشان كده.)",
 mistake:"الخلط بين &amp;lt; و &amp;gt;: lt = less than (&lt;) و gt = greater than (&gt;). وكمان افتكار إن &amp;nbsp; مسافة عادية: هي مسافة <strong>مش بتتقسم</strong> عند آخر السطر.",
 linkback:"الـ entities بتحل مشكلة إن HTML بيقرا &lt; كبداية tag (من تشريح الـ element في جزء 3).",
 q:{text:"عايز تعرض علامة &lt; كنص في الصفحة. تكتب:",opts:["&amp;lt;","&amp;amp;","&amp;gt;","&amp;copy;"],correct:0,why:"Literal less-than sign: &amp;lt;. (&amp;gt; هو &gt;، و &amp;amp; هو &amp;.)"}},

{id:"p10",title:"الـ Lists: ul و ol و nesting",
 idea:"&lt;ul&gt; للعناصر اللي ترتيبها ملوش معنى، &lt;ol&gt; لما الترتيب مهم (خطوات، ترتيب). كل عنصر في &lt;li&gt;. و &lt;ol&gt; ليه start (يبدأ من رقم تاني) و type (1, A, a, I, i). والـ nested list بتتحط جوه &lt;li&gt; مش بين العناصر، و 2–3 مستويات بالكتير.",
 body:`<h3>Unordered Lists</h3>
 <ul><li><code>&lt;ul&gt;</code> creates a bulleted list; each item is wrapped in <code>&lt;li&gt;</code> (list item).</li>
 <li>Use an unordered list whenever the sequence of items doesn't matter — the order carries no meaning.</li>
 <li>Lists can be nested: an <code>&lt;li&gt;</code> can contain its own <code>&lt;ul&gt;</code> to represent sub-items.</li>
 <li>By default, browsers render bullet points, but the exact bullet style is controlled by CSS (Week 4).</li></ul>
 <pre><code>&lt;ul&gt;
  &lt;li&gt;HTML&lt;/li&gt;
  &lt;li&gt;CSS&lt;/li&gt;
  &lt;li&gt;JavaScript&lt;/li&gt;
&lt;/ul&gt;</code></pre>
 <h3>Ordered Lists</h3>
 <ul><li><code>&lt;ol&gt;</code> creates a numbered list; items are still wrapped in <code>&lt;li&gt;</code>.</li>
 <li>Use an ordered list when <strong>sequence matters</strong> — steps in a process, rankings, instructions.</li>
 <li>The <code>start</code> attribute lets you begin counting from a number other than 1.</li>
 <li>The <code>type</code> attribute can switch numbering style: '1', 'A', 'a', 'I', or 'i'.</li></ul>
 <pre><code>&lt;ol start="3" type="A"&gt;
  &lt;li&gt;Step three&lt;/li&gt;
  &lt;li&gt;Step four&lt;/li&gt;
  &lt;li&gt;Step five&lt;/li&gt;
&lt;/ol&gt;</code></pre>
 <p>(شرح إضافي) <code>start="3"</code> مع <code>type="A"</code> بيبدأ من الحرف التالت، فالعناصر بتطلع C و D و E.</p>
 <h3>Nesting Lists</h3>
 <ul><li>A list item can contain an entire nested list, letting you represent <strong>hierarchical information</strong> like a table of contents or an outline.</li>
 <li>Indentation in your source code is for human readability only — it has <strong>no effect on rendering</strong>.</li>
 <li>Keep nesting to <strong>2-3 levels maximum</strong>; deeply nested lists usually signal the content should be restructured (perhaps as a table, Week 3).</li>
 <li>We'll build a real nested navigation menu using this pattern in the Week 2 lab.</li></ul>
 <pre><code>&lt;ul&gt;
  &lt;li&gt;Item 1&lt;/li&gt;
  &lt;li&gt;Item 2
    &lt;ul&gt;
      &lt;li&gt;Sub-item A&lt;/li&gt;
      &lt;li&gt;Sub-item B&lt;/li&gt;
    &lt;/ul&gt;
  &lt;/li&gt;
&lt;/ul&gt;</code></pre>
 <div class="box idea">The nested <code>&lt;ul&gt;</code> lives <strong>inside an <code>&lt;li&gt;</code></strong>, never between items.</div>`,
 example:"خطوات تسطيب VS Code = &lt;ol&gt; (لازم بالترتيب). المواد اللي عليك الترم ده = &lt;ul&gt;. ومحتوى كل مادة جوه اسمها = nested list.",
 mistake:"إنك تحط الـ &lt;ul&gt; الداخلية بين &lt;/li&gt; و &lt;li&gt; اللي بعدها. الصح جوه الـ &lt;li&gt; نفسها قبل ما تقفلها. وكمان افتكار إن الـ indentation بيعمل الـ nesting: indentation has no effect on rendering.",
 linkback:"Lab 1 (جزء 12) عرض الأنواع الأربعة؛ هنا الإضافة start attribute، وقواعد الـ nesting.",
 q:{text:"خطوات تسطيب برنامج لازم تتعمل بالترتيب. تستخدم:",opts:["&lt;ul&gt;","&lt;ol&gt;","&lt;dl&gt;","&lt;nav&gt;"],correct:1,why:"Use an ordered list when sequence matters — steps in a process."}},

{id:"p11",title:"الـ Anchor Tag، و Absolute مقابل Relative",
 idea:"&lt;a href&gt; أهم element في الويب. الـ href ممكن يبقى صفحة تانية، أو section في نفس الصفحة، أو إيميل (mailto:)، أو تليفون. Absolute URL فيه العنوان كامل (https://...) وبيشتغل من أي حتة. Relative زي about.html بيشتغل جوه مشروعك بس، وبيفضل شغال لو نقلت الموقع كله.",
 body:`<ul><li><code>&lt;a href="..."&gt;link text&lt;/a&gt;</code> creates a hyperlink — the <strong>single most important element on the Web</strong>, giving hypertext its name.</li>
 <li>The <code>href</code> attribute specifies the destination: another page, a section of the current page, an email address, or a phone number.</li>
 <li>A <strong>relative URL</strong> points to a location within your own site (<code>about.html</code>); an <strong>absolute URL</strong> includes the full address (<code>https://example.com</code>).</li>
 <li>Links can wrap any inline or block content, not just text — including images.</li></ul>
 <pre><code>&lt;a href="about.html"&gt;About&lt;/a&gt;
&lt;a href="https://developer.mozilla.org"&gt;MDN&lt;/a&gt;
&lt;a href="mailto:me@example.com"&gt;Email me&lt;/a&gt;</code></pre>
 <h3>Absolute vs. Relative URLs</h3>
 <table><tr><th>Absolute URL</th><th>Relative URL</th></tr>
 <tr><td>Full address including protocol and domain</td><td>Path relative to the current file's location</td></tr>
 <tr><td>Works from anywhere, including other sites</td><td>Only works within your own project structure</td></tr>
 <tr><td>Breaks if you rename your domain</td><td>Keeps working if you move/rename the whole site</td></tr>
 <tr><td>Example: <code>https://example.com/about.html</code></td><td>Example: <code>about.html</code> or <code>../images/logo.png</code></td></tr></table>
 <p>(شرح إضافي) <code>../</code> معناها "اطلع folder لفوق"، فـ <code>../images/logo.png</code> = اطلع من الـ folder الحالي، ادخل images، هات logo.png.</p>
 <h3>Absolute ولا Relative؟</h3>
 <div class="drill" data-drill="url"></div>`,
 example:"Absolute زي العنوان الكامل \"مصر، القاهرة، المعادي، شارع 9، رقم 12\": أي حد في أي حتة يوصل. Relative زي \"الشقة اللي قدامي\": بتشتغل طول ما انت في نفس العمارة، ولو العمارة كلها اتنقلت لحتة تانية لسه \"اللي قدامي\" صح.",
 mistake:"افتكار إن mailto:me@example.com أو ftp://... relative عشان مش https. الـ relative هو المسار من غير scheme ولا domain زي about.html. (سؤال 5 في الـ Worksheet.)",
 linkback:"الـ absolute URL هو الـ URL الكامل بالـ scheme والـ host من Week 1 (جزء 9). والـ relative بيعتمد على إن الـ folder مفتوح كله (TIP في Lab 1 جزء 2).",
 q:{text:"أنهي واحد RELATIVE URL؟",opts:["https://example.com/about.html","about.html","mailto:me@example.com","ftp://files.example.com"],correct:1,why:"A relative URL points to a location within your own site (about.html). الباقي فيهم scheme."}},

{id:"p12",title:"Link Attributes مفيدة",
 idea:"target=\"_blank\" بيفتح تاب جديد (استخدمه قليل)، ومعاه لازم rel=\"noopener noreferrer\" للأمان والأداء. title بيدّي tooltip. و href بيبدأ بـ # بينقلك لـ element بالـ id ده في نفس الصفحة.",
 body:`<ul><li><code>target="_blank"</code> opens the link in a new browser tab — use <strong>sparingly</strong>, as it takes control away from the user.</li>
 <li>When using <code>target="_blank"</code>, also add <code>rel="noopener noreferrer"</code> for <strong>security and performance</strong> reasons.</li>
 <li><code>title="..."</code> adds a tooltip shown on hover, useful for extra context.</li>
 <li>An <code>href</code> starting with <code>#</code> links to an element with that <strong>id</strong> on the same page — useful for 'jump to section' navigation.</li></ul>
 <pre><code>&lt;a href="https://example.com"
   target="_blank"
   rel="noopener noreferrer"&gt;
  External site
&lt;/a&gt;

&lt;a href="#contact"&gt;Jump to Contact&lt;/a&gt;</code></pre>`,
 example:"الفهرس اللي على يمين الصفحة دي بالظبط links بـ href=\"#p1\" و \"#p2\": بتدوس وتنزل للجزء في نفس الصفحة. ده الـ # بيعمله: بيدوّر على element عنده id=\"p1\".",
 mistake:"إنك تستخدم target=\"_blank\" لوحده. السلايد: when using target=\"_blank\", also add rel=\"noopener noreferrer\". وكمان href=\"#contact\" محتاج element عنده id=\"contact\" بالظبط، مش class.",
 linkback:"الـ # هنا هو نفس الـ fragment في الـ URL من Week 1 (جزء 9: spot in the page)، وبيشاور على id (Lab 1 جزء 6).",
 q:{text:"&lt;a href=\"#contact\"&gt; بيوديك فين؟",opts:["لصفحة اسمها contact.html","للـ element اللي عنده id=\"contact\" في نفس الصفحة","لإيميل contact","لموقع contact.com"],correct:1,why:"An href starting with # links to an element with that id on the same page."}},

{id:"p13",title:"الـ &lt;img&gt; وكتابة alt كويس",
 idea:"&lt;img&gt; void element محتاج src و alt. الـ alt بيتقري للـ screen reader وبيظهر لو الصورة فشلت. width و height بيحجزوا مكان الصورة قبل ما تحمّل فيمنعوا layout shift. الـ alt الكويس بيوصف المحتوى والغرض (حوالي 125 حرف أو أقل)، والصورة الزخرفية alt=\"\".",
 body:`<ul><li><code>&lt;img&gt;</code> is a void element that embeds an image; it requires <code>src</code> (Source) (the image path/URL) and <code>alt</code> (alternative text).</li>
 <li>alt text is read aloud by screen readers and shown if the image fails to load — <strong>never leave it empty for meaningful images</strong>.</li>
 <li><code>width</code> and <code>height</code> attributes (in pixels) help the browser <strong>reserve space</strong> before the image loads, preventing <strong>layout shift</strong>.</li>
 <li>We will control an image's visual size properly with CSS starting Week 4 — HTML attributes here are just a sensible baseline.</li></ul>
 <pre><code>&lt;img src="images/team.jpg"
     alt="Our team at the 2025 hackathon"
     width="600" height="400"&gt;</code></pre>
 <h3>Writing Good Alt Text</h3>
 <ul><li>Describe the image's <strong>content and purpose in context</strong> — not just 'image' or the filename.</li>
 <li>Keep it concise: aim for roughly <strong>125 characters or fewer</strong>.</li>
 <li>If an image is purely decorative and adds no information, use <code>alt=""</code> (empty, but still present) so screen readers skip it.</li>
 <li>Never stuff alt text with keywords for SEO purposes — write for humans first.</li></ul>
 <table><tr><th></th><th>Code</th><th>Why</th></tr>
 <tr><td><strong>BAD</strong></td><td><code>&lt;img src="chart.png" alt="image1.jpg"&gt;</code></td><td>A screen reader reads a filename — no information.</td></tr>
 <tr><td><strong>GOOD</strong></td><td><code>&lt;img src="chart.png" alt="Line chart: user growth 2020–2025"&gt;</code></td><td>Says what the image shows and why it matters.</td></tr>
 <tr><td><strong>DECORATIVE</strong></td><td><code>&lt;img src="chart.png" alt=""&gt;</code></td><td>Empty alt (but present) so screen readers skip it.</td></tr></table>
 <h3>الـ alt ده كويس؟</h3>
 <div class="drill" data-drill="alt"></div>`,
 example:"صورة لابتوب عليه code editor وفيه bug متعلّم بالأحمر (سؤال الـ Worksheet). alt كويس: \"Laptop showing a code editor with a bug highlighted in red on line 12\". alt وحش: \"laptop\" أو \"image\" أو \"IMG_2034.jpg\".",
 mistake:"\"الصورة زخرفية، يبقى أشيل الـ alt خالص\". الصح alt=\"\" (فاضي بس موجود). لو الـ alt مش موجود أصلاً، بعض الـ screen readers بتقرا اسم الملف. ولو كل الصور alt=\"image\"، الكفيف بيسمع \"image, image, image\" ومش بيفهم أي حاجة.",
 linkback:"Lab 1 (جزء 9) عرّف src و alt و width و height. هنا الإضافة: layout shift، و 125 حرف، و alt=\"\" للزخرفة، و BAD/GOOD.",
 q:{text:"صورة زخرفية بحتة مش بتضيف معلومة. الـ alt الصح:",opts:["تشيل الـ alt خالص","alt=\"\" (فاضي بس موجود)","alt=\"image\"","alt=\"decorative image of a decorative design\""],correct:1,why:"If an image is purely decorative, use alt=\"\" (empty, but still present) so screen readers skip it."}},

{id:"p14",title:"صيغ الصور وامتى تستخدم كل واحدة",
 idea:"JPEG للصور الفوتوغرافية (lossy، حجم صغير). PNG للجرافيك اللي محتاج شفافية (lossless، أكبر). SVG للوجوهات والأيقونات (vector، بيكبر من غير ما يبوظ). WebP للاستخدام العام في المتصفحات الحديثة (غالباً أصغر).",
 body:`<table><tr><th>Format</th><th>Best For</th><th>Notes</th></tr>
 <tr><td class="en">JPEG (.jpg)</td><td>Photographs</td><td>Lossy compression, smaller file sizes</td></tr>
 <tr><td class="en">PNG (.png)</td><td>Graphics needing transparency</td><td>Lossless, larger files than JPEG</td></tr>
 <tr><td class="en">SVG (.svg)</td><td>Logos, icons, simple illustrations</td><td>Vector — scales to any size with no quality loss</td></tr>
 <tr><td class="en">WebP (.webp)</td><td>General use, modern browsers</td><td>Often smaller than JPEG/PNG at similar quality</td></tr></table>
 <h3>اختار الصيغة</h3>
 <div class="drill" data-drill="fmt"></div>`,
 example:"صورة من حفلة التخرج = JPEG. لوجو الكلية على الموقع = SVG (هيفضل حاد على شاشة الموبايل وعلى بانر ضخم). screenshot فيه نص أو أيقونة بخلفية شفافة = PNG.",
 mistake:"إنك تحفظ اللوجو JPEG. اللوجو محتاج يكبر ويصغر من غير ما يبوظ: SVG (vector). والـ JPEG lossy كمان بيعمل تشويش حوالين الحروف والخطوط الحادة.",
 linkback:"الـ src في &lt;img&gt; (الجزء اللي فات) بيشاور على ملف بأي صيغة من دول، زي image.webp في Lab 1.",
 q:{text:"لوجو لازم يفضل حاد على أي مقاس شاشة. الصيغة الأنسب:",opts:["JPEG","PNG","SVG","WebP"],correct:2,why:"SVG: Logos, icons — Vector, scales to any size with no quality loss."}},

{id:"p15",title:"مميزات HTML وحدودها",
 idea:"المميزات: كل browser بيفهمها، syntax بسيط، ممتازة للـ accessibility والـ SEO لو semantic، وهي الأساس اللي CSS و JS فوقه. الحدود: صفحات من غير ستايل (ده CSS)، static ومش بتتفاعل ولا بتتحقق من input (ده JavaScript)، والـ layouts المعقدة صعبة. وده by design.",
 body:`<h3>Advantages of HTML</h3>
 <ul><li><strong>Universal support</strong>: every browser on every device understands HTML — no plugins required.</li>
 <li>Simple, human-readable syntax that is easy to learn and debug.</li>
 <li>Excellent for accessibility and SEO when semantic elements and good alt text are used.</li>
 <li>Forms the foundation that CSS and JavaScript build on top of — you cannot skip this layer.</li></ul>
 <h3>HTML's Limitations (Why We Need CSS &amp; JavaScript)</h3>
 <table><tr><th>Limitation</th><th>Solved by</th></tr>
 <tr><td>HTML alone produces plain, unstyled pages — no control over colors, fonts, spacing, or responsive layout.</td><td><strong>CSS</strong> (Weeks 4-5)</td></tr>
 <tr><td>HTML is <strong>static</strong>: it cannot react to clicks, validate form input, or update content without a page reload.</td><td><strong>JavaScript</strong> (Weeks 6-7)</td></tr>
 <tr><td>Complex layouts (multi-column designs, overlapping elements) are impractical with HTML structure alone.</td><td>CSS layout</td></tr></table>
 <div class="box idea">This is <strong>by design</strong>: HTML's job is meaning and structure; presentation and behavior belong to other layers of the stack.</div>`,
 example:"HTML زي الهيكل الخرساني للعمارة: ضروري ومحدش يقدر يبني من غيره، بس محدش هيسكن فيه كده. التشطيب (CSS) والكهربا والأسانسير (JavaScript) طبقات فوقه، وكل واحدة ليها شغلها.",
 mistake:"افتكار إن حدود HTML عيب في اللغة. السلايد: This is by design. HTML مسؤولة عن المعنى والهيكل بس، والفصل ده هو اللي بيخلي كل طبقة سهلة.",
 linkback:"ده الـ stack من Week 1 (جزء 15): HTML for structure، CSS for style، JavaScript for behavior.",
 q:{text:"فورم محتاج يتأكد إن الإيميل مكتوب صح قبل ما يتبعت من غير reload. ده محتاج:",opts:["HTML لوحدها","CSS","JavaScript","SVG"],correct:2,why:"HTML is static: it cannot validate form input ... without a page reload (that's JavaScript, Weeks 6-7)."}},

{id:"p16",title:"الـ Worksheet: أسئلة الـ Short-Answer",
 idea:"الجزء B من Worksheet الأسبوع التاني فيه 5 أسئلة مقالية. الإجابات النموذجية تحت مبنية على المحاضرة.",
 body:`<p>إجابات مقترحة منّا (مش من السلايدات)، اكتبها بأسلوبك.</p>
 <h3>1. ليه header و nav و main و footer أحسن من div في كل حتة؟</h3>
 <p>الـ div مش بيقول حاجة عن محتواه، أما الـ semantic tags بتوصف دورها. ده بيحسّن الـ accessibility (الـ screen reader يقدر ينط لـ nav أو main ويتخطى المكرر)، والـ SEO (search engines weigh content inside article and main more heavily)، والـ readability للمطورين التانيين.</p>
 <h3>2. alt text لصورة لابتوب عليه code editor وفيه bug متعلّم بالأحمر</h3>
 <p><code>alt="Laptop screen showing a code editor with a bug highlighted in red"</code>: بيوصف المحتوى والغرض، أقل من 125 حرف، ومن غير كلمات زي "image of".</p>
 <h3>3. ليه relative URL جوه موقعك؟</h3>
 <p>لأنه بيفضل شغال لو نقلت أو غيّرت اسم الموقع كله (أو الـ domain)، ومش محتاج تكتب العنوان كامل. الـ absolute بيبوظ لو غيّرت الـ domain.</p>
 <h3>4. مشكلة لو كل صورة alt="image"</h3>
 <p>مستخدم الـ screen reader هيسمع "image" لكل صورة ومش هيعرف أي صورة فيها إيه، فالمعلومة اللي في الصور (رسم بياني، صورة منتج) هتضيع عليه. وكمان لو الصور فشلت تحمّل، كل المستخدمين هيشوفوا "image" بس.</p>
 <h3>5. حدّ من حدود HTML حلّته CSS أو JavaScript</h3>
 <p>HTML لوحدها static: مش بتقدر تتفاعل مع click ولا تتحقق من input ولا تحدّث المحتوى من غير reload، وده دور JavaScript. وكمان مفيش تحكم في الألوان والخطوط والـ responsive layout، وده دور CSS.</p>`,
 example:"لو السؤال قال \"write a specific example\"، اكتب الكود نفسه (alt=\"...\") مش وصف عام زي \"اكتب alt كويس\".",
 mistake:"في سؤال 2 تكتب alt=\"laptop with code\". ده generic؛ السؤال عايز specific: فيه code editor و bug و highlighted in red.",
 linkback:"1 ← جزء 4، 2 و 4 ← جزء 13، 3 ← جزء 11، 5 ← جزء 15.",
 q:{text:"أنهي alt أحسن لصورة لابتوب عليه code editor وفيه bug متعلّم بالأحمر؟",opts:["alt=\"image\"","alt=\"laptop.jpg\"","alt=\"Laptop showing a code editor with a bug highlighted in red\"","alt=\"laptop computer code bug red editor programming software\""],correct:2,why:"Describe the image's content and purpose. الأخيرة keyword stuffing، و image واسم الملف مفيهمش معلومة."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"What HTML is (recap + new)",
 idea:"HTML describes the structure and meaning of content, not its appearance. Markup = wrapping content in tags saying what it is (heading, paragraph, list, link). It has no variables, loops or logic, so it is not a programming language.",
 body:`<h3>Week 2 at a glance</h3>
 <ul><li><strong>Engineering principle</strong>: choose tags by meaning first: heading, section, article, nav, footer. Use <code>div</code> only when nothing fits.</li>
 <li><strong>Accessibility link</strong>: screen readers rely on structure and labels. Good headings give a navigable outline.</li>
 <li><strong>You will build</strong>: a valid HTML page with clear sections, meaningful alt text and no validator errors.</li>
 <li><strong>Watch out</strong>: heading levels chosen for size instead of hierarchy; missing or generic alt text.</li>
 <li><strong>By the end of the week</strong>: write pages that communicate meaning before appearance.</li></ul>
 <h3>What Is HTML?</h3>
 <ul><li>HTML (HyperText Markup Language) describes the <strong>structure and meaning</strong> of content on a web page — <strong>not its visual appearance</strong>.</li>
 <li>'Markup' means wrapping content in tags that describe what it is: a heading, a paragraph, a list, a link.</li>
 <li>HTML is <strong>not a programming language</strong> — it has no variables, loops, or logic; it is a markup/structuring language.</li>
 <li>Every page you've ever visited is, at its core, an HTML document interpreted by a browser.</li></ul>
 <p>The slide shows plain text (My Trip / Things to pack / passport, charger / Read more) and below it the same text with tags:</p>
 <pre><code>&lt;h1&gt;My Trip&lt;/h1&gt;
&lt;h2&gt;Things to pack&lt;/h2&gt;
&lt;ul&gt;
  &lt;li&gt;passport&lt;/li&gt;
  &lt;li&gt;charger&lt;/li&gt;
&lt;/ul&gt;
&lt;a href="trip.html"&gt;Read more&lt;/a&gt;</code></pre>
 <div class="box idea">Markup adds <strong>meaning</strong> (heading, list, link) — not appearance.</div>`,
 example:"Like an exam paper: \"Question 1\" is a heading, \"a, b, c\" are options, \"Note\" is a warning. The invigilator knows each part's role from where it is and what kind it is, not from the font size. That's what HTML does for the browser.",
 mistake:"Thinking HTML makes the heading big and blue. HTML only says \"this is a heading\" (the meaning). Size and colour are CSS's job (Week 4). Worksheet question: HTML describes structure and meaning, not visual appearance.",
 linkback:"Lab 1 (part 1) said HTML describes the structure. The addition here: structure <strong>and meaning</strong>, and not appearance.",
 q:{text:"Which statement about HTML is correct?",opts:["HTML is a programming language with variables and loops","HTML describes structure and meaning, not visual appearance","HTML and CSS are the same technology","HTML can only be edited in a browser"],correct:1,why:"HTML describes the structure and meaning of content — not its visual appearance. It has no variables or loops."}},

{id:"p2",title:"How the browser turns HTML into a page",
 idea:"Four steps in order: Parse (read the HTML top to bottom and build the DOM tree) → Apply CSS → Layout (compute sizes and positions) → Paint (draw the pixels). All in milliseconds.",
 body:`<ul><li>The browser reads your HTML file from <strong>top to bottom</strong> (parsing).</li>
 <li>It builds an in-memory tree representation of the page called the <strong>DOM</strong> (Document Object Model).</li>
 <li>It combines the DOM with CSS rules to compute the visual layout of every element.</li>
 <li>Finally, it <strong>paints</strong> pixels to the screen — this whole pipeline runs in milliseconds for most pages.</li>
 <li>We'll manipulate the DOM directly with JavaScript from Week 7; today we focus purely on writing good HTML.</li></ul>
 ${FIG_PIPE("The slide's figure: four boxes with arrows: Parse HTML (builds the DOM tree) → Apply CSS (matches rules to elements) → Layout (computes size &amp; position) → Paint (draws pixels on screen). Today we write step 1 well.")}
 <h3>Order the pipeline</h3>
 <div class="drill" data-drill="pipe"></div>`,
 example:"Like building a house from a plan: read the plan and learn the rooms and how they connect (Parse/DOM), decide each room's paint and finish (CSS), fix each wall's size and position (Layout), then the painter actually paints (Paint).",
 mistake:"Thinking CSS is applied before the DOM is built, or that painting happens before parsing. The order: the DOM from HTML first, then CSS, then paint. (That's question 10 on the worksheet.)",
 linkback:"This is the detail of step ⑤, \"the browser renders the page\", from Week 1's Anatomy of a Web Request.",
 q:{text:"What is the correct order of the rendering pipeline?",opts:["CSS → DOM → Paint","Parse HTML (DOM) → Apply CSS → Layout → Paint","Paint → Parse → CSS","JavaScript → HTML → Paint"],correct:1,why:"The DOM is parsed from HTML first, then CSS is applied, then layout, then the page is painted."}},

{id:"p3",title:"Element anatomy and void elements",
 idea:"Most elements: opening tag + content + closing tag. Attributes go in the opening tag as name=\"value\", and the value is always in quotes. Void elements (br, hr, img, meta, input) have no closing tag or content. Tag names aren't case-sensitive, but the convention is lowercase.",
 body:`<ul><li>Most elements have an <strong>opening tag</strong>, <strong>content</strong>, and a <strong>closing tag</strong>: <code>&lt;p&gt;Content here&lt;/p&gt;</code>.</li>
 <li>Tags can carry <strong>attributes</strong> — extra information written inside the opening tag, as <code>name="value"</code> pairs.</li>
 <li>Some elements are <strong>void/self-closing</strong> and never wrap content, such as <code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;img&gt;</code>, and <code>&lt;meta&gt;</code>.</li>
 <li>HTML is <strong>not case-sensitive</strong> for tag names, but the universal convention is <strong>lowercase</strong>.</li></ul>
 <pre><code>&lt;p class="intro"&gt;
  Hello, web!
&lt;/p&gt;</code></pre>
 <table><tr><th>Part</th><th>In the example</th><th>Meaning</th></tr>
 <tr><td>opening tag</td><td><code>&lt;p</code> … <code>&gt;</code></td><td>starts the element</td></tr>
 <tr><td>attribute name</td><td><code>class</code></td><td>extra information</td></tr>
 <tr><td>attribute value</td><td><code>"intro"</code></td><td>always in quotes</td></tr>
 <tr><td>content</td><td>Hello, web!</td><td>what the user sees</td></tr>
 <tr><td>closing tag</td><td><code>&lt;/p&gt;</code></td><td>ends the element</td></tr></table>
 <h3>Common Void (Self-Closing) Elements</h3>
 <table><tr><th>Element</th><th>Purpose</th></tr>
 <tr><td><code>&lt;br&gt;</code></td><td>Line break within text</td></tr>
 <tr><td><code>&lt;hr&gt;</code></td><td>Thematic break / horizontal rule</td></tr>
 <tr><td><code>&lt;img&gt;</code></td><td>Embeds an image (<code>src</code> (Source), <code>alt</code> (Alternative Text) required)</td></tr>
 <tr><td><code>&lt;meta&gt;</code></td><td>Page metadata: <strong>charset</strong> defines the text character encoding · <strong>description</strong> summarizes the page for search engine results · <strong>viewport</strong> controls responsive scaling on mobile screens.</td></tr>
 <tr><td><code>&lt;input&gt;</code></td><td>A form control (studied in Week 3)</td></tr></table>
 <div class="box idea">Void elements never have a closing tag or wrapped content.</div>
 <h3>Void or not?</h3>
 <div class="drill" data-drill="void"></div>`,
 example:"An ordinary element is like a box with a lid, a bottom and something inside. A void element is like a rubber stamp: you press it once and that's it, nothing inside to close over. &lt;img&gt; doesn't wrap anything; it is the image.",
 mistake:"Thinking &lt;IMG&gt; in capitals is wrong and won't work. HTML is not case-sensitive for tag names, so it works, but the convention is lowercase. The real mistake is writing &lt;/img&gt; or &lt;/br&gt;.",
 linkback:"Same definition as Lab 1 (parts 5 and 6). New here: attribute values always in quotes, the full void list including meta and input, and viewport.",
 q:{text:"Which of these is a void element?",opts:["&lt;p&gt;","&lt;meta&gt;","&lt;ul&gt;","&lt;a&gt;"],correct:1,why:"Void elements: &lt;br&gt;, &lt;hr&gt;, &lt;img&gt;, &lt;meta&gt;, &lt;input&gt;. The others wrap content."}},

{id:"p4",title:"Semantic structural elements: div soup vs semantic",
 idea:"HTML5 brought elements describing a section's role (header, nav, main, section, article, aside, footer). Benefits: accessibility, SEO and readability, and a screen reader can jump straight to nav or main. Rule of thumb: semantic first, div only when nothing more specific fits.",
 body:`<ul><li>HTML5 introduced elements that describe the <strong>ROLE</strong> of a section, not just a generic box.</li>
 <li>Using semantic tags instead of generic <code>&lt;div&gt;</code>s everywhere improves <strong>accessibility</strong> (screen readers), <strong>Search Engine Optimization (SEO)</strong>, and code <strong>readability</strong> for other developers.</li>
 <li>We'll use these throughout the term instead of defaulting to <code>&lt;div&gt;</code> for every container.</li>
 <li><code>&lt;div&gt;</code> and <code>&lt;span&gt;</code> still exist for cases with no semantic meaning — covered in Week 3.</li></ul>
 ${FIG_SEM("The slide's figure: header on top, nav below it, main containing section and article, aside (related) beside it, and footer (copyright, contact) at the bottom. Each tag names the <strong>role</strong> of a region — not how it looks.")}
 <h3>Semantic HTML in Practice</h3>
 <pre><code>&lt;!-- Before: meaningless "div soup" --&gt;
&lt;div class="header"&gt;...&lt;/div&gt;
&lt;div class="nav"&gt;...&lt;/div&gt;
&lt;div class="main"&gt;...&lt;/div&gt;

&lt;!-- After: semantic elements --&gt;
&lt;header&gt;...&lt;/header&gt;
&lt;nav&gt;...&lt;/nav&gt;
&lt;main&gt;
  &lt;article&gt;...&lt;/article&gt;
&lt;/main&gt;
&lt;footer&gt;...&lt;/footer&gt;</code></pre>
 <ul><li>A <code>&lt;div&gt;</code> tells the browser and screen readers <strong>nothing</strong> about what it contains — semantic tags describe their purpose.</li>
 <li>Screen reader users can <strong>jump straight to</strong> <code>&lt;nav&gt;</code> or <code>&lt;main&gt;</code>, skipping repeated content — impossible with generic divs.</li>
 <li>Search engines weigh content inside <code>&lt;article&gt;</code> and <code>&lt;main&gt;</code> more heavily, which can meaningfully improve SEO.</li>
 <li><strong>Rule of thumb</strong>: reach for a semantic element first, and only fall back to <code>&lt;div&gt;</code> when nothing more specific fits.</li></ul>
 <h3>Which semantic element?</h3>
 <div class="drill" data-drill="sem"></div>`,
 example:"Picture a blind student using the faculty website with a screen reader. If it's all divs, they hear the logo and menu every time before the content. With &lt;main&gt;, one shortcut takes them straight to the content, the way you glance at the middle of the page.",
 mistake:"Thinking &lt;div&gt; was abolished in HTML5. It still exists for things with no semantic meaning (Week 3). The rule isn't \"no divs\"; it's \"semantic first, div if nothing more specific\".",
 linkback:"Lab 1 (part 4) called SEO \"still debatable\". This slide is stronger: search engines weigh content inside article and main more heavily. And there's a new element: &lt;main&gt;.",
 q:{text:"Why is &lt;nav&gt; better than &lt;div class=\"nav\"&gt; for a screen-reader user?",opts:["It shows in a different colour","The user can jump straight to it and skip repeated content","It loads faster","There's no difference"],correct:1,why:"Screen reader users can jump straight to &lt;nav&gt; or &lt;main&gt; — impossible with generic divs."}},

{id:"p5",title:"Headings: &lt;h1&gt; through &lt;h6&gt;",
 idea:"Six levels, h1 most important and h6 least. Exactly one h1 per page, describing its topic. Choose a level for its place in the outline, not its font size (that's CSS), and don't skip levels (h1 straight to h4).",
 body:`<ul><li>HTML provides six levels of section headings, <code>&lt;h1&gt;</code> (most important) to <code>&lt;h6&gt;</code> (least important).</li>
 <li>Use <strong>exactly one</strong> <code>&lt;h1&gt;</code> per page — it should describe the page's main topic, much like a document title.</li>
 <li><strong>Never choose a heading level for its font size</strong> — that's CSS's job (Week 4). Choose it for its place in the document's outline.</li>
 <li><strong>Skipping levels</strong> (e.g., <code>&lt;h1&gt;</code> straight to <code>&lt;h4&gt;</code>) hurts accessibility and SEO — keep the hierarchy logical.</li></ul>
 <pre><code>&lt;h1&gt;Page Title&lt;/h1&gt;
&lt;h2&gt;Major Section&lt;/h2&gt;
&lt;h3&gt;Subsection&lt;/h3&gt;
&lt;h4&gt;Minor heading&lt;/h4&gt;</code></pre>
 <h3>Is this order sound?</h3>
 <div class="drill" data-drill="head"></div>`,
 example:"Headings are like a book's contents: part (h1), chapter (h2), section (h3). You can't have \"section 1.1.1\" without \"chapter 1\", and a book can't have two main titles on its cover.",
 mistake:"Using &lt;h4&gt; because \"I want the text a bit smaller\". That's exactly the Watch out: heading levels chosen for size instead of hierarchy. Size is set with CSS; the level states the heading's place in the outline.",
 linkback:"Lab 1 (part 16) said only ONE H1 per page for SEO; here the reason is also accessibility: headings are the screen reader's outline.",
 q:{text:"A page has &lt;h1&gt; followed directly by &lt;h4&gt;. The problem:",opts:["No problem","Skipping levels hurts accessibility and SEO","&lt;h4&gt; doesn't exist in HTML5","There must be two h1s"],correct:1,why:"Skipping levels (e.g., &lt;h1&gt; straight to &lt;h4&gt;) hurts accessibility and SEO."}},

{id:"p6",title:"Paragraphs, &lt;br&gt;, &lt;hr&gt; and whitespace",
 idea:"&lt;p&gt; is a paragraph with space before and after. &lt;br&gt; breaks a line within the same paragraph (sparingly). &lt;hr&gt; is a thematic break: visually a line, semantically a topic shift. The browser collapses extra spaces and line breaks in the source: spacing comes from tags and CSS.",
 body:`<ul><li><code>&lt;p&gt;</code> defines a paragraph — browsers automatically add space before and after it.</li>
 <li><code>&lt;br&gt;</code> forces a single line break within a paragraph, without starting a new paragraph (use <strong>sparingly</strong>).</li>
 <li><code>&lt;hr&gt;</code> inserts a <strong>thematic break</strong> — visually a horizontal line, semantically a topic shift.</li>
 <li>HTML <strong>collapses extra whitespace</strong> and line breaks in your source code — spacing in the browser comes from tags and CSS, not from how you format your source file.</li></ul>
 <pre><code>&lt;p&gt;
  First line of text.&lt;br&gt;
  Second line, same paragraph.
&lt;/p&gt;
&lt;hr&gt;
&lt;p&gt;A new topic starts here.&lt;/p&gt;</code></pre>`,
 example:"Type \"Hello          there\" with ten spaces in the source and the browser shows \"Hello there\" with one. Like dictating a letter over the phone: however long you pause between two words, they're written with a single space.",
 mistake:"Pressing Enter many times in the source to make gaps between lines. HTML collapses extra whitespace and line breaks: it won't show. Spacing comes from &lt;p&gt; or CSS (and &lt;br&gt; sparingly).",
 linkback:"&lt;hr&gt; and &lt;br&gt; are from Lab 1 (part 8). New: &lt;hr&gt; carries meaning: semantically a topic shift.",
 q:{text:"You typed five blank lines between two paragraphs in the source. Will they appear on the page?",opts:["Yes, five blank lines","No, HTML collapses extra whitespace","They appear as &lt;hr&gt;","They cause an error"],correct:1,why:"HTML collapses extra whitespace and line breaks in your source code."}},

{id:"p7",title:"Inline text semantics",
 idea:"&lt;strong&gt; = strong importance (bold by default), &lt;em&gt; = stressed emphasis (italic by default), &lt;mark&gt; = highlighting like a highlighter pen, &lt;small&gt; for fine print, and &lt;sub&gt;/&lt;sup&gt; for subscript and superscript. Use them for meaning, not looks.",
 body:`<ul><li><code>&lt;strong&gt;</code> marks text of <strong>strong importance</strong> (rendered bold by default) — use for meaning, not just looks.</li>
 <li><code>&lt;em&gt;</code> marks <strong>stressed emphasis</strong> (rendered italic by default).</li>
 <li><code>&lt;mark&gt;</code> highlights text as relevant in the current context, like a highlighter pen.</li>
 <li><code>&lt;small&gt;</code>, <code>&lt;sub&gt;</code>, and <code>&lt;sup&gt;</code> handle fine print, subscript, and superscript respectively (e.g., H<sub>2</sub>O, x<sup>2</sup>).</li></ul>
 <pre><code>&lt;p&gt;
  This is &lt;strong&gt;very important&lt;/strong&gt;,
  this is &lt;em&gt;emphasized&lt;/em&gt;, and
  water is H&lt;sub&gt;2&lt;/sub&gt;O.
&lt;/p&gt;</code></pre>`,
 example:"\"I <em>said</em> the exam is on Saturday\" (stress in your voice: em). \"<strong>No phones in the exam hall</strong>\" (something important: strong). The fine print under an advert: small.",
 mistake:"Thinking &lt;em&gt; and &lt;i&gt; are the same because both are italic. &lt;em&gt; carries meaning (stressed emphasis), just as &lt;strong&gt; carries meaning (importance) versus &lt;b&gt;. The look is only the default.",
 linkback:"Lab 1 (part 10) showed formatting elements as appearance. The lecture insists: use for meaning, not just looks, the semantic principle from part 4.",
 q:{text:"You want to stress a word as if emphasising it when speaking. The right tag:",opts:["&lt;strong&gt;","&lt;em&gt;","&lt;mark&gt;","&lt;small&gt;"],correct:1,why:"&lt;em&gt; marks stressed emphasis. &lt;strong&gt; = strong importance, &lt;mark&gt; = relevant/highlighted."}},

{id:"p8",title:"Block-level and inline",
 idea:"Block: starts a new line and takes the full width (p, h1–h6, div, ul, section). Inline: flows within the text, only as wide as its content (strong, em, a, span, img).",
 body:`<table><tr><th>Block-Level</th><th>Inline</th></tr>
 <tr><td>Starts on a new line</td><td>Flows within the surrounding text</td></tr>
 <tr><td>Takes up the full available width by default</td><td>Only as wide as its content</td></tr>
 <tr><td>Examples: <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>-<code>&lt;h6&gt;</code>, <code>&lt;div&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;section&gt;</code></td><td>Examples: <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;span&gt;</code>, <code>&lt;img&gt;</code></td></tr></table>
 <h3>Block or inline?</h3>
 <div class="drill" data-drill="bi"></div>`,
 example:"A block is like a newspaper paragraph: each starts on a new line at the column's full width. Inline is like a bold word inside the paragraph: it stays in its place on the line.",
 mistake:"Thinking &lt;img&gt; is block because pictures usually stand alone. The slide lists it as inline: it flows within the line like a big word.",
 linkback:"The same split as Lab 1 (part 14), with more examples: h1–h6, ul and section are block; em and img are inline.",
 q:{text:"Which is block-level according to the slide?",opts:["&lt;em&gt;","&lt;img&gt;","&lt;section&gt;","&lt;a&gt;"],correct:2,why:"Block examples: &lt;p&gt;, &lt;h1&gt;-&lt;h6&gt;, &lt;div&gt;, &lt;ul&gt;, &lt;section&gt;."}},

{id:"p9",title:"HTML entities (special characters)",
 idea:"To show a character HTML would read as markup (like < or &), write it as an entity: &amp;lt;, &amp;gt;, &amp;amp;. There's also &amp;nbsp; for a space that won't wrap and &amp;copy; for ©.",
 body:`<table><tr><th>You Want</th><th>Entity Code</th><th>Renders As</th></tr>
 <tr><td>Literal less-than sign</td><td><code>&amp;lt;</code></td><td>&lt;</td></tr>
 <tr><td>Literal greater-than sign</td><td><code>&amp;gt;</code></td><td>&gt;</td></tr>
 <tr><td>Ampersand</td><td><code>&amp;amp;</code></td><td>&amp;</td></tr>
 <tr><td>Non-breaking space</td><td><code>&amp;nbsp;</code></td><td>(a space that won't wrap)</td></tr>
 <tr><td>Copyright symbol</td><td><code>&amp;copy;</code></td><td>&copy;</td></tr></table>
 <div class="box idea">Entities are required whenever you need a character HTML would otherwise interpret as markup syntax.</div>
 <h3>Pick the entity</h3>
 <div class="drill" data-drill="ent"></div>`,
 example:"Writing a lesson about HTML and wanting to show &lt;p&gt; as text: type it plainly and the browser takes it for a real paragraph and the text vanishes. You must write &amp;lt;p&amp;gt;. (This very page is full of entities for that reason.)",
 mistake:"Mixing up &amp;lt; and &amp;gt;: lt = less than (&lt;), gt = greater than (&gt;). Also thinking &amp;nbsp; is an ordinary space: it's a space that <strong>won't break</strong> at the end of a line.",
 linkback:"Entities solve the problem that HTML reads &lt; as the start of a tag (from element anatomy in part 3).",
 q:{text:"You want to show a &lt; sign as text on the page. You write:",opts:["&amp;lt;","&amp;amp;","&amp;gt;","&amp;copy;"],correct:0,why:"Literal less-than sign: &amp;lt;. (&amp;gt; is &gt;, and &amp;amp; is &amp;.)"}},

{id:"p10",title:"Lists: ul, ol and nesting",
 idea:"&lt;ul&gt; for items whose order carries no meaning, &lt;ol&gt; when order matters (steps, rankings). Each item in &lt;li&gt;. &lt;ol&gt; has start (begin from another number) and type (1, A, a, I, i). A nested list goes inside an &lt;li&gt;, not between items, and 2–3 levels at most.",
 body:`<h3>Unordered Lists</h3>
 <ul><li><code>&lt;ul&gt;</code> creates a bulleted list; each item is wrapped in <code>&lt;li&gt;</code> (list item).</li>
 <li>Use an unordered list whenever the sequence of items doesn't matter — the order carries no meaning.</li>
 <li>Lists can be nested: an <code>&lt;li&gt;</code> can contain its own <code>&lt;ul&gt;</code> to represent sub-items.</li>
 <li>By default, browsers render bullet points, but the exact bullet style is controlled by CSS (Week 4).</li></ul>
 <pre><code>&lt;ul&gt;
  &lt;li&gt;HTML&lt;/li&gt;
  &lt;li&gt;CSS&lt;/li&gt;
  &lt;li&gt;JavaScript&lt;/li&gt;
&lt;/ul&gt;</code></pre>
 <h3>Ordered Lists</h3>
 <ul><li><code>&lt;ol&gt;</code> creates a numbered list; items are still wrapped in <code>&lt;li&gt;</code>.</li>
 <li>Use an ordered list when <strong>sequence matters</strong> — steps in a process, rankings, instructions.</li>
 <li>The <code>start</code> attribute lets you begin counting from a number other than 1.</li>
 <li>The <code>type</code> attribute can switch numbering style: '1', 'A', 'a', 'I', or 'i'.</li></ul>
 <pre><code>&lt;ol start="3" type="A"&gt;
  &lt;li&gt;Step three&lt;/li&gt;
  &lt;li&gt;Step four&lt;/li&gt;
  &lt;li&gt;Step five&lt;/li&gt;
&lt;/ol&gt;</code></pre>
 <p>(Extra explanation) <code>start="3"</code> with <code>type="A"</code> starts at the third letter, so the items show as C, D and E.</p>
 <h3>Nesting Lists</h3>
 <ul><li>A list item can contain an entire nested list, letting you represent <strong>hierarchical information</strong> like a table of contents or an outline.</li>
 <li>Indentation in your source code is for human readability only — it has <strong>no effect on rendering</strong>.</li>
 <li>Keep nesting to <strong>2-3 levels maximum</strong>; deeply nested lists usually signal the content should be restructured (perhaps as a table, Week 3).</li>
 <li>We'll build a real nested navigation menu using this pattern in the Week 2 lab.</li></ul>
 <pre><code>&lt;ul&gt;
  &lt;li&gt;Item 1&lt;/li&gt;
  &lt;li&gt;Item 2
    &lt;ul&gt;
      &lt;li&gt;Sub-item A&lt;/li&gt;
      &lt;li&gt;Sub-item B&lt;/li&gt;
    &lt;/ul&gt;
  &lt;/li&gt;
&lt;/ul&gt;</code></pre>
 <div class="box idea">The nested <code>&lt;ul&gt;</code> lives <strong>inside an <code>&lt;li&gt;</code></strong>, never between items.</div>`,
 example:"Steps to install VS Code = &lt;ol&gt; (must be in order). Your courses this term = &lt;ul&gt;. Each course's topics under its name = a nested list.",
 mistake:"Putting the inner &lt;ul&gt; between &lt;/li&gt; and the next &lt;li&gt;. It belongs inside the &lt;li&gt; itself, before you close it. Also thinking indentation creates nesting: indentation has no effect on rendering.",
 linkback:"Lab 1 (part 12) showed the four kinds; new here are the start attribute and the nesting rules.",
 q:{text:"Installation steps must be followed in order. You use:",opts:["&lt;ul&gt;","&lt;ol&gt;","&lt;dl&gt;","&lt;nav&gt;"],correct:1,why:"Use an ordered list when sequence matters — steps in a process."}},

{id:"p11",title:"The anchor tag, and absolute vs relative",
 idea:"&lt;a href&gt; is the most important element on the Web. href can be another page, a section of this page, an email (mailto:) or a phone number. An absolute URL has the full address (https://…) and works from anywhere. A relative one like about.html works only within your project, and keeps working if you move the whole site.",
 body:`<ul><li><code>&lt;a href="..."&gt;link text&lt;/a&gt;</code> creates a hyperlink — the <strong>single most important element on the Web</strong>, giving hypertext its name.</li>
 <li>The <code>href</code> attribute specifies the destination: another page, a section of the current page, an email address, or a phone number.</li>
 <li>A <strong>relative URL</strong> points to a location within your own site (<code>about.html</code>); an <strong>absolute URL</strong> includes the full address (<code>https://example.com</code>).</li>
 <li>Links can wrap any inline or block content, not just text — including images.</li></ul>
 <pre><code>&lt;a href="about.html"&gt;About&lt;/a&gt;
&lt;a href="https://developer.mozilla.org"&gt;MDN&lt;/a&gt;
&lt;a href="mailto:me@example.com"&gt;Email me&lt;/a&gt;</code></pre>
 <h3>Absolute vs. Relative URLs</h3>
 <table><tr><th>Absolute URL</th><th>Relative URL</th></tr>
 <tr><td>Full address including protocol and domain</td><td>Path relative to the current file's location</td></tr>
 <tr><td>Works from anywhere, including other sites</td><td>Only works within your own project structure</td></tr>
 <tr><td>Breaks if you rename your domain</td><td>Keeps working if you move/rename the whole site</td></tr>
 <tr><td>Example: <code>https://example.com/about.html</code></td><td>Example: <code>about.html</code> or <code>../images/logo.png</code></td></tr></table>
 <p>(Extra explanation) <code>../</code> means "go up one folder", so <code>../images/logo.png</code> = leave the current folder, enter images, fetch logo.png.</p>
 <h3>Absolute or relative?</h3>
 <div class="drill" data-drill="url"></div>`,
 example:"Absolute is the full address \"Egypt, Cairo, Maadi, Street 9, No. 12\": anyone anywhere can find it. Relative is \"the flat opposite mine\": it works while you're in the same building, and if the whole building moved, \"opposite mine\" would still be right.",
 mistake:"Thinking mailto:me@example.com or ftp://… is relative because it isn't https. Relative means a path with no scheme or domain, like about.html. (Worksheet question 5.)",
 linkback:"An absolute URL is the full URL with scheme and host from Week 1 (part 9). Relative URLs rely on the whole folder being open (the TIP in Lab 1 part 2).",
 q:{text:"Which is a RELATIVE URL?",opts:["https://example.com/about.html","about.html","mailto:me@example.com","ftp://files.example.com"],correct:1,why:"A relative URL points to a location within your own site (about.html). The others carry a scheme."}},

{id:"p12",title:"Useful link attributes",
 idea:"target=\"_blank\" opens a new tab (use sparingly) and needs rel=\"noopener noreferrer\" for security and performance. title adds a tooltip. An href starting with # jumps to the element with that id on the same page.",
 body:`<ul><li><code>target="_blank"</code> opens the link in a new browser tab — use <strong>sparingly</strong>, as it takes control away from the user.</li>
 <li>When using <code>target="_blank"</code>, also add <code>rel="noopener noreferrer"</code> for <strong>security and performance</strong> reasons.</li>
 <li><code>title="..."</code> adds a tooltip shown on hover, useful for extra context.</li>
 <li>An <code>href</code> starting with <code>#</code> links to an element with that <strong>id</strong> on the same page — useful for 'jump to section' navigation.</li></ul>
 <pre><code>&lt;a href="https://example.com"
   target="_blank"
   rel="noopener noreferrer"&gt;
  External site
&lt;/a&gt;

&lt;a href="#contact"&gt;Jump to Contact&lt;/a&gt;</code></pre>`,
 example:"The contents list beside this page is exactly links with href=\"#p1\", \"#p2\": click one and you scroll to that part of the same page. That's what # does: it looks for the element with id=\"p1\".",
 mistake:"Using target=\"_blank\" on its own. The slide: when using target=\"_blank\", also add rel=\"noopener noreferrer\". Also, href=\"#contact\" needs an element with exactly id=\"contact\", not a class.",
 linkback:"The # here is the URL fragment from Week 1 (part 9: spot in the page), and it points to an id (Lab 1 part 6).",
 q:{text:"Where does &lt;a href=\"#contact\"&gt; take you?",opts:["To a page called contact.html","To the element with id=\"contact\" on the same page","To a contact email","To contact.com"],correct:1,why:"An href starting with # links to an element with that id on the same page."}},

{id:"p13",title:"&lt;img&gt; and writing good alt text",
 idea:"&lt;img&gt; is a void element needing src and alt. alt is read by screen readers and shown if the image fails. width and height reserve the image's space before it loads, preventing layout shift. Good alt describes content and purpose (about 125 characters or fewer); a decorative image gets alt=\"\".",
 body:`<ul><li><code>&lt;img&gt;</code> is a void element that embeds an image; it requires <code>src</code> (Source) (the image path/URL) and <code>alt</code> (alternative text).</li>
 <li>alt text is read aloud by screen readers and shown if the image fails to load — <strong>never leave it empty for meaningful images</strong>.</li>
 <li><code>width</code> and <code>height</code> attributes (in pixels) help the browser <strong>reserve space</strong> before the image loads, preventing <strong>layout shift</strong>.</li>
 <li>We will control an image's visual size properly with CSS starting Week 4 — HTML attributes here are just a sensible baseline.</li></ul>
 <pre><code>&lt;img src="images/team.jpg"
     alt="Our team at the 2025 hackathon"
     width="600" height="400"&gt;</code></pre>
 <h3>Writing Good Alt Text</h3>
 <ul><li>Describe the image's <strong>content and purpose in context</strong> — not just 'image' or the filename.</li>
 <li>Keep it concise: aim for roughly <strong>125 characters or fewer</strong>.</li>
 <li>If an image is purely decorative and adds no information, use <code>alt=""</code> (empty, but still present) so screen readers skip it.</li>
 <li>Never stuff alt text with keywords for SEO purposes — write for humans first.</li></ul>
 <table><tr><th></th><th>Code</th><th>Why</th></tr>
 <tr><td><strong>BAD</strong></td><td><code>&lt;img src="chart.png" alt="image1.jpg"&gt;</code></td><td>A screen reader reads a filename — no information.</td></tr>
 <tr><td><strong>GOOD</strong></td><td><code>&lt;img src="chart.png" alt="Line chart: user growth 2020–2025"&gt;</code></td><td>Says what the image shows and why it matters.</td></tr>
 <tr><td><strong>DECORATIVE</strong></td><td><code>&lt;img src="chart.png" alt=""&gt;</code></td><td>Empty alt (but present) so screen readers skip it.</td></tr></table>
 <h3>Is this alt good?</h3>
 <div class="drill" data-drill="alt"></div>`,
 example:"A photo of a laptop showing a code editor with a bug highlighted in red (the worksheet question). Good alt: \"Laptop showing a code editor with a bug highlighted in red on line 12\". Bad alt: \"laptop\", \"image\" or \"IMG_2034.jpg\".",
 mistake:"\"The image is decorative, so I'll drop alt altogether.\" Correct is alt=\"\" (empty but present). With no alt at all, some screen readers read the file name. And if every image is alt=\"image\", a blind user hears \"image, image, image\" and learns nothing.",
 linkback:"Lab 1 (part 9) defined src, alt, width and height. New here: layout shift, 125 characters, alt=\"\" for decoration, and BAD/GOOD.",
 q:{text:"A purely decorative image that adds no information. The right alt:",opts:["Remove alt entirely","alt=\"\" (empty but present)","alt=\"image\"","alt=\"decorative image of a decorative design\""],correct:1,why:"If an image is purely decorative, use alt=\"\" (empty, but still present) so screen readers skip it."}},

{id:"p14",title:"Image formats and when to use each",
 idea:"JPEG for photographs (lossy, small files). PNG for graphics needing transparency (lossless, bigger). SVG for logos and icons (vector, scales without loss). WebP for general use in modern browsers (often smaller).",
 body:`<table><tr><th>Format</th><th>Best For</th><th>Notes</th></tr>
 <tr><td class="en">JPEG (.jpg)</td><td>Photographs</td><td>Lossy compression, smaller file sizes</td></tr>
 <tr><td class="en">PNG (.png)</td><td>Graphics needing transparency</td><td>Lossless, larger files than JPEG</td></tr>
 <tr><td class="en">SVG (.svg)</td><td>Logos, icons, simple illustrations</td><td>Vector — scales to any size with no quality loss</td></tr>
 <tr><td class="en">WebP (.webp)</td><td>General use, modern browsers</td><td>Often smaller than JPEG/PNG at similar quality</td></tr></table>
 <h3>Pick the format</h3>
 <div class="drill" data-drill="fmt"></div>`,
 example:"A graduation party photo = JPEG. The faculty logo on the website = SVG (stays sharp on a phone screen and a huge banner). A screenshot with text, or an icon on a transparent background = PNG.",
 mistake:"Saving the logo as JPEG. A logo must scale up and down without degrading: SVG (vector). JPEG is also lossy and blurs around letters and sharp edges.",
 linkback:"The src of &lt;img&gt; (previous part) points to a file in one of these formats, like image.webp in Lab 1.",
 q:{text:"A logo must stay sharp at any screen size. The best format:",opts:["JPEG","PNG","SVG","WebP"],correct:2,why:"SVG: logos, icons — vector, scales to any size with no quality loss."}},

{id:"p15",title:"HTML's advantages and limits",
 idea:"Advantages: every browser understands it, simple syntax, excellent for accessibility and SEO when semantic, and the foundation CSS and JS build on. Limits: unstyled pages (that's CSS), static with no reactions or input validation (that's JavaScript), and complex layouts are impractical. This is by design.",
 body:`<h3>Advantages of HTML</h3>
 <ul><li><strong>Universal support</strong>: every browser on every device understands HTML — no plugins required.</li>
 <li>Simple, human-readable syntax that is easy to learn and debug.</li>
 <li>Excellent for accessibility and SEO when semantic elements and good alt text are used.</li>
 <li>Forms the foundation that CSS and JavaScript build on top of — you cannot skip this layer.</li></ul>
 <h3>HTML's Limitations (Why We Need CSS &amp; JavaScript)</h3>
 <table><tr><th>Limitation</th><th>Solved by</th></tr>
 <tr><td>HTML alone produces plain, unstyled pages — no control over colors, fonts, spacing, or responsive layout.</td><td><strong>CSS</strong> (Weeks 4-5)</td></tr>
 <tr><td>HTML is <strong>static</strong>: it cannot react to clicks, validate form input, or update content without a page reload.</td><td><strong>JavaScript</strong> (Weeks 6-7)</td></tr>
 <tr><td>Complex layouts (multi-column designs, overlapping elements) are impractical with HTML structure alone.</td><td>CSS layout</td></tr></table>
 <div class="box idea">This is <strong>by design</strong>: HTML's job is meaning and structure; presentation and behavior belong to other layers of the stack.</div>`,
 example:"HTML is like a building's concrete frame: essential and impossible to build without, but nobody lives in it as it is. The finishing (CSS) and the wiring and lift (JavaScript) are layers on top, each with its own job.",
 mistake:"Thinking HTML's limits are a flaw in the language. The slide: this is by design. HTML handles meaning and structure only, and that separation is what keeps each layer simple.",
 linkback:"This is Week 1's stack (part 15): HTML for structure, CSS for style, JavaScript for behaviour.",
 q:{text:"A form must check the email is valid before sending, without a reload. That needs:",opts:["HTML alone","CSS","JavaScript","SVG"],correct:2,why:"HTML is static: it cannot validate form input … without a page reload (that's JavaScript, Weeks 6-7)."}},

{id:"p16",title:"Worksheet: the short-answer questions",
 idea:"Part B of the Week 2 worksheet has five written questions. The model answers below are built on the lecture.",
 body:`<p>Our suggested answers (not from the slides); write them in your own words.</p>
 <h3>1. Why are header, nav, main and footer better than divs everywhere?</h3>
 <p>A div says nothing about its content, while semantic tags describe their role. That improves accessibility (a screen reader can jump to nav or main and skip repeated content), SEO (search engines weigh content inside article and main more heavily), and readability for other developers.</p>
 <h3>2. Alt text for a photo of a laptop showing a code editor with a bug highlighted in red</h3>
 <p><code>alt="Laptop screen showing a code editor with a bug highlighted in red"</code>: describes the content and purpose, under 125 characters, without words like "image of".</p>
 <h3>3. Why a relative URL within your own site?</h3>
 <p>It keeps working if you move or rename the whole site (or the domain), and you don't need to write the full address. An absolute URL breaks if you rename your domain.</p>
 <h3>4. A problem if every image has alt="image"</h3>
 <p>A screen-reader user hears "image" for every picture and can't tell what any of them shows, so the information in the images (a chart, a product photo) is lost. And if images fail to load, everyone just sees "image".</p>
 <h3>5. A limit of HTML that CSS or JavaScript solved</h3>
 <p>HTML alone is static: it can't react to a click, validate input or update content without a reload, which is JavaScript's role. It also has no control over colours, fonts or responsive layout, which is CSS's role.</p>`,
 example:"If a question says \"write a specific example\", write the code itself (alt=\"...\"), not a general statement like \"write good alt text\".",
 mistake:"Answering question 2 with alt=\"laptop with code\". That's generic; the question wants specific: a code editor, a bug, highlighted in red.",
 linkback:"1 → part 4, 2 and 4 → part 13, 3 → part 11, 5 → part 15.",
 q:{text:"Which alt is best for a photo of a laptop showing a code editor with a bug highlighted in red?",opts:["alt=\"image\"","alt=\"laptop.jpg\"","alt=\"Laptop showing a code editor with a bug highlighted in red\"","alt=\"laptop computer code bug red editor programming software\""],correct:2,why:"Describe the image's content and purpose. The last is keyword stuffing; \"image\" and the file name carry no information."}}
];

const LECTURE={
key:"web-programming/02",
title:"Web Programming - Week 2",
course:{ar:"Web & Network Programming",en:"Web & Network Programming"},
number:2,
meta:{
 ar:{title:"مذاكرة Web Programming · Week 2",
     sub:"HTML Fundamentals I: structure, text, lists, links, images · CSC3101 · Dr. Asmaa Hekal &amp; Dr. Sherif Aboul · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">CSC3101 Week 2</span> ومن الـ <span class="en">Week 2 Worksheet</span> (ECU). إجابات الـ short-answer اقتراح مننا.'},
 en:{title:"Web Programming · Week 2",
     sub:"HTML Fundamentals I: structure, text, lists, links, images · CSC3101 · Dr. Asmaa Hekal &amp; Dr. Sherif Aboul · study guide",
     foot:'Content from the <span class="en">CSC3101 Week 2</span> slides and the <span class="en">Week 2 Worksheet</span> (ECU). The short-answer model answers are ours.'}
},
parts:{ar:AR,en:EN},

drills:{
 pipe:{choices:[{v:"1",label:"1"},{v:"2",label:"2"},{v:"3",label:"3"},{v:"4",label:"4"}],
  ar:[
   {t:"Paint: رسم البكسلات على الشاشة",a:"4",why:"Finally, it paints pixels to the screen."},
   {t:"Parse HTML: بناء الـ DOM tree",a:"1",why:"The browser reads your HTML file from top to bottom."},
   {t:"Layout: حساب المقاس والمكان",a:"3",why:"computes size &amp; position بعد الـ CSS."},
   {t:"Apply CSS: ربط القواعد بالـ elements",a:"2",why:"It combines the DOM with CSS rules."}],
  en:[
   {t:"Paint: drawing pixels on screen",a:"4",why:"Finally, it paints pixels to the screen."},
   {t:"Parse HTML: building the DOM tree",a:"1",why:"The browser reads your HTML file from top to bottom."},
   {t:"Layout: computing size and position",a:"3",why:"Computes size &amp; position after CSS."},
   {t:"Apply CSS: matching rules to elements",a:"2",why:"It combines the DOM with CSS rules."}]},
 void:{choices:[{v:"V",label:"Void"},{v:"N",label:{ar:"ليه closing tag",en:"Has a closing tag"}}],
  ar:[
   {t:"&lt;br&gt;",a:"V",why:"Line break within text."},
   {t:"&lt;p&gt;",a:"N",why:"&lt;p&gt;Content here&lt;/p&gt;."},
   {t:"&lt;img&gt;",a:"V",why:"Embeds an image."},
   {t:"&lt;meta&gt;",a:"V",why:"Page metadata."},
   {t:"&lt;li&gt;",a:"N",why:"بيلف عنصر الـ list."},
   {t:"&lt;input&gt;",a:"V",why:"A form control (Week 3)."},
   {t:"&lt;a&gt;",a:"N",why:"بيلف نص الـ link."},
   {t:"&lt;hr&gt;",a:"V",why:"Thematic break."}],
  en:[
   {t:"&lt;br&gt;",a:"V",why:"Line break within text."},
   {t:"&lt;p&gt;",a:"N",why:"&lt;p&gt;Content here&lt;/p&gt;."},
   {t:"&lt;img&gt;",a:"V",why:"Embeds an image."},
   {t:"&lt;meta&gt;",a:"V",why:"Page metadata."},
   {t:"&lt;li&gt;",a:"N",why:"Wraps the list item."},
   {t:"&lt;input&gt;",a:"V",why:"A form control (Week 3)."},
   {t:"&lt;a&gt;",a:"N",why:"Wraps the link text."},
   {t:"&lt;hr&gt;",a:"V",why:"Thematic break."}]},
 sem:{choices:[{v:"header",label:"&lt;header&gt;"},{v:"nav",label:"&lt;nav&gt;"},{v:"main",label:"&lt;main&gt;"},{v:"article",label:"&lt;article&gt;"},{v:"aside",label:"&lt;aside&gt;"},{v:"footer",label:"&lt;footer&gt;"}],
  ar:[
   {t:"لوجو الموقع واسمه فوق",a:"header",why:"&lt;header&gt; logo &amp; site title."},
   {t:"روابط القايمة الرئيسية للموقع",a:"nav",why:"&lt;nav&gt; links (سؤال 7 في الـ Worksheet)."},
   {t:"المحتوى الأساسي الفريد للصفحة",a:"main",why:"main = المحتوى الأساسي، والـ screen reader بينط له."},
   {t:"خبر واحد كامل في موقع أخبار",a:"article",why:"article."},
   {t:"صندوق \"مواضيع ذات صلة\" على الجنب",a:"aside",why:"&lt;aside&gt; related."},
   {t:"حقوق النشر وبيانات التواصل تحت",a:"footer",why:"&lt;footer&gt; copyright, contact."}],
  en:[
   {t:"The site logo and name at the top",a:"header",why:"&lt;header&gt; logo &amp; site title."},
   {t:"The site's main menu links",a:"nav",why:"&lt;nav&gt; links (worksheet question 7)."},
   {t:"The page's unique main content",a:"main",why:"main = the primary content; screen readers jump to it."},
   {t:"One complete story on a news site",a:"article",why:"article."},
   {t:"A \"related topics\" box at the side",a:"aside",why:"&lt;aside&gt; related."},
   {t:"Copyright and contact details at the bottom",a:"footer",why:"&lt;footer&gt; copyright, contact."}]},
 head:{choices:[{v:"Y",label:{ar:"سليم",en:"Sound"}},{v:"N",label:{ar:"فيه مشكلة",en:"Problem"}}],
  ar:[
   {t:"h1 ← h2 ← h3 ← h2",a:"Y",why:"الرجوع لمستوى أعلى عادي؛ مفيش مستوى اتنط."},
   {t:"h1 ← h4",a:"N",why:"Skipping levels hurts accessibility and SEO."},
   {t:"h1 ← h2 ← h1",a:"N",why:"Use exactly one &lt;h1&gt; per page."},
   {t:"h3 علشان \"عايز الخط أصغر\"",a:"N",why:"Never choose a heading level for its font size."},
   {t:"h1 ← h2 ← h2 ← h3",a:"Y",why:"hierarchy منطقية."}],
  en:[
   {t:"h1 → h2 → h3 → h2",a:"Y",why:"Going back up a level is fine; no level skipped."},
   {t:"h1 → h4",a:"N",why:"Skipping levels hurts accessibility and SEO."},
   {t:"h1 → h2 → h1",a:"N",why:"Use exactly one &lt;h1&gt; per page."},
   {t:"h3 because \"I want smaller text\"",a:"N",why:"Never choose a heading level for its font size."},
   {t:"h1 → h2 → h2 → h3",a:"Y",why:"A logical hierarchy."}]},
 bi:{choices:[{v:"B",label:"Block"},{v:"I",label:"Inline"}],
  ar:[
   {t:"&lt;ul&gt;",a:"B",why:"Block example."},{t:"&lt;em&gt;",a:"I",why:"Inline example."},
   {t:"&lt;h3&gt;",a:"B",why:"&lt;h1&gt;-&lt;h6&gt; block."},{t:"&lt;img&gt;",a:"I",why:"Inline example في السلايد."},
   {t:"&lt;section&gt;",a:"B",why:"Block example."},{t:"&lt;a&gt;",a:"I",why:"Inline example."}],
  en:[
   {t:"&lt;ul&gt;",a:"B",why:"Block example."},{t:"&lt;em&gt;",a:"I",why:"Inline example."},
   {t:"&lt;h3&gt;",a:"B",why:"&lt;h1&gt;-&lt;h6&gt; are block."},{t:"&lt;img&gt;",a:"I",why:"Inline on the slide."},
   {t:"&lt;section&gt;",a:"B",why:"Block example."},{t:"&lt;a&gt;",a:"I",why:"Inline example."}]},
 ent:{choices:[{v:"lt",label:"&amp;lt;"},{v:"gt",label:"&amp;gt;"},{v:"amp",label:"&amp;amp;"},{v:"nbsp",label:"&amp;nbsp;"},{v:"copy",label:"&amp;copy;"}],
  ar:[
   {t:"علامة &lt; كنص",a:"lt",why:"Literal less-than sign."},
   {t:"© 2026 ECU في الـ footer",a:"copy",why:"Copyright symbol."},
   {t:"\"Tom &amp; Jerry\"",a:"amp",why:"Ampersand."},
   {t:"مسافة بين \"10\" و \"km\" متتقسمش لسطرين",a:"nbsp",why:"a space that won't wrap."},
   {t:"علامة &gt; كنص",a:"gt",why:"Literal greater-than sign."}],
  en:[
   {t:"A &lt; sign as text",a:"lt",why:"Literal less-than sign."},
   {t:"© 2026 ECU in the footer",a:"copy",why:"Copyright symbol."},
   {t:"\"Tom &amp; Jerry\"",a:"amp",why:"Ampersand."},
   {t:"A space between \"10\" and \"km\" that mustn't split across lines",a:"nbsp",why:"A space that won't wrap."},
   {t:"A &gt; sign as text",a:"gt",why:"Literal greater-than sign."}]},
 url:{choices:[{v:"A",label:"Absolute"},{v:"R",label:"Relative"}],
  ar:[
   {t:"about.html",a:"R",why:"Path relative to the current file."},
   {t:"https://example.com/about.html",a:"A",why:"Full address including protocol and domain."},
   {t:"../images/logo.png",a:"R",why:"مثال relative من السلايد."},
   {t:"https://developer.mozilla.org",a:"A",why:"فيه scheme و domain."},
   {t:"css/style.css",a:"R",why:"مسار جوه المشروع."}],
  en:[
   {t:"about.html",a:"R",why:"A path relative to the current file."},
   {t:"https://example.com/about.html",a:"A",why:"Full address including protocol and domain."},
   {t:"../images/logo.png",a:"R",why:"The slide's relative example."},
   {t:"https://developer.mozilla.org",a:"A",why:"Has a scheme and domain."},
   {t:"css/style.css",a:"R",why:"A path within the project."}]},
 alt:{choices:[{v:"G",label:{ar:"كويس",en:"Good"}},{v:"B",label:{ar:"وحش",en:"Bad"}}],
  ar:[
   {t:"alt=\"image1.jpg\"",a:"B",why:"A screen reader reads a filename — no information."},
   {t:"alt=\"Line chart: user growth 2020–2025\"",a:"G",why:"Says what the image shows and why it matters."},
   {t:"alt=\"\" على خط زخرفي فاصل",a:"G",why:"decorative: empty but present."},
   {t:"alt=\"image\"",a:"B",why:"not just 'image'."},
   {t:"alt=\"cheap phones best phones buy phones Egypt\"",a:"B",why:"Never stuff alt text with keywords."},
   {t:"alt=\"\" على صورة رسم بياني فيه نتايج الامتحان",a:"B",why:"never leave it empty for meaningful images."}],
  en:[
   {t:"alt=\"image1.jpg\"",a:"B",why:"A screen reader reads a filename — no information."},
   {t:"alt=\"Line chart: user growth 2020–2025\"",a:"G",why:"Says what the image shows and why it matters."},
   {t:"alt=\"\" on a decorative divider line",a:"G",why:"Decorative: empty but present."},
   {t:"alt=\"image\"",a:"B",why:"Not just 'image'."},
   {t:"alt=\"cheap phones best phones buy phones Egypt\"",a:"B",why:"Never stuff alt text with keywords."},
   {t:"alt=\"\" on a chart showing exam results",a:"B",why:"Never leave it empty for meaningful images."}]},
 fmt:{choices:[{v:"jpg",label:"JPEG"},{v:"png",label:"PNG"},{v:"svg",label:"SVG"},{v:"webp",label:"WebP"}],
  ar:[
   {t:"صورة فوتوغرافية من رحلة",a:"jpg",why:"JPEG: Photographs."},
   {t:"أيقونة لازم تبان حادة على أي مقاس",a:"svg",why:"Vector — scales to any size."},
   {t:"جرافيك محتاج خلفية شفافة",a:"png",why:"Graphics needing transparency."},
   {t:"صور عامة لموقع حديث وعايزها أصغر حجم بنفس الجودة",a:"webp",why:"Often smaller than JPEG/PNG at similar quality."}],
  en:[
   {t:"A photograph from a trip",a:"jpg",why:"JPEG: photographs."},
   {t:"An icon that must look sharp at any size",a:"svg",why:"Vector — scales to any size."},
   {t:"A graphic that needs a transparent background",a:"png",why:"Graphics needing transparency."},
   {t:"General images on a modern site, smallest file at the same quality",a:"webp",why:"Often smaller than JPEG/PNG at similar quality."}]}
},

final:{
ar:[
 {text:"أنهي element لازم يتستخدم مرة واحدة بالظبط في الصفحة عشان يمثّل موضوعها الرئيسي؟",opts:["&lt;h6&gt;","&lt;title&gt;","&lt;h1&gt;","&lt;header&gt;"],correct:2,part:"p5",why:"Use exactly one &lt;h1&gt; per page — it should describe the page's main topic."},
 {text:"أنهي attribute في &lt;img&gt; أساسي للـ accessibility؟",opts:["src","alt","width","loading"],correct:1,part:"p13",why:"alt text is read aloud by screen readers."},
 {text:"أنهي نسخة HTML جابت semantic elements زي &lt;header&gt; و &lt;nav&gt; و &lt;article&gt;؟",opts:["HTML 2.0","HTML 4.01","XHTML","HTML5"],correct:3,part:"p4",why:"HTML5 introduced elements that describe the ROLE of a section."},
 {text:"أنهي element بيلف مجموعة روابط التنقل الرئيسية في الصفحة؟",opts:["&lt;menu&gt;","&lt;nav&gt;","&lt;links&gt;","&lt;aside&gt;"],correct:1,part:"p4",why:"&lt;nav&gt; links في رسمة السلايد."},
 {text:"أنهي element بيشيل عنصر واحد جوه &lt;ol&gt; أو &lt;ul&gt;؟",opts:["&lt;li&gt;","&lt;item&gt;","&lt;point&gt;","&lt;dt&gt;"],correct:0,part:"p10",why:"each item is wrapped in &lt;li&gt; (list item)."},
 {text:"الـ DOM هو:",opts:["ملف CSS","tree representation للصفحة في الذاكرة بيتبني من الـ HTML","لغة برمجة","صيغة صور"],correct:1,part:"p2",why:"an in-memory tree representation of the page called the DOM (Document Object Model)."},
 {text:"قيمة الـ attribute لازم تبقى:",opts:["بالكابيتال","always in quotes","من غير مسافات","رقم"],correct:1,part:"p3",why:"attribute value: always in quotes."},
 {text:"الـ viewport في &lt;meta&gt; بيعمل إيه؟",opts:["بيحدد الـ character encoding","Controls responsive scaling on mobile screens","بيلخص الصفحة لمحركات البحث","بيحدد عنوان التاب"],correct:1,part:"p3",why:"viewport: Controls responsive scaling on mobile screens. الـ encoding هو charset."},
 {text:"&lt;hr&gt; معناه semantically:",opts:["خط زخرفي بس","A topic shift (thematic break)","سطر فاضي","نهاية الصفحة"],correct:1,part:"p6",why:"visually a horizontal line, semantically a topic shift."},
 {text:"&lt;ol start=\"3\" type=\"A\"&gt; فيها 3 عناصر. أول عنصر هيترقّم:",opts:["3","A","C","III"],correct:2,part:"p10",why:"type=\"A\" حروف، و start=\"3\" يبدأ من الحرف التالت: C."},
 {text:"لما تستخدم target=\"_blank\" تضيف معاه:",opts:["title=\"new\"","rel=\"noopener noreferrer\"","href=\"#\"","alt=\"\""],correct:1,part:"p12",why:"also add rel=\"noopener noreferrer\" for security and performance reasons."},
 {text:"ليه width و height مهمين في &lt;img&gt; حتى قبل CSS؟",opts:["بيخلّوا الصورة أوضح","بيحجزوا مكانها قبل التحميل فيمنعوا layout shift","بيصغّروا حجم الملف","مطلوبين للـ SEO"],correct:1,part:"p13",why:"help the browser reserve space before the image loads, preventing layout shift."},
 {text:"PNG أحسن من JPEG امتى؟",opts:["للصور الفوتوغرافية","للجرافيك اللي محتاج شفافية","عشان الحجم أصغر","للـ vector"],correct:1,part:"p14",why:"PNG: Graphics needing transparency — Lossless, larger files than JPEG."},
 {text:"HTML لوحدها مش بتقدر:",opts:["تعرض نص","تعمل links","تتفاعل مع clicks أو تتحقق من input من غير reload","تعرض صور"],correct:2,part:"p15",why:"HTML is static: it cannot react to clicks, validate form input... (that's JavaScript)."},
 {text:"المسافات بين العناصر في الـ browser بتيجي من فين؟",opts:["من الـ Enter والمسافات في الكود","من الـ tags والـ CSS","من الـ DOCTYPE","من الـ charset"],correct:1,part:"p6",why:"spacing in the browser comes from tags and CSS, not from how you format your source file."}],
en:[
 {text:"Which element should be used exactly once per page to represent its main topic?",opts:["&lt;h6&gt;","&lt;title&gt;","&lt;h1&gt;","&lt;header&gt;"],correct:2,part:"p5",why:"Use exactly one &lt;h1&gt; per page — it should describe the page's main topic."},
 {text:"Which attribute of &lt;img&gt; is essential for accessibility?",opts:["src","alt","width","loading"],correct:1,part:"p13",why:"alt text is read aloud by screen readers."},
 {text:"Which HTML version introduced semantic elements like &lt;header&gt;, &lt;nav&gt; and &lt;article&gt;?",opts:["HTML 2.0","HTML 4.01","XHTML","HTML5"],correct:3,part:"p4",why:"HTML5 introduced elements that describe the ROLE of a section."},
 {text:"Which element wraps a page's primary group of navigation links?",opts:["&lt;menu&gt;","&lt;nav&gt;","&lt;links&gt;","&lt;aside&gt;"],correct:1,part:"p4",why:"&lt;nav&gt; links in the slide's figure."},
 {text:"Which element holds one item inside an &lt;ol&gt; or &lt;ul&gt;?",opts:["&lt;li&gt;","&lt;item&gt;","&lt;point&gt;","&lt;dt&gt;"],correct:0,part:"p10",why:"Each item is wrapped in &lt;li&gt; (list item)."},
 {text:"The DOM is:",opts:["A CSS file","An in-memory tree of the page built from the HTML","A programming language","An image format"],correct:1,part:"p2",why:"An in-memory tree representation of the page called the DOM (Document Object Model)."},
 {text:"An attribute value must be:",opts:["In capitals","Always in quotes","Without spaces","A number"],correct:1,part:"p3",why:"Attribute value: always in quotes."},
 {text:"What does viewport in &lt;meta&gt; do?",opts:["Sets the character encoding","Controls responsive scaling on mobile screens","Summarises the page for search engines","Sets the tab title"],correct:1,part:"p3",why:"viewport: controls responsive scaling on mobile screens. Encoding is charset."},
 {text:"Semantically, &lt;hr&gt; means:",opts:["A decorative line only","A topic shift (thematic break)","An empty line","The end of the page"],correct:1,part:"p6",why:"Visually a horizontal line, semantically a topic shift."},
 {text:"&lt;ol start=\"3\" type=\"A\"&gt; has three items. The first item is labelled:",opts:["3","A","C","III"],correct:2,part:"p10",why:"type=\"A\" uses letters and start=\"3\" begins at the third letter: C."},
 {text:"When you use target=\"_blank\", you also add:",opts:["title=\"new\"","rel=\"noopener noreferrer\"","href=\"#\"","alt=\"\""],correct:1,part:"p12",why:"Also add rel=\"noopener noreferrer\" for security and performance reasons."},
 {text:"Why do width and height matter on &lt;img&gt; even before CSS?",opts:["They sharpen the image","They reserve its space before loading, preventing layout shift","They shrink the file","SEO requires them"],correct:1,part:"p13",why:"They help the browser reserve space before the image loads, preventing layout shift."},
 {text:"When is PNG better than JPEG?",opts:["For photographs","For graphics needing transparency","For a smaller file","For vectors"],correct:1,part:"p14",why:"PNG: graphics needing transparency — lossless, larger files than JPEG."},
 {text:"HTML alone cannot:",opts:["Show text","Make links","React to clicks or validate input without a reload","Show images"],correct:2,part:"p15",why:"HTML is static: it cannot react to clicks, validate form input… (that's JavaScript)."},
 {text:"Where does spacing between elements in the browser come from?",opts:["Enter presses and spaces in the source","Tags and CSS","The DOCTYPE","The charset"],correct:1,part:"p6",why:"Spacing in the browser comes from tags and CSS, not from how you format your source file."}]
},

keyPoints:{
ar:[
 "HTML = structure و meaning مش appearance. مش لغة برمجة (no variables, loops, logic).",
 "الـ pipeline: Parse HTML (DOM) ← Apply CSS ← Layout ← Paint.",
 "Element = opening tag (+ attributes name=\"value\" بين quotes) + content + closing tag. Void: br, hr, img, meta, input. Lowercase convention.",
 "Semantic: header, nav, main, section, article, aside, footer. semantic الأول، و div لو مفيش أدق. الـ screen reader بينط لـ nav و main.",
 "h1 واحد بس، المستوى حسب الـ outline مش الحجم، ومتنطّش مستويات. الـ whitespace الزيادة بيتدمج.",
 "strong = importance، em = stressed emphasis، mark = highlight. Entities: &amp;lt; &amp;gt; &amp;amp; &amp;nbsp; &amp;copy;.",
 "ul (ترتيب ملوش معنى) / ol (ترتيب مهم، start و type). الـ nested list جوه li، 2–3 مستويات.",
 "Relative (about.html) مقابل absolute (https://...). _blank + rel=\"noopener noreferrer\". href=\"#id\". alt وصف (≤125)، وزخرفي alt=\"\". JPEG صور، PNG شفافية، SVG لوجو، WebP عام."],
en:[
 "HTML = structure and meaning, not appearance. Not a programming language (no variables, loops, logic).",
 "The pipeline: Parse HTML (DOM) → Apply CSS → Layout → Paint.",
 "Element = opening tag (+ attributes name=\"value\" in quotes) + content + closing tag. Void: br, hr, img, meta, input. Lowercase by convention.",
 "Semantic: header, nav, main, section, article, aside, footer. Semantic first, div only if nothing fits. Screen readers jump to nav and main.",
 "One h1 only; pick levels by outline, not size; don't skip levels. Extra whitespace collapses.",
 "strong = importance, em = stressed emphasis, mark = highlight. Entities: &amp;lt; &amp;gt; &amp;amp; &amp;nbsp; &amp;copy;.",
 "ul (order meaningless) / ol (order matters; start and type). A nested list goes inside li; 2–3 levels.",
 "Relative (about.html) vs absolute (https://…). _blank + rel=\"noopener noreferrer\". href=\"#id\". alt describes (≤125); decorative alt=\"\". JPEG photos, PNG transparency, SVG logos, WebP general."]
},

glossary:[
 ["Markup","لف المحتوى في tags بتوصف هو إيه","Wrapping content in tags that describe what it is"],
 ["DOM","Document Object Model: شجرة الصفحة في الذاكرة","Document Object Model: the page's in-memory tree"],
 ["Parsing","قراية الـ HTML من فوق لتحت","Reading the HTML top to bottom"],
 ["Paint","رسم البكسلات على الشاشة","Drawing pixels on screen"],
 ["Void element","element من غير closing tag ولا content","An element with no closing tag or content"],
 ["viewport","meta بيتحكم في الـ scaling على الموبايل","Meta controlling scaling on mobile screens"],
 ["Semantic element","tag بيوصف دور الجزء","A tag describing a region's role"],
 ["Div soup","صفحة كلها div من غير معنى","A page made of meaningless divs"],
 ["&lt;main&gt;","المحتوى الأساسي للصفحة","The page's primary content"],
 ["Thematic break","&lt;hr&gt;: تغيير موضوع","&lt;hr&gt;: a topic shift"],
 ["Whitespace collapsing","دمج المسافات والسطور الزيادة في الكود","Merging extra spaces and line breaks in the source"],
 ["&lt;em&gt;","stressed emphasis (italic by default)","Stressed emphasis (italic by default)"],
 ["&lt;mark&gt;","تظليل النص المهم في السياق","Highlighting text relevant in context"],
 ["Entity","كود لرمز HTML بيفهمه كـ markup (&amp;lt;)","A code for a character HTML would read as markup (&amp;lt;)"],
 ["&amp;nbsp;","مسافة مش بتتقسم","A space that won't wrap"],
 ["start / type","بداية الترقيم / شكله في &lt;ol&gt;","Where numbering starts / its style in &lt;ol&gt;"],
 ["Absolute URL","عنوان كامل بالـ protocol والـ domain","A full address with protocol and domain"],
 ["Relative URL","مسار نسبةً لمكان الملف الحالي","A path relative to the current file"],
 ["rel=\"noopener noreferrer\"","مع _blank للأمان والأداء","Paired with _blank for security and performance"],
 ["Layout shift","الصفحة بتتحرك لما الصورة تحمّل","The page jumping as an image loads"],
 ["Decorative image","صورة مش بتضيف معلومة: alt=\"\"","An image adding no information: alt=\"\""],
 ["Lossy / Lossless","ضغط بيفقد جودة / من غير فقد","Compression that loses quality / without loss"],
 ["Vector","بيكبر لأي مقاس من غير ما يبوظ (SVG)","Scales to any size without loss (SVG)"]
],

tables:[
 {title:{ar:"صيغ الصور",en:"Image formats"},head:{ar:["Format","Best For","Notes"],en:["Format","Best For","Notes"]},en:[0],
  rows:[["JPEG (.jpg)","Photographs","Lossy, smaller files"],["PNG (.png)","Graphics needing transparency","Lossless, larger than JPEG"],["SVG (.svg)","Logos, icons, simple illustrations","Vector, scales with no loss"],["WebP (.webp)","General use, modern browsers","Often smaller at similar quality"]]},
 {title:{ar:"HTML Entities",en:"HTML entities"},head:{ar:["Entity","Renders As"],en:["Entity","Renders As"]},en:[0],
  rows:[["&amp;lt;","&lt;"],["&amp;gt;","&gt;"],["&amp;amp;","&amp;"],["&amp;nbsp;","non-breaking space"],["&amp;copy;","©"]]},
 {title:{ar:"Absolute مقابل Relative",en:"Absolute vs relative"},head:{ar:["","Absolute","Relative"],en:["","Absolute","Relative"]},en:[],
  rows:[[{ar:"شكله",en:"Form"},"https://example.com/about.html","about.html, ../images/logo.png"],[{ar:"بيشتغل",en:"Works"},{ar:"من أي حتة",en:"From anywhere"},{ar:"جوه المشروع بس",en:"Only within the project"}],[{ar:"بيبوظ لو",en:"Breaks if"},{ar:"غيّرت الـ domain",en:"You rename the domain"},{ar:"—",en:"—"}]]}
]
};
