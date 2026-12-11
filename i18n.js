// Traducciones de la web (español / inglés)
// ------------------------------------------------------------
// El español ya está escrito en index.html, así que aquí solo
// guardamos el inglés. Cada clave coincide con el atributo
// data-i18n="clave" de un elemento del HTML.
(function () {
  var en = {
    'meta.title': 'Sergio Leguizamo · Software Developer',
    'meta.description': 'Portfolio of Sergio Andrés Leguizamo Vargas, backend and full stack software developer with C#, .NET, Angular and SQL Server. Neiva, Huila, Colombia.',

    'skip': 'Skip to content',
    'nav.label': 'Main',
    'nav.about': 'About me',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.education': 'Education',
    'nav.contact': 'Contact',
    'lang.btn': 'ES',
    'lang.aria': 'Cambiar a español',
    'theme.aria': 'Toggle light/dark theme',
    'menu.aria': 'Open menu',

    'hero.eyebrow': '<span class="dot"></span> Open to new opportunities',
    'hero.title': 'Hi, I\'m <span class="accent">Sergio Leguizamo</span>',
    'hero.role': '&gt; Software Developer <span class="cursor">_</span>',
    'hero.lead': 'I build robust backend and full stack systems with <strong>C#</strong>, <strong>.NET</strong>, <strong>Angular</strong> and <strong>SQL Server</strong>, using Docker, CI/CD with Jenkins and agile methodologies.',
    'hero.cta': 'View projects',
    'hero.cv': 'Download CV',
    'hero.photoAlt': 'Photo of Sergio Andrés Leguizamo Vargas',
    'hero.code': '<span class="k">var</span> sergio = <span class="k">new</span> <span class="t">Developer</span> {\n  Stack = [<span class="s">"C#"</span>, <span class="s">".NET"</span>, <span class="s">"Angular"</span>],\n  City = <span class="s">"Neiva, Huila"</span>,\n  Available = <span class="k">true</span>\n};',
    'socials.aria': 'Social links',

    'about.p1': 'I\'m a <strong>Software Analysis and Development Technologist (ADSO)</strong> from SENA and I\'m currently studying <strong>Software Engineering</strong> at Corporación Universitaria Iberoamericana.',
    'about.p2': 'I have experience in backend and full stack development and IT support. I\'m passionate about building solid, maintainable systems, with care for code quality, data modeling and user experience.',
    'about.p3': 'I work with agile methodologies (Scrum), Docker containers and CI/CD pipelines with Jenkins. I focus on solving problems with systems thinking, and I\'m self-driven and comfortable working remotely.',
    'about.stat1': 'years of training in software development',
    'about.stat2': 'full stack enterprise platform in production (DPS Carga Datos)',
    'about.stat3': 'automated deployments with Docker and Jenkins',

    'skills.h1': 'Languages and frameworks',
    'skills.h2': 'Databases and DevOps',
    'skills.h3': 'Design and methodologies',
    'skills.h4': 'Soft skills',
    'skills.apis': 'API integration',
    'skills.agile': 'Agile development',
    'skills.modeling': 'Data modeling',
    'skills.systems': 'Systems thinking',
    'skills.self': 'Self-management',
    'skills.problem': 'Problem solving',
    'skills.team': 'Teamwork',
    'skills.comm': 'Assertive communication',

    'dps.label': 'Professional project · Quintero Narváez S.A.S.',
    'dps.desc': 'Internal platform to record and track plant production. It replaces paper sheets and Excel: operators and supervisors log what happens on each machine and shift, and management sees real performance on dashboards.',
    'dps.f1': '<strong>Production:</strong> orders, per-shift records, downtime and incidents',
    'dps.f2': '<strong>Plant processes:</strong> blow molding, shrink sleeving, screen printing, shipping and supplies',
    'dps.f3': '<strong>Dashboards</strong> with production, target and labor cost charts',
    'dps.f4': '<strong>Planning</strong> with data integrated from the <strong>Siigo</strong> API',
    'dps.f5': '<strong>Reports:</strong> PDF tickets and Excel import/export',
    'dps.f6': '<strong>Security:</strong> JWT in HttpOnly cookies with refresh token, CSRF protection and role-based permissions',
    'dps.f7': '<strong>DevOps:</strong> Docker and a Jenkins pipeline with automatic migrations on every deployment',
    'dps.private': 'Code in the organization\'s private repository · In production',
    'arch.webMat': 'Web portal · Material · Chart.js',
    'arch.controllers': '~38 controllers · layered architecture',
    'arch.external': 'External API',
    'arch.cicd': 'CI/CD to production',
    'arch.web': 'Web portal',
    'arch.mobile': 'Mobile',
    'arch.db': 'Database',

    'agro.label': 'Training project · SENA',
    'agro.title': 'Huila Agro-Commerce Portal',
    'agro.desc': 'Platform for the agricultural sector of Huila, built as the capstone project of the ADSO program. It is made of several pieces that work together:',
    'agro.f1': '<strong>REST API</strong> in C# / .NET',
    'agro.f2': '<strong>Web portal</strong> in Angular and TypeScript',
    'agro.f3': '<strong>Mobile app</strong> in TypeScript',
    'agro.f4': '<strong>Database</strong> with automation scripts',
    'agro.f5': '<strong>CI/CD</strong> with Jenkins and deployment in Docker containers',
    'agro.linkWeb': 'Web portal →',
    'agro.linkMobile': 'Mobile app →',
    'agro.linkDb': 'Database →',

    'exp1.date': 'Dec 2025 — Present',
    'exp1.title': 'Software Developer and IT Support',
    'exp1.b1': 'Full stack development of <strong>DPS Carga Datos</strong>, the internal plant production tracking platform (ASP.NET Core 8, Angular 21, SQL Server), integrated with the Siigo API and continuously deployed with Docker and Jenkins.',
    'exp1.b2': 'Development and rollout of custom software solutions that streamline internal processes.',
    'exp1.b3': 'Maintenance and monitoring of the company\'s IT infrastructure.',
    'exp1.b4': 'Specialized technical support for end users and incident resolution.',
    'exp2.title': 'Software Developer',
    'exp2.b1': 'Design and development of a product inventory and control system.',
    'exp2.b2': 'Applied best practices in data modeling and UI/UX design.',

    'edu.inProgress': 'In progress',
    'edu.graduated': 'Graduated',
    'edu1.title': 'Software Engineering',
    'edu1.date': '2026 — Present',
    'edu2.title': 'Software Analysis and Development Technologist (ADSO)',
    'edu2.date': 'Dec 2023 — Jun 2026',
    'edu2.note': 'Over 3,000 hours of training, including the internship stage, covering requirements, design, development, deployment and software quality.',
    'edu3.title': 'Software Programming Technician',

    'contact.lead': 'Have a job offer, a project, or just want to talk? Write to me and I\'ll get back to you as soon as possible.',
    'contact.email': 'Email',
    'contact.phone': 'WhatsApp / Phone',
    'contact.loc': '📍 Neiva, Huila, Colombia · Open to remote work',
    'contact.cv': 'Download CV (PDF)',
    'footer.top': 'Back to top ↑'
  };

  var root = document.documentElement;
  var metaDesc = document.querySelector('meta[name="description"]');

  // 1) Guardamos el texto original en español que ya trae el HTML,
  //    para poder volver a él sin tener que escribirlo dos veces.
  var es = {
    'meta.title': document.title,
    'meta.description': metaDesc ? metaDesc.content : ''
  };
  var textEls = document.querySelectorAll('[data-i18n]');
  var ariaEls = document.querySelectorAll('[data-i18n-aria]');
  var altEls = document.querySelectorAll('[data-i18n-alt]');
  textEls.forEach(function (el) { es[el.dataset.i18n] = el.innerHTML; });
  ariaEls.forEach(function (el) { es[el.dataset.i18nAria] = el.getAttribute('aria-label'); });
  altEls.forEach(function (el) { es[el.dataset.i18nAlt] = el.getAttribute('alt'); });

  var dict = { es: es, en: en };

  // 2) Recorre los elementos marcados y les pone el texto del idioma elegido.
  function setLang(lang) {
    var t = dict[lang] || es;
    function get(key) { return t[key] != null ? t[key] : es[key]; }

    textEls.forEach(function (el) { el.innerHTML = get(el.dataset.i18n); });
    ariaEls.forEach(function (el) { el.setAttribute('aria-label', get(el.dataset.i18nAria)); });
    altEls.forEach(function (el) { el.setAttribute('alt', get(el.dataset.i18nAlt)); });
    document.title = get('meta.title');
    if (metaDesc) metaDesc.content = get('meta.description');

    root.lang = lang;  // <html lang="..."> para buscadores y lectores de pantalla
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  // 3) Idioma inicial: el que eligió antes el visitante, o el de su navegador.
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var browser = (navigator.language || 'es').toLowerCase();
  var initial = saved || (browser.indexOf('es') === 0 ? 'es' : 'en');
  if (initial !== 'es') setLang(initial);

  // 4) Botón ES/EN
  document.getElementById('lang-toggle').addEventListener('click', function () {
    setLang(root.lang === 'en' ? 'es' : 'en');
  });
})();
