const menuToggle = document.querySelector('#menuToggle');
const mainNav = document.querySelector('#mainNav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'فتح القائمة' : 'إغلاق القائمة');
  mainNav?.classList.toggle('open', !isOpen);
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'فتح القائمة');
    mainNav.classList.remove('open');
  });
});

// Exact Arabic wording transcribed from the text boxes in the supplied 14-slide deck.
// Slides 4 and 6 contain no extractable text in the original PPTX.
const originalSlides = [
  { n: 1, title: 'عنوان العرض', text: 'الذكاء الاصطناعي ودوره في تطوير أدوات التسويق الرقمي\nدراسة حالة : شركة موبيليس\n(mobilis)\nمن اعداد الطالبتين                               تخصص                                       الأستاذ\nعايب سلسبيلة                                  تسويق رقمي                               خنافيف محمد\nبوديسة اميرة' },
  { n: 2, title: 'مقدمة', text: 'يشهد العالم تطوراً تكنولوجياً متسارعاً، وأصبح الذكاء الاصطناعي من أهم التقنيات التي ساهمت في تطوير التسويق الرقمي من خلال تحسين الإعلانات وتحليل سلوك المستهلك وتسهيل التواصل مع الزبائن مما جعل المؤسسات تتجه إلى توظيفه لتحسين أدائها التسويقي ومواكبة التغيرات الحديثة.إشكالية:كيف يساهم الذكاء الاصطناعي في تطوير أدوات التسويق الرقمي لدى شركة موبيليس؟\nمقدمة' },
  { n: 3, title: 'اولا: مفهوم الذكاء الاصطناعي وخصائصه', text: 'الذكاء الاصطناعي هو أحد فروع علوم الحاسوب، يهدف إلى تطوير أنظمة وبرامج قادرة على محاكاة الذكاء البشري، مثل التعلم، والتحليل، وحل المشكلات، واتخاذ القرارات.\nاولا: مفهوم الذكاء الاصطناعي وخصائصه' },
  { n: 4, title: 'الشريحة الرابعة', text: 'لا يظهر نص قابل للاستخراج في هذه الشريحة من الملف الأصلي.' },
  { n: 5, title: 'ثانيا :مفهوم التسويق الرقمي واهم ادواته', text: 'التسويق الرقمي هو الترويج للمنتجات أو الخدمات عبر القنوات والمنصات الإلكترونية للوصول إلى الجمهور المستهدف، وبناء الوعي بالعلامة التجارية، وتحقيق المبيعات أو التفاعل.\nثانيا :مفهوم التسويق الرقمي واهم ادواته' },
  { n: 6, title: 'الشريحة السادسة', text: 'لا يظهر نص قابل للاستخراج في هذه الشريحة من الملف الأصلي.' },
  { n: 7, title: 'دوره في التسويق الرقمي', text: 'دوره في التسويق الرقمي\nالذكاء الاصطناعي\nفهم سلوك المستهلك واحتياجاته\nتحليل البيانات\nالتنبؤ برغبات العملاء\nالتعلم الآلي\nإنشاء نصوص وصور وفيديوهات إعلان\nتوليد المحتوى\nتوجيه الإعلانات للجمهور المناسب\nتخصيص الإعلانات\nالرد الآلي على استفسارات الزبائن\nروبوتات المحادثة\nقياس أداء الحملات وتحسينها\nتحليل النتائج' },
  { n: 8, title: 'رابعا: كيف يطور الذكاء الاصطناعي أدوات التسويق الرقمي ؟', text: 'رابعا: كيف يطور الذكاء الاصطناعي أدوات التسويق الرقمي ؟' },
  { n: 9, title: 'خامسا:مزايا وتحديات استخدام الذكاء الاصطناعي في التسويق الرقمي', text: 'خامسا:مزايا وتحديات استخدام الذكاء الاصطناعي في التسويق الرقمي\nالمزايا : يساهم الذكاء الاصطناعي في تطوير التسويق الرقمي من خلال تحليل بيانات العملاء وفهم سلوكهم، وتخصيص الإعلانات حسب اهتماماتهم، بالإضافة إلى توفير الوقت والجهد، وتحسين تجربة العملاء، وزيادة المبيعات وخفض التكاليف، مما يساعد المؤسسات على اتخاذ قرارات تسويقية أكثر دقة وفعالية.\nالتحديات:يواجه استخدام الذكاء الاصطناعي في التسويق الرقمي عدة تحديات، من أبرزها ارتفاع تكاليف تطبيقه، ومخاطر انتهاك خصوصية بيانات العملاء، ونقص الكفاءات التقنية، بالإضافة إلى احتمال حدوث أخطاء في النتائج والاعتماد المفرط على التكنولوجيا، وصعوبة مواكبة التطورات التكنولوجية المستمرة.' },
  { n: 10, title: 'سادسا: التعريف بشركة موبيليس ونشأتها', text: 'موبيليس هي شركة اتصالات جزائرية، تُعد من أبرز متعاملي الهاتف النقال في الجزائر، وهي فرع تابع لمجمع اتصالات الجزائر. تأسست في 3 أوت 2003 كمؤسسة مستقلة، وتتمثل أهم أنشطتها في تقديم خدمات الهاتف النقال والإنترنت والاتصالات، مع السعي إلى تطوير خدماتها وتحسين رضا الزبائن\nسادسا: التعريف بشركة موبيليس ونشأتها' },
  { n: 11, title: 'سابعا: واقع التسويق الرقمي في شركة موبيليس', text: 'تعتمد شركة موبيليس على التسويق الرقمي للترويج لخدماتها وعروضها من خلال موقعها الإلكتروني ومواقع التواصل الاجتماعي مثل Facebook وInstagram، إضافة إلى الإعلانات الرقمية والحملات الترويجية. كما تستخدم الخدمات والتطبيقات الإلكترونية لتسهيل تواصل الزبائن معها، والتعريف بعروض الإنترنت والهاتف النقال، واستقطاب زبائن جدد، وتحسين تجربة العملاء وتعزيز ولائهم للشركة.\nسابعا: واقع التسويق الرقمي في شركة موبيليس' },
  { n: 12, title: 'ثامنا:تطبيق الذكاء الاصطناعي على التسويق لخدمات موبيليس', text: 'يمكن لشركة موبيليس توظيف الذكاء الاصطناعي في تسويق خدماتها من خلال:الإعلانات الذكية: تصميم إعلانات موجهة حسب اهتمامات العملاء.تحليل سلوك الزبائن: معرفة احتياجاتهم واقتراح عروض مناسبة لهم.روبوتات المحادثة: الرد الآلي على استفسارات العملاء على مدار الساعة.التسويق الشخصي: اقتراح باقات الإنترنت والمكالمات حسب استهلاك كل زبون.إنشاء المحتوى: استخدام الذكاء الاصطناعي لإنتاج صور وفيديوهات ترويجية للعروض.التنبؤ بالطلب: توقع الخدمات والعروض الأكثر طلباً\nثامنا:تطبيق الذكاء الاصطناعي على التسويق لخدمات موبيليس' },
  { n: 13, title: 'تاسعا:حملة إعلانية بأدوات الذكاء الاصطناعي', text: 'ChatGPT: كتابة النصوص والشعار الإعلانيDALL·E: إنشاء العناصر البصرية مثل الرجل والهدية والخلفيةAdobe Firefly: توليد المؤثرات الضوئية والعناصر ثلاثية الأبعادCanva AI: تنسيق التصميم وإضافة النصوص والشعاراتAdobe Photoshop AI: تحسين الصورة وإضافة اللمسات النهائية\nتاسعا:حملة إعلانية بأدوات الذكاء الاصطناعي\nقامت شركة موبيليس بحملة إعلانية للترويج لخدمة الجيل الخامس (5G) من خلال تصميم إعلانات رقمية باستخدام أدوات الذكاء الاصطناعي، بهدف التعريف بمميزات هذه التكنولوجيا الحديثة، مثل سرعة الإنترنت العالية، وسرعة تحميل الملفات، وتحسين جودة الاتصال، وذلك لجذب زبائن جدد وتعزيز مكانتها في سوق الاتصالات.' },
  { n: 14, title: 'النتائج والتوصيات والخاتمة', text: 'النتائج والتوصياتالذكاء الاصطناعي يحسن فعالية الحملات الإعلانية.يساعد على فهم سلوك العملاء واستهدافهم. ضرورة تطوير المهارات الرقمية ومواكبة التكنولوجيا.تعزيز استخدام الذكاء الاصطناعي لتحسين الخدمات ورضا الزبائن.\nالخاتمة:\nنستنتج أن الذكاء الاصطناعي أصبح عاملاً أساسياً في تطوير التسويق الرقمي، لما يوفره من سرعة ودقة وفعالية في الحملات الإعلانية. كما أظهرت دراسة حالة موبيليس أهمية توظيف التقنيات الحديثة في الترويج للخدمات وتحسين تجربة الزبائن وتعزيز القدرة التنافسية للمؤسسة.' }
];

