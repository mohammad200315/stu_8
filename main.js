// CSS مربوط عبر <link> في index.html

// ============================================================
// بيانات المواقع الستة
// ============================================================
const SITES = [
  {
    id: 'petra',
    name: 'البترا',
    region: 'معان · الجنوب',
    era: 'نبطي',
    tagline: 'المدينة الوردية المنحوتة في الصخر',
    description: 'عاصمة الأنباط وأحد عجائب الدنيا السبع. تضم الخزنة، الدير، والشارع المعمّد. أُدرجت في التراث العالمي عام 1985.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Treasury_petra_crop.jpeg/1920px-Treasury_petra_crop.jpeg',
    fullDay: 90,
    halfDay: 50,
    bestTime: 'الربيع (مارس-مايو) والخريف (سبتمبر-نوفمبر)',
    tips: 'ابدأ صباحاً الباكر لتجنب الحرارة، واحمل ماءً كافياً.'
  },
  {
    id: 'jerash',
    name: 'جرش',
    region: 'جرش · الشمال',
    era: 'روماني',
    tagline: 'أفضل مدينة رومانية محفوظة خارج إيطاليا',
    description: 'مدينة الديكابوليس الرومانية. تضم قوس هادريان، الساحة البيضاوية، شارع الأعمدة، ومعبد أرتميس. تُقام فيها مهرجانات صيفية.',
    image: 'images/jaresh.jpg',
    fullDay: 50,
    halfDay: 35,
    bestTime: 'الربيع والخريف، وتجنب الظهيرة صيفاً',
    tips: 'تبعد 48 كم عن عمّان، ويمكن دمجها مع عجلون في يوم واحد.'
  },
  {
    id: 'ummqais',
    name: 'أم قيس',
    region: 'إربد · أقصى الشمال',
    era: 'روماني',
    tagline: 'جدارا الرومانية بإطلالة على الجولان',
    description: 'من مدن الديكابوليس، مبنية من البازلت الأسود. تضم مسرحاً غربياً ونفقاً مائياً، وإطلالة بانورامية على بحيرة طبريا.',
    image: 'images/em.jpeg',
    fullDay: 45,
    halfDay: 25,
    bestTime: 'الربيع (طقس لطيف وخضرة)',
    tips: 'احجز مرشداً لشرح الطبقات الحضارية للموقع.'
  },
  {
    id: 'ajloun',
    name: 'قلعة عجلون',
    region: 'عجلون · الشمال',
    era: 'أيوبي',
    tagline: 'قلعة الربض بين غابات الصنوبر',
    description: 'بناها عز الدين أسامة بأمر صلاح الدين عام 1184م لصد الصليبيين. تضم أبراجاً وخندقاً محفوراً في الصخر.',
    image: 'images/ajl.jpeg',
    fullDay: 40,
    halfDay: 20,
    bestTime: 'الربيع والخريف (الغابات خضراء)',
    tips: 'يمكن دمجها مع جرش في نفس اليوم (تبعد 75 كم عن عمّان).'
  },
  {
    id: 'karak',
    name: 'قلعة الكرك',
    region: 'الكرك · الوسط',
    era: 'صليبي/أيوبي',
    tagline: 'من أكبر قلاع الشرق الأوسط',
    description: 'بناها الصليبيون ثم حررها صلاح الدين. تضم ممرات سرية وقاعات ومتحفاً، وتُعد نموذجاً للعمارة العسكرية.',
    image: 'images/ka.jpeg',
    fullDay: 50,
    halfDay: 30,
    bestTime: 'الربيع والخريف',
    tips: 'على طريق الملوك، يمكن دمجها مع الشوبك.'
  },
  {
    id: 'wadiram',
    name: 'وادي رم',
    region: 'العقبة · الجنوب',
    era: 'صحراوي/نبطي',
    tagline: 'جوهرة الصحراء الأردنية',
    description: 'محمية طبيعية وثقافية، تضم 25,000 رسم صخري تعود لـ12,000 سنة. تشتهر بمناظرها الصحراوية والجبال الرملية.',
    image: 'images/ram.jpeg',
    fullDay: 70,
    halfDay: 40,
    bestTime: 'الربيع والخريف (تجنب الصيف الحار)',
    tips: 'جرّب التخييم ورحلات الجيب، والتصوير عند الغروب.'
  }
];

// المعالم داخل كل موقع
const SITE_LANDMARKS = {
  petra: [
    ['الخزنة', 'الواجهة الأشهر للبترا والمنحوتة في الصخر الوردي.'],
    ['السيق', 'ممر صخري طبيعي بطول يقارب 1.2 كم يقود إلى قلب المدينة.'],
    ['الدير', 'مبنى ضخم في أعلى الجبل، ويحتاج الوصول إليه إلى صعود طويل.'],
    ['الشارع المعمّد', 'محور المدينة التجاري وتظهر على جانبيه الأعمدة والواجهات.'],
    ['المقابر الملكية', 'مجموعة من الواجهات المنحوتة على سفح جبل المذبح.']
  ],
  jerash: [
    ['قوس هادريان', 'بوابة أثرية ضخمة عند مدخل المدينة الرومانية.'],
    ['الساحة البيضاوية', 'ساحة فريدة تحيط بها الأعمدة وتشكل قلب جرش.'],
    ['شارع الأعمدة', 'طريق حجري طويل يصل بين أهم مباني المدينة.'],
    ['معبد أرتميس', 'معبد مرتفع مخصص لإلهة المدينة وحاميتها.'],
    ['المسرح الجنوبي', 'مسرح روماني واسع بإطلالة على المدينة القديمة.']
  ],
  ummqais: [
    ['المسرح الغربي', 'مسرح بازلتي محفوظ بإطلالة واسعة على بحيرة طبريا.'],
    ['شارع الأعمدة', 'طريق حجري يقود بين بقايا المدينة الرومانية.'],
    ['الكنيسة البازلتية', 'بقايا كنيسة مبنية من الحجر الأسود المحلي.'],
    ['الحمامات الرومانية', 'مجمع حمامات يوضح نظام الحياة العامة في جدارا.'],
    ['الإطلالة البانورامية', 'نقطة مشاهدة تجمع بحيرة طبريا ووادي اليرموك.']
  ],
  ajloun: [
    ['البرج الأول', 'جزء من منظومة الدفاع والتحصين في القلعة الأيوبية.'],
    ['الخندق', 'خندق عميق منحوت حول القلعة لزيادة الحماية.'],
    ['قاعة القائد', 'مساحة داخلية تعرض طبيعة الحياة العسكرية في القلعة.'],
    ['الأبراج والبوابات', 'ممرات وأبراج تمنح إطلالات على غابات عجلون.']
  ],
  karak: [
    ['القلعة العليا', 'أقسام دفاعية مرتفعة تكشف موقع القلعة الاستراتيجي.'],
    ['الخندق', 'فاصل دفاعي عميق يحيط بأجزاء من القلعة.'],
    ['الممرات السرية', 'ممرات وأقبية حجرية تحتفظ بجو العمارة العسكرية.'],
    ['المتحف الأثري', 'معروضات تشرح تاريخ الكرك والقلعة عبر العصور.']
  ],
  wadiram: [
    ['وادي الحِجر', 'تشكيلات صخرية ومسارات طبيعية بين الجبال الرملية.'],
    ['جسر أم فروث', 'قوس صخري طبيعي شهير وموقع مفضل للتصوير.'],
    ['نقوش الحمام', 'رسوم ونقوش صخرية توثق حضور الإنسان القديم.'],
    ['معبد النبطية', 'بقايا أثرية قرب الينابيع القديمة في وادي رم.'],
    ['مخيم بدوي', 'تجربة ثقافية للتعرّف على الضيافة والحياة الصحراوية.']
  ]
};

