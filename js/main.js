// ==================== main.js - ПОЛНАЯ ВЕРСИЯ ====================


// ========== 1. ДАННЫЕ БУКВ ДЛЯ КАТАЛОГА ==========
const letters = [
    { letter: "А", animal: "Аист", image: "./assets/img/letters/animals1.png", color: "#3B82F6", category: "A-8" },
    { letter: "Б", animal: "Бегемот", image: "./assets/img/letters/animals2.png", color: "#06B6D4", category: "A-8" },
    { letter: "В", animal: "Волк", image: "./assets/img/letters/animals3.png", color: "#8B5CF6", category: "A-8" },
    { letter: "Г", animal: "Голубь", image: "./assets/img/letters/animals4.png", color: "#10B981", category: "A-8" },
    { letter: "Д", animal: "Дельфин", image: "./assets/img/letters/animals5.png", color: "#EF4444", category: "A-8" },
    { letter: "Е", animal: "Енот", image: "./assets/img/letters/animals6.png", color: "#F59E0B", category: "A-8" },
    { letter: "Ё", animal: "Ёж", image: "./assets/img/letters/animals7.png", color: "#D97706", category: "A-8" },
    { letter: "Ж", animal: "Жираф", image: "./assets/img/letters/animals8.png", color: "#F97316", category: "A-8" },
    { letter: "З", animal: "Зебра", image: "./assets/img/letters/animals9.png", color: "#14B8A6", category: "A-8" },
    { letter: "И", animal: "Индюк", image: "./assets/img/letters/animals10.png", color: "#A855F7", category: "A-8" },
    { letter: "Й", animal: "Йоркширский терьер", image: "./assets/img/letters/animals11.png", color: "#EC4899", category: "K-P" },
    { letter: "К", animal: "Кенгуру", image: "./assets/img/letters/animals12.png", color: "#F43F5E", category: "K-P" },
    { letter: "Л", animal: "Лев", image: "./assets/img/letters/animals13.png", color: "#EAB308", category: "K-P" },
    { letter: "М", animal: "Медведь", image: "./assets/img/letters/animals14.png", color: "#78716C", category: "K-P" },
    { letter: "Н", animal: "Носорог", image: "./assets/img/letters/animals15.png", color: "#64748B", category: "K-P" },
    { letter: "О", animal: "Обезьяна", image: "./assets/img/letters/animals16.png", color: "#22C55E", category: "K-P" },
    { letter: "П", animal: "Пингвин", image: "./assets/img/letters/animals17.png", color: "#0EA5E9", category: "K-P" },
    { letter: "Р", animal: "Рысь", image: "./assets/img/letters/animals18.png", color: "#D946EF", category: "R-Ya" },
    { letter: "С", animal: "Слон", image: "./assets/img/letters/animals19.png", color: "#6366F1", category: "R-Ya" },
    { letter: "Т", animal: "Тигр", image: "./assets/img/letters/animals20.png", color: "#F97316", category: "R-Ya" },
    { letter: "У", animal: "Утка", image: "./assets/img/letters/animals21.png", color: "#84CC16", category: "R-Ya" },
    { letter: "Ф", animal: "Филин", image: "./assets/img/letters/animals22.png", color: "#A855F7", category: "R-Ya" },
    { letter: "Х", animal: "Хомяк", image: "./assets/img/letters/animals23.png", color: "#EAB308", category: "R-Ya" },
    { letter: "Ц", animal: "Цапля", image: "./assets/img/letters/animals24.png", color: "#06B6D4", category: "R-Ya" },
    { letter: "Ч", animal: "Черепаха", image: "./assets/img/letters/animals25.png", color: "#10B981", category: "R-Ya" },
    { letter: "Ш", animal: "Шимпанзе", image: "./assets/img/letters/animals26.png", color: "#78716C", category: "R-Ya" },
    { letter: "Щ", animal: "Щенок", image: "./assets/img/letters/animals27.png", color: "#F59E0B", category: "R-Ya" },
    { letter: "Ъ", animal: "Твёрдый знак", image: "./assets/img/letters/animals28.png", color: "#64748B", category: "R-Ya" },
    { letter: "Ы", animal: "Рыба", image: "./assets/img/letters/animals29.png", color: "#3B82F6", category: "R-Ya" },
    { letter: "Ь", animal: "Мягкий знак", image: "./assets/img/letters/animals30.png", color: "#A855F7", category: "R-Ya" },
    { letter: "Э", animal: "Эму", image: "./assets/img/letters/animals31.png", color: "#14B8A6", category: "R-Ya" },
    { letter: "Ю", animal: "Юрок", image: "./assets/img/letters/animals32.png", color: "#EF4444", category: "R-Ya" },
    { letter: "Я", animal: "Ящерица", image: "./assets/img/letters/animals33.png", color: "#22C55E", category: "R-Ya" }
];

// ========== 2. ДАННЫЕ СПЕЦИАЛИСТОВ ==========
const doctors = [
    { id: 1, name: "Елена Владимировна Соколова", specialty: "Логопед-дефектолог", type: "logoped", experience: 12, description: "Специалист по коррекции звукопроизношения, развитию речи, подготовке к школе. Работает с детьми от 3 лет. Автор уникальной методики по постановке сложных звуков.", price: 1500, duration: "45 мин", rating: 5, image: "./assets/img/2.jpg", badge: "Высшая категория" },
    { id: 2, name: "Анна Сергеевна Морозова", specialty: "Детский психолог", type: "psychologist", experience: 8, description: "Помощь при тревожности, страхах, проблемах с адаптацией. Проводит диагностику готовности к школе. Работает с детьми от 2 до 12 лет.", price: 2000, duration: "50 мин", rating: 5, image: "./assets/img/4.jpg", badge: "Кандидат наук" },
    { id: 3, name: "Мария Петровна Волкова", specialty: "Педагог по чтению", type: "teacher", experience: 10, description: "Обучение чтению с нуля, развитие фонематического слуха, скорочтение. Индивидуальный подход к каждому ребёнку. Занятия в игровой форме.", price: 1200, duration: "40 мин", rating: 4, image: "./assets/img/9.jpg", badge: "Автор методик" },
    { id: 4, name: "Ольга Дмитриевна Некрасова", specialty: "Нейропсихолог", type: "neuro", experience: 15, description: "Диагностика и коррекция высших психических функций, развитие внимания и памяти. Работа с детьми с СДВГ, ЗПР.", price: 2500, duration: "60 мин", rating: 5, image: "./assets/img/7.jpg", badge: "Эксперт" },
    { id: 5, name: "Татьяна Андреевна Лебедева", specialty: "Логопед-дефектолог", type: "logoped", experience: 7, description: "Работа с детьми с ОНР, ЗРР, дислалией. Индивидуальный подход. Проведение логопедического массажа.", price: 1400, duration: "45 мин", rating: 5, image: "./assets/img/10.jpg", badge: "Стаж 7 лет" },
    { id: 6, name: "Ирина Павловна Григорьева", specialty: "Семейный психолог", type: "psychologist", experience: 9, description: "Консультации для родителей, детско-родительские отношения. Помощь в решении конфликтов, кризисных ситуаций.", price: 2200, duration: "55 мин", rating: 4, image: "./assets/img/5.jpg", badge: "Семейный терапевт" }
];

// ========== 3. ДАННЫЕ ДЛЯ СТРАНИЦЫ БУКВЫ ==========
const customLettersData = {
    А: { animal: "Аист", color: "#3B82F6", image: "./assets/img/letters/animals1.png", description: "Аист — красивая птица с длинными ногами и клювом. Символ мира и счастья!", facts: ["Живут до 20 лет", "Гнездятся на крышах домов", "Приносят детей"] },
    Б: { animal: "Бегемот", color: "#06B6D4", image: "./assets/img/letters/animals2.png", description: "Бегемот — большое животное, которое любит воду. Весит до 3 тонн!", facts: ["Проводят в воде до 16 часов", "Задерживают дыхание на 5 минут", "Очень быстрые на суше"] },
    В: { animal: "Волк", color: "#8B5CF6", image: "./assets/img/letters/animals3.png", description: "Волк — умный и сильный хищник.", facts: ["Живут стаями до 30 особей", "Бегут со скоростью 60 км/ч", "Отличные пловцы"] },
    Г: { animal: "Голубь", color: "#10B981", image: "./assets/img/letters/animals4.png", description: "Голубь — символ мира и добра.", facts: ["Отличные почтальоны", "Узнают себя в зеркале", "Скорость до 90 км/ч"] },
    Д: { animal: "Дельфин", color: "#EF4444", image: "./assets/img/letters/animals5.png", description: "Дельфин — умное морское животное.", facts: ["Очень умные", "Спят с открытым глазом", "Общаются звуками"] },
    Е: { animal: "Енот", color: "#F59E0B", image: "./assets/img/letters/animals6.png", description: "Енот — любопытный зверек.", facts: ["Моют еду", "Отлично лазают", "Всёядные"] }
};

// ========== 4. УПРАВЛЕНИЕ ПОЛЬЗОВАТЕЛЯМИ (AUTH) ==========
let users = JSON.parse(localStorage.getItem("users")) || [];

