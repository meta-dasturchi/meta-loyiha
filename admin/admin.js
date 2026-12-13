/* Meta IT School - admin panel
   Bo'limlar belgilangan: "===== NOM: BOSHI =====" va "===== NOM: OXIRI =====" orasini almashtirish mumkin. */
(function () {
  "use strict";

  var CFG = window.META_CONFIG || {};
  var ALLOWED_URL = /^https:\/\/[a-z0-9.-]+\.(netlify\.app|base44\.app|vercel\.app|durable\.site)(\/.*)?$/i;
  var sb = null;
  var state = {
    me: null, groups: [], students: [], teachers: [],
    tab: "stats", fGroup: "all", sQ: "", pQ: ""
  };
  var root = document.getElementById("app");
  var viewBox = null;
  var redraw = null;
  var UI = window.META_UI || {
    t: function (k, v) { return v ? String(k).replace(/\{(\w+)\}/g, function (m, x) { return v[x] !== undefined ? v[x] : m; }) : k; },
    addDict: function () {}, controls: function () { return document.createElement("span"); },
    lang: function () { return "uz"; }, onLangChange: function () {}
  };
  var tr = UI.t;
  var TR_ATTR = { "placeholder": 1, "aria-label": 1, "title": 1, "data-l": 1, "alt": 1 };

  /* ===== TARJIMALAR: BOSHI ===== */
  UI.addDict({
    ru: {
      "bugun yuborilgan": "отправлено сегодня",
      "shu hafta (7 kun) yuborilgan": "отправлено за неделю (7 дней)",
      "eng faol guruh (shu hafta)": "самая активная группа (неделя)",
      "eng faol guruh (shu hafta): {n} ta": "самая активная группа (неделя): {n}",
      "hali loyiha yubormagan o'quvchi": "ещё не отправили проект",
      "Hali bitta ham loyiha yubormaganlar": "Ещё не отправили ни одного проекта",
      "Hamma o'quvchi kamida bitta loyiha yuborgan.": "Все ученики отправили хотя бы один проект.",
      "Link ishlayapti": "Ссылка работает",
      "Link ishlamayapti": "Ссылка не работает",
      "Link hali tekshirilmagan": "Ссылка ещё не проверена",
      "Admin panel": "Админ-панель",
      "Link faqat netlify.app, vercel.app, base44.app yoki durable.site saytiga tegishli bo'lishi kerak.": "Ссылка должна вести только на сайт netlify.app, vercel.app, base44.app или durable.site.",
      "Bunday yozuv allaqachon mavjud.": "Такая запись уже существует.",
      "Kiritilgan ma'lumot qoidaga to'g'ri kelmadi (uzunlik yoki shakl).": "Введённые данные не соответствуют правилам (длина или формат).",
      "Bog'langan ma'lumot topilmadi (o'chirilgan bo'lishi mumkin). Sahifani yangilang.": "Связанные данные не найдены (возможно, удалены). Обновите страницу.",
      "Bu amalga ruxsatingiz yo'q.": "У вас нет прав на это действие.",
      "Kirish muddati tugadi. Sahifani yangilab, qaytadan kiring.": "Сеанс истёк. Обновите страницу и войдите снова.",
      "Internet bilan aloqa yo'q. Tekshirib, qayta urinib ko'ring.": "Нет связи с интернетом. Проверьте и попробуйте ещё раз.",
      "(noma'lum guruh)": "(неизвестная группа)",
      "Egasi yo'q": "Без владельца",
      "Hozircha hech narsa yo'q.": "Пока ничего нет.",
      "Saqlash": "Сохранить",
      "Bekor qilish": "Отмена",
      "Ha, o'chirish": "Да, удалить",
      "Kirish": "Войти",
      "Parol": "Пароль",
      "Parolni ko'rsatish": "Показать пароль",
      "Email va parolni kiriting.": "Введите email и пароль.",
      "Kirilmoqda...": "Вход...",
      "Email yoki parol noto'g'ri.": "Неверный email или пароль.",
      "Faqat ustozlar va administratorlar uchun.": "Только для преподавателей и администраторов.",
      "Ruxsat yo'q": "Нет доступа",
      "{email} akkaunti admin sifatida ro'yxatga olinmagan. Bosh admindan sizni ustozlar ro'yxatiga qo'shishni so'rang.": "Аккаунт {email} не зарегистрирован как администратор. Попросите главного администратора добавить вас в список преподавателей.",
      "Chiqish": "Выйти",
      "Ma'lumotlar yuklanmoqda...": "Загрузка данных...",
      "Yuklab bo'lmadi": "Не удалось загрузить",
      "Qayta urinish": "Повторить",
      "Umumiy": "Обзор",
      "Guruhlar": "Группы",
      "O'quvchilar": "Ученики",
      "Loyihalar": "Проекты",
      "Ustozlar": "Преподаватели",
      "Bo'limlar": "Разделы",
      "Bosh admin": "Главный админ",
      "Ustoz": "Преподаватель",
      "Yangilash": "Обновить",
      "Parolni o'zgartirish": "Сменить пароль",
      "Yangilandi": "Обновлено",
      "Ochiq sayt: ": "Публичный сайт: ",
      "bosh sahifaga o'tish": "перейти на главную",
      "Yangi parol": "Новый пароль",
      "Kamida 8 ta belgi.": "Не менее 8 символов.",
      "Yangi parolni takrorlang": "Повторите новый пароль",
      "Parol kamida 8 ta belgidan iborat bo'lsin.": "Пароль должен содержать не менее 8 символов.",
      "Ikkala parol bir xil emas.": "Пароли не совпадают.",
      "Parol o'zgartirildi": "Пароль изменён",
      "Umumiy ko'rinish": "Общий обзор",
      "guruh": "групп",
      "o'quvchi": "учеников",
      "loyiha qo'shgan o'quvchi": "учеников с проектами",
      "jami loyiha": "всего проектов",
      "Guruhlar bo'yicha": "По группам",
      "Hozircha guruh yo'q.": "Пока нет групп.",
      "Guruh": "Группа",
      "O'quvchi": "Ученик",
      "Loyiha qo'shgan": "Добавили проект",
      "Faollik": "Активность",
      "Eng ko'p uchraydigan loyiha nomlari": "Самые частые названия проектов",
      "Hali loyiha qo'shilmagan.": "Проекты ещё не добавлены.",
      "Yangi guruh": "Новая группа",
      "Tahrirlash": "Изменить",
      "O'chirish": "Удалить",
      "Loyiha": "Проект",
      "Hozircha guruh yo'q. «Yangi guruh» tugmasi bilan qo'shing.": "Пока нет групп. Добавьте кнопкой «Новая группа».",
      "Masalan: Frontend 130-Guruh 14:00": "Например: Frontend 130-Guruh 14:00",
      "Guruh nomi": "Название группы",
      "Bot va saytda shu nom ko'rinadi (guruh raqami va vaqti bilan).": "Это название видно в боте и на сайте (с номером и временем группы).",
      "Guruh egasi (ustoz)": "Владелец группы (преподаватель)",
      "Ustoz faqat o'z guruhlarini ko'radi va boshqaradi.": "Преподаватель видит и ведёт только свои группы.",
      "Guruhni tahrirlash": "Изменить группу",
      "Guruh nomini yozing (kamida 2 ta belgi).": "Введите название группы (не менее 2 символов).",
      "Bunday nomli guruh allaqachon bor.": "Группа с таким названием уже есть.",
      "Guruh yangilandi": "Группа обновлена",
      "Guruh qo'shildi": "Группа добавлена",
      "Guruhni o'chirish": "Удаление группы",
      "«{name}» guruhi o'chiriladi. Unga tegishli {s} ta o'quvchi va ularning {p} ta loyihasi ham o'chib ketadi. Buni qaytarib bo'lmaydi.": "Группа «{name}» будет удалена. Вместе с ней будут удалены её ученики ({s}) и их проекты ({p}). Это действие нельзя отменить.",
      "Guruh o'chirildi": "Группа удалена",
      "Barcha guruhlar": "Все группы",
      "Guruh bo'yicha filtr": "Фильтр по группе",
      "Ism bo'yicha qidirish": "Поиск по имени",
      "yo'q": "нет",
      "Loyiha +": "Проект +",
      "Hech kim topilmadi.": "Никого не найдено.",
      "Hozircha o'quvchi yo'q. «O'quvchi qo'shish» yoki «Ro'yxat bilan qo'shish» tugmasidan foydalaning.": "Пока нет учеников. Используйте кнопки «Добавить ученика» или «Добавить списком».",
      "{n} ta o'quvchi": "Учеников: {n}",
      "O'quvchi qo'shish": "Добавить ученика",
      "Ro'yxat bilan qo'shish": "Добавить списком",
      "Avval guruh qo'shing.": "Сначала добавьте группу.",
      "Familya Ism": "Фамилия Имя",
      "O'quvchini tahrirlash": "Изменить ученика",
      "Yangi o'quvchi": "Новый ученик",
      "Ism familya": "Фамилия и имя",
      "Botda o'quvchi shu yozuv bo'yicha taniladi. Masalan: Karimov Ali.": "Бот узнаёт ученика по этой записи. Например: Karimov Ali.",
      "Ism familyani to'liq yozing.": "Введите фамилию и имя полностью.",
      "Bu guruhda shu ismli o'quvchi allaqachon bor.": "В этой группе уже есть ученик с таким именем.",
      "O'quvchi yangilandi": "Ученик обновлён",
      "O'quvchi qo'shildi": "Ученик добавлен",
      "Har qatorga bitta ism familya yozing. Excel'dan nusxalab qo'ysangiz ham bo'ladi.": "Пишите по одному имени и фамилии в строке. Можно вставить из Excel.",
      "Topildi: {n} ta ism": "Найдено имён: {n}",
      "Ismlar ro'yxati": "Список имён",
      "Qo'shish": "Добавить",
      "Ismlar topilmadi. Har qatorga bitta ism familya yozing.": "Имена не найдены. Пишите по одному имени и фамилии в строке.",
      "Bir martada eng ko'pi bilan 300 ta ism qo'shish mumkin.": "За один раз можно добавить не более 300 имён.",
      "{n} ta o'quvchi qo'shildi": "Добавлено учеников: {n}",
      "{n} ta o'quvchi qo'shildi, {k} tasi avvaldan bor edi": "Добавлено учеников: {n}, уже были: {k}",
      "O'quvchini o'chirish": "Удаление ученика",
      "«{name}» o'chiriladi va uning {p} ta loyihasi ham saytdan olib tashlanadi. Buni qaytarib bo'lmaydi.": "Ученик «{name}» будет удалён, а его проекты ({p}) уберут с сайта. Это действие нельзя отменить.",
      "«{name}» o'chiriladi. Buni qaytarib bo'lmaydi.": "Ученик «{name}» будет удалён. Это действие нельзя отменить.",
      "O'quvchi o'chirildi": "Ученик удалён",
      "O'quvchi yoki loyiha nomi": "Ученик или название проекта",
      "Sana": "Дата",
      "Hech narsa topilmadi. Loyihalarni o'quvchilar bot orqali qo'shadi, yoki «Loyiha qo'shish» tugmasidan foydalaning.": "Ничего не найдено. Проекты добавляют ученики через бота, либо используйте кнопку «Добавить проект».",
      "{n} ta loyiha": "Проектов: {n}",
      "Loyiha qo'shish": "Добавить проект",
      "Avval o'quvchi qo'shing.": "Сначала добавьте ученика.",
      "O'quvchi: ": "Ученик: ",
      "Masalan: BMW sayti": "Например: сайт BMW",
      "Loyiha nomi": "Название проекта",
      "2 dan 40 belgigacha. Saytda kartochka sarlavhasi bo'ladi.": "От 2 до 40 символов. Будет заголовком карточки на сайте.",
      "Sayt linki": "Ссылка на сайт",
      "netlify.app, vercel.app, base44.app yoki durable.site. https:// yozmasangiz ham bo'ladi.": "netlify.app, vercel.app, base44.app или durable.site. https:// можно не писать.",
      "Loyihani tahrirlash": "Изменить проект",
      "Yangi loyiha": "Новый проект",
      "Loyiha nomi 2 dan 40 belgigacha bo'lsin.": "Название проекта — от 2 до 40 символов.",
      "Bu o'quvchida shu nomli loyiha allaqachon bor. Boshqa nom yozing yoki mavjudini tahrirlang.": "У этого ученика уже есть проект с таким названием. Введите другое название или измените существующий.",
      "Loyiha yangilandi": "Проект обновлён",
      "Loyiha qo'shildi": "Проект добавлен",
      "Loyihani o'chirish": "Удаление проекта",
      "«{title}» loyihasi ({name}) saytdan olib tashlanadi. Buni qaytarib bo'lmaydi.": "Проект «{title}» ({name}) будет убран с сайта. Это действие нельзя отменить.",
      "Loyiha o'chirildi": "Проект удалён",
      "(ismi yo'q)": "(без имени)",
      "Rol": "Роль",
      "Guruhlari": "Группы",
      "Ustoz qo'shish": "Добавить преподавателя",
      "Yangi ustoz qo'shish tartibi: ": "Порядок добавления нового преподавателя: ",
      "1) Supabase'da Authentication → Users → Add user orqali ustozning emaili va paroli bilan akkaunt oching (Auto Confirm User belgisi bilan). ": "1) В Supabase откройте Authentication → Users → Add user и создайте аккаунт с email и паролем преподавателя (с отметкой Auto Confirm User). ",
      "2) Shu yerda «Ustoz qo'shish» bosib, xuddi shu emailni yozing. ": "2) Здесь нажмите «Добавить преподавателя» и введите тот же email. ",
      "3) «Guruhlar» bo'limida ustozga guruh biriktiring yoki ustozning o'zi yangi guruh ochadi.": "3) В разделе «Группы» назначьте преподавателю группу, либо он сам создаст новую группу.",
      "Hozircha ustoz yo'q.": "Пока нет преподавателей.",
      "Ismi": "Имя",
      "Ustozni tahrirlash": "Изменить преподавателя",
      "Yangi ustoz": "Новый преподаватель",
      "Emailni o'zgartirib bo'lmaydi.": "Email изменить нельзя.",
      "Supabase'da ochilgan akkaunt emaili bilan bir xil bo'lsin.": "Должен совпадать с email аккаунта, созданного в Supabase.",
      "Emailni to'g'ri yozing.": "Введите корректный email.",
      "Bu email allaqachon ustozlar ro'yxatida.": "Этот email уже в списке преподавателей.",
      "Ustoz yangilandi": "Преподаватель обновлён",
      "Ustoz qo'shildi. Supabase'da akkaunti ochilganini tekshiring.": "Преподаватель добавлен. Убедитесь, что аккаунт создан в Supabase.",
      "Ustozni o'chirish": "Удаление преподавателя",
      "«{name}» ustozlar ro'yxatidan olib tashlanadi va admin panelga kira olmaydi.": "Преподаватель «{name}» будет удалён из списка и не сможет войти в админ-панель.",
      " Uning {n} ta guruhi egasiz qoladi (siz ko'rasiz va boshqasiga biriktira olasiz).": " Его группы ({n}) останутся без владельца (вы их увидите и сможете назначить другому).",
      " Supabase'dagi login akkaunti o'chmaydi.": " Аккаунт для входа в Supabase не удаляется.",
      "Ustoz o'chirildi": "Преподаватель удалён",
      "Sozlama to'ldirilmagan": "Настройка не заполнена",
      "config.js faylidagi SUPABASE_KEY ga publishable kalitni qo'ying (sb_publishable_... bilan boshlanadi), so'ng sahifani yangilang.": "Вставьте publishable-ключ (начинается с sb_publishable_...) в SUPABASE_KEY в файле config.js и обновите страницу.",
      "Yuklanmadi": "Не загружено",
      "Supabase kutubxonasi yuklanmadi. Internetni tekshirib, sahifani yangilang.": "Библиотека Supabase не загрузилась. Проверьте интернет и обновите страницу."
    },
    en: {
      "bugun yuborilgan": "sent today",
      "shu hafta (7 kun) yuborilgan": "sent this week (7 days)",
      "eng faol guruh (shu hafta)": "most active group (this week)",
      "eng faol guruh (shu hafta): {n} ta": "most active group (this week): {n}",
      "hali loyiha yubormagan o'quvchi": "haven't sent a project yet",
      "Hali bitta ham loyiha yubormaganlar": "Haven't sent a single project yet",
      "Hamma o'quvchi kamida bitta loyiha yuborgan.": "Every student has sent at least one project.",
      "Link ishlayapti": "Link works",
      "Link ishlamayapti": "Link is not working",
      "Link hali tekshirilmagan": "Link not checked yet",
      "Admin panel": "Admin panel",
      "Link faqat netlify.app, vercel.app, base44.app yoki durable.site saytiga tegishli bo'lishi kerak.": "The link must belong to a netlify.app, vercel.app, base44.app or durable.site site.",
      "Bunday yozuv allaqachon mavjud.": "This record already exists.",
      "Kiritilgan ma'lumot qoidaga to'g'ri kelmadi (uzunlik yoki shakl).": "The entered data doesn't meet the rules (length or format).",
      "Bog'langan ma'lumot topilmadi (o'chirilgan bo'lishi mumkin). Sahifani yangilang.": "Related data was not found (it may have been deleted). Refresh the page.",
      "Bu amalga ruxsatingiz yo'q.": "You don't have permission for this action.",
      "Kirish muddati tugadi. Sahifani yangilab, qaytadan kiring.": "Your session has expired. Refresh the page and sign in again.",
      "Internet bilan aloqa yo'q. Tekshirib, qayta urinib ko'ring.": "No internet connection. Check it and try again.",
      "(noma'lum guruh)": "(unknown group)",
      "Egasi yo'q": "No owner",
      "Hozircha hech narsa yo'q.": "Nothing here yet.",
      "Saqlash": "Save",
      "Bekor qilish": "Cancel",
      "Ha, o'chirish": "Yes, delete",
      "Kirish": "Sign in",
      "Parol": "Password",
      "Parolni ko'rsatish": "Show password",
      "Email va parolni kiriting.": "Enter your email and password.",
      "Kirilmoqda...": "Signing in...",
      "Email yoki parol noto'g'ri.": "Incorrect email or password.",
      "Faqat ustozlar va administratorlar uchun.": "For teachers and administrators only.",
      "Ruxsat yo'q": "Access denied",
      "{email} akkaunti admin sifatida ro'yxatga olinmagan. Bosh admindan sizni ustozlar ro'yxatiga qo'shishni so'rang.": "The account {email} is not registered as an admin. Ask the main admin to add you to the teachers list.",
      "Chiqish": "Sign out",
      "Ma'lumotlar yuklanmoqda...": "Loading data...",
      "Yuklab bo'lmadi": "Couldn't load",
      "Qayta urinish": "Try again",
      "Umumiy": "Overview",
      "Guruhlar": "Groups",
      "O'quvchilar": "Students",
      "Loyihalar": "Projects",
      "Ustozlar": "Teachers",
      "Bo'limlar": "Sections",
      "Bosh admin": "Main admin",
      "Ustoz": "Teacher",
      "Yangilash": "Refresh",
      "Parolni o'zgartirish": "Change password",
      "Yangilandi": "Refreshed",
      "Ochiq sayt: ": "Public site: ",
      "bosh sahifaga o'tish": "go to the home page",
      "Yangi parol": "New password",
      "Kamida 8 ta belgi.": "At least 8 characters.",
      "Yangi parolni takrorlang": "Repeat the new password",
      "Parol kamida 8 ta belgidan iborat bo'lsin.": "The password must be at least 8 characters.",
      "Ikkala parol bir xil emas.": "The passwords don't match.",
      "Parol o'zgartirildi": "Password changed",
      "Umumiy ko'rinish": "Overview",
      "guruh": "groups",
      "o'quvchi": "students",
      "loyiha qo'shgan o'quvchi": "students with projects",
      "jami loyiha": "total projects",
      "Guruhlar bo'yicha": "By group",
      "Hozircha guruh yo'q.": "No groups yet.",
      "Guruh": "Group",
      "O'quvchi": "Student",
      "Loyiha qo'shgan": "Added a project",
      "Faollik": "Activity",
      "Eng ko'p uchraydigan loyiha nomlari": "Most common project names",
      "Hali loyiha qo'shilmagan.": "No projects added yet.",
      "Yangi guruh": "New group",
      "Tahrirlash": "Edit",
      "O'chirish": "Delete",
      "Loyiha": "Project",
      "Hozircha guruh yo'q. «Yangi guruh» tugmasi bilan qo'shing.": "No groups yet. Add one with the “New group” button.",
      "Masalan: Frontend 130-Guruh 14:00": "For example: Frontend 130-Guruh 14:00",
      "Guruh nomi": "Group name",
      "Bot va saytda shu nom ko'rinadi (guruh raqami va vaqti bilan).": "This name is shown in the bot and on the site (with the group number and time).",
      "Guruh egasi (ustoz)": "Group owner (teacher)",
      "Ustoz faqat o'z guruhlarini ko'radi va boshqaradi.": "A teacher sees and manages only their own groups.",
      "Guruhni tahrirlash": "Edit group",
      "Guruh nomini yozing (kamida 2 ta belgi).": "Enter a group name (at least 2 characters).",
      "Bunday nomli guruh allaqachon bor.": "A group with this name already exists.",
      "Guruh yangilandi": "Group updated",
      "Guruh qo'shildi": "Group added",
      "Guruhni o'chirish": "Delete group",
      "«{name}» guruhi o'chiriladi. Unga tegishli {s} ta o'quvchi va ularning {p} ta loyihasi ham o'chib ketadi. Buni qaytarib bo'lmaydi.": "The group “{name}” will be deleted, along with its students ({s}) and their projects ({p}). This cannot be undone.",
      "Guruh o'chirildi": "Group deleted",
      "Barcha guruhlar": "All groups",
      "Guruh bo'yicha filtr": "Filter by group",
      "Ism bo'yicha qidirish": "Search by name",
      "yo'q": "none",
      "Loyiha +": "Project +",
      "Hech kim topilmadi.": "No one found.",
      "Hozircha o'quvchi yo'q. «O'quvchi qo'shish» yoki «Ro'yxat bilan qo'shish» tugmasidan foydalaning.": "No students yet. Use “Add student” or “Add from list”.",
      "{n} ta o'quvchi": "{n} students",
      "O'quvchi qo'shish": "Add student",
      "Ro'yxat bilan qo'shish": "Add from list",
      "Avval guruh qo'shing.": "Add a group first.",
      "Familya Ism": "Last name First name",
      "O'quvchini tahrirlash": "Edit student",
      "Yangi o'quvchi": "New student",
      "Ism familya": "Full name",
      "Botda o'quvchi shu yozuv bo'yicha taniladi. Masalan: Karimov Ali.": "The bot recognizes the student by this entry. For example: Karimov Ali.",
      "Ism familyani to'liq yozing.": "Enter the full name.",
      "Bu guruhda shu ismli o'quvchi allaqachon bor.": "A student with this name is already in this group.",
      "O'quvchi yangilandi": "Student updated",
      "O'quvchi qo'shildi": "Student added",
      "Har qatorga bitta ism familya yozing. Excel'dan nusxalab qo'ysangiz ham bo'ladi.": "One full name per line. You can paste from Excel.",
      "Topildi: {n} ta ism": "Found: {n} names",
      "Ismlar ro'yxati": "List of names",
      "Qo'shish": "Add",
      "Ismlar topilmadi. Har qatorga bitta ism familya yozing.": "No names found. Write one full name per line.",
      "Bir martada eng ko'pi bilan 300 ta ism qo'shish mumkin.": "You can add at most 300 names at a time.",
      "{n} ta o'quvchi qo'shildi": "{n} students added",
      "{n} ta o'quvchi qo'shildi, {k} tasi avvaldan bor edi": "{n} students added, {k} already existed",
      "O'quvchini o'chirish": "Delete student",
      "«{name}» o'chiriladi va uning {p} ta loyihasi ham saytdan olib tashlanadi. Buni qaytarib bo'lmaydi.": "“{name}” will be deleted and their projects ({p}) will be removed from the site. This cannot be undone.",
      "«{name}» o'chiriladi. Buni qaytarib bo'lmaydi.": "“{name}” will be deleted. This cannot be undone.",
      "O'quvchi o'chirildi": "Student deleted",
      "O'quvchi yoki loyiha nomi": "Student or project name",
      "Sana": "Date",
      "Hech narsa topilmadi. Loyihalarni o'quvchilar bot orqali qo'shadi, yoki «Loyiha qo'shish» tugmasidan foydalaning.": "Nothing found. Students add projects via the bot, or use the “Add project” button.",
      "{n} ta loyiha": "{n} projects",
      "Loyiha qo'shish": "Add project",
      "Avval o'quvchi qo'shing.": "Add a student first.",
      "O'quvchi: ": "Student: ",
      "Masalan: BMW sayti": "For example: BMW site",
      "Loyiha nomi": "Project name",
      "2 dan 40 belgigacha. Saytda kartochka sarlavhasi bo'ladi.": "2 to 40 characters. It becomes the card title on the site.",
      "Sayt linki": "Site link",
      "netlify.app, vercel.app, base44.app yoki durable.site. https:// yozmasangiz ham bo'ladi.": "netlify.app, vercel.app, base44.app or durable.site. You can omit https://.",
      "Loyihani tahrirlash": "Edit project",
      "Yangi loyiha": "New project",
      "Loyiha nomi 2 dan 40 belgigacha bo'lsin.": "The project name must be 2 to 40 characters.",
      "Bu o'quvchida shu nomli loyiha allaqachon bor. Boshqa nom yozing yoki mavjudini tahrirlang.": "This student already has a project with this name. Use a different name or edit the existing one.",
      "Loyiha yangilandi": "Project updated",
      "Loyiha qo'shildi": "Project added",
      "Loyihani o'chirish": "Delete project",
      "«{title}» loyihasi ({name}) saytdan olib tashlanadi. Buni qaytarib bo'lmaydi.": "The project “{title}” ({name}) will be removed from the site. This cannot be undone.",
      "Loyiha o'chirildi": "Project deleted",
      "(ismi yo'q)": "(no name)",
      "Rol": "Role",
      "Guruhlari": "Groups",
      "Ustoz qo'shish": "Add teacher",
      "Yangi ustoz qo'shish tartibi: ": "How to add a new teacher: ",
      "1) Supabase'da Authentication → Users → Add user orqali ustozning emaili va paroli bilan akkaunt oching (Auto Confirm User belgisi bilan). ": "1) In Supabase go to Authentication → Users → Add user and create an account with the teacher's email and password (with Auto Confirm User checked). ",
      "2) Shu yerda «Ustoz qo'shish» bosib, xuddi shu emailni yozing. ": "2) Here click “Add teacher” and enter the same email. ",
      "3) «Guruhlar» bo'limida ustozga guruh biriktiring yoki ustozning o'zi yangi guruh ochadi.": "3) In the “Groups” section assign a group to the teacher, or the teacher creates a new group themselves.",
      "Hozircha ustoz yo'q.": "No teachers yet.",
      "Ismi": "Name",
      "Ustozni tahrirlash": "Edit teacher",
      "Yangi ustoz": "New teacher",
      "Emailni o'zgartirib bo'lmaydi.": "The email can't be changed.",
      "Supabase'da ochilgan akkaunt emaili bilan bir xil bo'lsin.": "Must match the email of the account created in Supabase.",
      "Emailni to'g'ri yozing.": "Enter a valid email.",
      "Bu email allaqachon ustozlar ro'yxatida.": "This email is already in the teachers list.",
      "Ustoz yangilandi": "Teacher updated",
      "Ustoz qo'shildi. Supabase'da akkaunti ochilganini tekshiring.": "Teacher added. Make sure the account exists in Supabase.",
      "Ustozni o'chirish": "Delete teacher",
      "«{name}» ustozlar ro'yxatidan olib tashlanadi va admin panelga kira olmaydi.": "“{name}” will be removed from the teachers list and won't be able to sign in to the admin panel.",
      " Uning {n} ta guruhi egasiz qoladi (siz ko'rasiz va boshqasiga biriktira olasiz).": " Their groups ({n}) will have no owner (you will see them and can assign them to someone else).",
      " Supabase'dagi login akkaunti o'chmaydi.": " The login account in Supabase is not deleted.",
      "Ustoz o'chirildi": "Teacher deleted",
      "Sozlama to'ldirilmagan": "Setup incomplete",
      "config.js faylidagi SUPABASE_KEY ga publishable kalitni qo'ying (sb_publishable_... bilan boshlanadi), so'ng sahifani yangilang.": "Put the publishable key (starts with sb_publishable_...) into SUPABASE_KEY in config.js, then refresh the page.",
      "Yuklanmadi": "Not loaded",
      "Supabase kutubxonasi yuklanmadi. Internetni tekshirib, sahifani yangilang.": "The Supabase library didn't load. Check your internet and refresh the page."
    }
  });
  /* ===== TARJIMALAR: OXIRI ===== */

  /* ===== YORDAMCHILAR: BOSHI ===== */
  function el(tag, props, kids) {
    var n = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v === undefined || v === null || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = tr(v);
      else if (k.slice(0, 2) === "on" && typeof v === "function") n.addEventListener(k.slice(2), v);
      else if (k === "value" || k === "checked" || k === "selected" || k === "disabled") n[k] = v;
      else n.setAttribute(k, v === true ? "" : (TR_ATTR[k] ? tr(String(v)) : v));
    });
    (Array.isArray(kids) ? kids : kids == null ? [] : [kids]).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      n.append(c.nodeType ? c : document.createTextNode(tr(String(c))));
    });
    return n;
  }

  function toast(msg, bad) {
    var box = document.getElementById("toasts");
    if (!box) { box = el("div", { id: "toasts", role: "status", "aria-live": "polite" }); document.body.append(box); }
    var t = el("div", { class: "toast" + (bad ? " bad" : ""), text: msg });
    box.append(t);
    setTimeout(function () { t.remove(); }, 4200);
  }

  function humanErrorRaw(e) {
    var m = (e && (e.message || e.error_description)) || String(e);
    var c = e && e.code;
    if (/projects_url_host_check/.test(m)) return "Link faqat netlify.app, vercel.app, base44.app yoki durable.site saytiga tegishli bo'lishi kerak.";
    if (c === "23505") return "Bunday yozuv allaqachon mavjud.";
    if (c === "23514") return "Kiritilgan ma'lumot qoidaga to'g'ri kelmadi (uzunlik yoki shakl).";
    if (c === "23503") return "Bog'langan ma'lumot topilmadi (o'chirilgan bo'lishi mumkin). Sahifani yangilang.";
    if (c === "42501" || /row-level security|permission denied/i.test(m)) return "Bu amalga ruxsatingiz yo'q.";
    if (/JWT|expired/i.test(m)) return "Kirish muddati tugadi. Sahifani yangilab, qaytadan kiring.";
    if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return "Internet bilan aloqa yo'q. Tekshirib, qayta urinib ko'ring.";
    return m;
  }
  function humanError(e) { return tr(humanErrorRaw(e)); }

  // Natijani tekshiradi: xato bo'lsa tushunarli xabar bilan to'xtatadi
  function must(res, dupMsg) {
    if (res.error) {
      if (res.error.code === "23505" && dupMsg) throw new Error(dupMsg);
      throw res.error;
    }
    return res.data;
  }

  function fmtDate(iso) {
    if (!iso) return "";
    try { return new Date(iso).toLocaleDateString(UI.lang() === "en" ? "en-GB" : "ru-RU", { timeZone: "Asia/Tashkent" }); } catch (e) { return ""; }
  }

  // To'liq sana va vaqt (Toshkent vaqti): 10.12.2026 17:39:05. Vaqt yo'q bo'lsa 00:00:00.
  function fmtDateTime(iso) {
    if (!iso) return "";
    try {
      var str = String(iso);
      var dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(str);
      var d = new Date(dateOnly ? str + "T00:00:00+05:00" : str);
      if (isNaN(d.getTime())) return "";
      var parts = {};
      new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tashkent", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" })
        .formatToParts(d).forEach(function (x) { parts[x.type] = x.value; });
      return parts.day + "." + parts.month + "." + parts.year + " " + parts.hour + ":" + parts.minute + ":" + parts.second;
    } catch (e) { return ""; }
  }
  // Toshkent bo'yicha kun kaliti (YYYY-MM-DD) va n kun oldingi kalit
  function dayKey(d) {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tashkent", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  }
  function inLastDays(iso, days) {
    var t = new Date(iso); if (isNaN(t.getTime())) return false;
    var from = dayKey(new Date(Date.now() - (days - 1) * 86400000));
    return dayKey(t) >= from;
  }

  function cleanName(s) {
    return String(s || "").replace(/[ʻʼ’‘`´′]/g, "'").replace(/\s+/g, " ").trim();
  }

  function normText(s) { return cleanName(s).toLowerCase(); }

  // Linkni to'g'ri https:// shaklga keltiradi (bot bilan bir xil qoida)
  function normalizeUrl(raw) {
    var t = String(raw || "").trim().replace(/^[<("'«]+/, "").replace(/[>)"'».,;:!?]+$/, "");
    if (!t) return "";
    t = t.split(/\s+/)[0];
    if (/^http:\/\//i.test(t)) t = "https://" + t.slice(7);
    else if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(t)) t = "https://" + t;
    return t.replace(/^(https:\/\/)www\./i, "$1");
  }

  function groupName(id) {
    var g = state.groups.find(function (x) { return x.id === id; });
    return g ? g.name : "(noma'lum guruh)";
  }

  function teacherLabel(email) {
    if (!email) return "Egasi yo'q";
    var t = state.teachers.find(function (x) { return x.email === email; });
    return t && t.full_name ? t.full_name : email;
  }

  async function fetchAll(build) {
    var out = [], size = 1000;
    for (var from = 0; ; from += size) {
      var r = await build(from, from + size - 1);
      if (r.error) return { data: null, error: r.error };
      out = out.concat(r.data);
      if (r.data.length < size) break;
    }
    return { data: out, error: null };
  }

  function field(label, input, hint) {
    return el("label", { class: "field" }, [el("span", { text: label }), input, hint ? el("small", { text: hint }) : null]);
  }

  function select(options, value) {
    var s = el("select");
    options.forEach(function (o) { s.append(el("option", { value: o.value, text: o.label })); });
    if (value !== undefined && value !== null) s.value = value;
    return s;
  }

  function btn(label, kind, onClick, extra) {
    return el("button", Object.assign({ type: "button", class: "btn " + (kind || ""), text: label, onclick: onClick }, extra || {}));
  }

  function authCard(kids) {
    return el("div", { class: "login-wrap" }, [
      el("div", { class: "corner" }, UI.controls()),
      el("div", { class: "login" }, kids)
    ]);
  }

  function brandBlock() {
    return el("div", { class: "brand" }, [
      el("img", { class: "logo", src: "../logo.png", alt: "Meta IT School", width: "40", height: "40" }),
      el("div", {}, [el("b", { text: "Meta IT School" }), el("small", { text: "Admin panel" })])
    ]);
  }

  function table(headers, rows, emptyText) {
    if (!rows.length) return el("div", { class: "empty", text: emptyText || "Hozircha hech narsa yo'q." });
    var thead = el("thead", {}, el("tr", {}, headers.map(function (h) { return el("th", { text: h }); })));
    var tbody = el("tbody", {}, rows.map(function (cells) {
      return el("tr", {}, cells.map(function (c, i) {
        var isAct = headers[i] === "";
        return el("td", { "data-l": headers[i], class: isAct ? "actions-cell" : "" }, c);
      }));
    }));
    return el("table", { class: "tbl" }, [thead, tbody]);
  }
  /* ===== YORDAMCHILAR: OXIRI ===== */

  /* ===== OYNA (MODAL): BOSHI ===== */
  function modal(opts) {
    var prevFocus = document.activeElement;
    var back = el("div", { class: "back" });
    var box = el("div", { class: "modal" + (opts.wide ? " wide" : ""), role: "dialog", "aria-modal": "true", "aria-label": opts.title });
    var err = el("div", { class: "err", role: "alert" });
    var ok = el("button", { type: "submit", class: "btn " + (opts.danger ? "danger" : "primary"), text: opts.okLabel || "Saqlash" });
    var cancel = el("button", { type: "button", class: "btn ghost", text: opts.cancelLabel || "Bekor qilish" });
    var done = false;

    function close(result) {
      if (done) return;
      done = true;
      document.removeEventListener("keydown", onKey);
      back.remove();
      if (prevFocus && prevFocus.focus) prevFocus.focus();
      if (opts.onClose) opts.onClose(result);
    }
    function onKey(e) { if (e.key === "Escape") close(false); }

    var form = el("form", { novalidate: "novalidate" }, [
      el("h2", { text: opts.title }),
      opts.content || null,
      err,
      el("div", { class: "m-act" }, [opts.hideCancel ? null : cancel, ok])
    ]);
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      err.textContent = "";
      ok.disabled = true;
      try {
        var r = await opts.onOk();
        if (r !== false) close(true);
      } catch (ex) {
        err.textContent = humanError(ex);
      } finally {
        ok.disabled = false;
      }
    });
    cancel.addEventListener("click", function () { close(false); });
    back.addEventListener("mousedown", function (e) { if (e.target === back) close(false); });
    document.addEventListener("keydown", onKey);
    box.append(form);
    back.append(box);
    document.body.append(back);
    var first = box.querySelector("input,select,textarea");
    (first || ok).focus();
    return { close: close };
  }

  function confirmDialog(title, text, okLabel) {
    return new Promise(function (resolve) {
      modal({
        title: title, danger: true, okLabel: okLabel || "Ha, o'chirish",
        content: el("p", { text: text }),
        onOk: function () { resolve(true); },
        onClose: function (r) { if (r !== true) resolve(false); }
      });
    });
  }
  /* ===== OYNA (MODAL): OXIRI ===== */

  /* ===== MA'LUMOT YUKLASH: BOSHI ===== */
  async function refresh() {
    var isSuper = state.me.is_super;
    var res = await Promise.all([
      sb.from("groups").select("id,name,owner_email").order("id"),
      fetchAll(function (a, b) {
        return sb.from("students").select("id,full_name,group_id,projects(id,title,url,created_at,link_ok,link_checked_at)")
          .order("full_name").order("id").range(a, b);
      }),
      isSuper
        ? sb.from("teachers").select("email,full_name,is_super,created_at").order("created_at")
        : Promise.resolve({ data: [state.me], error: null })
    ]);
    state.groups = must(res[0]);
    state.students = must(res[1]).map(function (s) {
      s.projects = (s.projects || []).slice().sort(function (a, b) {
        return String(b.created_at).localeCompare(String(a.created_at));
      });
      return s;
    });
    state.teachers = must(res[2]);
  }

  async function reload(msg) {
    try {
      await refresh();
      renderView();
      if (msg) toast(msg);
    } catch (e) {
      toast(humanError(e), true);
    }
  }
  /* ===== MA'LUMOT YUKLASH: OXIRI ===== */

  /* ===== KIRISH: BOSHI ===== */
  function showLogin(message) {
    state.me = null;
    redraw = function () {
      var old = root.querySelector("input[type=email]");
      var keep = old ? old.value : "";
      showLogin();
      var ne = root.querySelector("input[type=email]");
      if (ne && keep) ne.value = keep;
    };
    var err = el("div", { class: "err", role: "alert", text: message || "" });
    var email = el("input", { type: "email", autocomplete: "username", required: true, placeholder: "ustoz@gmail.com" });
    var pass = el("input", { type: "password", autocomplete: "current-password", required: true });
    var submit = el("button", { type: "submit", class: "btn primary block", text: "Kirish" });
    var showPw = el("input", { type: "checkbox" });
    showPw.addEventListener("change", function () { pass.type = showPw.checked ? "text" : "password"; });
    var form = el("form", { novalidate: "novalidate" }, [
      field("Email", email), field("Parol", pass),
      el("label", { class: "field" }, [showPw, " ", "Parolni ko'rsatish"]),
      err, submit
    ]);
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      err.textContent = "";
      if (!email.value.trim() || !pass.value) { err.textContent = tr("Email va parolni kiriting."); return; }
      submit.disabled = true; submit.textContent = tr("Kirilmoqda...");
      try {
        var r = await sb.auth.signInWithPassword({ email: email.value.trim().toLowerCase(), password: pass.value });
        if (r.error) {
          err.textContent = /invalid login/i.test(r.error.message)
            ? tr("Email yoki parol noto'g'ri.") : humanError(r.error);
        } else {
          await enter();
        }
      } catch (ex) {
        err.textContent = humanError(ex);
      } finally {
        submit.disabled = false; submit.textContent = tr("Kirish");
      }
    });
    root.replaceChildren(authCard([
      brandBlock(),
      el("h1", { text: "Kirish" }),
      el("p", { text: "Faqat ustozlar va administratorlar uchun." }),
      form
    ]));
    email.focus();
  }

  async function signOut() {
    await sb.auth.signOut();
    showLogin();
  }

  function showDenied(email) {
    redraw = function () { showDenied(email); };
    root.replaceChildren(authCard([
      el("h1", { text: "Ruxsat yo'q" }),
      el("p", { text: tr("{email} akkaunti admin sifatida ro'yxatga olinmagan. Bosh admindan sizni ustozlar ro'yxatiga qo'shishni so'rang.", { email: email }) }),
      btn("Chiqish", "primary block", signOut)
    ]));
  }

  async function enter() {
    redraw = null;
    var u = await sb.auth.getUser();
    if (u.error || !u.data || !u.data.user) { showLogin(); return; }
    var email = String(u.data.user.email || "").toLowerCase();
    var r = await sb.from("teachers").select("email,full_name,is_super").eq("email", email).maybeSingle();
    if (r.error || !r.data) { showDenied(email); return; }
    state.me = r.data;
    root.replaceChildren(el("div", { class: "spin", text: "Ma'lumotlar yuklanmoqda..." }));
    try {
      await refresh();
    } catch (e) {
      root.replaceChildren(authCard([
        el("h1", { text: "Yuklab bo'lmadi" }), el("p", { text: humanError(e) }),
        btn("Qayta urinish", "primary block", function () { enter(); }), el("p", {}),
        btn("Chiqish", "block", signOut)
      ]));
      return;
    }
    renderShell();
  }
  /* ===== KIRISH: OXIRI ===== */

  /* ===== QOBIQ VA NAVIGATSIYA: BOSHI ===== */
  function renderShell() {
    redraw = renderShell;
    var me = state.me;
    var tabs = [
      { id: "stats", label: "Umumiy" },
      { id: "groups", label: "Guruhlar" },
      { id: "students", label: "O'quvchilar" },
      { id: "projects", label: "Loyihalar" }
    ];
    if (me.is_super) tabs.push({ id: "teachers", label: "Ustozlar" });
    if (!tabs.some(function (t) { return t.id === state.tab; })) state.tab = "stats";

    var nav = el("nav", { class: "tabs", "aria-label": "Bo'limlar" }, tabs.map(function (t) {
      return el("button", {
        type: "button", class: "tab", text: t.label, "data-tab": t.id,
        "aria-current": t.id === state.tab ? "page" : null,
        onclick: function () {
          state.tab = t.id;
          nav.querySelectorAll(".tab").forEach(function (b) {
            if (b.getAttribute("data-tab") === t.id) b.setAttribute("aria-current", "page");
            else b.removeAttribute("aria-current");
          });
          renderView();
        }
      });
    }));

    ensurePrizeStyle();
    viewBox = el("main", { id: "view" });
    root.replaceChildren(
      el("header", { class: "top" }, el("div", { class: "top-in" }, [
        brandBlock(),
        el("div", { class: "who" }, [
          el("span", { class: "badge" + (me.is_super ? "" : " t"), text: me.is_super ? "Bosh admin" : "Ustoz" }),
          el("span", { text: me.full_name || me.email }),
          btn("Yangilash", "sm", function () { reload("Yangilandi"); }),
          btn("Parolni o'zgartirish", "sm", openPasswordForm),
          btn("Chiqish", "sm", signOut),
          UI.controls()
        ])
      ])),
      el("div", { class: "tabs-band" }, el("div", { class: "tabs-in" }, [
        nav,
        randomButton(),
        prizeButton()
      ])),
      viewBox,
      el("div", { class: "foot" }, [
        "Ochiq sayt: ", el("a", { href: "../index.html", text: "bosh sahifaga o'tish" })
      ])
    );
    renderView();
  }

  function renderView() {
    if (!viewBox) return;
    var views = { stats: viewStats, groups: viewGroups, students: viewStudents, projects: viewProjects, teachers: viewTeachers };
    viewBox.replaceChildren((views[state.tab] || viewStats)());
  }

  function openPasswordForm() {
    var p1 = el("input", { type: "password", autocomplete: "new-password" });
    var p2 = el("input", { type: "password", autocomplete: "new-password" });
    modal({
      title: "Parolni o'zgartirish",
      content: el("div", {}, [field("Yangi parol", p1, "Kamida 8 ta belgi."), field("Yangi parolni takrorlang", p2)]),
      onOk: async function () {
        if (p1.value.length < 8) throw new Error("Parol kamida 8 ta belgidan iborat bo'lsin.");
        if (p1.value !== p2.value) throw new Error("Ikkala parol bir xil emas.");
        var r = await sb.auth.updateUser({ password: p1.value });
        if (r.error) throw r.error;
        toast("Parol o'zgartirildi");
      }
    });
  }
  /* ===== QOBIQ VA NAVIGATSIYA: OXIRI ===== */

  /* ===== SOVG'A (TOP-5 VA LOYIHA SIFATI): BOSHI ===== */
  // Chegaralar shu yerda. O'zgartirsangiz, qayta tahlil qilish shart emas: qaror shu yerdagi qoidalar bilan qayta hisoblanadi.
  var PZ = {
    okText: 3000,      // sifatli: ko'rinadigan matn kamida shuncha belgi
    okSections: 6,     // sifatli: kamida shuncha bo'lim
    poorText: 1000,    // bundan kam matn: sifatsiz
    batch: 6,          // bir so'rovda nechta loyiha tahlil qilinadi
    parallel: 2        // bir vaqtda nechta so'rov
  };
  var PRIZES = [
    { text: "Telegram Premium", bg: "#FAEEDA", fg: "#633806" },
    { text: "Jarvis AI Agent", bg: "#E6F1FB", fg: "#0C447C" },
    { text: "Yaxshiroq harakat qiling, kelgusi loyihalarda omad", bg: "#FAECE7", fg: "#712B13" }
  ];
  var MEDAL = [
    { bg: "#EF9F27", fg: "#412402", line: "#EF9F27" },
    { bg: "#B4B2A9", fg: "#2C2C2A", line: "#B4B2A9" },
    { bg: "#D85A30", fg: "#4A1B0C", line: "#D85A30" }
  ];
  var LUCK = "Yaxshiroq harakat qiling, kelgusi loyihalarda omad";
  var pz = { rows: {}, loaded: false, missing: false, group: null, running: false, stop: false, status: "", main: null };

  UI.addDict({
    ru: {
      "Sovg'ani olish": "Получить подарок",
      "Yopish": "Закрыть",
      "Guruhni tanlang": "Выберите группу",
      "Eng yaxshi 5 o'quvchi": "5 лучших учеников",
      "Guruhning qolgan o'quvchilari": "Остальные ученики группы",
      "Bu guruhda o'quvchi yo'q.": "В этой группе нет учеников.",
      "Jami loyiha ({n} ta)": "Всего проектов ({n})",
      "Sifatli va ko'p ma'lumotli loyiha ({n} ta ✅)": "Качественные и содержательные проекты ({n} ✅)",
      "Sifatsiz va kam ma'lumotli loyiha ({n} ta ❌)": "Некачественные и малосодержательные проекты ({n} ❌)",
      "Batafsil": "Подробнее",
      "Yaxshiroq harakat qiling, kelgusi loyihalarda omad": "Старайтесь лучше, удачи в следующих проектах",
      "Loyihalarni tahlil qilish ({n})": "Проанализировать проекты ({n})",
      "Sinov: 10 ta loyiha": "Пробный запуск: 10 проектов",
      "Ochilmaganlarni qayta tekshirish ({n})": "Перепроверить не открывшиеся ({n})",
      "To'xtatish": "Остановить",
      "Tahlil qilingan: {a} / {b} loyiha": "Проанализировано: {a} / {b} проектов",
      "Tekshirish kerak: {n} ta": "Нужно проверить: {n}",
      "Tahlil ketyapti: {a} / {b}": "Идёт анализ: {a} / {b}",
      "Tahlil tugadi.": "Анализ завершён.",
      "Tahlil to'xtatildi.": "Анализ остановлен.",
      "Natijalar jadvali topilmadi. Avval sql_8_sovga.sql faylini Supabase, SQL Editor'da ishga tushiring.": "Таблица результатов не найдена. Сначала выполните файл sql_8_sovga.sql в Supabase, SQL Editor.",
      "Tahlil funksiyasi topilmadi. analyze-projects funksiyasini Supabase'ga joylang.": "Функция анализа не найдена. Разместите функцию analyze-projects в Supabase.",
      "Tahlil qilinadigan loyiha qolmadi.": "Нет проектов для анализа.",
      "Jami": "Всего",
      "Sifatli": "Качественных",
      "Sifatsiz": "Некачественных",
      "Shundan o'yin: {n} ta": "Из них игр: {n}",
      "Matn: {n} belgi (kerak: {k}+)": "Текст: {n} символов (нужно: {k}+)",
      "Bo'limlar: {n} (kerak: {k}+)": "Разделов: {n} (нужно: {k}+)",
      "Rasmlar: {n}": "Изображений: {n}",
      "Hali tahlil qilinmagan": "Ещё не проанализирован",
      "Link ochilmadi ({e}). Sifatsiz hisoblanmaydi.": "Ссылка не открылась ({e}). Не считается некачественным.",
      "Sayt JavaScript bilan chiziladi, matnni o'lchab bo'lmadi. O'zingiz ko'rib chiqing.": "Сайт рисуется через JavaScript, текст измерить нельзя. Посмотрите сами.",
      "O'yin belgilari bor ({s}). O'yinmi yoki saytmi?": "Есть признаки игры ({s}). Это игра или сайт?",
      "Chegarada, o'zingiz tekshiring.": "На границе, проверьте сами.",
      "O'yin sifatida aniqlandi ({s}). Baholanmaydi.": "Определено как игра ({s}). Не оценивается.",
      "Qabul qilish ✅": "Принять ✅",
      "Rad etish ❌": "Отклонить ❌",
      "Bu o'yin": "Это игра",
      "Bu sayt": "Это сайт",
      "Avtomatikka qaytarish": "Вернуть автоматически",
      "Qo'lda belgilangan: {who}": "Отмечено вручную: {who}",
      "Loyihani ochish": "Открыть проект",
      "Saqlandi": "Сохранено",
      "Yuklanmoqda...": "Загрузка...",
      "O'quvchi": "Ученик"
    },
    en: {
      "Sovg'ani olish": "Claim the prize",
      "Yopish": "Close",
      "Guruhni tanlang": "Choose a group",
      "Eng yaxshi 5 o'quvchi": "Top 5 students",
      "Guruhning qolgan o'quvchilari": "Other students of the group",
      "Bu guruhda o'quvchi yo'q.": "There are no students in this group.",
      "Jami loyiha ({n} ta)": "Total projects ({n})",
      "Sifatli va ko'p ma'lumotli loyiha ({n} ta ✅)": "Good, detailed projects ({n} ✅)",
      "Sifatsiz va kam ma'lumotli loyiha ({n} ta ❌)": "Poor, low-content projects ({n} ❌)",
      "Batafsil": "Details",
      "Yaxshiroq harakat qiling, kelgusi loyihalarda omad": "Try harder, good luck in the next projects",
      "Loyihalarni tahlil qilish ({n})": "Analyze projects ({n})",
      "Sinov: 10 ta loyiha": "Trial run: 10 projects",
      "Ochilmaganlarni qayta tekshirish ({n})": "Re-check unreachable ({n})",
      "To'xtatish": "Stop",
      "Tahlil qilingan: {a} / {b} loyiha": "Analyzed: {a} / {b} projects",
      "Tekshirish kerak: {n} ta": "Needs review: {n}",
      "Tahlil ketyapti: {a} / {b}": "Analyzing: {a} / {b}",
      "Tahlil tugadi.": "Analysis finished.",
      "Tahlil to'xtatildi.": "Analysis stopped.",
      "Natijalar jadvali topilmadi. Avval sql_8_sovga.sql faylini Supabase, SQL Editor'da ishga tushiring.": "The results table was not found. First run sql_8_sovga.sql in Supabase, SQL Editor.",
      "Tahlil funksiyasi topilmadi. analyze-projects funksiyasini Supabase'ga joylang.": "The analysis function was not found. Deploy the analyze-projects function to Supabase.",
      "Tahlil qilinadigan loyiha qolmadi.": "No projects left to analyze.",
      "Jami": "Total",
      "Sifatli": "Good",
      "Sifatsiz": "Poor",
      "Shundan o'yin: {n} ta": "Of which games: {n}",
      "Matn: {n} belgi (kerak: {k}+)": "Text: {n} characters (needed: {k}+)",
      "Bo'limlar: {n} (kerak: {k}+)": "Sections: {n} (needed: {k}+)",
      "Rasmlar: {n}": "Images: {n}",
      "Hali tahlil qilinmagan": "Not analyzed yet",
      "Link ochilmadi ({e}). Sifatsiz hisoblanmaydi.": "The link did not open ({e}). Not counted as poor.",
      "Sayt JavaScript bilan chiziladi, matnni o'lchab bo'lmadi. O'zingiz ko'rib chiqing.": "The site is drawn with JavaScript, so the text can't be measured. Please check it yourself.",
      "O'yin belgilari bor ({s}). O'yinmi yoki saytmi?": "It has game signs ({s}). Game or website?",
      "Chegarada, o'zingiz tekshiring.": "Borderline, please check it yourself.",
      "O'yin sifatida aniqlandi ({s}). Baholanmaydi.": "Detected as a game ({s}). Not judged.",
      "Qabul qilish ✅": "Accept ✅",
      "Rad etish ❌": "Reject ❌",
      "Bu o'yin": "It's a game",
      "Bu sayt": "It's a website",
      "Avtomatikka qaytarish": "Back to automatic",
      "Qo'lda belgilangan: {who}": "Set manually by: {who}",
      "Loyihani ochish": "Open project",
      "Saqlandi": "Saved",
      "Yuklanmoqda...": "Loading...",
      "O'quvchi": "Student"
    }
  });

  var PRIZE_CSS = [
    ".tabs-in{max-width:1160px;margin:0 auto;display:flex;align-items:center;gap:10px;padding-right:14px}",
    ".tabs-in nav.tabs{flex:1 1 auto;min-width:0;max-width:none;margin:0}",
    ".pz-open{flex:0 0 auto}",
    ".pz-ic{width:16px;height:16px;flex:0 0 auto}",
    ".pz-x{width:34px;height:34px;padding:0;flex:0 0 auto}",
    ".pz-box{max-width:720px}",
    ".pz-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}",
    ".pz-head h2{display:flex;align-items:center;gap:9px;margin:0}",
    ".pz-sub{font-size:.86rem;color:var(--muted);margin:0 0 10px}",
    ".pz-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}",
    ".pz-bar .pz-stat{flex:1 1 220px;font-size:.84rem;color:var(--text-2);font-weight:600}",
    ".pz-tiles{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}",
    ".pz-tile{border:1px solid var(--line-strong);background:var(--surface);color:var(--ink);border-radius:var(--r-sm);padding:8px 13px;font:700 .85rem var(--font);cursor:pointer}",
    ".pz-tile:hover{background:var(--hover)}",
    ".pz-tile.on{background:var(--brand-50);border-color:var(--brand);color:var(--brand-700)}",
    ".pz-label{font-size:.8rem;font-weight:800;color:var(--muted);margin:14px 0 8px;letter-spacing:.02em}",
    ".pz-list{display:flex;flex-direction:column;gap:8px}",
    ".pz-row{display:flex;gap:12px;align-items:flex-start;border:1px solid var(--line-strong);border-radius:var(--r-md);padding:10px 12px;background:var(--surface)}",
    ".pz-row.medal{border-width:2px}",
    ".pz-rank{flex:0 0 34px;width:34px;height:34px;border-radius:50%;background:var(--chip);color:var(--muted);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.95rem}",
    ".pz-main{flex:1;min-width:0}",
    ".pz-top{display:flex;align-items:center;justify-content:space-between;gap:8px}",
    ".pz-name{font-weight:800;font-size:.95rem;min-width:0}",
    ".pz-badge{display:inline-block;border-radius:6px;padding:2px 8px;font-size:.72rem;font-weight:700;margin-left:8px;vertical-align:1px}",
    ".pz-line{color:var(--muted);font-size:.84rem;margin-top:4px;line-height:1.5}",
    ".pz-luck{display:inline-block;margin-top:6px;background:var(--chip);color:var(--muted);border-radius:6px;padding:3px 10px;font-size:.78rem;font-weight:600}",
    ".pz-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0 0 10px}",
    ".pz-st{background:var(--chip);border-radius:var(--r-sm);padding:8px 11px}",
    ".pz-st span{display:block;font-size:.74rem;color:var(--muted);font-weight:700}",
    ".pz-st b{font-size:1.15rem;font-weight:800}",
    ".pz-st.ok{background:var(--brand-50)}.pz-st.no{background:var(--danger-50)}.pz-st.no b,.pz-st.no span{color:var(--danger-ink)}",
    ".pz-pj{border:1px solid var(--line);border-radius:var(--r-md);padding:9px 12px;margin-bottom:8px}",
    ".pz-pj.ok{border-color:var(--brand-100)}.pz-pj.poor{border-color:var(--danger-line)}.pz-pj.review{border-color:#EF9F27}",
    ".pz-pj h4{margin:0;font-size:.9rem;font-weight:800;display:flex;gap:8px;align-items:center;flex-wrap:wrap}",
    ".pz-pj a{color:var(--brand-text);font-size:.78rem;font-weight:700}",
    ".pz-why{color:var(--muted);font-size:.82rem;margin:4px 0 0;line-height:1.55}",
    ".pz-act{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}",
    ".pz-scroll{max-height:min(54vh,520px);overflow-y:auto;padding-right:2px}",
    "@media (max-width:560px){.pz-open{padding:0 11px}.pz-stats{grid-template-columns:1fr 1fr 1fr}}"
  ].join("\n");

  function ensurePrizeStyle() {
    if (document.getElementById("pz-style")) return;
    var s = document.createElement("style");
    s.id = "pz-style";
    s.textContent = PRIZE_CSS;
    document.head.append(s);
  }

  function giftIcon() {
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("class", "pz-ic");
    svg.setAttribute("fill", "none"); svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2"); svg.setAttribute("stroke-linecap", "round"); svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    [["rect", { x: 3, y: 8, width: 18, height: 4, rx: 1 }],
     ["path", { d: "M12 8v13" }],
     ["path", { d: "M19 12v7a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2v-7" }],
     ["path", { d: "M7.5 8a2.5 2.5 0 0 1 0-5a4.8 8 0 0 1 4.5 5a4.8 8 0 0 1 4.5-5a2.5 2.5 0 0 1 0 5" }]
    ].forEach(function (p) {
      var n = document.createElementNS(NS, p[0]);
      Object.keys(p[1]).forEach(function (k) { n.setAttribute(k, p[1][k]); });
      svg.append(n);
    });
    return svg;
  }

  function prizeButton() {
    var b = btn("Sovg'ani olish", "primary sm pz-open", openPrize, { id: "pzOpen" });
    b.prepend(giftIcon());
    return b;
  }

  /* ---- Qaror: bitta loyiha sifatli yoki sifatsizmi ---- */
  function metricVerdict(r) {
    var t = r.text_chars || 0, s = r.sections || 0;
    if (t >= PZ.okText && s >= PZ.okSections) return "ok";
    if (t < PZ.poorText || (t < PZ.okText && s < PZ.okSections)) return "poor";
    return "review";
  }

  function projVerdict(p) {
    var r = pz.rows[p.id];
    if (!r || r.url !== p.url) return { v: "none", r: null };
    if (r.manual_verdict === "ok" || r.manual_verdict === "poor") return { v: r.manual_verdict, r: r, manual: true };
    if (!r.http_ok) return { v: "unreachable", r: r };
    var kind = r.manual_kind || (r.game_score >= 3 ? "game" : r.game_score >= 1 ? "unknown" : "site");
    if (kind === "game") return { v: "game", r: r };
    if (r.spa) return { v: "review", why: "spa", r: r };
    var mv = metricVerdict(r);
    if (kind === "unknown") return mv === "ok" ? { v: "ok", r: r } : { v: "review", why: "kind", r: r };
    return mv === "review" ? { v: "review", why: "mid", r: r } : { v: mv, r: r };
  }

  function studentStat(st) {
    var ps = st.projects || [];
    var s = { st: st, total: ps.length, poor: 0, game: 0, review: 0, none: 0, items: [] };
    ps.forEach(function (p) {
      var vd = projVerdict(p);
      s.items.push({ p: p, vd: vd });
      if (vd.v === "poor") s.poor++;
      else if (vd.v === "game") s.game++;
      else if (vd.v === "review") s.review++;
      else if (vd.v === "none") s.none++;
    });
    s.ok = s.total - s.poor;
    return s;
  }

  function rankedStudents(gid) {
    return state.students.filter(function (x) { return x.group_id === gid; })
      .map(studentStat)
      .sort(function (a, b) {
        return (b.ok - a.ok) || (b.total - a.total) || String(a.st.full_name).localeCompare(String(b.st.full_name), "uz");
      });
  }

  function overview() {
    var o = { total: 0, done: 0, review: 0, pending: [], unreachable: [] };
    state.students.forEach(function (st) {
      (st.projects || []).forEach(function (p) {
        o.total++;
        var vd = projVerdict(p);
        if (vd.v === "none") o.pending.push(p);
        else {
          o.done++;
          if (vd.v === "review") o.review++;
          if (vd.v === "unreachable") o.unreachable.push(p);
        }
      });
    });
    return o;
  }

  /* ---- Ma'lumot yuklash (faqat oyna ochilganda) ---- */
  async function loadPrizeRows() {
    pz.missing = false;
    var r = await fetchAll(function (a, b) {
      return sb.from("project_analysis").select("*").order("project_id").range(a, b);
    });
    if (r.error) {
      if (r.error.code === "42P01" || r.error.code === "PGRST205" || /project_analysis|schema cache|does not exist/i.test(r.error.message || "")) {
        pz.missing = true; pz.rows = {};
        return;
      }
      throw r.error;
    }
    pz.rows = {};
    r.data.forEach(function (x) { pz.rows[x.project_id] = x; });
    pz.loaded = true;
  }

  async function mergeRows(ids) {
    var r = await sb.from("project_analysis").select("*").in("project_id", ids);
    if (r.error) throw r.error;
    r.data.forEach(function (x) { pz.rows[x.project_id] = x; });
  }

  /* ---- Tahlilni ishga tushirish ---- */
  function pickSample(list, n) {
    if (list.length <= n) return list.slice();
    var sorted = list.slice().sort(function (a, b) { return String(a.url).localeCompare(String(b.url)); });
    var out = [], step = sorted.length / n;
    for (var i = 0; i < n; i++) out.push(sorted[Math.floor(i * step)]);
    return out;
  }

  async function runAnalysis(list) {
    if (pz.running) return;
    if (!list.length) { toast("Tahlil qilinadigan loyiha qolmadi."); return; }
    pz.running = true; pz.stop = false;
    var ids = list.map(function (p) { return p.id; });
    var batches = [];
    for (var i = 0; i < ids.length; i += PZ.batch) batches.push(ids.slice(i, i + PZ.batch));
    var done = 0, next = 0, fatal = null;
    pz.status = tr("Tahlil ketyapti: {a} / {b}", { a: 0, b: ids.length });
    paintPrize();

    async function worker() {
      while (!pz.stop && !fatal && next < batches.length) {
        var chunk = batches[next++];
        try {
          var res = await sb.functions.invoke("analyze-projects", { body: { ids: chunk } });
          if (res.error) {
            var status = res.error.context && res.error.context.status;
            if (status === 404 || /not found|Failed to send/i.test(String(res.error.message))) fatal = "fn";
            else fatal = res.error;
            break;
          }
          await mergeRows(chunk);
        } catch (e) { fatal = e; break; }
        done += chunk.length;
        pz.status = tr("Tahlil ketyapti: {a} / {b}", { a: done, b: ids.length });
        paintPrize();
      }
    }
    var ws = [];
    for (var w = 0; w < PZ.parallel; w++) ws.push(worker());
    await Promise.all(ws);
    pz.running = false;
    pz.status = "";
    paintPrize();
    if (fatal === "fn") toast("Tahlil funksiyasi topilmadi. analyze-projects funksiyasini Supabase'ga joylang.", true);
    else if (fatal) toast(humanError(fatal), true);
    else if (pz.stop) toast("Tahlil to'xtatildi.");
    else toast("Tahlil tugadi.");
  }

  /* ---- Qo'lda belgilash ---- */
  async function setManual(p, patch) {
    var r = await sb.from("project_analysis").update(patch).eq("project_id", p.id).select("*");
    if (r.error) throw r.error;
    if (!r.data || !r.data.length) throw new Error("Bu amalga ruxsatingiz yo'q.");
    pz.rows[p.id] = r.data[0];
    toast("Saqlandi");
    paintPrize();
    if (pz.detail) pz.detail.repaint();
  }

  /* ---- Oynalar ---- */
  function openLayer(z, boxClass, label) {
    var prev = document.activeElement;
    var back = el("div", { class: "back", style: "z-index:" + z });
    var box = el("div", { class: "modal " + boxClass, role: "dialog", "aria-modal": "true", "aria-label": label });
    var closed = false;
    function close() {
      if (closed) return;
      closed = true;
      document.removeEventListener("keydown", onKey, true);
      back.remove();
      if (prev && prev.focus) { try { prev.focus(); } catch (e) { /* */ } }
      if (api.onClose) api.onClose();
    }
    function onKey(e) {
      if (e.key !== "Escape") return;
      // yuqoridagi oyna birinchi yopiladi
      var layers = document.querySelectorAll(".back[data-pz]");
      if (layers[layers.length - 1] !== back) return;
      e.stopPropagation(); close();
    }
    back.setAttribute("data-pz", "1");
    back.addEventListener("mousedown", function (e) { if (e.target === back) close(); });
    document.addEventListener("keydown", onKey, true);
    back.append(box);
    document.body.append(back);
    var api = { back: back, box: box, close: close, onClose: null };
    return api;
  }

  function xButton(onClose) {
    return el("button", { type: "button", class: "btn pz-x", "aria-label": "Yopish", onclick: onClose, text: "✕" });
  }

  function statLine(s) {
    return [
      tr("Jami loyiha ({n} ta)", { n: s.total }),
      tr("Sifatli va ko'p ma'lumotli loyiha ({n} ta ✅)", { n: s.ok }),
      tr("Sifatsiz va kam ma'lumotli loyiha ({n} ta ❌)", { n: s.poor })
    ].join(" · ");
  }

  function prizeRow(s, idx) {
    var medal = idx < 3 ? MEDAL[idx] : null;
    var rank = el("div", { class: "pz-rank", text: String(idx + 1) });
    if (medal) { rank.style.background = medal.bg; rank.style.color = medal.fg; }
    var name = el("div", { class: "pz-name" }, [s.st.full_name]);
    if (idx < 3) {
      var pr = PRIZES[idx];
      name.append(el("span", { class: "pz-badge", style: "background:" + pr.bg + ";color:" + pr.fg, text: pr.text }));
    }
    var row = el("div", { class: "pz-row" + (medal ? " medal" : "") }, [
      rank,
      el("div", { class: "pz-main" }, [
        el("div", { class: "pz-top" }, [name, btn("Batafsil", "sm", function () { openDetail(s.st.id); })]),
        el("div", { class: "pz-line", text: statLine(s) }),
        idx >= 3 ? el("span", { class: "pz-luck", text: LUCK }) : null
      ])
    ]);
    if (medal) row.style.borderColor = medal.line;
    return row;
  }

  function paintPrize() {
    var m = pz.main;
    if (!m || !m.back.isConnected) return;
    var box = m.body;
    var scrollTop = m.scroller ? m.scroller.scrollTop : 0;
    box.replaceChildren();

    if (pz.missing) {
      box.append(el("div", { class: "err", text: "Natijalar jadvali topilmadi. Avval sql_8_sovga.sql faylini Supabase, SQL Editor'da ishga tushiring." }));
      return;
    }

    var ov = overview();
    var bar = el("div", { class: "pz-bar" });
    var stat = tr("Tahlil qilingan: {a} / {b} loyiha", { a: ov.done, b: ov.total });
    if (ov.review) stat += " · " + tr("Tekshirish kerak: {n} ta", { n: ov.review });
    bar.append(el("div", { class: "pz-stat", role: "status", text: pz.status || stat }));
    if (pz.running) {
      bar.append(btn("To'xtatish", "sm danger", function () { pz.stop = true; }));
    } else {
      bar.append(btn(tr("Loyihalarni tahlil qilish ({n})", { n: ov.pending.length }), "sm primary", function () { runAnalysis(ov.pending); }));
      bar.append(btn("Sinov: 10 ta loyiha", "sm", function () { runAnalysis(pickSample(ov.pending, 10)); }));
      if (ov.unreachable.length) {
        bar.append(btn(tr("Ochilmaganlarni qayta tekshirish ({n})", { n: ov.unreachable.length }), "sm", function () { runAnalysis(ov.unreachable); }));
      }
    }
    box.append(bar);

    box.append(el("div", { class: "pz-sub", text: "Guruhni tanlang" }));
    var tiles = el("div", { class: "pz-tiles", role: "group", "aria-label": "Guruhni tanlang" });
    state.groups.forEach(function (g) {
      tiles.append(el("button", {
        type: "button", class: "pz-tile" + (pz.group === g.id ? " on" : ""), text: g.name,
        "aria-pressed": pz.group === g.id ? "true" : "false",
        onclick: function () { pz.group = g.id; paintPrize(); }
      }));
    });
    box.append(tiles);

    if (pz.group !== null) {
      var list = rankedStudents(pz.group);
      var wrap = el("div", { class: "pz-scroll" });
      m.scroller = wrap;
      if (!list.length) wrap.append(el("div", { class: "empty", text: "Bu guruhda o'quvchi yo'q." }));
      else {
        wrap.append(el("div", { class: "pz-label", text: "Eng yaxshi 5 o'quvchi" }));
        var col = el("div", { class: "pz-list" });
        list.forEach(function (s, i) {
          if (i === 5) col.append(el("div", { class: "pz-label", text: "Guruhning qolgan o'quvchilari" }));
          col.append(prizeRow(s, i));
        });
        wrap.append(col);
      }
      box.append(wrap);
      wrap.scrollTop = scrollTop;
    } else m.scroller = null;
  }

  function reasonFor(item) {
    var vd = item.vd, r = vd.r, out = [];
    function sig() { return (r && r.game_signals && r.game_signals.length) ? r.game_signals.join(", ") : "-"; }
    if (vd.v === "none") return [tr("Hali tahlil qilinmagan")];
    if (vd.v === "unreachable") return [tr("Link ochilmadi ({e}). Sifatsiz hisoblanmaydi.", { e: r.error || ("HTTP " + (r.http_status || "?")) })];
    if (vd.v === "game") return [tr("O'yin sifatida aniqlandi ({s}). Baholanmaydi.", { s: sig() })];
    var t = r.text_chars || 0, s = r.sections || 0;
    out.push(
      tr("Matn: {n} belgi (kerak: {k}+)", { n: t, k: PZ.okText }) + (t >= PZ.okText ? " ✓" : " ✗") + " · " +
      tr("Bo'limlar: {n} (kerak: {k}+)", { n: s, k: PZ.okSections }) + (s >= PZ.okSections ? " ✓" : " ✗") + " · " +
      tr("Rasmlar: {n}", { n: r.images || 0 })
    );
    if (vd.why === "spa") out.unshift(tr("Sayt JavaScript bilan chiziladi, matnni o'lchab bo'lmadi. O'zingiz ko'rib chiqing."));
    if (vd.why === "kind") out.unshift(tr("O'yin belgilari bor ({s}). O'yinmi yoki saytmi?", { s: sig() }));
    if (vd.why === "mid") out.unshift(tr("Chegarada, o'zingiz tekshiring."));
    if (vd.manual) out.unshift(tr("Qo'lda belgilangan: {who}", { who: r.manual_by || "-" }));
    return out;
  }

  function openDetail(studentId) {
    var layer = openLayer(60, "pz-box", "Batafsil");
    var content = el("div");
    layer.box.append(content);
    pz.detail = { repaint: repaint };
    layer.onClose = function () { pz.detail = null; };

    function repaint() {
      var st = state.students.find(function (x) { return x.id === studentId; });
      if (!st) { layer.close(); return; }
      var keep = content.querySelector(".pz-scroll");
      var keepTop = keep ? keep.scrollTop : 0;
      var s = studentStat(st);
      var rank = rankedStudents(st.group_id).findIndex(function (x) { return x.st.id === st.id; });
      content.replaceChildren(
        el("div", { class: "pz-head" }, [
          el("div", {}, [el("h2", { text: st.full_name, style: "margin:0" }), el("div", { class: "pz-sub", style: "margin:2px 0 0", text: groupName(st.group_id) + " · #" + (rank + 1) })]),
          xButton(layer.close)
        ]),
        el("div", { class: "pz-stats" }, [
          el("div", { class: "pz-st" }, [el("span", { text: "Jami" }), el("b", { text: String(s.total) })]),
          el("div", { class: "pz-st ok" }, [el("span", { text: "Sifatli" }), el("b", { text: s.ok + " ✅" })]),
          el("div", { class: "pz-st no" }, [el("span", { text: "Sifatsiz" }), el("b", { text: s.poor + " ❌" })])
        ]),
        s.game ? el("div", { class: "pz-sub", text: tr("Shundan o'yin: {n} ta", { n: s.game }) }) : null,
        el("div", { class: "pz-scroll" }, s.items.map(detailItem))
      );
      var sc = content.querySelector(".pz-scroll");
      if (sc) sc.scrollTop = keepTop;
    }

    function detailItem(item) {
      var vd = item.vd, p = item.p, r = vd.r;
      var cls = vd.v === "poor" ? "poor" : vd.v === "review" ? "review" : (vd.v === "ok" || vd.v === "game") ? "ok" : "";
      var icon = vd.v === "poor" ? "❌" : vd.v === "review" ? "⚠️" : vd.v === "unreachable" ? "🔗" : vd.v === "none" ? "…" : "✅";
      var acts = [];
      function mk(label, kind, patch) {
        acts.push(btn(label, "sm " + (kind || ""), async function (e) {
          var b = e.currentTarget; b.disabled = true;
          try { await setManual(p, patch); } catch (ex) { toast(humanError(ex), true); b.disabled = false; }
        }));
      }
      if (r) {
        if (vd.v === "review") {
          mk("Qabul qilish ✅", "soft", { manual_verdict: "ok" });
          mk("Rad etish ❌", "danger", { manual_verdict: "poor" });
          if (vd.why === "kind") mk("Bu o'yin", "", { manual_kind: "game" });
          if (vd.why === "kind") mk("Bu sayt", "", { manual_kind: "site" });
        } else if (vd.v === "ok" && !vd.manual) mk("Rad etish ❌", "danger", { manual_verdict: "poor" });
        else if (vd.v === "poor" && !vd.manual) mk("Qabul qilish ✅", "soft", { manual_verdict: "ok" });
        else if (vd.v === "game") mk("Bu sayt", "", { manual_kind: "site" });
        if (r.manual_verdict || r.manual_kind) mk("Avtomatikka qaytarish", "ghost", { manual_verdict: null, manual_kind: null });
      }
      return el("div", { class: "pz-pj " + cls }, [
        el("h4", {}, [icon + " " + p.title, el("a", { href: p.url, target: "_blank", rel: "noopener noreferrer", text: "Loyihani ochish" })]),
        el("div", { class: "pz-why" }, reasonFor(item).map(function (t) { return el("div", { text: t }); })),
        acts.length ? el("div", { class: "pz-act" }, acts) : null
      ]);
    }

    repaint();
    var xb = layer.box.querySelector(".pz-x");
    if (xb) xb.focus();
  }

  async function openPrize() {
    ensurePrizeStyle();
    var layer = openLayer(55, "pz-box", "Sovg'ani olish");
    var body = el("div");
    layer.box.append(
      el("div", { class: "pz-head" }, [el("h2", {}, [giftIcon(), el("span", { text: "Sovg'ani olish" })]), xButton(layer.close)]),
      body
    );
    pz.main = { back: layer.back, body: body, scroller: null };
    layer.onClose = function () { pz.main = null; };
    var xb = layer.box.querySelector(".pz-x");
    if (xb) xb.focus();
    body.append(el("div", { class: "empty", text: "Yuklanmoqda..." }));
    try {
      await loadPrizeRows();
    } catch (e) {
      body.replaceChildren(el("div", { class: "err", text: humanError(e) }));
      return;
    }
    paintPrize();
  }
  /* ===== SOVG'A (TOP-5 VA LOYIHA SIFATI): OXIRI ===== */

  /* ===== RANDOM (FAQAT ADMIN PANEL): BOSHI ===== */
  var RND = { gid: null, picked: [], opened: {}, busy: false, root: null };
  var RND_REDUCE = false;
  try { RND_REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { /* */ }

  UI.addDict({
    ru: {
      "Random": "Случайный выбор",
      "Guruhni tanlang": "Выберите группу",
      "Random qilish": "Выбрать случайно",
      "Yana random": "Ещё раз",
      "Avval guruhning eng faol 5 ta o'quvchisi tasodifiy tartibda tanlanadi, keyin qolganlari.": "Сначала случайно выбираются 5 самых активных учеников группы, затем остальные.",
      "Bu guruhda hali loyihasi bor o'quvchi yo'q.": "В этой группе пока нет учеников с проектами.",
      "Tanlab bo'lmadi, qayta urinib ko'ring.": "Не удалось выбрать, попробуйте ещё раз.",
      "Random uchun guruhlar topilmadi.": "Группы для случайного выбора не найдены."
    },
    en: {
      "Random": "Random",
      "Guruhni tanlang": "Choose a group",
      "Random qilish": "Pick at random",
      "Yana random": "Pick again",
      "Avval guruhning eng faol 5 ta o'quvchisi tasodifiy tartibda tanlanadi, keyin qolganlari.": "First the group's 5 most active students are picked in random order, then the rest.",
      "Bu guruhda hali loyihasi bor o'quvchi yo'q.": "This group has no students with projects yet.",
      "Tanlab bo'lmadi, qayta urinib ko'ring.": "Could not pick, please try again.",
      "Random uchun guruhlar topilmadi.": "No groups found for random pick."
    }
  });

  var RND_CSS = [
    ".rnd-open{flex:0 0 auto}",
    ".rnd-box{max-width:640px}",
    ".rnd-lab{font-size:.8rem;font-weight:800;color:var(--muted);letter-spacing:.04em;text-transform:uppercase;margin:0 0 8px}",
    ".rnd-grp{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}",
    ".rnd-chip{height:36px;padding:0 15px;border-radius:999px;border:1px solid var(--line-strong);background:var(--surface);color:var(--ink);font:700 .86rem var(--font);cursor:pointer}",
    ".rnd-chip:hover{background:var(--hover)}",
    ".rnd-chip[aria-pressed=true]{background:var(--brand);border-color:var(--brand);color:#fff}",
    ".rnd-panel{border:1px solid var(--line);border-radius:var(--r-md);padding:16px;text-align:center}",
    ".rnd-info{margin:0 auto 12px;max-width:480px;color:var(--muted);font-size:.88rem;line-height:1.55}",
    ".rnd-board{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin:16px auto 0;max-width:420px}",
    ".rnd-cell{aspect-ratio:1/.78;border-radius:12px;border:2px solid var(--line-strong);background:var(--brand-50);display:grid;place-items:center;font:800 1.02rem var(--font);color:var(--brand-700);user-select:none;transition:transform .16s,border-color .16s,background .16s,color .16s}",
    ".rnd-cell.on{transform:scale(1.14);border-color:var(--brand);background:var(--brand-100)}",
    ".rnd-cell.win{transform:scale(1.12);border-color:var(--brand);background:var(--brand);color:#fff}",
    ".rnd-cell.done{background:var(--chip);border-color:var(--line);color:var(--muted);font-size:.84rem}",
    ".rnd-res{margin-top:14px}",
    ".rnd-name{font-weight:800;font-size:1.35rem;color:var(--brand-700);margin:0}",
    ".rnd-sub{margin:2px 0 12px;color:var(--muted);font-size:.86rem;font-weight:600}",
    ".rnd-projects{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}",
    ".rnd-proj{display:flex;align-items:center;justify-content:center;text-align:center;min-height:70px;padding:12px 16px;border-radius:16px;border:2px solid var(--line-strong);background:var(--brand-50);color:var(--ink);font:800 1.02rem/1.28 var(--font);text-decoration:none;overflow-wrap:anywhere}",
    "a.rnd-proj:hover{border-color:var(--brand);background:var(--brand-100);color:var(--brand-700)}",
    ".rnd-msg{color:var(--muted);font-size:.9rem}",
    "@media (prefers-reduced-motion:reduce){.rnd-cell{transition:none}}"
  ].join("\n");

  function ensureRandomStyle() {
    if (document.getElementById("rnd-style")) return;
    var s = document.createElement("style");
    s.id = "rnd-style";
    s.textContent = RND_CSS;
    document.head.append(s);
  }

  function randomButton() {
    return btn("Random", "sm rnd-open", openRandom, { id: "rndOpen" });
  }

  function rndSleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function rndInitials(n) {
    var w = String(n || "").trim().split(/\s+/).filter(Boolean);
    return ((w[0] ? Array.from(w[0])[0] : "") + (w[1] ? Array.from(w[1])[0] : "")).toUpperCase() || "?";
  }
  function rndProjCount(n) { return n + " " + tr("ta loyiha"); }

  function openRandom() {
    ensureRandomStyle();
    var layer = openLayer(55, "rnd-box", "Random");
    var board = el("div", { class: "rnd-board", role: "img", "aria-label": "20 ta yopiq katak" });
    var res = el("div", { class: "rnd-res", "aria-live": "polite" });
    var goT = el("span", { text: "Random qilish" });
    var go = el("button", { type: "button", class: "btn primary" }, [goT]);
    var panel = el("div", { class: "rnd-panel" }, [
      el("p", { class: "rnd-info", text: "Avval guruhning eng faol 5 ta o'quvchisi tasodifiy tartibda tanlanadi, keyin qolganlari." }),
      go, board, res
    ]);
    panel.hidden = true;
    var grp = el("div", { class: "rnd-grp" });
    var body = el("div", {}, [el("p", { class: "rnd-lab", text: "Guruhni tanlang" }), grp, panel]);
    layer.box.append(
      el("div", { class: "pz-head" }, [el("h2", {}, [el("span", { text: "Random" })]), xButton(layer.close)]),
      body
    );
    var st = { gid: null, picked: [], opened: {}, busy: false };

    function buildBoard() {
      st.opened = {};
      board.replaceChildren();
      for (var i = 0; i < 20; i++) board.append(el("div", { class: "rnd-cell", text: "?" }));
    }
    function showMsg(t) { res.replaceChildren(el("p", { class: "rnd-msg", text: t })); }
    function clearOn() { Array.prototype.forEach.call(board.children, function (c) { c.classList.remove("on"); }); }

    async function fetchPick() {
      var r = await sb.rpc("random_pick", { gid: st.gid, picked: st.picked });
      if (r.error) throw r.error;
      var rows = r.data || [];
      if (!rows.length && st.picked.length) {          // hamma tugadi: yangi sikl
        st.picked = []; buildBoard();
        var r2 = await sb.rpc("random_pick", { gid: st.gid, picked: [] });
        if (r2.error) throw r2.error;
        rows = r2.data || [];
      }
      if (!rows.length) return null;
      st.picked.push(rows[0].student_id);
      return rows[0];
    }

    // 4-5 soniya: katakchalar tasodifiy yonib, oxirida bitta katakda to'xtaydi
    async function spin(target) {
      var total = RND_REDUCE ? 700 : 4600, steps = RND_REDUCE ? 5 : 30, d = [], sum = 0, i;
      for (i = 0; i < steps; i++) { var x = steps > 1 ? i / (steps - 1) : 1; d.push(60 + 340 * Math.pow(x, 2.2)); sum += d[i]; }
      var k = total / sum, prev = -1, cur;
      for (i = 0; i < steps; i++) {
        if (i === steps - 1) cur = target;
        else { do { cur = Math.floor(Math.random() * 20); } while (cur === prev || (cur === target && i === steps - 2)); }
        if (prev >= 0 && !st.opened[prev]) board.children[prev].classList.remove("on");
        board.children[cur].classList.add("on");
        prev = cur;
        await rndSleep(d[i] * k);
      }
    }

    function reveal(row) {
      var projects = Array.isArray(row.projects) ? row.projects : [];
      var list = projects.map(function (p) {
        var u = p && typeof p.url === "string" && ALLOWED_URL.test(p.url) ? p.url : "";
        return u ? el("a", { class: "rnd-proj", href: u, target: "_blank", rel: "noopener noreferrer" }, [String(p.title || "")])
                 : el("span", { class: "rnd-proj" }, [String(p.title || "")]);
      });
      res.replaceChildren(el("div", {}, [
        el("p", { class: "rnd-name" }, [row.full_name]),
        el("div", { class: "rnd-sub" }, [row.group_name + " · " + rndProjCount(projects.length)]),
        el("div", { class: "rnd-projects" }, list)
      ]));
    }

    async function pickNow() {
      if (st.busy || st.gid == null) return;
      st.busy = true; go.disabled = true;
      res.replaceChildren(); buildBoard();
      try {
        var row = await fetchPick();
        if (!row) { showMsg("Bu guruhda hali loyihasi bor o'quvchi yo'q."); return; }
        var target = Math.floor(Math.random() * 20);
        await spin(target);
        clearOn();
        var c = board.children[target]; c.classList.add("win"); c.textContent = rndInitials(row.full_name);
        await rndSleep(RND_REDUCE ? 50 : 700);
        c.classList.remove("win"); c.classList.add("done"); st.opened[target] = true;
        reveal(row);
        goT.textContent = tr("Yana random");
      } catch (e) {
        showMsg("Tanlab bo'lmadi, qayta urinib ko'ring.");
      } finally {
        clearOn(); st.busy = false; go.disabled = false;
      }
    }
    go.addEventListener("click", pickNow);

    function pickGroup(g, chip) {
      if (st.busy) return;
      st.gid = g.id; st.picked = [];
      Array.prototype.forEach.call(grp.children, function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
      panel.hidden = false;
      goT.textContent = tr("Random qilish");
      res.replaceChildren(); buildBoard();
    }

    grp.append(el("p", { class: "rnd-msg", text: "Yuklanmoqda..." }));
    (async function () {
      try {
        var r = await sb.rpc("list_groups");
        if (r.error) throw r.error;
        grp.replaceChildren();
        if (!r.data || !r.data.length) { grp.append(el("p", { class: "rnd-msg", text: "Random uchun guruhlar topilmadi." })); return; }
        r.data.forEach(function (g) {
          var chip = el("button", { type: "button", class: "rnd-chip", "aria-pressed": "false" }, [g.name]);
          chip.addEventListener("click", function () { pickGroup(g, chip); });
          grp.append(chip);
        });
      } catch (e) {
        grp.replaceChildren(el("div", { class: "err", text: humanError(e) }));
      }
    })();
  }
  /* ===== RANDOM (FAQAT ADMIN PANEL): OXIRI ===== */

  /* ===== BO'LIM UMUMIY: BOSHI ===== */
  function statCard(n, label) {
    return el("div", { class: "stat" }, [el("b", { text: String(n) }), el("span", { text: label })]);
  }

  function viewStats() {
    var isSuper = state.me.is_super;
    var st = state.students;
    var withP = st.filter(function (s) { return s.projects.length; }).length;
    var totalP = st.reduce(function (n, s) { return n + s.projects.length; }, 0);

    var rows = state.groups.map(function (g) {
      var gs = st.filter(function (s) { return s.group_id === g.id; });
      var wp = gs.filter(function (s) { return s.projects.length; }).length;
      var pc = gs.reduce(function (n, s) { return n + s.projects.length; }, 0);
      var pct = gs.length ? Math.round(wp / gs.length * 100) : 0;
      var cells = [g.name];
      if (isSuper) cells.push(teacherLabel(g.owner_email));
      cells.push(String(gs.length), wp + " (" + pct + "%)", String(pc),
        el("div", { class: "meter", title: pct + "%" }, el("i", { style: "width:" + pct + "%" })));
      return cells;
    });
    var headers = ["Guruh"].concat(isSuper ? ["Ustoz"] : [], ["O'quvchi", "Loyiha qo'shgan", "Loyihalar", "Faollik"]);

    var kinds = {};
    st.forEach(function (s) {
      s.projects.forEach(function (p) {
        var k = normText(p.title);
        kinds[k] = kinds[k] || { title: p.title, n: 0 };
        kinds[k].n++;
      });
    });
    var top = Object.keys(kinds).map(function (k) { return kinds[k]; })
      .sort(function (a, b) { return b.n - a.n; }).slice(0, 12);

    // Bugun va shu hafta (oxirgi 7 kun) yuborilgan loyihalar
    var todayN = 0, weekN = 0, weekByGroup = {};
    st.forEach(function (s) {
      s.projects.forEach(function (p) {
        if (inLastDays(p.created_at, 1)) todayN++;
        if (inLastDays(p.created_at, 7)) { weekN++; weekByGroup[s.group_id] = (weekByGroup[s.group_id] || 0) + 1; }
      });
    });
    var bestG = null;
    state.groups.forEach(function (g) {
      var n = weekByGroup[g.id] || 0;
      if (n > 0 && (!bestG || n > bestG.n)) bestG = { name: g.name, n: n };
    });
    // Hali bitta ham loyiha yubormaganlar (guruhlar bo'yicha)
    var lazy = state.groups.map(function (g) {
      return { g: g, list: st.filter(function (s) { return s.group_id === g.id && !s.projects.length; }) };
    }).filter(function (x) { return x.list.length; });
    var lazyTotal = lazy.reduce(function (n, x) { return n + x.list.length; }, 0);

    return el("div", {}, [
      el("div", { class: "bar-top" }, el("h2", { text: "Umumiy ko'rinish" })),
      el("div", { class: "cards" }, [
        statCard(state.groups.length, "guruh"),
        statCard(st.length, "o'quvchi"),
        statCard(withP, "loyiha qo'shgan o'quvchi"),
        statCard(totalP, "jami loyiha")
      ]),
      el("div", { class: "cards" }, [
        statCard(todayN, "bugun yuborilgan"),
        statCard(weekN, "shu hafta (7 kun) yuborilgan"),
        statCard(bestG ? bestG.name : "—", bestG ? tr("eng faol guruh (shu hafta): {n} ta", { n: bestG.n }) : "eng faol guruh (shu hafta)"),
        statCard(lazyTotal, "hali loyiha yubormagan o'quvchi")
      ]),
      el("div", { class: "panel" }, [
        el("h3", { text: "Hali bitta ham loyiha yubormaganlar" }),
        lazy.length
          ? el("div", {}, lazy.map(function (x) {
              return el("p", {}, [el("b", { text: x.g.name + " (" + x.list.length + "): " }),
                x.list.map(function (s) { return s.full_name; }).join(", ")]);
            }))
          : el("div", { class: "empty", text: "Hamma o'quvchi kamida bitta loyiha yuborgan." })
      ]),
      el("div", { class: "panel" }, [el("h3", { text: "Guruhlar bo'yicha" }), table(headers, rows, "Hozircha guruh yo'q.")]),
      el("div", { class: "panel" }, [
        el("h3", { text: "Eng ko'p uchraydigan loyiha nomlari" }),
        top.length
          ? el("div", { class: "chips" }, top.map(function (t) { return el("span", { class: "chip", text: t.title + " · " + t.n }); }))
          : el("div", { class: "empty", text: "Hali loyiha qo'shilmagan." })
      ])
    ]);
  }
  /* ===== BO'LIM UMUMIY: OXIRI ===== */

  /* ===== BO'LIM GURUHLAR: BOSHI ===== */
  function viewGroups() {
    var isSuper = state.me.is_super;
    var rows = state.groups.map(function (g) {
      var gs = state.students.filter(function (s) { return s.group_id === g.id; });
      var pc = gs.reduce(function (n, s) { return n + s.projects.length; }, 0);
      var cells = [g.name];
      if (isSuper) cells.push(teacherLabel(g.owner_email));
      cells.push(String(gs.length), String(pc), el("div", { class: "act" }, [
        btn("Tahrirlash", "sm", function () { openGroupForm(g); }),
        btn("O'chirish", "sm danger", function () { deleteGroup(g, gs.length, pc); })
      ]));
      return cells;
    });
    var headers = ["Guruh"].concat(isSuper ? ["Ustoz"] : [], ["O'quvchi", "Loyiha", ""]);
    return el("div", {}, [
      el("div", { class: "bar-top" }, [el("h2", { text: "Guruhlar" }), btn("Yangi guruh", "primary", function () { openGroupForm(null); })]),
      el("div", { class: "panel" }, table(headers, rows, "Hozircha guruh yo'q. «Yangi guruh» tugmasi bilan qo'shing."))
    ]);
  }

  function openGroupForm(group) {
    var isSuper = state.me.is_super;
    var name = el("input", { type: "text", maxlength: "60", value: group ? group.name : "", placeholder: "Masalan: Frontend 130-Guruh 14:00" });
    var owner = null;
    var kids = [field("Guruh nomi", name, "Bot va saytda shu nom ko'rinadi (guruh raqami va vaqti bilan).")];
    if (isSuper) {
      owner = select(state.teachers.map(function (t) {
        return { value: t.email, label: (t.full_name || t.email) + " (" + t.email + ")" };
      }), group ? (group.owner_email || state.me.email) : state.me.email);
      kids.push(field("Guruh egasi (ustoz)", owner, "Ustoz faqat o'z guruhlarini ko'radi va boshqaradi."));
    }
    modal({
      title: group ? "Guruhni tahrirlash" : "Yangi guruh",
      content: el("div", {}, kids),
      onOk: async function () {
        var n = cleanName(name.value);
        if (n.length < 2) throw new Error("Guruh nomini yozing (kamida 2 ta belgi).");
        var dup = "Bunday nomli guruh allaqachon bor.";
        if (group) {
          var patch = { name: n };
          if (isSuper) patch.owner_email = owner.value;
          must(await sb.from("groups").update(patch).eq("id", group.id), dup);
        } else {
          must(await sb.from("groups").insert({ name: n, owner_email: isSuper ? owner.value : state.me.email }), dup);
        }
        await reload(group ? "Guruh yangilandi" : "Guruh qo'shildi");
      }
    });
  }

  async function deleteGroup(g, sCount, pCount) {
    var ok = await confirmDialog("Guruhni o'chirish",
      tr("«{name}» guruhi o'chiriladi. Unga tegishli {s} ta o'quvchi va ularning {p} ta loyihasi ham o'chib ketadi. Buni qaytarib bo'lmaydi.", { name: g.name, s: sCount, p: pCount }));
    if (!ok) return;
    try {
      must(await sb.from("groups").delete().eq("id", g.id));
      if (state.fGroup === String(g.id)) state.fGroup = "all";
      await reload("Guruh o'chirildi");
    } catch (e) { toast(humanError(e), true); }
  }
  /* ===== BO'LIM GURUHLAR: OXIRI ===== */

  /* ===== BO'LIM O'QUVCHILAR: BOSHI ===== */
  function groupFilter(onChange) {
    var s = select([{ value: "all", label: "Barcha guruhlar" }].concat(state.groups.map(function (g) {
      return { value: String(g.id), label: g.name };
    })), state.fGroup);
    s.setAttribute("aria-label", "Guruh bo'yicha filtr");
    s.addEventListener("change", function () { state.fGroup = s.value; onChange(); });
    return s;
  }

  function searchBox(value, placeholder, onInput) {
    var i = el("input", { type: "search", value: value, placeholder: placeholder, "aria-label": placeholder });
    i.addEventListener("input", function () { onInput(i.value); });
    return el("div", { class: "search" }, i);
  }

  function viewStudents() {
    var out = el("div", {});
    var list = el("div", { class: "panel" });

    function draw() {
      var q = normText(state.sQ);
      var items = state.students.filter(function (s) {
        if (state.fGroup !== "all" && String(s.group_id) !== state.fGroup) return false;
        if (q && !q.split(" ").every(function (w) { return normText(s.full_name).indexOf(w) !== -1; })) return false;
        return true;
      });
      var rows = items.map(function (s) {
        var chips = s.projects.slice(0, 3).map(function (p) { return el("span", { class: "chip", text: p.title }); });
        if (s.projects.length > 3) chips.push(el("span", { class: "chip", text: "+" + (s.projects.length - 3) }));
        return [
          el("span", {}, [s.full_name]),
          groupName(s.group_id),
          s.projects.length ? el("div", { class: "chips" }, chips) : el("span", { class: "sub", text: "yo'q" }),
          el("div", { class: "act" }, [
            btn("Loyiha +", "sm soft", function () { openProjectForm(null, s.id); }),
            btn("Tahrirlash", "sm", function () { openStudentForm(s); }),
            btn("O'chirish", "sm danger", function () { deleteStudent(s); })
          ])
        ];
      });
      list.replaceChildren(table(["O'quvchi", "Guruh", "Loyihalar", ""], rows,
        state.students.length ? "Hech kim topilmadi." : "Hozircha o'quvchi yo'q. «O'quvchi qo'shish» yoki «Ro'yxat bilan qo'shish» tugmasidan foydalaning."));
      count.textContent = tr("{n} ta o'quvchi", { n: items.length });
    }

    var count = el("span", { class: "sub" });
    var bar = el("div", { class: "bar-top" }, [
      el("h2", { text: "O'quvchilar" }),
      groupFilter(draw),
      searchBox(state.sQ, "Ism bo'yicha qidirish", function (v) { state.sQ = v; draw(); }),
      btn("O'quvchi qo'shish", "primary", function () { openStudentForm(null); }),
      btn("Ro'yxat bilan qo'shish", "soft", openBulkForm)
    ]);
    out.append(bar, count, list);
    draw();
    return out;
  }

  function groupOptions() {
    return state.groups.map(function (g) { return { value: String(g.id), label: g.name }; });
  }

  function openStudentForm(student) {
    if (!state.groups.length) { toast("Avval guruh qo'shing.", true); return; }
    var name = el("input", { type: "text", maxlength: "80", value: student ? student.full_name : "", placeholder: "Familya Ism" });
    var grp = select(groupOptions(), student ? String(student.group_id)
      : (state.fGroup !== "all" ? state.fGroup : String(state.groups[0].id)));
    modal({
      title: student ? "O'quvchini tahrirlash" : "Yangi o'quvchi",
      content: el("div", {}, [
        field("Ism familya", name, "Botda o'quvchi shu yozuv bo'yicha taniladi. Masalan: Karimov Ali."),
        field("Guruh", grp)
      ]),
      onOk: async function () {
        var n = cleanName(name.value);
        if (n.length < 3) throw new Error("Ism familyani to'liq yozing.");
        var dup = "Bu guruhda shu ismli o'quvchi allaqachon bor.";
        var gid = Number(grp.value);
        if (student) must(await sb.from("students").update({ full_name: n, group_id: gid }).eq("id", student.id), dup);
        else must(await sb.from("students").insert({ full_name: n, group_id: gid }), dup);
        await reload(student ? "O'quvchi yangilandi" : "O'quvchi qo'shildi");
      }
    });
  }

  function parseNames(text) {
    var seen = {}, out = [];
    String(text || "").split(/\r?\n/).forEach(function (line) {
      var n = cleanName(line.replace(/^\s*(?:\d+\s*[.)\-:]|[-•*])\s*/, ""));
      if (n.length < 3 || n.length > 80) return;
      var k = n.toLowerCase();
      if (seen[k]) return;
      seen[k] = true;
      out.push(n);
    });
    return out;
  }

  function openBulkForm() {
    if (!state.groups.length) { toast("Avval guruh qo'shing.", true); return; }
    var grp = select(groupOptions(), state.fGroup !== "all" ? state.fGroup : String(state.groups[0].id));
    var ta = el("textarea", { placeholder: "Karimov Ali\nValiyeva Laylo\nToshmatov Jasur" });
    var info = el("small", { text: "Har qatorga bitta ism familya yozing. Excel'dan nusxalab qo'ysangiz ham bo'ladi." });
    ta.addEventListener("input", function () {
      var n = parseNames(ta.value).length;
      info.textContent = n ? tr("Topildi: {n} ta ism", { n: n }) : tr("Har qatorga bitta ism familya yozing. Excel'dan nusxalab qo'ysangiz ham bo'ladi.");
    });
    modal({
      title: "Ro'yxat bilan qo'shish", wide: true, okLabel: "Qo'shish",
      content: el("div", {}, [field("Guruh", grp), el("label", { class: "field" }, [el("span", { text: "Ismlar ro'yxati" }), ta, info])]),
      onOk: async function () {
        var names = parseNames(ta.value);
        if (!names.length) throw new Error("Ismlar topilmadi. Har qatorga bitta ism familya yozing.");
        if (names.length > 300) throw new Error("Bir martada eng ko'pi bilan 300 ta ism qo'shish mumkin.");
        var gid = Number(grp.value);
        var rows = names.map(function (n) { return { group_id: gid, full_name: n }; });
        var res = await sb.from("students").upsert(rows, { onConflict: "group_id,full_name", ignoreDuplicates: true }).select("id");
        var added = must(res).length;
        var skipped = names.length - added;
        await reload(skipped ? tr("{n} ta o'quvchi qo'shildi, {k} tasi avvaldan bor edi", { n: added, k: skipped }) : tr("{n} ta o'quvchi qo'shildi", { n: added }));
      }
    });
  }

  async function deleteStudent(s) {
    var ok = await confirmDialog("O'quvchini o'chirish",
      tr(s.projects.length ? "«{name}» o'chiriladi va uning {p} ta loyihasi ham saytdan olib tashlanadi. Buni qaytarib bo'lmaydi." : "«{name}» o'chiriladi. Buni qaytarib bo'lmaydi.", { name: s.full_name, p: s.projects.length }));
    if (!ok) return;
    try {
      must(await sb.from("students").delete().eq("id", s.id));
      await reload("O'quvchi o'chirildi");
    } catch (e) { toast(humanError(e), true); }
  }
  /* ===== BO'LIM O'QUVCHILAR: OXIRI ===== */

  /* ===== BO'LIM LOYIHALAR: BOSHI ===== */
  /* ===== LINK HOLATI BELGISI ===== */
  function linkDot(p) {
    var ok = p.link_ok;
    var txt = ok === true ? "Link ishlayapti" : ok === false ? "Link ishlamayapti" : "Link hali tekshirilmagan";
    var when = p.link_checked_at ? " · " + String(p.link_checked_at).slice(0, 10) : "";
    return el("span", { class: "linkdot", title: tr(txt) + when, text: ok === true ? "🟢 " : ok === false ? "🔴 " : "⚪ " });
  }

  function viewProjects() {
    var out = el("div", {});
    var list = el("div", { class: "panel" });
    var count = el("span", { class: "sub" });

    function draw() {
      var q = normText(state.pQ);
      var items = [];
      state.students.forEach(function (s) {
        if (state.fGroup !== "all" && String(s.group_id) !== state.fGroup) return;
        s.projects.forEach(function (p) {
          var hay = normText(s.full_name + " " + p.title);
          if (q && !q.split(" ").every(function (w) { return hay.indexOf(w) !== -1; })) return;
          items.push({ s: s, p: p });
        });
      });
      items.sort(function (a, b) { return String(b.p.created_at).localeCompare(String(a.p.created_at)); });
      var rows = items.map(function (it) {
        return [
          el("span", {}, [it.s.full_name, el("span", { class: "sub", text: groupName(it.s.group_id) })]),
          el("span", {}, [linkDot(it.p), it.p.title, el("span", { class: "sub" }, el("a", { href: it.p.url, target: "_blank", rel: "noopener noreferrer", text: it.p.url }))]),
          el("span", { style: "white-space:nowrap", text: fmtDateTime(it.p.created_at) }),
          el("div", { class: "act" }, [
            btn("Tahrirlash", "sm", function () { openProjectForm(it.p, it.s.id); }),
            btn("O'chirish", "sm danger", function () { deleteProject(it.p, it.s); })
          ])
        ];
      });
      list.replaceChildren(table(["O'quvchi", "Loyiha", "Sana", ""], rows,
        "Hech narsa topilmadi. Loyihalarni o'quvchilar bot orqali qo'shadi, yoki «Loyiha qo'shish» tugmasidan foydalaning."));
      count.textContent = tr("{n} ta loyiha", { n: items.length });
    }

    out.append(
      el("div", { class: "bar-top" }, [
        el("h2", { text: "Loyihalar" }),
        groupFilter(draw),
        searchBox(state.pQ, "O'quvchi yoki loyiha nomi", function (v) { state.pQ = v; draw(); }),
        btn("Loyiha qo'shish", "primary", function () { openProjectForm(null, null); })
      ]),
      count, list
    );
    draw();
    return out;
  }

  function openProjectForm(project, studentId) {
    if (!state.students.length) { toast("Avval o'quvchi qo'shing.", true); return; }
    var stuSel = null;
    var kids = [];
    if (project) {
      var owner = state.students.find(function (s) { return s.id === studentId; });
      kids.push(el("p", {}, [el("b", { text: "O'quvchi: " }), owner ? owner.full_name : ""]));
    } else {
      stuSel = el("select");
      state.groups.forEach(function (g) {
        var members = state.students.filter(function (s) { return s.group_id === g.id; });
        if (!members.length) return;
        var og = el("optgroup", { label: g.name });
        members.forEach(function (s) { og.append(el("option", { value: String(s.id), text: s.full_name })); });
        stuSel.append(og);
      });
      if (studentId) stuSel.value = String(studentId);
      kids.push(field("O'quvchi", stuSel));
    }
    var title = el("input", { type: "text", maxlength: "40", value: project ? project.title : "", placeholder: "Masalan: BMW sayti" });
    var url = el("input", { type: "text", value: project ? project.url : "", placeholder: "https://loyiha.netlify.app", autocapitalize: "off", autocorrect: "off" });
    kids.push(field("Loyiha nomi", title, "2 dan 40 belgigacha. Saytda kartochka sarlavhasi bo'ladi."));
    kids.push(field("Sayt linki", url, "netlify.app, vercel.app, base44.app yoki durable.site. https:// yozmasangiz ham bo'ladi."));
    modal({
      title: project ? "Loyihani tahrirlash" : "Yangi loyiha",
      content: el("div", {}, kids),
      onOk: async function () {
        var t = cleanName(title.value);
        if (t.length < 2 || t.length > 40) throw new Error("Loyiha nomi 2 dan 40 belgigacha bo'lsin.");
        var u = normalizeUrl(url.value);
        if (!ALLOWED_URL.test(u)) throw new Error("Link faqat netlify.app, vercel.app, base44.app yoki durable.site saytiga tegishli bo'lishi kerak.");
        var dup = "Bu o'quvchida shu nomli loyiha allaqachon bor. Boshqa nom yozing yoki mavjudini tahrirlang.";
        if (project) must(await sb.from("projects").update({ title: t, url: u, link_ok: null, link_status: null, link_checked_at: null, notify_count: 0, last_notified_at: null }).eq("id", project.id), dup);
        else must(await sb.from("projects").insert({ student_id: Number(stuSel.value), title: t, url: u }), dup);
        await reload(project ? "Loyiha yangilandi" : "Loyiha qo'shildi");
      }
    });
  }

  async function deleteProject(p, s) {
    var ok = await confirmDialog("Loyihani o'chirish",
      tr("«{title}» loyihasi ({name}) saytdan olib tashlanadi. Buni qaytarib bo'lmaydi.", { title: p.title, name: s.full_name }));
    if (!ok) return;
    try {
      must(await sb.from("projects").delete().eq("id", p.id));
      await reload("Loyiha o'chirildi");
    } catch (e) { toast(humanError(e), true); }
  }
  /* ===== BO'LIM LOYIHALAR: OXIRI ===== */

  /* ===== BO'LIM USTOZLAR: BOSHI ===== */
  function viewTeachers() {
    var me = state.me;
    var rows = state.teachers.map(function (t) {
      var gc = state.groups.filter(function (g) { return g.owner_email === t.email; }).length;
      var isMe = t.email === me.email;
      return [
        el("span", {}, [t.full_name || "(ismi yo'q)", el("span", { class: "sub", text: t.email })]),
        t.is_super ? el("span", { class: "badge", text: "Bosh admin" }) : el("span", { class: "badge t", text: "Ustoz" }),
        String(gc),
        el("div", { class: "act" }, [
          btn("Tahrirlash", "sm", function () { openTeacherForm(t); }),
          isMe ? null : btn("O'chirish", "sm danger", function () { deleteTeacher(t, gc); })
        ])
      ];
    });
    return el("div", {}, [
      el("div", { class: "bar-top" }, [el("h2", { text: "Ustozlar" }), btn("Ustoz qo'shish", "primary", function () { openTeacherForm(null); })]),
      el("div", { class: "note" }, [
        el("b", { text: "Yangi ustoz qo'shish tartibi: " }),
        "1) Supabase'da Authentication → Users → Add user orqali ustozning emaili va paroli bilan akkaunt oching (Auto Confirm User belgisi bilan). ",
        "2) Shu yerda «Ustoz qo'shish» bosib, xuddi shu emailni yozing. ",
        "3) «Guruhlar» bo'limida ustozga guruh biriktiring yoki ustozning o'zi yangi guruh ochadi."
      ]),
      el("div", { class: "panel" }, table(["Ustoz", "Rol", "Guruhlari", ""], rows, "Hozircha ustoz yo'q."))
    ]);
  }

  function openTeacherForm(t) {
    var email = el("input", { type: "email", value: t ? t.email : "", placeholder: "ustoz@gmail.com", disabled: !!t });
    var name = el("input", { type: "text", maxlength: "60", value: t ? t.full_name : "", placeholder: "Ismi" });
    modal({
      title: t ? "Ustozni tahrirlash" : "Yangi ustoz",
      content: el("div", {}, [
        field("Email", email, t ? "Emailni o'zgartirib bo'lmaydi." : "Supabase'da ochilgan akkaunt emaili bilan bir xil bo'lsin."),
        field("Ismi", name)
      ]),
      onOk: async function () {
        var n = cleanName(name.value);
        if (t) {
          must(await sb.from("teachers").update({ full_name: n }).eq("email", t.email));
        } else {
          var e = email.value.trim().toLowerCase();
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) throw new Error("Emailni to'g'ri yozing.");
          must(await sb.from("teachers").insert({ email: e, full_name: n, is_super: false }), "Bu email allaqachon ustozlar ro'yxatida.");
        }
        await reload(t ? "Ustoz yangilandi" : "Ustoz qo'shildi. Supabase'da akkaunti ochilganini tekshiring.");
      }
    });
  }

  async function deleteTeacher(t, groupCount) {
    var ok = await confirmDialog("Ustozni o'chirish",
      tr("«{name}» ustozlar ro'yxatidan olib tashlanadi va admin panelga kira olmaydi.", { name: t.full_name || t.email }) +
      (groupCount ? tr(" Uning {n} ta guruhi egasiz qoladi (siz ko'rasiz va boshqasiga biriktira olasiz).", { n: groupCount }) : "") +
      tr(" Supabase'dagi login akkaunti o'chmaydi."));
    if (!ok) return;
    try {
      must(await sb.from("teachers").delete().eq("email", t.email));
      await reload("Ustoz o'chirildi");
    } catch (e) { toast(humanError(e), true); }
  }
  /* ===== BO'LIM USTOZLAR: OXIRI ===== */

  /* ===== ISHGA TUSHIRISH: BOSHI ===== */
  function setTitle() { document.title = tr("Admin panel") + " - Meta IT School"; }

  async function init() {
    redraw = function () { init(); };
    setTitle();
    if (!CFG.SUPABASE_KEY || /^SHU_YERGA/.test(CFG.SUPABASE_KEY)) {
      root.replaceChildren(authCard([
        el("h1", { text: "Sozlama to'ldirilmagan" }),
        el("p", { text: "config.js faylidagi SUPABASE_KEY ga publishable kalitni qo'ying (sb_publishable_... bilan boshlanadi), so'ng sahifani yangilang." })
      ]));
      return;
    }
    if (!window.supabase || !window.supabase.createClient) {
      root.replaceChildren(authCard([
        el("h1", { text: "Yuklanmadi" }),
        el("p", { text: "Supabase kutubxonasi yuklanmadi. Internetni tekshirib, sahifani yangilang." })
      ]));
      return;
    }
    sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_KEY);
    var s = await sb.auth.getSession();
    if (s.data && s.data.session) await enter(); else showLogin();
  }
  UI.onLangChange(function () { setTitle(); if (redraw) redraw(); });
  init();
  /* ===== ISHGA TUSHIRISH: OXIRI ===== */
})();