// ============================================================
// App — الهيكل الرئيسي
// ============================================================
function App() {
  const slidesHTML = SITES.map((site, i) => `
    <div class="hero-slide${i === 0 ? ' active' : ''}" style="background-image:url('${site.image}')"></div>
  `).join('');

  const dotsHTML = SITES.map((site, i) => `
    <button class="dot${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="${site.name}"></button>
  `).join('');

  return `<div class="app">
    <header class="topbar">
      <a class="brand" href="#home">
        <span class="brand-mark">ع</span>
        <span><b>دليلي الذكي</b><small>الأردن · 6 مواقع أثرية</small></span>
      </a>
      <nav>
        <a href="#places">المعالم</a>
        <a href="#planner">خطتي</a>
        <a href="#guide">اسأل الدليل</a>
        <a href="#submission">ملف المشاركة</a>
        <a href="#care">سياحة مسؤولة</a>
      </nav>
      <button class="access-btn" id="fontToggle" title="تكبير النص">A+ <span>إتاحة</span></button>
    </header>

    <main>
      <!-- Hero -->
      <section class="hero" id="home">
        <div class="hero-slider" id="heroSlider">
          ${slidesHTML}
        </div>
        <div class="hero-overlay"></div>
        <div class="hero-copy">
         
          <h1>اكتشف الأردن<br><em>بطريقتك.</em></h1>
          <p class="hero-lead">دليل ذكي يأخذك عبر ستة مواقع أثرية رئيسية، ويصمم لك رحلة تجمع التاريخ النبطي والروماني والإسلامي، مع السياحة المسؤولة.</p>
          <div class="hero-actions">
            <a class="btn primary" href="#planner">صمّم رحلتك <span>←</span></a>
            <button class="text-btn" id="speakHero">استمع إلى المقدمة <span>◖</span></button>
          </div>
          
        </div>
        <div class="hero-dots" id="heroDots">
          ${dotsHTML}
        </div>
      </section>

      <!-- About -->
      <section class="about section" id="about">
        <div class="about-copy">
          <p class="eyebrow">من نحن</p>
          <h2>نقرّب تاريخ الأردن<br><em>إلى كل مسافر.</em></h2>
          <p>دليلي الذكي منصة سياحية عربية تساعدك على اكتشاف الأردن بطريقة سهلة وتفاعلية. نجمع بين القصص التاريخية، التخطيط الذكي، وإرشادات السياحة المسؤولة لتصنع رحلة تناسب وقتك واهتماماتك.</p>
          <a class="btn primary" href="#places">ابدأ الاستكشاف <span>←</span></a>
        </div>
        <div class="about-values">
          <article><span>01</span><h3>معلومة موثوقة</h3><p>محتوى مبسّط عن الحضارات والمواقع الأردنية.</p></article>
          <article><span>02</span><h3>رحلة على ذوقك</h3><p>اقتراحات مرنة حسب الوقت والاهتمام والميزانية.</p></article>
          <article><span>03</span><h3>سياحة مسؤولة</h3><p>نصائح تحافظ على التراث وتدعم المجتمعات المحلية.</p></article>
        </div>
      </section>

      <!-- Intro strip -->
      <section class="intro-strip">
        
        <div>
          <p class="eyebrow">لماذا الأردن؟</p>
          <h2>حيث تحكي<br>الحضارات.</h2>
        </div>
        <p>في الأردن، تمشي بين طبقات تاريخية متتالية: نبطية، رومانية، بيزنطية، إسلامية. اختر ما يناسبك، واترك لنا ترتيب التفاصيل.</p>
        <div class="mini-stats">
          <div><b>06</b><small>مواقع رئيسية</small></div>
          <div><b>07</b><small>مواقع تراث عالمي</small></div>
          <div><b>100%</b><small>قابل للتخصيص</small></div>
        </div>
      </section>

      <!-- Places -->
      <section class="places section" id="places">
        <div class="section-head">
          <div>
            <p class="eyebrow">مواقع لا تفوّتها</p>
            <h2>حكاية المكان<br><em>تبدأ من هنا.</em></h2>
          </div>
        </div>
        <div class="place-grid">
          ${SITES.map(site => `
            <article class="place-card">
              <div class="place-photo" style="background-image:url('${site.image}')">
                <span class="tag">${site.era}</span>
                <button class="round-btn speak" data-text="${site.description}">◖</button>
              </div>
              <div class="place-body">
                <p class="card-kicker">📍 ${site.region}</p>
                <h3>${site.name}</h3>
                <p>${site.description}</p>
                <div class="landmark-list">
                  <div class="landmark-title"><b>أهم المعالم داخل الموقع</b><span>${(SITE_LANDMARKS[site.id] || []).length} معالم</span></div>
                  ${(SITE_LANDMARKS[site.id] || []).map(([title, detail]) => `<details><summary>${title}<span>＋</span></summary><p>${detail}</p></details>`).join('')}
                </div>
                <div class="card-foot">
                  <span>🕒 ${site.bestTime.split('،')[0]}</span>
                  <a href="#guide">اسأل الدليل ↗</a>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- Interactive map -->
      <section class="interactive-map section" id="map">
        <div class="section-head">
          <div>
            <p class="eyebrow">خريطة الأردن الأثرية</p>
            <h2>خطّط بصريًا،<br><em>واختر محطتك التالية.</em></h2>
            <p class="section-intro">اضغط على أي علامة لرؤية نبذة عن الموقع، ثم انتقل إلى بطاقته لمعرفة المعالم الموجودة داخله.</p>
          </div>
          <button class="btn outline" id="mapLocate">استخدم موقعي ⌖</button>
        </div>
        <div class="map-layout">
          <div id="jordanMap" class="jordan-map" aria-label="خريطة تفاعلية للمواقع الأثرية في الأردن"></div>
          <aside class="map-legend"><b>المواقع على الخريطة</b>${SITES.map(site => `<a href="#${site.id}" data-map-site="${site.id}"><span></span>${site.name}<small>${site.region}</small></a>`).join('')}<p id="mapStatus">اختر علامة على الخريطة للبدء.</p></aside>
        </div>
      </section>

      <!-- Planner -->
      <section class="planner section" id="planner">
        <div class="planner-copy">
          <p class="eyebrow">مرشدك في التخطيط</p>
          <h2>رحلتك في الأردن،<br><em>مرتبة على ذوقك.</em></h2>
          <p>اختر المدة والاهتمام والميزانية، وسنقترح لك مساراً أولياً يمكنك تعديله كما تشاء.</p>
          <div class="controls">
            <label>كم لديك من الوقت؟
              <select id="duration">
                <option value="1">يوم واحد</option>
                <option value="2" selected>يومان</option>
                <option value="3">3 أيام</option>
                <option value="5">5 أيام</option>
              </select>
            </label>
            <label>ما الذي تحبه أكثر؟
              <select id="interest">
                <option value="mix">مزيج من التاريخ والثقافة</option>
                <option value="history">التاريخ والقصص</option>
                <option value="nature">المشي والتصوير</option>
                <option value="family">رحلة عائلية مريحة</option>
              </select>
            </label>
            <label>ميزانيتك التقريبية (دولار)؟
              <select id="budget">
                <option value="low">أقل من 300$</option>
                <option value="mid" selected>300 - 800$</option>
                <option value="high">أكثر من 800$</option>
              </select>
            </label>
          </div>
          <button class="btn primary" id="buildPlan">أنشئ خطتي <span>✦</span></button>
        </div>
        <div class="route-card">
          <div class="route-top">
            <span>مسار مقترح</span>
            <b id="planLabel">يومان · جاهز</b>
          </div>
          <div class="route-map">
            <div class="map-lines"></div>
            <div class="map-node n1"><i>01</i><span>عمّان</span></div>
            <div class="map-node n2"><i>02</i><span>جرش</span></div>
            <div class="map-node n3"><i>03</i><span>البترا</span></div>
            <div class="map-node n4"><i>04</i><span>وادي رم</span></div>
          </div>
          <div class="route-list" id="routeList"></div>
        </div>
      </section>

      <!-- Guide / Chat -->
      <section class="guide section" id="guide">
        <div class="guide-inner">
          <div class="guide-intro">
            <p class="eyebrow">مرشدك الذكي</p>
            <h2>اسأل.<br><em>واكتشف أكثر.</em></h2>
            <p>اسأل عن أي معلم داخل المواقع، أو أخبرني بميزانيتك واهتمامك وسأقترح لك رحلة.</p>
            <div class="guide-features"><span>✓ معلومات عن المعالم</span><span>✓ اقتراحات رحلات</span><span>✓ إجابات فورية</span></div>
          </div>
          <div class="chat-column">
            <div class="question-panel">
              <div><b>أسئلة سريعة</b><small>اختر سؤالًا لبدء المحادثة</small></div>
              <div class="suggestions">
                <button>ما أهم معالم البترا؟</button>
                <button>كيف أصل إلى الدير؟</button>
                <button>ما أفضل وقت لزيارة جرش؟</button>
                <button>أريد رحلة 3 أيام بميزانية 600 دولار</button>
                <button>ما المواقع المناسبة للعائلات؟</button>
                <button>أين أجد نقوش وادي رم؟</button>
                <button>ما المواقع الدينية القريبة من عمّان؟</button>
                <button>قارن بين البترا وجرش</button>
              </div>
            </div>
          <div class="chat-box">
            <div class="chat-head">
              <span class="avatar">ع</span>
              <div>
                <b>دليل الأردن</b>
                <small><span class="live-dot"></span> ذكاء اصطناعي · جاهز للمساعدة</small>
              </div>
            </div>
            <div class="chat-messages" id="chatMessages">
              <div class="bubble bot">أهلًا! أنا دليلك في الأردن. أخبرني: ما نوع الرحلة التي تبحث عنها؟ (آثار، طبيعة، دينية، عائلية) وما ميزانيتك؟</div>
            </div>
            <form class="chat-form" id="chatForm">
              <input id="question" placeholder="اكتب سؤالك هنا..." autocomplete="off" />
              <button>إرسال ↑</button>
            </form>
          </div>
          </div>
        </div>
      </section>

      <!-- GPS -->
      <section class="gps section" id="gps">
        <div class="gps-card">
          <div class="gps-icon">⌖</div>
          <div class="gps-copy">
            <p class="eyebrow">موقعك في الرحلة</p>
            <h2>استخدم GPS للوصول<br><em>إلى أقرب معلم.</em></h2>
            <p>اسمح للمتصفح بتحديد موقعك الحالي، وسنساعدك على فتحه مباشرة في الخريطة.</p>
            <div class="gps-actions">
              <button class="btn primary" id="locateMe">تحديد موقعي <span>⌖</span></button>
              <a class="btn outline hidden" id="openMap" href="#" target="_blank" rel="noopener">افتح في الخريطة ↗</a>
            </div>
            <p class="gps-status" id="gpsStatus" role="status">لم يتم تحديد الموقع بعد.</p>
          </div>
          <div class="gps-points"><span>● عمّان</span><span>● جرش</span><span>● البترا</span><span>● وادي رم</span></div>
        </div>
      </section>

      <!-- Submission -->
      <section class="submission section" id="submission">
        <div class="section-head">
          <div>
            <p class="eyebrow">جاهز للتقديم</p>
            <h2>ملف المشاركة<br><em>مرتب وواضح.</em></h2>
            <p class="section-intro">هذه الصفحة تجمع العناصر التي تحتاجونها لتقديم مشروعكم. عدّلوا البيانات، أضيفوا الروابط، وتابعوا الأنشطة المنجزة.</p>
          </div>
          <span class="section-number">04</span>
        </div>
        <div class="submission-grid">
          <div class="brief-card">
            <div class="brief-top">
              <span class="tag dark-tag">فكرة المشروع</span>
              <span class="save-status" id="saveStatus">مسودة قابلة للتعديل</span>
            </div>
            <h3>دليلي الذكي – الأردن</h3>
            <p>منصة عربية تفاعلية تستخدم الذكاء الاصطناعي لمساعدة الزائر على اكتشاف المواقع الأثرية الأردنية، فهم تاريخها، اختيار مسار مناسب للميزانية والاهتمام، وزيارة المواقع بطريقة تحافظ على التراث.</p>
            <div class="brief-facts">
              <div><small>المشكلة</small><b>ضعف توفر منصة سياحية عربية تفاعلية وموحدة تساعد السياح على اكتشاف المواقع والتخطيط لرحلاتهم.</b></div>
              <div><small>الهدف</small><b>تحويل زيارة الأردن إلى تجربة تعليمية سهلة، شاملة، ومسؤولة.</b></div>
              <div><small>الفئة المستهدفة</small><b>الطلاب والعائلات والزوار العرب وذوو الإعاقة البصرية.</b></div>
              <div><small>القيمة للسياحة العربية</small><b>تعريف العالم بالتراث الأردني باللغة العربية وتشجيع السياحة المستدامة.</b></div>
            </div>
          </div>
          <div class="form-card">
            <div class="form-title">
              <span>بيانات الفريق</span>
              <small>حقول المشاركة الأساسية</small>
            </div>
            <div class="field-row">
              <label>اسم الفريق<input id="teamName" value="فريق دليلي الذكي" placeholder="اكتبوا اسم الفريق"></label>
              <label>قائد الفريق<input id="teamLeader" value="اكتب اسم القائد" placeholder="اسم القائد"></label>
            </div>
            <label>أسماء أعضاء الفريق والمشرف<input id="teamMembers" value="أضف أسماء الأعضاء والمشرف هنا" placeholder="الأسماء + المشرف"></label>
            <label>رابط المنتج الرقمي أو العينة<input id="productLink" value="https://" placeholder="رابط الموقع"></label>
            <label>رابط الفيديو التفسيري <small class="hint">بالعربية · لا يتجاوز 3 دقائق</small><input id="videoLink" value="https://" placeholder="رابط YouTube أو Drive"></label>
            <div class="form-actions">
              <button class="btn primary" id="saveSubmission">احفظ ملف المشاركة <span>✓</span></button>
              <span class="form-note">يمكنكم العودة والتعديل لاحقًا</span>
            </div>
          </div>
        </div>
        <div class="criteria-card">
          <div class="criteria-head">
            <div>
              <p class="eyebrow">قائمة التحقق</p>
              <h3>10 أنشطة منجزة على المنصة</h3>
            </div>
            <div class="progress-ring"><b id="activityCount">0</b><small>/ 10</small></div>
          </div>
          <div class="progress-bar"><i id="activityProgress"></i></div>
          <div class="activity-list" id="activityList">
            <label><input type="checkbox"> أتعرف على المواقع الأردنية وأحدد مشكلة سياحية حقيقية.</label>
            <label><input type="checkbox"> أجمع معلومات موثوقة عن البترا وجرش والمواقع الأخرى.</label>
            <label><input type="checkbox"> أصمم فكرة المرشد الذكي وأحدد الفئة المستهدفة.</label>
            <label><input type="checkbox"> أكتب أسئلة وأجوبة عربية للمرشد الذكي.</label>
            <label><input type="checkbox"> أبني بطاقة تعريفية لموقع أثري أردني.</label>
            <label><input type="checkbox"> أصمم مسار زيارة مناسبًا للوقت والميزانية.</label>
            <label><input type="checkbox"> أضيف ميزة صوتية أو إتاحة لذوي الإعاقة.</label>
            <label><input type="checkbox"> أضيف نصائح للسياحة المستدامة وحماية المواقع.</label>
            <label><input type="checkbox"> أختبر الموقع مع زميل وأسجل الملاحظات.</label>
            <label><input type="checkbox"> أجهز العرض والفيديو التفسيري وأراجع المصادر.</label>
          </div>
          <p class="criteria-note">نصيحة: صوّروا مراحل العمل والاختبارات لتوضيح كيف تطور المشروع من فكرة إلى منتج.</p>
        </div>
      </section>

      <!-- Care -->
      <section class="care" id="care">
        <div class="care-icon">♧</div>
        <div>
          <p class="eyebrow">اترك أثرًا طيبًا</p>
          <h2>السياحة المسؤولة<br>جزء من الرحلة.</h2>
          <p>استخدم المسارات المحددة، خفّف البلاستيك، اشترِ من أهل المنطقة، ولا تترك خلفك سوى الذكرى.</p>
        </div>
        <a class="btn outline" href="#places">تعرّف على المواقع <span>←</span></a>
      </section>
    </main>

    <footer>
      <span>دليلي الذكي – الأردن</span>
      <span>مشروع تجريبي لـ ArabCode Week AI 2026</span>
      <span>مصادر: Visit Jordan · UNESCO</span>
    </footer>
  </div>`;
}

document.querySelector('#root').innerHTML = App();

// ============================================================
// المساعد الذكي — الردود المحلية
// ============================================================
const answers = {
  'ما قصة السيق': 'السيق ممر صخري طبيعي يقود من مركز الزوار إلى الخزنة في البترا. تتشكل جدرانه من الحجر الرملي الملون، وتظهر فيه آثار نظام المياه النبطي.',
  'هل يوجد مسار سهل': 'نعم، المسار الرئيسي من مركز الزوار عبر السيق إلى الخزنة يوصف بأنه سهل، ويستغرق نحو ساعة حسب وتيرة المشي. للمسارات الصعبة احجز مرشدًا.',
  'ماذا أحضر معي': 'حذاء مريح، ماء، قبعة، واقٍ من الشمس، وملابس مناسبة للجو الجبلي. احمل كيسًا صغيرًا لمخلفاتك واحترم النقوش والمسارات.',
  'أفضل وقت لزيارة البترا': 'الربيع (مارس-مايو) والخريف (سبتمبر-نوفمبر) هما الأفضل. ابدأ صباحاً الباكر لتجنب الحرارة والزحام.',
  'المواقع الدينية': 'أبرز المواقع الدينية في الأردن: المغطس (معمودية السيد المسيح)، جبل نيبو، مادبا (خارطة الفسيفساء)، ومكاور (قلعة هيرودس).',
  'مواقع مناسبة للعائلات': 'وادي رم (سفاري وتخييم)، البحر الميت، العقبة، جرش (تجول سهل)، وعجلون (مسارات خفيفة). متوسط التكلفة لعائلة 150-250$ يومياً.'
};

function answerQuestion(q) {
  const text = q.toLowerCase();

  const budgetMatch = text.match(/(\d+)\s*(دولار|\$|دينار)/);
  const budget = budgetMatch ? parseInt(budgetMatch[1]) : null;

  const daysMatch = text.match(/(\d+)\s*(يوم|أيام)/);
  const days = daysMatch ? parseInt(daysMatch[1]) : null;

  const isReligious = /ديني|دينية|مسيح|إسلام|كنيسة|مسجد|مغطس|نيبو/.test(text);
  const isFamily = /عائل|أطفال|عائلة/.test(text);
  const isNature = /طبيعة|صحراء|رم|غابات|جبال|محمية/.test(text);
  const isHistory = /تاريخ|آثار|أثرية|روماني|نبطي|قلعة/.test(text);

  if (/أفضل وقت|متى أزور|وقت الزيارة/.test(text)) {
    if (/بترا/.test(text)) {
      return '🕒 أفضل وقت لزيارة البترا: الربيع (مارس-مايو) والخريف (سبتمبر-نوفمبر)، حيث الحرارة معتدلة (20-25°م). ابدأ صباحاً الباكر (6-7 ص) لتجنب الحرارة والزحام.';
    }
    return '🕒 أفضل أوقات زيارة الأردن: الربيع (مارس-مايو) للآثار والطبيعة، والخريف (سبتمبر-نوفمبر) لطقس لطيف وأقل ازدحاماً. الشتاء مناسب للبحر الميت والعقبة، والصيف للمرتفعات الشمالية.';
  }

  if (isReligious) {
    return '⛪ أبرز المواقع الدينية في الأردن:<br>1. المغطس (موقع معمودية السيد المسيح) - تراث عالمي.<br>2. جبل نيبو (حيث رأى موسى الأرض الموعودة).<br>3. مادبا (خارطة الفسيفساء).<br>4. مكاور (قلعة هيرودس).<br><br>💡 معظمها مشمولة في Jordan Pass.';
  }

  if (isFamily) {
    return '👨‍👩‍👧 مواقع مناسبة للعائلات:<br>• وادي رم: رحلات جيب وسفاري، تخييم.<br>• البحر الميت: سباحة وتجربة الطين المعدني.<br>• العقبة: شواطئ وأنشطة بحرية.<br>• جرش: تجول سهل بين الآثار.<br>• عجلون: قلعة + مسارات مشي خفيفة.<br><br>💰 متوسط التكلفة لعائلة (4 أفراد): 150-250$ يومياً.';
  }

  if (isNature) {
    return '🏜️ أبرز المواقع الطبيعية:<br>• وادي رم: صحراء ونقوش صخرية (تراث عالمي).<br>• محمية ضانا: تنوع حيوي.<br>• محمية الأزرق: واحة مائية.<br>• وادي الموجب: مسارات مائية.<br>• البحر الميت: أخفض نقطة على الأرض.';
  }

  if (budget && days) {
    if (budget < 300) {
      return `💰 ميزانيتك ${budget}$ لـ ${days} أيام: رحلة اقتصادية.<br>• الإقامة في بيوت ضيافة (15-25$ لليلة).<br>• التركيز على مواقع قريبة: عمّان + جرش + عجلون.<br>• Jordan Pass يغطي 40+ موقعاً (70 دينار).<br><br>📍 برنامج مقترح: عمّان (يوم 1) + جرش وعجلون (يوم 2).`;
    } else if (budget <= 800) {
      return `💰 ميزانيتك ${budget}$ لـ ${days} أيام: رحلة متوسطة.<br>📍 برنامج مقترح:<br>• اليوم 1: عمّان + جرش.<br>• اليوم 2: مادبا + نيبو + المغطس.<br>• اليوم 3: البترا.<br>• اليوم 4: وادي رم.<br><br>💡 استخدم Jordan Pass لتوفير رسوم الدخول.`;
    }
    return `💰 ميزانيتك ${budget}$ لـ ${days} أيام: رحلة شاملة.<br>📍 برنامج مقترح:<br>• عمّان (يومان).<br>• جرش + عجلون (يوم).<br>• مادبا + نيبو + المغطس (يوم).<br>• الكرك + الشوبك (يوم).<br>• البترا (يومان).<br>• وادي رم + العقبة (يوم).<br><br>🏨 إقامة في فنادق 4 نجوم + مرشد.`;
  }

  if (isHistory) {
    return '🏛️ أبرز المواقع الأثرية الأردنية:<br>• البترا: عجيبة الدنيا السابعة (نبطية).<br>• جرش: أفضل مدينة رومانية محفوظة.<br>• أم قيس: مدينة جدارا الرومانية.<br>• قلعة عجلون: أيوبية إسلامية.<br>• قلعة الكرك: صليبية.<br>• وادي رم: نقوش صخرية.';
  }

  for (const key of Object.keys(answers)) {
    if (text.includes(key.toLowerCase())) return answers[key];
  }

  return 'شكراً لسؤالك! 🌍<br>يمكنني مساعدتك في:<br>• اقتراح وجهات حسب اهتمامك.<br>• تقدير الميزانية.<br>• أفضل أوقات الزيارة.<br>• تخطيط برنامج رحلة.<br><br>💡 جرّب: "أريد رحلة 3 أيام بميزانية 600 دولار" أو "ما أفضل المواقع الدينية؟"';
}

// ============================================================
// Chat — إدارة المحادثة
// ============================================================
function addMessage(text, who = 'bot') {
  const box = document.querySelector('#chatMessages');
  const bubble = document.createElement('div');
  bubble.className = `bubble ${who}`;
  bubble.innerHTML = text;
  box.appendChild(bubble);
  box.scrollTop = box.scrollHeight;
}

async function askGuide(question) {
  const pending = document.createElement('div');
  pending.className = 'bubble bot thinking';
  pending.textContent = 'أراجع المعلومات وأفكر...';
  document.querySelector('#chatMessages').appendChild(pending);
  document.querySelector('#chatMessages').scrollTop = document.querySelector('#chatMessages').scrollHeight;

  setTimeout(() => {
    pending.remove();
    const local = answerQuestion(question);
    addMessage(local);
  }, 800);
}

document.querySelector('#chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.querySelector('#question');
  const q = input.value.trim();
  if (!q) return;
  addMessage(q, 'user');
  input.value = '';
  askGuide(q);
});

document.querySelectorAll('.suggestions button').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelector('#question').value = b.textContent;
    document.querySelector('#chatForm').requestSubmit();
  });
});

// ============================================================
// المخطط — buildPlan
// ============================================================
const PLAN_TEMPLATES = {
  1: {
    mix: [
      { time: '08:00', title: 'البترا', text: 'ابدأ من مركز الزوار، امشِ عبر السيق إلى الخزنة، ثم الشارع المعمّد.' },
      { time: '14:00', title: 'غداء في وادي موسى', text: 'استرح وتناول غداءً محلياً.' },
      { time: '16:00', title: 'عودة إلى عمّان', text: 'رحلة عودة مريحة.' }
    ],
    history: [
      { time: '08:00', title: 'جرش', text: 'جولة في المدينة الرومانية: قوس هادريان، شارع الأعمدة، معبد أرتميس.' },
      { time: '13:00', title: 'غداء', text: 'مطعم محلي في جرش.' },
      { time: '15:00', title: 'قلعة عجلون', text: 'زيارة القلعة الأيوبية والتمتع بالغابات.' }
    ],
    nature: [
      { time: '07:00', title: 'وادي رم', text: 'سفاري بجيب 4x4، زيارة جسر الحجر، نقوش صخرية.' },
      { time: '13:00', title: 'غداء بدوي', text: 'تجربة المنسف أو زرب بدوي.' },
      { time: '17:00', title: 'غروب الشمس', text: 'أجمل لحظات التصوير في الصحراء.' }
    ],
    family: [
      { time: '09:00', title: 'البحر الميت', text: 'سباحة وتجربة الطين المعدني.' },
      { time: '13:00', title: 'غداء', text: 'مطعم على شاطئ البحر الميت.' },
      { time: '16:00', title: 'جبل نيبو', text: 'إطلالة بانورامية وقصة النبي موسى.' }
    ]
  },
  2: {
    mix: [
      { time: 'اليوم 1 · 08:00', title: 'عمّان', text: 'جبل القلعة، المدرج الروماني، وسط البلد.' },
      { time: 'اليوم 1 · 14:00', title: 'جرش', text: 'المدينة الرومانية (تبعد 48 كم).' },
      { time: 'اليوم 2 · 08:00', title: 'البترا', text: 'يوم كامل في المدينة الوردية.' },
      { time: 'اليوم 2 · 17:00', title: 'ليلة البترا', text: 'تجربة Petra by Night (الاثنين/الأربعاء/الخميس).' }
    ],
    history: [
      { time: 'اليوم 1 · 08:00', title: 'جرش', text: 'المدينة الرومانية الكاملة.' },
      { time: 'اليوم 1 · 14:00', title: 'عجلون', text: 'قلعة الربض الأيوبية.' },
      { time: 'اليوم 2 · 08:00', title: 'الكرك', text: 'قلعة الكرك الصليبية.' },
      { time: 'اليوم 2 · 15:00', title: 'الشوبك', text: 'قلعة مونتريال.' }
    ],
    nature: [
      { time: 'اليوم 1 · 07:00', title: 'وادي رم', text: 'سفاري وتخييم.' },
      { time: 'اليوم 1 · 17:00', title: 'غروب', text: 'تصوير الغروب في الصحراء.' },
      { time: 'اليوم 2 · 08:00', title: 'البترا', text: 'المسار الرئيسي إلى الخزنة.' },
      { time: 'اليوم 2 · 15:00', title: 'المقابر الملكية', text: 'مسار تصوير رائع.' }
    ],
    family: [
      { time: 'اليوم 1 · 09:00', title: 'البحر الميت', text: 'سباحة وطين معدني.' },
      { time: 'اليوم 1 · 15:00', title: 'مادبا', text: 'خارطة الفسيفساء.' },
      { time: 'اليوم 2 · 09:00', title: 'جرش', text: 'تجول سهل بين الآثار.' },
      { time: 'اليوم 2 · 15:00', title: 'عجلون', text: 'قلعة ومسارات خفيفة.' }
    ]
  },
  3: {
    mix: [
      { time: 'اليوم 1', title: 'عمّان + جرش', text: 'جبل القلعة، المدرج، ثم جرش الرومانية.' },
      { time: 'اليوم 2', title: 'مادبا + نيبو + المغطس', text: 'فسيفساء مادبا، إطلالة نيبو، معمودية المغطس.' },
      { time: 'اليوم 3', title: 'البترا', text: 'يوم كامل في المدينة الوردية.' },
      { time: 'اليوم 3 · 17:00', title: 'العودة', text: 'عودة إلى عمّان أو المبيت في وادي موسى.' }
    ],
    history: [
      { time: 'اليوم 1', title: 'جرش + عجلون', text: 'المدينة الرومانية + القلعة الأيوبية.' },
      { time: 'اليوم 2', title: 'الكرك + الشوبك', text: 'قلعتان صليبيتان على طريق الملوك.' },
      { time: 'اليوم 3', title: 'البترا', text: 'المدينة النبطية الكاملة.' }
    ],
    nature: [
      { time: 'اليوم 1', title: 'وادي رم', text: 'سفاري وتخييم.' },
      { time: 'اليوم 2', title: 'البترا', text: 'مسار السيق والخزنة.' },
      { time: 'اليوم 3', title: 'محمية ضانا', text: 'تنوع حيوي ومسارات.' }
    ],
    family: [
      { time: 'اليوم 1', title: 'البحر الميت', text: 'سباحة وطين.' },
      { time: 'اليوم 2', title: 'جرش + عجلون', text: 'تجول سهل + قلعة.' },
      { time: 'اليوم 3', title: 'مادبا + نيبو', text: 'فسيفساء وإطلالة.' }
    ]
  },
  5: {
    mix: [
      { time: 'اليوم 1', title: 'عمّان', text: 'جبل القلعة، المدرج، وسط البلد.' },
      { time: 'اليوم 2', title: 'جرش + عجلون', text: 'المدينة الرومانية + القلعة الأيوبية.' },
      { time: 'اليوم 3', title: 'مادبا + نيبو + المغطس', text: 'فسيفساء، إطلالة، معمودية.' },
      { time: 'اليوم 4', title: 'الكرك + البترا', text: 'قلعة الكرك ثم المبيت في وادي موسى.' },
      { time: 'اليوم 5', title: 'البترا + وادي رم', text: 'البترا صباحاً، وادي رم مساءً.' }
    ],
    history: [
      { time: 'اليوم 1', title: 'عمّان', text: 'جبل القلعة والمدرج.' },
      { time: 'اليوم 2', title: 'جرش + عجلون', text: 'روماني + أيوبي.' },
      { time: 'اليوم 3', title: 'الكرك + الشوبك', text: 'قلاع صليبية.' },
      { time: 'اليوم 4', title: 'البترا', text: 'المدينة النبطية.' },
      { time: 'اليوم 5', title: 'أم الرصاص + قصير عمرة', text: 'فسيفساء بيزنطية + قصر أموي.' }
    ],
    nature: [
      { time: 'اليوم 1', title: 'عمّان + جرش', text: 'تعرف على البلد.' },
      { time: 'اليوم 2', title: 'وادي رم', text: 'سفاري وتخييم.' },
      { time: 'اليوم 3', title: 'البترا', text: 'المدينة الوردية.' },
      { time: 'اليوم 4', title: 'محمية ضانا', text: 'تنوع حيوي.' },
      { time: 'اليوم 5', title: 'العقبة', text: 'شاطئ واسترخاء.' }
    ],
    family: [
      { time: 'اليوم 1', title: 'عمّان', text: 'المدرج الروماني ووسط البلد.' },
      { time: 'اليوم 2', title: 'جرش + عجلون', text: 'تجول سهل.' },
      { time: 'اليوم 3', title: 'البحر الميت', text: 'سباحة وطين.' },
      { time: 'اليوم 4', title: 'مادبا + نيبو', text: 'فسيفساء وإطلالة.' },
      { time: 'اليوم 5', title: 'البترا', text: 'زيارة قصيرة (نصف يوم).' }
    ]
  }
};

document.querySelector('#buildPlan').addEventListener('click', () => {
  const duration = parseInt(document.querySelector('#duration').value);
  const interest = document.querySelector('#interest').value;
  const budget = document.querySelector('#budget').value;

  const template = PLAN_TEMPLATES[duration]?.[interest] || PLAN_TEMPLATES[2].mix;
  const list = document.querySelector('#routeList');

  const durationLabel = duration === 1 ? 'يوم واحد' : duration === 2 ? 'يومان' : `${duration} أيام100`;
  const budgetLabel = budget === 'low' ? 'اقتصادي' : budget === 'mid' ? 'متوسط' : 'شامل';
  document.querySelector('#planLabel').textContent = `${durationLabel} · ${budgetLabel}`;

  list.innerHTML = template.map(s => `
    <div class="route-stop">
      <time>${s.time}</time>
      <div><b>${s.title}</b><p>${s.text}</p></div>
    </div>
  `).join('');
});

// ============================================================
// الأنشطة (10 مهام) + حفظ
// ============================================================
const activityInputs = [...document.querySelectorAll('#activityList input')];

function updateActivityProgress() {
  const done = activityInputs.filter(i => i.checked).length;
  document.querySelector('#activityCount').textContent = done;
  document.querySelector('#activityProgress').style.width = `${done * 10}%`;
  try {
    localStorage.setItem('jordanActivities', JSON.stringify(activityInputs.map(i => i.checked)));
  } catch {}
}

try {
  const savedActivities = JSON.parse(localStorage.getItem('jordanActivities') || '[]');
  activityInputs.forEach((input, index) => {
    if (savedActivities[index]) input.checked = true;
    input.addEventListener('change', updateActivityProgress);
  });
  updateActivityProgress();
} catch {
  activityInputs.forEach(input => input.addEventListener('change', updateActivityProgress));
}

// ============================================================
// حفظ ملف المشاركة
// ============================================================
document.querySelector('#saveSubmission').addEventListener('click', () => {
  const data = {
    teamName: document.querySelector('#teamName').value,
    teamLeader: document.querySelector('#teamLeader').value,
    teamMembers: document.querySelector('#teamMembers').value,
    productLink: document.querySelector('#productLink').value,
    videoLink: document.querySelector('#videoLink').value
  };
  try {
    localStorage.setItem('jordanSubmission', JSON.stringify(data));
    document.querySelector('#saveStatus').textContent = 'تم الحفظ محليًا ✓';
    setTimeout(() => document.querySelector('#saveStatus').textContent = 'مسودة قابلة للتعديل', 2500);
  } catch {
    document.querySelector('#saveStatus').textContent = '⚠️ تعذر الحفظ';
  }
});

try {
  const savedSubmission = JSON.parse(localStorage.getItem('jordanSubmission') || 'null');
  if (savedSubmission) {
    Object.entries(savedSubmission).forEach(([id, value]) => {
      const el = document.querySelector('#' + id);
      if (el && value) el.value = value;
    });
  }
} catch {}

// ============================================================
// الخريطة التفاعلية — Leaflet
// ============================================================
const MAP_SITES = [
  ['petra', 'البترا', 30.3285, 35.4444, 'معان · الجنوب'],
  ['jerash', 'جرش', 32.2746, 35.8961, 'جرش · الشمال'],
  ['ummqais', 'أم قيس', 32.6532, 35.6846, 'إربد · أقصى الشمال'],
  ['ajloun', 'قلعة عجلون', 32.3263, 35.7527, 'عجلون · الشمال'],
  ['karak', 'قلعة الكرك', 31.1853, 35.7048, 'الكرك · الوسط'],
  ['wadiram', 'وادي رم', 29.5833, 35.4167, 'العقبة · الجنوب']
];

function initJordanMap() {
  const mapEl = document.querySelector('#jordanMap');
  if (!mapEl || typeof L === 'undefined') return;
  const map = L.map(mapEl, { scrollWheelZoom: false }).setView([31.2, 35.75], 7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors' }).addTo(map);
  const markers = {};
  MAP_SITES.forEach(([id, name, lat, lon, region]) => {
    const marker = L.marker([lat, lon]).addTo(map).bindPopup(`<b>${name}</b><br><small>${region}</small><br><a href="#places">عرض المعالم</a>`);
    markers[id] = marker;
  });
  document.querySelectorAll('[data-map-site]').forEach(link => link.addEventListener('click', e => {
    e.preventDefault();
    const id = link.dataset.mapSite;
    const site = MAP_SITES.find(item => item[0] === id);
    if (site) { map.setView([site[2], site[3]], 11); markers[id].openPopup(); }
  }));
  const locate = document.querySelector('#mapLocate');
  const status = document.querySelector('#mapStatus');
  if (locate) locate.addEventListener('click', () => {
    if (!navigator.geolocation) { status.textContent = 'تحديد الموقع غير مدعوم في هذا المتصفح.'; return; }
    status.textContent = 'جارٍ تحديد موقعك على الخريطة...';
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      const point = [coords.latitude, coords.longitude];
      L.marker(point).addTo(map).bindPopup('موقعك الحالي').openPopup();
      map.setView(point, 10); status.textContent = 'ظهر موقعك الحالي على الخريطة.';
    }, () => { status.textContent = 'تعذر تحديد موقعك. فعّل صلاحية GPS.'; });
  });
}
initJordanMap();

// ============================================================
// GPS — تحديد الموقع وفتح الخريطة
// ============================================================
const locateButton = document.querySelector('#locateMe');
const gpsStatus = document.querySelector('#gpsStatus');
const openMap = document.querySelector('#openMap');

if (locateButton) {
  locateButton.addEventListener('click', () => {
    if (!navigator.geolocation) {
      gpsStatus.textContent = 'المتصفح لا يدعم تحديد الموقع.';
      return;
    }
    gpsStatus.textContent = 'جارٍ تحديد موقعك...';
    locateButton.disabled = true;
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const lat = coords.latitude.toFixed(5);
        const lon = coords.longitude.toFixed(5);
        gpsStatus.textContent = `تم تحديد موقعك: ${lat}، ${lon}`;
        openMap.href = `https://www.google.com/maps?q=${lat},${lon}`;
        openMap.classList.remove('hidden');
        locateButton.disabled = false;
      },
      () => {
        gpsStatus.textContent = 'تعذر تحديد الموقع. فعّل صلاحية GPS وحاول مرة أخرى.';
        locateButton.disabled = false;
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  });
}