if (users.length === 0) {
    const defaultAdmin = { id: "admin_1", fullName: "Администратор", name: "Администратор", email: "admin@admin.com", password: "admin123", role: "admin", phone: "+7 (999) 123-45-67", createdAt: new Date().toISOString() };
    users.push(defaultAdmin);
    const testParent = { id: "parent_1", fullName: "Ольга Петрова", name: "Ольга", email: "olga@test.com", password: "123456", role: "user", phone: "+7 (999) 111-22-33", createdAt: new Date().toISOString() };
    users.push(testParent);
    localStorage.setItem("users", JSON.stringify(users));
    const testChild = { id: Date.now(), name: "Сергей", age: 5, createdAt: new Date().toISOString() };
    localStorage.setItem("parent_children_parent_1", JSON.stringify([testChild]));
    const testProgress = { completedLetters: ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ж', 'З', 'И', 'К', 'Л', 'М', 'Н', 'О'], achievements: ['first_letter', 'beginner', 'enthusiast'], bonuses: 250 };
    localStorage.setItem(`child_progress_${testChild.id}`, JSON.stringify(testProgress));
}

let currentUser = JSON.parse(sessionStorage.getItem("currentUser")) || null;

function getChildNameGenitive(childName) {
    if (childName === 'Сергей') return 'Сергея';
    if (childName === 'Андрей') return 'Андрея';
    if (childName === 'Максим') return 'Максима';
    if (childName.endsWith('й')) return childName.slice(0, -1) + 'я';
    if (childName.endsWith('а')) return childName.slice(0, -1) + 'ы';
    if (childName.endsWith('я')) return childName.slice(0, -1) + 'и';
    return childName + 'а';
}

function registerUser(name, email, password, phone = "") {
    if (users.find(u => u.email === email)) throw new Error("Пользователь с таким email уже зарегистрирован");
    const userId = "user_" + Date.now();
    const newUser = { id: userId, fullName: name, name: name.split(' ')[0] || name, email: email, password: password, role: "user", phone: phone, createdAt: new Date().toISOString(), avatar: null, orders: [] };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    const defaultChild = { id: Date.now(), name: "Сергей", age: 5, createdAt: new Date().toISOString() };
    localStorage.setItem(`parent_children_${userId}`, JSON.stringify([defaultChild]));
    const defaultProgress = { completedLetters: ['А', 'Б', 'В', 'Г', 'Д', 'Е'], achievements: ['first_letter'], bonuses: 60 };
    localStorage.setItem(`child_progress_${defaultChild.id}`, JSON.stringify(defaultProgress));
    loginUser(email, password);
    return newUser;
}

function loginUser(email, password) {
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) throw new Error("Неверный email или пароль");
    currentUser = { id: user.id, fullName: user.fullName || user.name, name: user.name, email: user.email, role: user.role, phone: user.phone, avatar: user.avatar };
    sessionStorage.setItem("currentUser", JSON.stringify(currentUser));
    return currentUser;
}

function logoutUser() { sessionStorage.removeItem("currentUser"); currentUser = null; window.location.href = "index.html"; }
function getCurrentUser() { if (!currentUser && sessionStorage.getItem("currentUser")) { currentUser = JSON.parse(sessionStorage.getItem("currentUser")); } return currentUser; }
function isAdmin() { return currentUser && currentUser.role === "admin"; }
function getParentChildren(parentId) { const data = localStorage.getItem(`parent_children_${parentId}`); return data ? JSON.parse(data) : []; }

function updateAuthUI() {
    const user = getCurrentUser();
    const authLinks = document.querySelectorAll('.auth-links');
    const userMenus = document.querySelectorAll('.user-menu');
    if (user) {
        authLinks.forEach(el => el.style.display = 'none');
        userMenus.forEach(el => {
            el.style.display = 'flex';
            const userNameSpan = el.querySelector('.user-name');
            if (userNameSpan) {
                if (user.role === 'admin') userNameSpan.textContent = 'Администратор';
                else {
                    const children = getParentChildren(user.id);
                    if (children && children.length > 0) userNameSpan.textContent = `${user.name}, мама ${getChildNameGenitive(children[0].name)}`;
                    else userNameSpan.textContent = user.name;
                }
            }
        });
    } else {
        authLinks.forEach(el => el.style.display = 'flex');
        userMenus.forEach(el => el.style.display = 'none');
    }
}

function userLogout() { logoutUser(); }
function handleLogin(event) { event.preventDefault(); const email = document.getElementById("loginEmail")?.value; const password = document.getElementById("loginPassword")?.value; try { const user = loginUser(email, password); window.location.href = user.role === "admin" ? "admin.html" : "profile.html"; } catch (error) { const errorDiv = document.getElementById("loginError"); if (errorDiv) { errorDiv.textContent = error.message; errorDiv.style.display = "block"; } } }
function handleRegister(event) { event.preventDefault(); const name = document.getElementById("regName")?.value; const email = document.getElementById("regEmail")?.value; const phone = document.getElementById("regPhone")?.value || ""; const password = document.getElementById("regPassword")?.value; const confirmPassword = document.getElementById("regConfirmPassword")?.value; if (!name || !email || !password) { alert("Заполните все поля"); return; } if (password !== confirmPassword) { alert("Пароли не совпадают"); return; } if (password.length < 4) { alert("Пароль минимум 4 символа"); return; } try { registerUser(name, email, password, phone); window.location.href = "profile.html"; } catch (error) { alert(error.message); } }

// ========== 5. КАТАЛОГ (catalog.js) ==========
let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
let quickCategory = "all";
let searchQuery = "";
let sortType = "letter";
let rangeFilter = "all";
let currentPage = 1;
let currentTab = "all";
const itemsPerPage = 12;

function filterLetters() {
    let filtered = [...letters];
    if (searchQuery) filtered = filtered.filter(l => l.letter.toLowerCase().includes(searchQuery.toLowerCase()) || l.animal.toLowerCase().includes(searchQuery.toLowerCase()));
    if (quickCategory !== "all") filtered = filtered.filter(l => l.category === quickCategory);
    if (rangeFilter !== "all") {
        const ranges = { "A-E": ["А", "Б", "В", "Г", "Д", "Е"], "E-K": ["Ё", "Ж", "З", "И", "Й", "К"], "L-P": ["Л", "М", "Н", "О", "П"], "R-F": ["Р", "С", "Т", "У", "Ф"], "H-Ya": ["Х", "Ц", "Ч", "Ш", "Щ", "Ъ", "Ы", "Ь", "Э", "Ю", "Я"] };
        filtered = filtered.filter(l => ranges[rangeFilter].includes(l.letter));
    }
    if (currentTab === "favorites") filtered = filtered.filter(l => favorites.includes(l.letter));
    if (sortType === "letter") filtered.sort((a, b) => a.letter.localeCompare(b.letter));
    else if (sortType === "letterDesc") filtered.sort((a, b) => b.letter.localeCompare(a.letter));
    else if (sortType === "animal") filtered.sort((a, b) => a.animal.localeCompare(b.animal));
    return filtered;
}

function getImagePath(item) { return item.image || `https://placehold.co/200x200/${item.color.substring(1)}/FFF?text=${item.letter}`; }

function renderCatalog() {
    const filtered = filterLetters();
    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage;
    const pageItems = filtered.slice(start, start + itemsPerPage);
    const resultsDiv = document.getElementById("resultsCount");
    if (resultsDiv) resultsDiv.innerHTML = `<i class="fas fa-book"></i> Показано ${filtered.length} из ${letters.length} букв`;
    const favCountSpan = document.getElementById("favoritesCount");
    if (favCountSpan) favCountSpan.textContent = favorites.length;
    const favTabSpan = document.getElementById("favTabCount");
    if (favTabSpan) favTabSpan.innerHTML = `(${favorites.length})`;
    const grid = document.getElementById("catalogGrid");
    if (!grid) return;
    if (pageItems.length === 0) { grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;"><i class="fas fa-search" style="font-size:48px;"></i><p>Ничего не найдено</p></div>`; document.getElementById("pagination").innerHTML = ""; return; }
    grid.innerHTML = pageItems.map(item => `<div class="letter-card" onclick="location.href='product.html?letter=${item.letter}'"><img src="${getImagePath(item)}" alt="Буква ${item.letter} - ${item.animal}" onerror="this.src='https://placehold.co/200x200/${item.color.substring(1)}/FFF?text=${item.letter}'"><h3>Буква ${item.letter}</h3><p><i class="fas fa-paw"></i> ${item.animal}</p><button class="favorite-btn" onclick="event.stopPropagation(); toggleFavorite('${item.letter}')"><i class="fas fa-heart" style="color: ${favorites.includes(item.letter) ? "#EF4444" : "#CBD5E1"}"></i></button></div>`).join("");
    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    const paginationDiv = document.getElementById("pagination");
    if (!paginationDiv) return;
    if (totalPages <= 1) { paginationDiv.innerHTML = ""; return; }
    let html = `<button class="page-btn" onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? "disabled" : ""}><i class="fas fa-arrow-left"></i> Назад</button>`;
    for (let i = 1; i <= totalPages; i++) { if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) html += `<button class="page-btn ${i === currentPage ? "active" : ""}" onclick="changePage(${i})">${i}</button>`; else if (i === currentPage - 2 || i === currentPage + 2) html += `<span style="padding:0 8px;">...</span>`; }
    html += `<button class="page-btn" onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? "disabled" : ""}>Вперед <i class="fas fa-arrow-right"></i></button>`;
    paginationDiv.innerHTML = html;
}

