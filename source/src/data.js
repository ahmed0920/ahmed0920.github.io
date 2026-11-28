import crudsShot from './assets/projects/cruds.webp';
import backgroundVideoShot from './assets/projects/background-video.webp';
import restaurantShot from './assets/projects/restaurant.webp';
import gamesShot from './assets/projects/games.webp';
import card3dShot from './assets/projects/3d-card.webp';

export const pick = (value, lang) => (value && typeof value === 'object' && !Array.isArray(value) && value[lang] !== undefined ? value[lang] : value);

export const nav = [
  { id: 'home', label: { ar: 'الرئيسية', en: 'Home' } },
  { id: 'about', label: { ar: 'عنّي', en: 'About' } },
  { id: 'skills', label: { ar: 'مهاراتي', en: 'Skills' } },
  { id: 'projects', label: { ar: 'مشاريعي', en: 'Work' } },
  { id: 'experience', label: { ar: 'خبرتي', en: 'Journey' } },
  { id: 'contact', label: { ar: 'تواصل', en: 'Contact' } },
];

export const roles = {
  ar: ['مطوّر فرونت إند', 'صانع تجارب ويب', 'مهتم بالتفاصيل', 'شغوف بالكود النظيف'],
  en: ['Front-end developer', 'Web experience maker', 'Detail-obsessed builder', 'Clean-code enthusiast'],
};

export const hero = {
  eyebrow: { ar: 'مرحباً، أنا', en: "Hello, I'm" },
  name: { ar: 'أحمد طه', en: 'Ahmed Taha' },
  description: {
    ar: 'أبني واجهات سريعة وواضحة، وأهتم بالحركة والتفاصيل اللي بتخلي التجربة فرق. كل سطر ليه سبب، وكل حركة ليها معنى.',
    en: 'I build fast, legible interfaces. I care about motion and the small details that change how a product feels — every line has a reason, every movement has a job.',
  },
  primary: { ar: 'شوف شغلي', en: 'See my work' },
  secondary: { ar: 'خلينا نتكلّم', en: 'Let’s talk' },
  scroll: { ar: 'اتّبع الخيط', en: 'Follow the thread' },
  available: { ar: 'متاح لمشاريع جديدة', en: 'Available for new work' },
  chips: [
    { icon: '◈', text: { ar: 'أداء', en: 'Performance' } },
    { icon: '◎', text: { ar: 'تفاصيل', en: 'Detail' } },
    { icon: '⌁', text: { ar: 'حركة', en: 'Motion' } },
  ],
};

export const marquee = [
  { ar: 'واجهات سريعة', en: 'Fast interfaces' },
  { ar: 'حركة بمعنى', en: 'Motion with meaning' },
  { ar: 'كود نظيف', en: 'Clean code' },
  { ar: 'تصميم واضح', en: 'Clear design' },
];

export const about = {
  label: { ar: 'عنّي', en: 'About' },
  statement: {
    ar: 'مطوّر فرونت إند بيشوف الواجهة كتجربة كاملة، مش مجرد صفحة.',
    en: 'A front-end developer who sees an interface as a whole experience, not just a page.',
  },
  paragraphs: [
    {
      ar: 'بدأت من فضول بسيط: إزاي الصفحة بتتبني؟ وتحوّل لشغف ببناء واجهات تجمع بين الوضوح والسرعة والجمال. بحب أشتغل على التفاصيل اللي المستخدم بيحسّها حتى لو ما لاحظهاش.',
      en: 'It started with a simple question: how is a page built? It became a passion for interfaces that balance clarity, speed and beauty. I love the details people feel even when they don’t notice them.',
    },
    {
      ar: 'باشتغل مع المصممين والفرق الإنتاجية عشان أحوّل الفكرة لمنتج حقيقي، وبكتب كود نظيف قابل للصيانة يخدم المشروع على المدى الطويل.',
      en: 'I work with designers and product teams to turn ideas into real products, writing maintainable code that keeps serving the project long after launch.',
    },
  ],
  stats: [
    { value: 2, suffix: '+', label: { ar: 'سنوات خبرة', en: 'Years building' } },
    { value: 15, suffix: '+', label: { ar: 'مشروع منجز', en: 'Projects shipped' } },
    { value: 8, suffix: '', label: { ar: 'تقنيات أتقنها', en: 'Core technologies' } },
  ],
  principles: [
    {
      number: '01',
      icon: '◎',
      title: { ar: 'رسالتي', en: 'My mission' },
      text: { ar: 'ويب أسرع وأوضح للجميع.', en: 'A faster, clearer web for everyone.' },
    },
    {
      number: '02',
      icon: '⌁',
      title: { ar: 'طريقتي', en: 'My approach' },
      text: { ar: 'تصميم مدروس، كود نظيف، وتجربة المستخدم أولاً.', en: 'Thoughtful design, clean code, user experience first.' },
    },
    {
      number: '03',
      icon: '↗',
      title: { ar: 'هدفي', en: 'My goal' },
      text: { ar: 'أشتغل مع فرق بتشاركني نفس الشغف.', en: 'Work with teams that share the same curiosity.' },
    },
  ],
};