// ============================================================
// الصوت + الإتاحة
// ============================================================
function speak(text) {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ar-SA';
    u.rate = 0.92;
    speechSynthesis.speak(u);
  } else {
    alert('ميزة الصوت غير متاحة في هذا المتصفح.');
  }
}

document.querySelectorAll('.speak').forEach(b => {
  b.addEventListener('click', () => speak(b.dataset.text));
});

document.querySelector('#speakHero').addEventListener('click', () => {
  speak('أهلًا بك في الأردن. دليلك الذكي يأخذك عبر ستة مواقع أثرية رئيسية، ويصمم لك رحلة تجمع التاريخ والثقافة والسياحة المسؤولة.');
});

document.querySelector('#fontToggle').addEventListener('click', () => {
  document.body.classList.toggle('large-text');
});

// ============================================================
// سلايدر خلفية Hero — يتغير كل 5 ثوانٍ
// ============================================================
const SLIDE_INTERVAL = 5000;
let currentSlide = 0;
let slideTimer = null;

function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dots .dot');
  if (slides.length === 0) return;

  function goToSlide(index) {
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    currentSlide = index;
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function startAutoPlay() {
    stopAutoPlay();
    slideTimer = setInterval(nextSlide, SLIDE_INTERVAL);
  }

  function stopAutoPlay() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      startAutoPlay();
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }
  });

  startAutoPlay();
}

initHeroSlider();
