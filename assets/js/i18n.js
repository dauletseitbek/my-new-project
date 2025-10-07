const TRANSL = {"ru": {"site_name": "Восточно-Казахстанский областной архитектурно-этнографический и природно-ландшафтный музей-заповедник", "home": "Главная", "about": "О музее", "exhibitions": "Выставки", "events": "События", "visit": "Посещение", "contact": "Контакты", "hero_title": "Восточно‑Казахстанский областной музей‑заповедник", "hero_desc": "Сохранение, исследование и популяризация культурного и природного наследия региона.", "plan_visit": "Планировать визит", "current_exhibitions": "Текущие выставки", "mission_title": "Наша миссия", "mission_text": "Собирать, хранить и исследовать экспонаты, а также делать наследие доступным через выставки и образовательные программы.", "collections": "Коллекции: Археология, Этнография, Архитектура, Природа.", "news_title": "Последние новости", "open_hours": "Часы работы: вторник — воскресенье, 10:00 — 18:00 (понедельник — выходной)", "tickets": "Стоимость билетов: Взрослые — 600 тг, Студенты/Пенсионеры — 300 тг, Дети до 7 — бесплатно.", "address": "Адрес: г. Усть‑Каменогорск, Казахстан", "phone": "Телефон: +7 (XXX) XXX‑XX‑XX", "email": "Email: info@vkoem.kz", "contact_send": "Отправить", "privacy": "Политика конфиденциальности", "map_title": "Где мы находимся", "form_name": "Имя", "form_email": "Email", "form_message": "Сообщение", "keywords": "музей, Восточный Казахстан, этнография, архитектура, музеи Казахстана", "author": "ВКОЕМ"}, "kk": {"site_name": "Восточно-Казахстанский облыстық сәулет-этнографиялық және табиғи-ландшафтық музей-қорығы", "home": "Басты бет", "about": "Мұражай туралы", "exhibitions": "Көрмелер", "events": "Іс-шаралар", "visit": "Кіру ақпараты", "contact": "Байланыс", "hero_title": "Восточно‑Казахстанский областной музей‑заповедник", "hero_desc": "Аймақтың мәдени және табиғи мұрасын сақтау, зерттеу және насихаттау.", "plan_visit": "Келуді жоспарлау", "current_exhibitions": "Ағымдағы көрмелер", "mission_title": "Біздің миссиямыз", "mission_text": "Экспонаттарды жинау, сақтау және зерттеу, сондай-ақ мұраны көрме және білім беру бағдарламалары арқылы қолжетімді ету.", "collections": "Коллекциялар: Археология, Этнография, Архитектура, Табиғат.", "news_title": "Жаңалықтар", "open_hours": "Жұмыс уақыты: сейсенбі — жексенбі, 10:00 — 18:00 (дүйсенбі — демалыс)", "tickets": "Билет бағасы: Ересектер — 600 тг, Студенттер/Зейнеткерлер — 300 тг, 7 жасқа дейінгі балалар — тегін.", "address": "Мекенжай: Өскемен, Қазақстан", "phone": "Телефон: +7 (XXX) XXX‑XX‑XX", "email": "Email: info@vkoem.kz", "contact_send": "Жіберу", "privacy": "Құпиялылық саясаты", "map_title": "Біз қай жерде орналасқанбыз", "form_name": "Аты-жөні", "form_email": "Email", "form_message": "Хабарлама", "keywords": "музей, Шығыс Қазақстан, этнография, сәулет, Қазақстан музейлері", "author": "ВКОЕМ"}};

function applyLang(lang){
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(TRANSL[lang] && TRANSL[lang][key]) el.textContent = TRANSL[lang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const key = el.getAttribute('data-i18n-placeholder');
    if(TRANSL[lang] && TRANSL[lang][key]) el.setAttribute('placeholder', TRANSL[lang][key]);
  });
  // meta tags update
  if(TRANSL[lang] && TRANSL[lang]['keywords']){
    const meta = document.querySelector('meta[name=keywords]');
    if(meta) meta.setAttribute('content', TRANSL[lang]['keywords']);
  }
  if(TRANSL[lang] && TRANSL[lang]['author']){
    const meta = document.querySelector('meta[name=author]');
    if(meta) meta.setAttribute('content', TRANSL[lang]['author']);
  }
  localStorage.setItem('vkoem_lang', lang);
}

document.addEventListener('DOMContentLoaded', ()=>{
  const lang = localStorage.getItem('vkoem_lang') || 'ru';
  applyLang(lang);

  const bRu = document.getElementById('lang-ru');
  const bKk = document.getElementById('lang-kk');
  if(bRu) bRu.addEventListener('click', ()=>applyLang('ru'));
  if(bKk) bKk.addEventListener('click', ()=>applyLang('kk'));

  document.querySelectorAll('.nav-toggle').forEach(t=>t.addEventListener('click', ()=>{
    document.querySelector('.main-nav').classList.toggle('show');
  }));

  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = form.querySelector('[name=name]').value || '';
      const email = form.querySelector('[name=email]').value || '';
      alert((localStorage.getItem('vkoem_lang')==='kk' ? 'Хабарлама жіберілді — рақмет!' : 'Сообщение отправлено — спасибо!') + '\n' + name + ' — ' + email);
      form.reset();
    });
  }
});