export const skills = {
  label: { ar: 'مهاراتي', en: 'Skills' },
  intro: { ar: 'الأدوات اللي بستخدمها لبناء تجارب ويب حديثة.', en: 'The tools I reach for to build modern web experiences.' },
  groups: [
    {
      title: { ar: 'الأساسيات', en: 'Fundamentals' },
      items: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 92 },
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
      ],
    },
    {
      title: { ar: 'الأطر والمكتبات', en: 'Frameworks' },
      items: [
        { name: 'React', level: 90 },
        { name: 'Next.js', level: 82 },
        { name: 'Tailwind CSS', level: 88 },
        { name: 'GSAP', level: 86 },
      ],
    },
    {
      title: { ar: 'أدوات وعمليات', en: 'Tools & workflow' },
      items: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'Responsive design', level: 88 },
        { name: 'REST APIs', level: 80 },
        { name: 'Vite', level: 84 },
      ],
    },
  ],
  cloud: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind', 'GSAP', 'Git', 'Figma', 'Sass', 'REST'],
};

export const projects = {
  label: { ar: 'مشاريعي', en: 'Work' },
  intro: { ar: 'اختيار من الأعمال اللي أفتخر بيها.', en: 'A small selection of work I’m proud of.' },
  filters: [
    { id: 'all', label: { ar: 'الكل', en: 'All' } },
    { id: 'web', label: { ar: 'مواقع', en: 'Websites' } },
    { id: 'app', label: { ar: 'تطبيقات', en: 'Apps' } },
    { id: 'ui', label: { ar: 'واجهات', en: 'UI / UX' } },
  ],
  items: [
    {
      id: 'cruds',
      category: 'app',
      shot: crudsShot,
      tags: ['JavaScript', 'HTML', 'CSS'],
      title: { ar: 'نظام إدارة المنتجات — CRUDS', en: 'CRUDS — product manager' },
      text: { ar: 'إنشاء المنتجات والبحث بالاسم أو التصنيف والتعديل والحذف، بواجهة JavaScript خالصة.', en: 'Create products, search by title or category, update and delete — built with vanilla JavaScript.' },
      repo: 'https://github.com/ahmed0920/CRUDS',
      demo: 'https://ahmed0920.github.io/CRUDS/',
    },
    {
      id: 'background-video',
      category: 'web',
      shot: backgroundVideoShot,
      tags: ['HTML', 'CSS', 'Video'],
      title: { ar: 'صفحة هبوط بفيديو خلفية', en: 'Background video landing page' },
      text: { ar: 'صفحة سياحية بفيديو خلفية كامل الشاشة وأقسام متجاوبة للوجهات والأماكن الشهيرة.', en: 'Travel landing page with a full-screen background video and responsive destination sections.' },
      repo: 'https://github.com/ahmed0920/Background-video',
      demo: 'https://ahmed0920.github.io/Background-video/',
    },
    {
      id: 'restaurant',
      category: 'web',
      shot: restaurantShot,
      tags: ['HTML', 'CSS', 'Responsive'],
      title: { ar: 'موقع مطعم Food Lover', en: 'Food Lover restaurant' },
      text: { ar: 'واجهة مطعم كاملة: قائمة طعام ومعرض وحجز طاولة بتصميم متجاوب.', en: 'Complete restaurant site with a menu, gallery and table booking in a responsive layout.' },
      repo: 'https://github.com/ahmed0920/Restaurant',
      demo: 'https://ahmed0920.github.io/Restaurant/',
    },
    {
      id: 'games',
      category: 'web',
      shot: gamesShot,
      tags: ['HTML', 'CSS', 'JavaScript'],
      title: { ar: 'موقع ألعاب متجاوب', en: 'Responsive games website' },
      text: { ar: 'استعراض الألعاب الرائجة وتفاصيلها وتقييماتها مع تجربة تصفح سلسة على كل المقاسات.', en: 'Browse trending games, details and ratings with a smooth experience on every screen size.' },
      repo: 'https://github.com/ahmed0920/Responsive-Games-Website',
      demo: 'https://ahmed0920.github.io/Responsive-Games-Website/',
    },
    {
      id: '3d-card',
      category: 'ui',
      shot: card3dShot,
      tags: ['HTML', 'CSS', '3D'],
      title: { ar: 'بطاقة ثلاثية الأبعاد', en: '3D card' },
      text: { ar: 'بطاقة تفاعلية ثلاثية الأبعاد مبنية بالـ CSS مع حركة وتأثيرات عمق.', en: 'Interactive 3D card built with CSS, motion and depth effects.' },
      repo: 'https://github.com/ahmed0920/3D-card',
      demo: 'https://ahmed0920.github.io/3D-card/',
    },
  ],
  demo: { ar: 'معاينة', en: 'Live demo' },
};