function changePage(page) { const filtered = filterLetters(); const totalPages = Math.ceil(filtered.length / itemsPerPage); if (page < 1 || page > totalPages) return; currentPage = page; renderCatalog(); window.scrollTo({ top: 0 }); }
function toggleFavorite(letter) { if (favorites.includes(letter)) favorites = favorites.filter(l => l !== letter); else favorites.push(letter); localStorage.setItem("favorites", JSON.stringify(favorites)); renderCatalog(); }
function filterByQuick(cat) { quickCategory = cat; currentPage = 1; document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active")); if (event.target) event.target.classList.add("active"); renderCatalog(); }
function resetFilters() { searchQuery = ""; quickCategory = "all"; sortType = "letter"; rangeFilter = "all"; currentPage = 1; const searchInput = document.getElementById("searchInput"); if (searchInput) searchInput.value = ""; const rangeFilterSelect = document.getElementById("rangeFilter"); if (rangeFilterSelect) rangeFilterSelect.value = "all"; const sortFilterSelect = document.getElementById("sortFilter"); if (sortFilterSelect) sortFilterSelect.value = "letter"; document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active")); const allBtn = document.querySelector('.filter-btn[data-cat="all"]'); if (allBtn) allBtn.classList.add("active"); renderCatalog(); }
function switchTab(tab) { currentTab = tab; currentPage = 1; document.querySelectorAll(".tab-btn").forEach((btn, i) => { btn.classList.toggle("active", (i === 0 && tab === "all") || (i === 1 && tab === "favorites")); }); renderCatalog(); }

// ========== 6. СТРАНИЦА БУКВЫ (product.js) ==========
function getDefaultData(letter) {
    const animals = { Ё: "Ёж", Ж: "Жираф", З: "Зебра", И: "Индюк", Й: "Йоркширский терьер", К: "Кенгуру", Л: "Лев", М: "Медведь", Н: "Носорог", О: "Обезьяна", П: "Пингвин", Р: "Рысь", С: "Слон", Т: "Тигр", У: "Утка", Ф: "Филин", Х: "Хомяк", Ц: "Цапля", Ч: "Черепаха", Ш: "Шимпанзе", Щ: "Щенок", Ъ: "Твёрдый знак", Ы: "Рыба", Ь: "Мягкий знак", Э: "Эму", Ю: "Юрок", Я: "Ящерица" };
    const colors = { Ё: "#D97706", Ж: "#F97316", З: "#14B8A6", И: "#A855F7", Й: "#EC4899", К: "#F43F5E", Л: "#EAB308", М: "#78716C", Н: "#64748B", О: "#22C55E", П: "#0EA5E9", Р: "#D946EF", С: "#6366F1", Т: "#F97316", У: "#84CC16", Ф: "#A855F7", Х: "#EAB308", Ц: "#06B6D4", Ч: "#10B981", Ш: "#78716C", Щ: "#F59E0B", Ъ: "#64748B", Ы: "#3B82F6", Ь: "#A855F7", Э: "#14B8A6", Ю: "#EF4444", Я: "#22C55E" };
    const nums = { Ё: 7, Ж: 8, З: 9, И: 10, Й: 11, К: 12, Л: 13, М: 14, Н: 15, О: 16, П: 17, Р: 18, С: 19, Т: 20, У: 21, Ф: 22, Х: 23, Ц: 24, Ч: 25, Ш: 26, Щ: 27, Ъ: 28, Ы: 29, Ь: 30, Э: 31, Ю: 32, Я: 33 };
    const animal = animals[letter] || "Животное";
    return { animal, color: colors[letter] || "#3B82F6", image: `./assets/img/letters/animals${nums[letter] || 1}.png`, description: `Познакомься с буквой ${letter}! ${animal} поможет тебе запомнить эту букву.`, facts: [`Буква ${letter} — ${(letter.charCodeAt(0) - 1039)}-я буква алфавита`, `${animal} — интересное животное`, `Учи буквы с ЗвероАзбукой!`] };
}
function getLetterData(letter) { return customLettersData[letter] || getDefaultData(letter); }
let completedLetters = JSON.parse(localStorage.getItem("completedLetters") || "[]");
const currentLetter = new URLSearchParams(window.location.search).get("letter") || "А";
function renderProduct() {
    const data = getLetterData(currentLetter);
    const container = document.getElementById("productContent");
    if (!container) return;
    container.innerHTML = `<div class="product-img"><img src="${data.image}" alt="Буква ${currentLetter} — ${data.animal}" onerror="this.src='https://placehold.co/300x300/${data.color.substring(1)}/FFF?text=${currentLetter}'"></div><div class="product-info"><h1>Буква ${currentLetter} <span>— ${data.animal}</span></h1><div class="description">${data.description}</div><div class="facts"><h3><i class="fas fa-lightbulb"></i> Интересные факты</h3><ul>${data.facts.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join("")}</ul></div></div>`;
    const btn = document.getElementById("completeBtn");
    if (btn && completedLetters.includes(currentLetter)) { btn.innerHTML = '<i class="fas fa-check-circle"></i> Буква уже пройдена!'; btn.disabled = true; btn.style.opacity = "0.6"; }
}
function completeLetter() { if (!completedLetters.includes(currentLetter)) { completedLetters.push(currentLetter); localStorage.setItem("completedLetters", JSON.stringify(completedLetters)); alert(`Поздравляю! Буква ${currentLetter} пройдена!`); const btn = document.getElementById("completeBtn"); if (btn) { btn.innerHTML = '<i class="fas fa-check-circle"></i> Буква уже пройдена!'; btn.disabled = true; btn.style.opacity = "0.6"; } } }
function goBack() { window.location.href = "catalog.html"; }

// ========== 7. ПРОФИЛЬ (profile.js) ==========
let currentParent = null;
let parentChildren = [];
let activeChildId = null;
let childrenProgress = {};
const ALL_LETTERS = ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ё', 'Ж', 'З', 'И', 'Й', 'К', 'Л', 'М', 'Н', 'О', 'П', 'Р', 'С', 'Т', 'У', 'Ф', 'Х', 'Ц', 'Ч', 'Ш', 'Щ', 'Ъ', 'Ы', 'Ь', 'Э', 'Ю', 'Я'];
const ACHIEVEMENTS = [
    { id: 'first_letter', name: 'Первая буква!', icon: 'fa-star', description: 'Выучить первую букву', needCount: 1, reward: 50 },
    { id: 'beginner', name: 'Начинающий', icon: 'fa-seedling', description: 'Выучить 5 букв', needCount: 5, reward: 100 },
    { id: 'enthusiast', name: 'Энтузиаст', icon: 'fa-fire', description: 'Выучить 10 букв', needCount: 10, reward: 150 },
    { id: 'letter_master', name: 'Мастер букв', icon: 'fa-crown', description: 'Выучить 20 букв', needCount: 20, reward: 250 },
    { id: 'alphabet_champion', name: 'Чемпион азбуки!', icon: 'fa-trophy', description: 'Выучить все 33 буквы', needCount: 33, reward: 500 }
];

function loadParentData() {
    currentParent = getCurrentUser();
    if (!currentParent || currentParent.role === 'admin') return false;
    const savedChildren = localStorage.getItem(`parent_children_${currentParent.id}`);
    if (savedChildren) parentChildren = JSON.parse(savedChildren);
    else { const defaultChild = { id: Date.now(), name: "Сергей", age: 5, createdAt: new Date().toISOString() }; parentChildren = [defaultChild]; localStorage.setItem(`parent_children_${currentParent.id}`, JSON.stringify(parentChildren)); const defaultProgress = { completedLetters: ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ж', 'З', 'И', 'К', 'Л', 'М'], achievements: ['first_letter', 'beginner'], bonuses: 150 }; localStorage.setItem(`child_progress_${defaultChild.id}`, JSON.stringify(defaultProgress)); }
    for (const child of parentChildren) { const savedProgress = localStorage.getItem(`child_progress_${child.id}`); childrenProgress[child.id] = savedProgress ? JSON.parse(savedProgress) : { completedLetters: [], achievements: [], bonuses: 0 }; }
    if (!activeChildId && parentChildren.length > 0) activeChildId = parentChildren[0].id;
    return true;
}
function saveChildren() { if (currentParent) localStorage.setItem(`parent_children_${currentParent.id}`, JSON.stringify(parentChildren)); }
function saveChildProgress(childId) { if (childrenProgress[childId]) localStorage.setItem(`child_progress_${childId}`, JSON.stringify(childrenProgress[childId])); }

function switchPanel(panelName) {
    document.querySelectorAll('.panel').forEach(panel => panel.classList.remove('active'));
    const targetPanel = document.getElementById(`${panelName}Panel`);
    if (targetPanel) targetPanel.classList.add('active');
    document.querySelectorAll('.profile-menu-item').forEach(item => { item.classList.remove('active'); if (item.getAttribute('data-panel') === panelName) item.classList.add('active'); });
    if (panelName === 'children') renderChildrenList();
    if (panelName === 'favorites') updateFavoritesPanel();
    if (panelName === 'orders') updateOrdersPanel();
}

function renderChildrenList() {
    const container = document.getElementById('childrenList');
    if (!container) return;
    if (parentChildren.length === 0) { container.innerHTML = '<div class="empty-state"><i class="fas fa-child"></i><p>Нет добавленных детей</p></div>'; return; }
    container.innerHTML = parentChildren.map(child => { const progress = childrenProgress[child.id]; const lettersCount = progress?.completedLetters?.length || 0; return `<div class="child-activity-item"><div><strong><i class="fas fa-child"></i> ${child.name}</strong><br><small><i class="fas fa-calendar"></i> ${child.age} лет • <i class="fas fa-book"></i> ${lettersCount}/33 букв</small></div><div><button class="edit-btn" onclick="switchChild(${child.id})"><i class="fas fa-eye"></i> Выбрать</button><button class="delete-btn" onclick="deleteChild(${child.id})"><i class="fas fa-trash"></i> Удалить</button></div></div>`; }).join('');
}
function switchChild(childId) { activeChildId = childId; updateDashboard(); updateProgressPanel(); updateAchievementsPanel(); const child = parentChildren.find(c => c.id === childId); if (child) { document.getElementById('activeChildName').innerHTML = `<i class="fas fa-child"></i> Ребёнок: ${child.name}`; document.getElementById('activeChildAge').innerHTML = `<i class="fas fa-calendar"></i> ${child.age} лет`; } }
function deleteChild(childId) { if (!confirm('Удалить ребёнка?')) return; parentChildren = parentChildren.filter(c => c.id !== childId); delete childrenProgress[childId]; saveChildren(); if (activeChildId === childId && parentChildren.length > 0) activeChildId = parentChildren[0].id; renderChildrenList(); updateDashboard(); updateProgressPanel(); updateAchievementsPanel(); }
function showAddChildForm() { const form = document.getElementById('addChildForm'); if (form) form.style.display = 'block'; }
function hideAddChildForm() { const form = document.getElementById('addChildForm'); if (form) form.style.display = 'none'; }
function addChild() { const name = document.getElementById('childName')?.value.trim(); const age = document.getElementById('childAge')?.value; if (!name) { alert('Введите имя'); return; } const newChild = { id: Date.now(), name: name, age: parseInt(age), createdAt: new Date().toISOString() }; parentChildren.push(newChild); childrenProgress[newChild.id] = { completedLetters: [], achievements: [], bonuses: 0 }; saveChildren(); saveChildProgress(newChild.id); hideAddChildForm(); renderChildrenList(); if (document.getElementById('childName')) document.getElementById('childName').value = ''; }

function updateDashboard() {
    if (!activeChildId) return;
    const progress = childrenProgress[activeChildId];
    const count = progress?.completedLetters?.length || 0;
    const percent = Math.round((count / 33) * 100);
    const learnedEl = document.getElementById('learnedLetters');
    if (learnedEl) learnedEl.innerHTML = `${count}<small>/33</small>`;
    const achievementsEl = document.getElementById('achievementsCount');
    if (achievementsEl) achievementsEl.innerHTML = `${progress?.achievements?.length || 0}/${ACHIEVEMENTS.length}`;
    const favoritesCount = JSON.parse(localStorage.getItem('favorites') || '[]').length;
    const favCountEl = document.getElementById('favoritesCount');
    if (favCountEl) favCountEl.innerHTML = favoritesCount;
    const allOrders = JSON.parse(localStorage.getItem('zveroazbuka_orders') || '[]');
    const userOrders = allOrders.filter(o => o.clientEmail === currentParent?.email);
    const ordersEl = document.getElementById('ordersCount');
    if (ordersEl) ordersEl.innerHTML = userOrders.length;
    const progressBar = document.getElementById('totalProgressBar');
    if (progressBar) { progressBar.style.width = `${percent}%`; progressBar.textContent = `${percent}%`; }
    const discount = count >= 10 ? 5 : count >= 5 ? 3 : 0;
    const discountBadge = document.getElementById('discountBadge');
    if (discountBadge) discountBadge.innerHTML = discount > 0 ? `<i class="fas fa-gift"></i> Скидка ${discount}% на услуги!` : '<i class="fas fa-book"></i> Учите буквы для скидок';
}
function updateProgressPanel() { if (!activeChildId) return; const progress = childrenProgress[activeChildId]; const completed = progress?.completedLetters || []; const grid = document.getElementById('lettersProgressGrid'); if (grid) { grid.innerHTML = ALL_LETTERS.map(letter => `<div class="letter-progress-item ${completed.includes(letter) ? 'completed' : ''}" onclick="window.location.href='product.html?letter=${letter}'">${letter}</div>`).join(''); } const remaining = ALL_LETTERS.filter(l => !completed.includes(l)); const rec = document.getElementById('recommendations'); if (rec) { rec.innerHTML = `<li><i class="fas fa-arrow-right"></i> Следующие буквы: ${remaining.slice(0, 6).join(', ')}${remaining.length > 6 ? '...' : ''}</li><li><i class="fas fa-chart-line"></i> Выучено ${completed.length}/33 (${Math.round(completed.length / 33 * 100)}%)</li><li><i class="fas fa-coins"></i> Бонусов: ${progress?.bonuses || 0}</li>`; } }
function updateAchievementsPanel() { if (!activeChildId) return; const progress = childrenProgress[activeChildId]; const unlocked = progress?.achievements || []; const grid = document.getElementById('achievementsGrid'); if (grid) { grid.innerHTML = ACHIEVEMENTS.map(ach => { const isUnlocked = unlocked.includes(ach.id); return `<div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}"><i class="fas ${ach.icon}" style="${isUnlocked ? 'color:#fbbf24' : 'color:var(--gray)'}"></i><h4>${ach.name}</h4><p>${ach.description}</p>${isUnlocked ? '<span class="discount-badge"><i class="fas fa-coins"></i> +' + ach.reward + ' бонусов</span>' : '<span class="discount-badge" style="background:#64748b"><i class="fas fa-lock"></i> Не разблокировано</span>'}</div>`; }).join(''); } }
function updateFavoritesPanel() { const favorites = JSON.parse(localStorage.getItem('favorites') || '[]'); const container = document.getElementById('favoritesList'); if (!container) return; if (favorites.length === 0) { container.innerHTML = '<div class="empty-state"><i class="fas fa-heart-broken"></i><p>Нет избранных букв</p><a href="catalog.html" class="btn"><i class="fas fa-book"></i> В каталог</a></div>'; return; } container.innerHTML = favorites.map(letter => `<div class="favorite-item"><div><strong><i class="fas fa-envelope"></i> Буква ${letter}</strong></div><div><button class="edit-btn" onclick="window.location.href='product.html?letter=${letter}'"><i class="fas fa-book"></i> Изучить</button><button class="delete-btn" onclick="removeFromFavorites('${letter}')"><i class="fas fa-trash"></i> Удалить</button></div></div>`).join(''); }
function updateOrdersPanel() {
    const allOrders = JSON.parse(localStorage.getItem('zveroazbuka_orders') || '[]');
    const orders = allOrders.filter(o => o.clientEmail === currentParent?.email);
    const container = document.getElementById('ordersList');
    if (!container) return;
    if (orders.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-shopping-bag"></i><p>Нет заказов</p><a href="services.html" class="btn"><i class="fas fa-user-md"></i> К специалистам</a></div>';
        return;
    }
    container.innerHTML = orders.map(order => `<div class="order-item" style="padding:15px;border-bottom:1px solid var(--border-light)"><div><strong><i class="fas fa-receipt"></i> Заказ №${order.id}</strong> - <i class="fas fa-calendar"></i> ${new Date(order.createdAt).toLocaleDateString()}</div><div><i class="fas fa-ruble-sign"></i> Сумма: ${order.total} ₽</div><div><i class="fas fa-info-circle"></i> Статус: ${order.status === 'completed' ? '<span style="color:#10b981;">Выполнен</span>' : '<span style="color:#f59e0b;">В обработке</span>'}</div></div>`).join('');
}
function removeFromFavorites(letter) { let favorites = JSON.parse(localStorage.getItem('favorites') || '[]'); favorites = favorites.filter(l => l !== letter); localStorage.setItem('favorites', JSON.stringify(favorites)); updateFavoritesPanel(); updateDashboard(); }
function renderProfile() {
    currentParent = getCurrentUser();
    if (!currentParent) { const notLoggedIn = document.getElementById('notLoggedIn'); const userProfile = document.getElementById('userProfile'); if (notLoggedIn) notLoggedIn.style.display = 'block'; if (userProfile) userProfile.style.display = 'none'; return; }
    if (currentParent.role === 'admin') { window.location.href = 'admin.html'; return; }
    const notLoggedIn = document.getElementById('notLoggedIn'); const userProfile = document.getElementById('userProfile'); if (notLoggedIn) notLoggedIn.style.display = 'none'; if (userProfile) userProfile.style.display = 'block';
    const firstName = currentParent.name?.split(' ')[0] || currentParent.name; const profileName = document.getElementById('profileName'); if (profileName) profileName.innerHTML = `${firstName}, мама`;
    loadParentData();
    document.querySelectorAll('.profile-menu-item[data-panel]').forEach(item => { item.addEventListener('click', () => { switchPanel(item.getAttribute('data-panel')); }); });
    updateDashboard(); updateProgressPanel(); updateAchievementsPanel(); updateFavoritesPanel(); updateOrdersPanel();
    const activeChild = parentChildren.find(c => c.id === activeChildId); if (activeChild) { document.getElementById('activeChildName').innerHTML = `<i class="fas fa-child"></i> Ребёнок: ${activeChild.name}`; document.getElementById('activeChildAge').innerHTML = `<i class="fas fa-calendar"></i> ${activeChild.age} лет`; }
}
function markLetterAsCompleted(letter) { if (!activeChildId) return false; const progress = childrenProgress[activeChildId]; if (!progress.completedLetters.includes(letter)) { progress.completedLetters.push(letter); progress.bonuses = (progress.bonuses || 0) + 10; saveChildProgress(activeChildId); updateDashboard(); updateProgressPanel(); updateAchievementsPanel(); return true; } return false; }

// ========== 8. АДМИН-ПАНЕЛЬ (admin.js) ==========
function checkAdminAccess() {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
        const adminPanel = document.getElementById('adminPanel');
        const accessDenied = document.getElementById('accessDenied');
        if (adminPanel) adminPanel.style.display = 'none';
        if (accessDenied) accessDenied.style.display = 'block';
        return false;
    }
    const adminPanel = document.getElementById('adminPanel');
    const accessDenied = document.getElementById('accessDenied');
    if (adminPanel) adminPanel.style.display = 'block';
    if (accessDenied) accessDenied.style.display = 'none';
    const adminName = document.getElementById('adminName');
    const adminEmail = document.getElementById('adminEmail');
    if (adminName) adminName.textContent = currentUser.fullName || currentUser.name || 'Администратор';
    if (adminEmail) adminEmail.textContent = currentUser.email;
    return true;
}
function getAllUsers() { return JSON.parse(localStorage.getItem('users') || '[]'); }
function getAllOrders() { return JSON.parse(localStorage.getItem('zveroazbuka_orders') || '[]'); }
function getAllReviews() { return JSON.parse(localStorage.getItem('userReviews') || '[]'); }
function getAllLetters() { return letters; }
function getAllSpecialists() { return doctors; }
function getAllConsultations() { return JSON.parse(localStorage.getItem('consultations') || '[]'); }

function switchAdminPanel(panelName) {
    document.querySelectorAll('.panel').forEach(panel => panel.classList.remove('active'));
    const targetPanel = document.getElementById(`${panelName}Panel`);
    if (targetPanel) targetPanel.classList.add('active');
    document.querySelectorAll('.admin-menu-item[data-panel]').forEach(item => { item.classList.remove('active'); if (item.getAttribute('data-panel') === panelName) item.classList.add('active'); });
    if (panelName === 'dashboard') loadDashboardStats();
    if (panelName === 'users') loadUsers();
    if (panelName === 'orders') loadOrders();
    if (panelName === 'letters') loadLetters();
    if (panelName === 'reviews') loadReviews();
    if (panelName === 'specialists') loadSpecialists();
    if (panelName === 'consultations') loadConsultations();
}
function loadDashboardStats() {
    const users = getAllUsers(); const orders = getAllOrders(); const reviews = getAllReviews(); const letters = getAllLetters(); const consultations = getAllConsultations();
    let totalLettersLearned = 0; users.forEach(user => { const completed = localStorage.getItem(`completedLetters_${user.id}`); if (completed) { try { totalLettersLearned += JSON.parse(completed).length; } catch (e) { } } });
    const totalFavorites = JSON.parse(localStorage.getItem('favorites') || '[]').length;
    const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
    const elements = { totalUsers: users.filter(u => u.role !== 'admin').length, totalOrders: orders.length, totalLetters: letters.length, totalReviews: reviews.length, totalSpecialists: getAllSpecialists().length, totalConsultations: consultations.length, totalLettersLearned: totalLettersLearned, totalFavorites: totalFavorites, totalRevenue: totalRevenue };
    for (const [id, value] of Object.entries(elements)) { const el = document.getElementById(id); if (el) el.textContent = id === 'totalRevenue' ? value.toLocaleString() + ' ₽' : value; }
}
function loadUsers() { const users = getAllUsers(); const tbody = document.getElementById('usersList'); if (!tbody) return; if (users.length === 0) { tbody.innerHTML = '<tr><td colspan="8" style="text-align: center;"><i class="fas fa-users"></i> Нет пользователей</td></tr>'; return; } tbody.innerHTML = users.map(user => { const userId = String(user.id || ''); const shortId = userId.length > 8 ? userId.substring(0, 8) + '...' : userId; const completedLetters = localStorage.getItem(`completedLetters_${userId}`); let lettersCount = 0; if (completedLetters) { try { lettersCount = JSON.parse(completedLetters).length; } catch (e) { } } return `<tr><td>${escapeHtml(shortId)}</td><td><strong>${escapeHtml(user.fullName || user.name || 'Без имени')}</strong></td><td>${escapeHtml(user.email || '-')}</td><td>${user.phone || '-'}</td><td><span class="status-badge ${user.role === 'admin' ? 'status-completed' : 'status-pending'}">${user.role === 'admin' ? 'Админ' : 'Пользователь'}</span></td><td><i class="fas fa-book"></i> ${lettersCount}/33</td><td>${user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}</td><td>${user.role !== 'admin' ? `<button class="edit-btn" onclick="editUser('${userId}')"><i class="fas fa-edit"></i></button><button class="delete-btn" onclick="deleteUser('${userId}')"><i class="fas fa-trash"></i></button>` : '<span style="color:var(--gray);">—</span>'}</td></tr>`; }).join(''); }
function editUser(userId) { const users = getAllUsers(); const user = users.find(u => String(u.id) === String(userId)); if (!user) return; const newName = prompt('Введите новое имя пользователя:', user.fullName || user.name); if (newName && newName.trim()) { user.fullName = newName.trim(); user.name = newName.trim(); localStorage.setItem('users', JSON.stringify(users)); loadUsers(); showNotification('Пользователь обновлён', 'success'); } }
function deleteUser(userId) { if (!confirm('Удалить этого пользователя?')) return; let users = getAllUsers(); users = users.filter(u => String(u.id) !== String(userId)); localStorage.setItem('users', JSON.stringify(users)); localStorage.removeItem(`completedLetters_${userId}`); localStorage.removeItem(`bonuses_${userId}`); localStorage.removeItem(`achievements_${userId}`); loadUsers(); loadDashboardStats(); showNotification('Пользователь удалён', 'success'); }
function loadOrders() { const orders = getAllOrders(); const tbody = document.getElementById('ordersList'); if (!tbody) return; if (orders.length === 0) { tbody.innerHTML = '<tr><td colspan="8" style="text-align: center;"><i class="fas fa-shopping-cart"></i> Нет заказов</td></tr>'; return; } tbody.innerHTML = orders.map(order => `<tr><td>#${escapeHtml(String(order.id))}</td><td><strong>${escapeHtml(order.clientName || '-')}</strong></td><td>${order.clientPhone || '-'}</td><td>${escapeHtml(order.clientEmail || '-')}</td><td><strong>${(order.total || 0).toLocaleString()} ₽</strong></td><td><select onchange="updateOrderStatus('${order.id}',this.value)" class="status-badge ${order.status === 'completed' ? 'status-completed' : order.status === 'cancelled' ? 'status-cancelled' : 'status-pending'}"><option value="pending" ${order.status === 'pending' ? 'selected' : ''}>В обработке</option><option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Выполнен</option><option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Отменён</option></select></td><td>${new Date(order.createdAt).toLocaleString()}</td><td><button class="delete-btn" onclick="deleteOrder('${order.id}')"><i class="fas fa-trash"></i></button></td></tr>`).join(''); }
function updateOrderStatus(orderId, status) { let orders = getAllOrders(); const orderIndex = orders.findIndex(o => String(o.id) === String(orderId)); if (orderIndex !== -1) { orders[orderIndex].status = status; localStorage.setItem('zveroazbuka_orders', JSON.stringify(orders)); showNotification(`Статус заказа #${orderId} обновлён`, 'success'); } }
function deleteOrder(orderId) { if (!confirm('Удалить этот заказ?')) return; let orders = getAllOrders(); orders = orders.filter(o => String(o.id) !== String(orderId)); localStorage.setItem('zveroazbuka_orders', JSON.stringify(orders)); loadOrders(); loadDashboardStats(); showNotification('Заказ удалён', 'success'); }
function loadLetters() { const letters = getAllLetters(); const tbody = document.getElementById('lettersList'); if (!tbody) return; if (!letters || letters.length === 0) { tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;"><i class="fas fa-spinner fa-pulse"></i> Загрузка букв...</td></tr>'; setTimeout(() => loadLetters(), 500); return; } tbody.innerHTML = letters.map(letter => `<tr><td><strong style="font-size:24px;">${escapeHtml(letter.letter)}</strong></td><td><i class="fas fa-paw"></i> ${escapeHtml(letter.animal)}</td><td><span style="background:${letter.color};color:white;padding:2px 8px;border-radius:12px;">${letter.color}</span></td><td><button class="edit-btn" onclick="editLetter('${letter.letter}')"><i class="fas fa-edit"></i></button><button class="delete-btn" onclick="deleteLetter('${letter.letter}')"><i class="fas fa-trash"></i></button></td></tr>`).join(''); }
function showAddLetterForm() { const form = document.getElementById('addLetterForm'); if (form) form.style.display = 'block'; }
function hideAddLetterForm() { const form = document.getElementById('addLetterForm'); if (form) form.style.display = 'none';['newLetter', 'newAnimal', 'newDescription', 'newImage'].forEach(f => { const el = document.getElementById(f); if (el) el.value = ''; }); }
function addNewLetter() { const letter = document.getElementById('newLetter')?.value.trim().toUpperCase(); const animal = document.getElementById('newAnimal')?.value.trim(); const description = document.getElementById('newDescription')?.value.trim(); const imageUrl = document.getElementById('newImage')?.value.trim(); const color = document.getElementById('newColor')?.value; if (!letter || !animal) { showNotification('Заполните букву и животное!', 'error'); return; } const newLetter = { letter, animal, image: imageUrl || `./assets/img/letters/animals${Math.floor(Math.random() * 33) + 1}.png`, color, description: description || `Буква ${letter} — ${animal}`, category: 'R-Ya' }; letters.push(newLetter); localStorage.setItem('customLetters', JSON.stringify(letters)); showNotification(`Буква ${letter} добавлена!`, 'success'); hideAddLetterForm(); loadLetters(); if (typeof renderCatalog === 'function') renderCatalog(); }
function editLetter(letter) { const letterData = letters.find(l => l.letter === letter); if (!letterData) return; const newAnimal = prompt('Введите новое название животного:', letterData.animal); if (newAnimal && newAnimal.trim()) { letterData.animal = newAnimal.trim(); localStorage.setItem('customLetters', JSON.stringify(letters)); loadLetters(); if (typeof renderCatalog === 'function') renderCatalog(); showNotification(`Буква ${letter} обновлена`, 'success'); } }
function deleteLetter(letter) { if (!confirm(`Удалить букву "${letter}"?`)) return; const index = letters.findIndex(l => l.letter === letter); if (index !== -1) letters.splice(index, 1); localStorage.setItem('customLetters', JSON.stringify(letters)); loadLetters(); if (typeof renderCatalog === 'function') renderCatalog(); showNotification(`Буква ${letter} удалена`, 'success'); }
function loadReviews() { const reviews = getAllReviews(); const tbody = document.getElementById('adminReviewsList'); if (!tbody) return; if (reviews.length === 0) { tbody.innerHTML = '<tr><td colspan="5" style="text-align: center;"><i class="fas fa-star"></i> Нет отзывов</td></tr>'; return; } tbody.innerHTML = reviews.map((review, index) => `<tr><td><strong>${escapeHtml(review.name)}</strong></td><td style="max-width:300px;word-break:break-word;">${escapeHtml(review.text)}</td><td>${renderStars(review.rating)} (${review.rating}/5)</td><td>${review.date || new Date().toLocaleDateString()}</td><td><button class="delete-btn" onclick="deleteReview(${index})"><i class="fas fa-trash"></i></button></td></tr>`).join(''); }
function deleteReview(index) { if (!confirm('Удалить этот отзыв?')) return; let reviews = getAllReviews(); reviews.splice(index, 1); localStorage.setItem('userReviews', JSON.stringify(reviews)); loadReviews(); loadDashboardStats(); if (typeof renderSlider === 'function') renderSlider(); showNotification('Отзыв удалён', 'success'); }
function loadSpecialists() { const specialists = getAllSpecialists(); const tbody = document.getElementById('specialistsList'); if (!tbody) return; if (specialists.length === 0) { tbody.innerHTML = '</table><td colspan="6" style="text-align: center;"><i class="fas fa-user-md"></i> Нет специалистов</td></tr>'; return; } tbody.innerHTML = specialists.map(spec => `<tr><td><strong>${escapeHtml(spec.name)}</strong></td><td>${spec.specialty || '-'}</td><td>${spec.price || 0} ₽/${spec.duration || '45 мин'}</td><td><i class="fas fa-star"></i> ${spec.rating || 5}/5</td><td><i class="fas fa-briefcase"></i> ${spec.experience || 0} лет</td><td><button class="delete-btn" onclick="deleteSpecialist(${spec.id})"><i class="fas fa-trash"></i></button></td></tr>`).join(''); }
function deleteSpecialist(specId) { if (!confirm('Удалить этого специалиста?')) return; const index = doctors.findIndex(s => s.id === specId); if (index !== -1) doctors.splice(index, 1); localStorage.setItem('specialists', JSON.stringify(doctors)); loadSpecialists(); showNotification('Специалист удалён', 'success'); }
function loadConsultations() { const consultations = getAllConsultations(); const tbody = document.getElementById('consultationsList'); if (!tbody) return; if (consultations.length === 0) { tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;"><i class="fas fa-calendar"></i> Нет заявок на консультации</td></tr>'; return; } tbody.innerHTML = consultations.map(consult => `<tr><td><strong>${escapeHtml(consult.clientName)}</strong></td><td>${consult.clientPhone || '-'}</td><td>${consult.specialistName || '-'}</td><td>${consult.date || 'не указана'}</td><td><span class="status-badge ${consult.status === 'confirmed' ? 'status-completed' : 'status-pending'}">${consult.status === 'confirmed' ? 'Подтверждена' : 'Ожидает'}</span></td><td><button class="edit-btn" onclick="confirmConsultation('${consult.id}')"><i class="fas fa-check"></i></button><button class="delete-btn" onclick="deleteConsultation('${consult.id}')"><i class="fas fa-trash"></i></button></td></tr>`).join(''); }
function confirmConsultation(consultId) { let consultations = getAllConsultations(); const index = consultations.findIndex(c => String(c.id) === String(consultId)); if (index !== -1) { consultations[index].status = 'confirmed'; localStorage.setItem('consultations', JSON.stringify(consultations)); loadConsultations(); showNotification('Консультация подтверждена', 'success'); } }
function deleteConsultation(consultId) { if (!confirm('Удалить заявку?')) return; let consultations = getAllConsultations(); consultations = consultations.filter(c => String(c.id) !== String(consultId)); localStorage.setItem('consultations', JSON.stringify(consultations)); loadConsultations(); loadDashboardStats(); showNotification('Заявка удалена', 'success'); }
function saveSettings() { const settings = { siteTitle: document.getElementById('siteTitle')?.value || 'ЗвероАзбука', supportPhone: document.getElementById('supportPhone')?.value || '+7 (939) 344-51-70', supportEmail: document.getElementById('supportEmail')?.value || 'info@zveroazbuka.ru', promoCode: document.getElementById('promoCode')?.value || '', promoDiscount: parseInt(document.getElementById('promoDiscount')?.value) || 0, updatedAt: new Date().toISOString() }; localStorage.setItem('siteSettings', JSON.stringify(settings)); document.title = settings.siteTitle + ' | ЗвероАзбука'; showNotification('Настройки сохранены!', 'success'); }
function loadSettings() { const settings = JSON.parse(localStorage.getItem('siteSettings') || '{}'); const elements = { siteTitle: settings.siteTitle || 'ЗвероАзбука', supportPhone: settings.supportPhone || '+7 (939) 344-51-70', supportEmail: settings.supportEmail || 'info@zveroazbuka.ru', promoCode: settings.promoCode || '', promoDiscount: settings.promoDiscount || 0 }; for (const [id, value] of Object.entries(elements)) { const el = document.getElementById(id); if (el) el.value = value; } }
function adminLogout() { sessionStorage.removeItem('currentUser'); window.location.href = 'index.html'; }
function toggleMobileMenu() { const navMenu = document.getElementById('navMenu'); if (navMenu) navMenu.classList.toggle('active'); }

// ========== 9. КОРЗИНА (ГЛАВНЫЕ ФУНКЦИИ) ==========
let cart = JSON.parse(localStorage.getItem("servicesCart") || "[]");

function saveCart() {
    localStorage.setItem("servicesCart", JSON.stringify(cart));
    updateCartCount();
    updateCartModal();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    document.querySelectorAll("#cartCount").forEach(elem => { if (elem) elem.textContent = count; });
}

function openCartModal() {
    const modal = document.getElementById("cartModal");
    if (modal) {
        updateCartModal();
        modal.classList.add("active");
    }
}

function closeCartModal() {
    const modal = document.getElementById("cartModal");
    if (modal) modal.classList.remove("active");
}

function updateCartModal() {
    const container = document.getElementById("cartItemsList");
    const totalContainer = document.getElementById("cartTotalDisplay");
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = `<div class="empty-cart"><i class="fas fa-shopping-basket"></i><p>Корзина пуста</p></div>`;
        if (totalContainer) totalContainer.innerHTML = "";
        return;
    }
    container.innerHTML = cart.map((item, idx) => `<div class="cart-item"><div class="cart-item-info"><h4><i class="fas fa-user-md"></i> ${escapeHtml(item.name)}</h4><p>${item.price} ₽ × ${item.quantity}</p></div><div class="cart-item-controls"><button onclick="changeQuantity(${idx}, -1)" class="cart-btn">−</button><span>${item.quantity}</span><button onclick="changeQuantity(${idx}, 1)" class="cart-btn">+</button><button onclick="removeFromCart(${idx})" class="cart-btn delete"><i class="fas fa-trash"></i></button></div></div>`).join("");
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    if (totalContainer) totalContainer.innerHTML = `<i class="fas fa-ruble-sign"></i> Итого: <span>${total.toLocaleString()} ₽</span>`;
}

function changeQuantity(index, delta) {
    if (cart[index]) {
        cart[index].quantity += delta;
        if (cart[index].quantity <= 0) cart.splice(index, 1);
        saveCart();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
}

function checkout() {
    if (cart.length === 0) { alert("Корзина пуста!"); return; }
    const name = document.getElementById("clientName")?.value.trim();
    const phone = document.getElementById("clientPhone")?.value.trim();
    const email = document.getElementById("clientEmail")?.value.trim() || getCurrentUser()?.email || "";
    if (!name || !phone) { alert("Заполните имя и телефон"); return; }
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orders = JSON.parse(localStorage.getItem('zveroazbuka_orders') || '[]');
    const newOrder = {
        id: Date.now(),
        clientName: name,
        clientPhone: phone,
        clientEmail: email,
        total: total,
        items: [...cart],
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    orders.push(newOrder);
    localStorage.setItem('zveroazbuka_orders', JSON.stringify(orders));
    alert(`Спасибо, ${name}! Заказ на сумму ${total.toLocaleString()} ₽ принят. Мы свяжемся с вами по телефону ${phone}`);
    cart = [];
    saveCart();
    closeCartModal();
    ["clientName", "clientPhone", "clientEmail", "childName", "orderComment"].forEach(id => { const el = document.getElementById(id); if (el) el.value = ""; });
    if (document.getElementById('ordersList')) updateOrdersPanel();
    if (document.getElementById('ordersCount')) updateDashboard();
}

// ========== 10. ОБЩИЕ ФУНКЦИИ ==========
function toggleTheme() {
    document.body.classList.toggle("dark");
    const icon = document.querySelector(".theme-toggle i");
    if (document.body.classList.contains("dark")) { if (icon) icon.className = "fas fa-sun"; localStorage.setItem("theme", "dark"); }
    else { if (icon) icon.className = "fas fa-moon"; localStorage.setItem("theme", "light"); }
}
if (localStorage.getItem("theme") === "dark") { document.body.classList.add("dark"); const themeIcon = document.querySelector(".theme-toggle i"); if (themeIcon) themeIcon.className = "fas fa-sun"; }
function toggleMenu() { const navMenu = document.getElementById("navMenu"); if (navMenu) navMenu.classList.toggle("active"); }

function escapeHtml(str) { if (!str) return ""; return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
function renderStars(rating) { let stars = ""; for (let i = 1; i <= 5; i++) stars += i <= rating ? "★" : "☆"; return stars; }
function calculateCost() { const doctorSelect = document.getElementById("calcDoctor"); const countInput = document.getElementById("calcCount"); const discountInput = document.getElementById("calcDiscount"); const resultEl = document.getElementById("calcResult"); if (!doctorSelect || !countInput || !discountInput || !resultEl) return; const doctorPrice = parseInt(doctorSelect.value); const count = parseInt(countInput.value); const discount = parseInt(discountInput.value); let total = doctorPrice * count; total = total - (total * discount) / 100; resultEl.innerHTML = `${total.toLocaleString()} ₽`; }

// Слайдер
let sliderCurrentSlide = 0; let autoInterval = null; let allReviews = [];
function renderSlider() { const track = document.getElementById("sliderTrack"); if (!track) return; const savedReviews = localStorage.getItem("userReviews"); if (savedReviews) allReviews = JSON.parse(savedReviews); if (allReviews.length === 0) { allReviews = [{ text: "Занимаемся по ЗвероАзбуке уже месяц. Ребёнок выучил 15 букв!", name: "Анна, мама 5-летнего Миши", rating: 5 }, { text: "Отличные специалисты! Логопед нашла подход к ребёнку за одно занятие.", name: "Екатерина, мама 4-летней Софии", rating: 5 }, { text: "Материалы для педагогов просто супер! Использую в своей работе.", name: "Мария Ивановна, воспитатель", rating: 4 }]; localStorage.setItem("userReviews", JSON.stringify(allReviews)); } track.innerHTML = allReviews.map(review => `<div class="slider-slide"><i class="fas fa-quote-left"></i><p>"${escapeHtml(review.text)}"</p><h4>— ${escapeHtml(review.name)}</h4><div class="stars">${renderStars(review.rating)}</div></div>`).join(''); sliderCurrentSlide = 0; updateSlider(); if (autoInterval) clearInterval(autoInterval); autoInterval = setInterval(() => { nextSlide(); }, 5000); }
function updateSlider() { const track = document.getElementById("sliderTrack"); if (track) track.style.transform = `translateX(-${sliderCurrentSlide * 100}%)`; }
function nextSlide() { const slides = document.querySelectorAll(".slider-slide"); if (slides.length > 0) { sliderCurrentSlide = (sliderCurrentSlide + 1) % slides.length; updateSlider(); } }
function prevSlide() { const slides = document.querySelectorAll(".slider-slide"); if (slides.length > 0) { sliderCurrentSlide = (sliderCurrentSlide - 1 + slides.length) % slides.length; updateSlider(); } }
function addNewReview() { const name = document.getElementById("reviewName")?.value.trim(); const rating = parseInt(document.getElementById("reviewRating")?.value || "5"); const text = document.getElementById("reviewText")?.value.trim(); if (!name) { alert("Введите имя"); return; } if (!text) { alert("Введите отзыв"); return; } allReviews.push({ text, name, rating }); localStorage.setItem("userReviews", JSON.stringify(allReviews)); renderSlider(); document.getElementById("reviewName").value = ""; document.getElementById("reviewText").value = ""; alert("Спасибо за отзыв!"); }
function toggleAccordion(header) { const content = header.nextElementSibling; const icon = header.querySelector(".fa-chevron-down, .fa-chevron-up"); content.classList.toggle("active"); if (content.classList.contains("active")) { if (icon) icon.className = "fas fa-chevron-up"; } else { if (icon) icon.className = "fas fa-chevron-down"; } }

// ========== 11. ОБРАБОТЧИКИ МЕНЮ ==========
document.querySelectorAll(".nav-links a:not(.dropdown > a), .nav-links button").forEach((link) => {
    link.addEventListener("click", () => {
        const navMenu = document.getElementById("navMenu");
        if (navMenu && window.innerWidth <= 768) {
            navMenu.classList.remove("active");
        }
    });
});

const homeDropdown = document.getElementById("homeDropdown");
const mainLink = document.getElementById("mainLink");

if (mainLink && homeDropdown) {
    mainLink.addEventListener("click", function (e) {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            e.stopPropagation();
            document.querySelectorAll('.dropdown.active').forEach(drop => {
                if (drop !== homeDropdown) drop.classList.remove('active');
            });
            homeDropdown.classList.toggle("active");
        }
    });
    document.addEventListener('click', function (e) {
        if (window.innerWidth <= 768) {
            if (homeDropdown && !homeDropdown.contains(e.target)) {
                homeDropdown.classList.remove('active');
            }
        }
    });
}

document.querySelectorAll(".dropdown-menu a").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        if (targetId && targetId !== "#") {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            }
        }
    });
});

// ========== 12. НОВОСТИ (news.js) ==========
const newsData = [
    {
        id: 1,
        title: "Новый набор в группы подготовки к школе",
        date: "15 мая 2026",
        category: "Образование",
        image: "./assets/img/cart1.png",
        excerpt: "Открыт набор детей от 5 лет в группы подготовки к школе. Занятия начинаются с 1 сентября.",
        fullText: "<p>Уважаемые родители! Мы рады сообщить, что открыт набор в группы подготовки к школе на новый учебный год.</p><p>Программа включает: обучение чтению, развитие математических способностей, подготовку руки к письму, развитие речи и логического мышления.</p><p>Занятия проходят 2 раза в неделю. Количество мест ограничено. Запись по телефону +7 (939) 344-51-70.</p>"
    },
    {
        id: 2,
        title: "Бесплатные консультации логопеда",
        date: "10 мая 2026",
        category: "Акция",
        image: "./assets/img/cart2.png",
        excerpt: "В мае каждый родитель может получить бесплатную консультацию логопеда. Запишитесь уже сегодня!",
        fullText: "<p>В рамках месячника здоровья речи мы проводим бесплатные консультации с логопедом-дефектологом.</p><p>На консультации вы сможете: оценить уровень речевого развития ребёнка, получить рекомендации по развитию речи, узнать о методах коррекции звукопроизношения.</p><p>Консультации проводятся по предварительной записи. Акция действует до 31 мая.</p>"
    },
    {
        id: 3,
        title: "Новые буквы в ЗвероАзбуке!",
        date: "5 мая 2026",
        category: "Обновление",
        image: "./assets/img/cart3.png",
        excerpt: "Мы добавили интерактивные задания для букв Ъ, Ы, Ь. Учиться стало ещё интереснее!",
        fullText: "<p>Дорогие друзья! Мы обновили нашу ЗвероАзбуку и добавили новые интерактивные задания для букв Ъ, Ы, Ь.</p><p>Теперь ваш ребёнок сможет в игровой форме познакомиться с этими непростыми буквами. Каждая буква сопровождается яркими иллюстрациями, интересными фактами и увлекательными заданиями.</p><p>Учиться с ЗвероАзбукой стало ещё интереснее! Спешите изучить новые буквы.</p>"
    },
    {
        id: 4,
        title: "Вебинар для родителей: Как помочь ребёнку выучить буквы",
        date: "25 апреля 2026",
        category: "Мероприятие",
        image: "./assets/img/cart4.png",
        excerpt: "Приглашаем родителей на бесплатный вебинар. Вы узнаете эффективные методики обучения.",
        fullText: "<p>Приглашаем всех родителей на бесплатный вебинар \"Как помочь ребёнку выучить буквы легко и с удовольствием\".</p><p>На вебинаре вы узнаете: с какого возраста начинать обучение, как сделать процесс обучения игровым, эффективные упражнения для запоминания букв, как избежать типичных ошибок.</p><p>Вебинар состоится 30 мая в 19:00. Ссылка для участия придёт на email после регистрации.</p>"
    },
    {
        id: 5,
        title: "Летний интенсив: Читаем за лето!",
        date: "20 апреля 2026",
        category: "Летний лагерь",
        image: "./assets/img/cart5.png",
        excerpt: "Летний интенсив по чтению для детей. За 2 месяца ваш ребёнок научится читать!",
        fullText: "<p>Этим летом мы запускаем интенсивный курс \"Читаем за лето\" для детей 5-7 лет.</p><p>Всего за 2 месяца ваш ребёнок: выучит все буквы, научится складывать слоги, освоит чтение простых слов, полюбит книги и чтение.</p><p>Старт интенсива - 1 июня. Количество мест ограничено. Успейте записаться!</p>"
    },
    {
        id: 6,
        title: "Поздравляем наших учеников!",
        date: "15 апреля 2026",
        category: "Достижения",
        image: "./assets/img/cart6.png",
        excerpt: "Наши ученики успешно сдали экзамены и поступили в лучшие школы города!",
        fullText: "<p>Мы гордимся нашими учениками! В этом году 95% выпускников подготовительных курсов успешно сдали вступительные экзамены и поступили в лучшие школы города.</p><p>Благодарим педагогов за профессионализм и любовь к своему делу, а родителей - за доверие и поддержку.</p><p>Продолжаем работать для вас и ваших детей!</p>"
    }
];

function renderNews() {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;
    grid.innerHTML = newsData.map(news => `
        <div class="news-card" onclick="openNewsModal(${news.id})">
            <div class="news-image">
                <img src="${news.image}" alt="${news.title}" onerror="this.src='https://placehold.co/600x400/3B82F6/FFF?text=ЗвероАзбука'">
                <span class="news-category"><i class="fas fa-tag"></i> ${news.category}</span>
            </div>
            <div class="news-content">
                <div class="news-date"><i class="fas fa-calendar-alt"></i> ${news.date}</div>
                <h3 class="news-title">${escapeHtml(news.title)}</h3>
                <p class="news-excerpt">${escapeHtml(news.excerpt)}</p>
                <span class="news-readmore">Читать далее <i class="fas fa-arrow-right"></i></span>
            </div>
        </div>
    `).join('');
}

function openNewsModal(newsId) {
    const news = newsData.find(n => n.id === newsId);
    if (!news) return;
    const modal = document.getElementById('newsModal');
    const modalTitle = document.getElementById('modalNewsTitle');
    const modalBody = document.getElementById('modalNewsBody');
    if (!modal || !modalTitle || !modalBody) return;
    modalTitle.innerHTML = `<i class="fas fa-newspaper"></i> ${news.title}`;
    modalBody.innerHTML = `
        <img src="${news.image}" alt="${news.title}" class="news-modal-image" onerror="this.src='https://placehold.co/600x400/3B82F6/FFF?text=ЗвероАзбука'">
        <div class="news-modal-date"><i class="fas fa-calendar-alt"></i> ${news.date}</div>
        <span class="news-modal-category"><i class="fas fa-tag"></i> ${news.category}</span>
        <div class="news-modal-text">${news.fullText}</div>
    `;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeNewsModal() {
    const modal = document.getElementById('newsModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}


// ========== 13. ИНИЦИАЛИЗАЦИЯ ==========
document.addEventListener("DOMContentLoaded", function () {
    updateAuthUI();
    updateCartCount();
    renderSlider();
    renderNews();
    if (document.getElementById("catalogGrid")) { renderCatalog(); const searchInput = document.getElementById("searchInput"); if (searchInput) searchInput.addEventListener("input", (e) => { searchQuery = e.target.value; currentPage = 1; renderCatalog(); }); const rangeFilterSelect = document.getElementById("rangeFilter"); if (rangeFilterSelect) rangeFilterSelect.addEventListener("change", (e) => { rangeFilter = e.target.value; currentPage = 1; renderCatalog(); }); const sortFilterSelect = document.getElementById("sortFilter"); if (sortFilterSelect) sortFilterSelect.addEventListener("change", (e) => { sortType = e.target.value; currentPage = 1; renderCatalog(); }); }
    if (document.getElementById("productContent")) renderProduct();
    if (document.getElementById("userProfile")) renderProfile();
    if (window.location.pathname.includes('admin.html')) { if (checkAdminAccess()) { loadDashboardStats(); loadSettings(); document.querySelectorAll('.admin-menu-item[data-panel]').forEach(item => { item.addEventListener('click', () => { switchAdminPanel(item.getAttribute('data-panel')); }); }); } }
    if (document.getElementById("doctorsGrid")) renderDoctors();
    if (document.getElementById("calcDoctor")) { calculateCost(); document.getElementById("calcDoctor")?.addEventListener("change", calculateCost); document.getElementById("calcCount")?.addEventListener("input", calculateCost); document.getElementById("calcDiscount")?.addEventListener("input", calculateCost); }
    if (document.getElementById("feedbackForm")) { document.getElementById("feedbackForm").addEventListener("submit", function (e) { e.preventDefault(); const name = document.getElementById("feedbackName")?.value || ""; const email = document.getElementById("feedbackEmail")?.value || ""; alert(`Спасибо, ${name}!\n\nМы свяжемся с вами по email: ${email}`); this.reset(); }); }
    document.querySelectorAll('input[name="paymentType"]').forEach(radio => { radio.addEventListener("change", () => { const cardBlock = document.getElementById("cardDetailsBlock"); if (cardBlock) cardBlock.style.display = document.querySelector('input[name="paymentType"]:checked')?.value === "card" ? "block" : "none"; }); });
    const orderForm = document.getElementById("orderForm"); if (orderForm) orderForm.addEventListener("submit", (e) => { e.preventDefault(); checkout(); });
    window.onclick = function (e) { const cartModal = document.getElementById("cartModal"); if (e.target === cartModal) closeCartModal(); const specialistModal = document.getElementById("specialistModal"); if (e.target === specialistModal && typeof closeSpecialistModal === 'function') closeSpecialistModal(); };
    document.addEventListener("click", function (event) { const navMenu = document.getElementById("navMenu"); const menuToggle = document.querySelector(".menu-toggle"); if (window.innerWidth <= 768 && navMenu && navMenu.classList.contains("active") && !navMenu.contains(event.target) && !menuToggle?.contains(event.target)) navMenu.classList.remove("active"); });
});

function renderDoctors() {
    const container = document.getElementById("doctorsGrid");
    if (!container) return;
    container.innerHTML = doctors.map(doc => `<div class="doctor-card" data-id="${doc.id}"><div class="doctor-photo"><img src="${doc.image}" alt="${doc.name}" onerror="this.src='https://placehold.co/300x300/3B82F6/FFF?text=${doc.name.charAt(0)}'"><span class="doctor-badge">${doc.badge}</span></div><div class="doctor-info"><h3>${doc.name}</h3><div class="doctor-specialty"><i class="fas fa-stethoscope"></i> ${doc.specialty}</div><div class="doctor-experience"><i class="fas fa-briefcase"></i> Стаж: ${doc.experience} лет</div><div class="doctor-rating">${renderStars(doc.rating)}</div><div class="doctor-description">${doc.description.substring(0, 80)}...</div><div class="doctor-price">${doc.price} ₽ <small>/${doc.duration}</small></div><button class="detail-btn" onclick="openSpecialistModal(${doc.id})"><i class="fas fa-info-circle"></i> Подробнее</button><button class="book-btn" onclick="event.stopPropagation(); addToCart(${doc.id})"><i class="fas fa-calendar-plus"></i> Записаться</button></div></div>`).join("");
}
function openSpecialistModal(doctorId) {
    const doctor = doctors.find(d => d.id === doctorId);
    if (!doctor) return;
    const modal = document.getElementById("specialistModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    if (!modal || !modalTitle || !modalBody) return;
    modalTitle.innerHTML = `<i class="fas fa-user-md"></i> ${doctor.name}`;
    modalBody.innerHTML = `<div class="specialist-detail-header"><div class="specialist-detail-photo"><img src="${doctor.image}" alt="${doctor.name}" onerror="this.src='https://placehold.co/120x120/3B82F6/FFF?text=${doctor.name.charAt(0)}'"></div><div class="specialist-detail-info"><h3>${doctor.name}</h3><div class="specialist-detail-specialty"><i class="fas fa-stethoscope"></i> ${doctor.specialty}</div><div class="specialist-detail-experience"><i class="fas fa-briefcase"></i> Стаж: ${doctor.experience} лет</div><div class="specialist-detail-rating">${renderStars(doctor.rating)}</div><div class="specialist-detail-price">${doctor.price} ₽ / ${doctor.duration}</div><div class="specialist-detail-description"><i class="fas fa-quote-left"></i> ${doctor.description}</div></div></div><div style="margin-top:30px;display:flex;gap:15px;justify-content:center;"><button class="btn" onclick="closeSpecialistModal(); addToCart(${doctor.id})" style="background:var(--green);color:white;"><i class="fas fa-calendar-plus"></i> Записаться</button><button class="btn" onclick="closeSpecialistModal()" style="background:var(--gray);color:white;"><i class="fas fa-times"></i> Закрыть</button></div>`;
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}
function closeSpecialistModal() { const modal = document.getElementById("specialistModal"); if (modal) { modal.classList.remove("active"); document.body.style.overflow = ""; } }
function addToCart(doctorId) {
    const doctor = doctors.find(d => d.id === doctorId);
    if (!doctor) return;
    const existing = cart.find(item => item.id === doctorId);
    if (existing) existing.quantity++;
    else cart.push({ id: doctor.id, name: doctor.name, specialty: doctor.specialty, price: doctor.price, quantity: 1 });
    saveCart();
    openCartModal();
}

// Экспорт глобальных функций
window.toggleTheme = toggleTheme;
window.toggleMenu = toggleMenu;
window.toggleMobileMenu = toggleMobileMenu;
window.openCartModal = openCartModal;
window.closeCartModal = closeCartModal;
window.checkout = checkout;
window.calculateCost = calculateCost;
window.nextSlide = nextSlide;
window.prevSlide = prevSlide;
window.addNewReview = addNewReview;
window.toggleAccordion = toggleAccordion;
window.completeLetter = completeLetter;
window.goBack = goBack;
window.toggleFavorite = toggleFavorite;
window.filterByQuick = filterByQuick;
window.resetFilters = resetFilters;
window.switchTab = switchTab;
window.changePage = changePage;
window.switchPanel = switchPanel;
window.switchChild = switchChild;
window.deleteChild = deleteChild;
window.addChild = addChild;
window.showAddChildForm = showAddChildForm;
window.hideAddChildForm = hideAddChildForm;
window.removeFromFavorites = removeFromFavorites;
window.userLogout = userLogout;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.updateAuthUI = updateAuthUI;
window.updateCartCount = updateCartCount;
window.changeQuantity = changeQuantity;
window.removeFromCart = removeFromCart;
window.renderStars = renderStars;
window.escapeHtml = escapeHtml;
window.switchAdminPanel = switchAdminPanel;
window.editUser = editUser;
window.deleteUser = deleteUser;
window.updateOrderStatus = updateOrderStatus;
window.deleteOrder = deleteOrder;
window.showAddLetterForm = showAddLetterForm;
window.hideAddLetterForm = hideAddLetterForm;
window.addNewLetter = addNewLetter;
window.editLetter = editLetter;
window.deleteLetter = deleteLetter;
window.deleteReview = deleteReview;
window.deleteSpecialist = deleteSpecialist;
window.confirmConsultation = confirmConsultation;
window.deleteConsultation = deleteConsultation;
window.saveSettings = saveSettings;
window.adminLogout = adminLogout;
window.openSpecialistModal = openSpecialistModal;
window.closeSpecialistModal = closeSpecialistModal;
window.addToCart = addToCart;
window.renderNews = renderNews;
window.openNewsModal = openNewsModal;
window.closeNewsModal = closeNewsModal;