const sourceSlidesHost = document.querySelector('#sourceSlides');
if (sourceSlidesHost) {
  sourceSlidesHost.innerHTML = originalSlides.map((slide) => `
    <details class="source-slide" style="--slide-index:${slide.n}">
      <summary><span class="source-number">${String(slide.n).padStart(2, '0')}</span><span class="source-title">${slide.title}</span><span class="source-state">+</span></summary>
      <div class="source-quote" dir="rtl">${slide.text}</div>
    </details>`).join('');
}

const toggleSources = document.querySelector('#toggleSources');
toggleSources?.addEventListener('click', () => {
  const slides = [...document.querySelectorAll('.source-slide')];
  const shouldOpen = slides.some((slide) => !slide.open);
  slides.forEach((slide) => { slide.open = shouldOpen; });
  toggleSources.innerHTML = shouldOpen ? 'إغلاق جميع النصوص <span>−</span>' : 'فتح جميع النصوص <span>＋</span>';
});

const progressBar = document.querySelector('#progressBar');
const sectionLinks = [...document.querySelectorAll('.main-nav a')];
const observedSections = sectionLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
function updateReadingProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${Math.min(100, progress)}%`;
}
window.addEventListener('scroll', updateReadingProgress, { passive: true });
updateReadingProgress();

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) sectionLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-25% 0px -62% 0px' });
  observedSections.forEach((section) => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.concept-card,.tool-item,.application-card,.benefit-panel,.campaign-poster,.takeaway').forEach((item) => {
    item.classList.add('reveal-on-scroll'); revealObserver.observe(item);
  });
}