export const experience = {
  label: { ar: 'خبرتي', en: 'Journey' },
  items: [
    {
      date: { ar: '2024 — الآن', en: '2024 — Now' },
      title: { ar: 'مطوّر فرونت إند', en: 'Front-end developer' },
      place: { ar: 'شركة تقنية · عن بُعد', en: 'Tech company · Remote' },
      text: {
        ar: 'تطوير واجهات تطبيقات الويب بـ React و TypeScript، والتعاون مع فريق التصميم، وتحسين الأداء والوصولية.',
        en: 'Building web app interfaces with React and TypeScript, collaborating with design, and improving performance and accessibility.',
      },
    },
    {
      date: { ar: '2023 — 2024', en: '2023 — 2024' },
      title: { ar: 'متدرب تطوير ويب', en: 'Web development intern' },
      place: { ar: 'استوديو رقمي', en: 'Digital studio' },
      text: {
        ar: 'تحويل تصاميم Figma لصفحات متجاوبة، وإصلاح المشاكل التقنية، والمشاركة في مراجعات الكود.',
        en: 'Turning Figma designs into responsive pages, fixing bugs and joining code reviews.',
      },
    },
    {
      date: { ar: '2022 — 2023', en: '2022 — 2023' },
      title: { ar: 'رحلة التعلّم', en: 'Learning journey' },
      place: { ar: 'تعليم ذاتي + دورات', en: 'Self-taught + courses' },
      text: {
        ar: 'تعلّم أساسيات HTML و CSS و JavaScript وبناء أول المشاريع الشخصية.',
        en: 'Learning the fundamentals of HTML, CSS and JavaScript and shipping the first personal projects.',
      },
    },
  ],
};

export const contact = {
  label: { ar: 'خلينا نتكلّم', en: 'Let’s talk' },
  title: { ar: 'عندك فكرة مشروع؟', en: 'Have a project in mind?' },
  text: {
    ar: 'دائماً مستعد لفرصة جديدة، أو حتى لقول مرحباً. ابعتلي رسالة وهردّ في أقرب وقت.',
    en: 'Always open to a new opportunity, or just to say hello. Send a note and I’ll get back soon.',
  },
  emailLabel: { ar: 'البريد الإلكتروني', en: 'Email' },
  phoneLabel: { ar: 'الهاتف', en: 'Phone' },
  locationLabel: { ar: 'الموقع', en: 'Location' },
  location: { ar: 'القاهرة، مصر · عن بُعد', en: 'Cairo, Egypt · Remote' },
  form: {
    name: { ar: 'اسمك', en: 'Your name' },
    namePlaceholder: { ar: 'اكتب اسمك', en: 'Your name' },
    email: { ar: 'بريدك الإلكتروني', en: 'Your email' },
    emailPlaceholder: { ar: 'you@example.com', en: 'you@example.com' },
    phone: { ar: 'رقم التليفون (اختياري)', en: 'Phone (optional)' },
    subject: { ar: 'الموضوع', en: 'Subject' },
    subjectPlaceholder: { ar: 'عن إيه نتكلّم؟', en: 'What should we talk about?' },
    message: { ar: 'رسالتك', en: 'Your message' },
    messagePlaceholder: { ar: 'اكتب رسالتك هنا...', en: 'Write your message here...' },
    submit: { ar: 'ابعت الرسالة', en: 'Send message' },
    defaultSubject: { ar: 'رسالة من البورتفوليو', en: 'Portfolio message' },
    errors: {
      name: { ar: 'الرجاء كتابة اسمك', en: 'Please enter your name' },
      email: { ar: 'الرجاء إدخال بريد صحيح', en: 'Please enter a valid email' },
      message: { ar: 'الرجاء كتابة رسالتك', en: 'Please write your message' },
      required: { ar: 'يرجى تعبئة الحقول المطلوبة.', en: 'Please fill in the required fields.' },
      sending: { ar: 'جاري الإرسال...', en: 'Sending...' },
      sent: { ar: 'اتبعتت! هردّ عليك في أقرب وقت ✅', en: 'Sent! I’ll get back to you soon ✅' },
      failed: { ar: 'حصلت مشكلة، جرب تاني أو ابعتلي على البريد.', en: 'Something went wrong, try again or email me directly.' },
    },
  },
};

export const footer = {
  made: { ar: 'صُنع بـ ♥ و ☕ بواسطة أحمد.', en: 'Made with ♥ and ☕ by Ahmed.' },
  rights: { ar: 'جميع الحقوق محفوظة.', en: 'All rights reserved.' },
  top: { ar: 'لأعلى', en: 'Back to top' },
};

export const socials = [
  { name: 'GitHub', icon: 'github', href: 'https://github.com/ahmed0920' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/ahmed-taha-769b86381/' },
  { name: 'WhatsApp', icon: 'whatsapp', href: 'https://wa.me/201551858682' },
];

export const email = 'ahmedebntaha9@gmail.com';
export const phone = '01551858682';
export const phoneDial = '+201551858682';
export const formEndpoint = 'https://codefreeform.com/api/contact-api/';
export const formAccessKey = 'D854AD';
