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
      el("div", { class: "tabs-band" }, nav),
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
