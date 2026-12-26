// --- Управление цветами поисковой строки ---
const defaultThemeColors = {
    btnBg: '#4285f4',
    arrowColor: '#ffffff',
    barBorder: '#3f424a'
};

let themeColors = JSON.parse(localStorage.getItem('custom_bar_colors')) || { ...defaultThemeColors };

function normalizeHex(val) {
    val = val.trim();
    if (!val.startsWith('#')) val = '#' + val;
    return /^#[0-9A-Fa-f]{6}$/.test(val) ? val.toLowerCase() : null;
}

function applyBarColors() {
    document.documentElement.style.setProperty('--btn-bg', themeColors.btnBg);
    document.documentElement.style.setProperty('--arrow-color', themeColors.arrowColor);
    document.documentElement.style.setProperty('--bar-border', themeColors.barBorder);

    document.getElementById('btnBgPicker').value = themeColors.btnBg;
    document.getElementById('btnBgHex').value = themeColors.btnBg.toUpperCase();

    document.getElementById('arrowColorPicker').value = themeColors.arrowColor;
    document.getElementById('arrowColorHex').value = themeColors.arrowColor.toUpperCase();

    document.getElementById('borderColorPicker').value = themeColors.barBorder;
    document.getElementById('borderColorHex').value = themeColors.barBorder.toUpperCase();
}

function bindColorControl(pickerId, hexId, key) {
    const picker = document.getElementById(pickerId);
    const hexInput = document.getElementById(hexId);

    picker.addEventListener('input', () => {
        themeColors[key] = picker.value;
        hexInput.value = picker.value.toUpperCase();
        document.documentElement.style.setProperty(
            key === 'btnBg' ? '--btn-bg' : key === 'arrowColor' ? '--arrow-color' : '--bar-border',
            picker.value
        );
        localStorage.setItem('custom_bar_colors', JSON.stringify(themeColors));
    });

    hexInput.addEventListener('input', () => {
        const valid = normalizeHex(hexInput.value);
        if (valid) {
            themeColors[key] = valid;
            picker.value = valid;
            document.documentElement.style.setProperty(
                key === 'btnBg' ? '--btn-bg' : key === 'arrowColor' ? '--arrow-color' : '--bar-border',
                valid
            );
            localStorage.setItem('custom_bar_colors', JSON.stringify(themeColors));
        }
    });
}

bindColorControl('btnBgPicker', 'btnBgHex', 'btnBg');
bindColorControl('arrowColorPicker', 'arrowColorHex', 'arrowColor');
bindColorControl('borderColorPicker', 'borderColorHex', 'barBorder');

document.getElementById('resetColors').addEventListener('click', () => {
    themeColors = { ...defaultThemeColors };
    localStorage.setItem('custom_bar_colors', JSON.stringify(themeColors));
    applyBarColors();
});

applyBarColors();

// --- Ссылка на Режим ИИ Google ---
document.getElementById('aiLink').href = 'https://' + 'google.com' + '/search?udm=50';

const engineSvgs = {
    google: '<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"/></svg>',
    duckduckgo: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#DE5833"/><path fill="#FFF" d="M15.8 14.2c-.6-.4-1.8-.5-2.6-.5-.3 0-.5-.2-.5-.4 0-.3.3-.6.7-.8.9-.4 1.6-1.3 1.6-2.4 0-1.6-1.4-2.9-3.2-2.9-1.8 0-3.2 1.3-3.2 2.9 0 1.2.8 2.2 1.9 2.6.3.1.4.3.3.6-.1.2-.3.4-.6.4-1.2.1-2.5.6-3.1 1.4-.4.5-.5 1.1-.3 1.7.3.8 1.2 1.2 2.4 1.2h5.2c1.4 0 2.3-.6 2.5-1.6.2-.9-.2-1.7-1.1-2.2z"/><circle cx="11" cy="9.8" r="0.8" fill="#222"/><circle cx="13.5" cy="9.8" r="0.8" fill="#222"/><path fill="#F5A623" d="M10.5 11.5c1-.3 2.5-.3 3.5 0 .3.1.4.4.2.7-.5.6-1.3.9-2 .9s-1.5-.3-2-.9c-.2-.3-.1-.6.3-.7z"/></svg>',
    yandex: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#FC3F1D"/><path fill="#FFF" d="M13.6 6.5h-1.4c-2.3 0-3.6 1.2-3.6 3.1 0 1.5.7 2.4 2.1 3.3l-2.4 4.6h2.2l2.1-4.1h.9v4.1h2V6.5h-1.9zm0 5.3h-.9c-1.2 0-2-.6-2-1.8 0-1.2.7-1.8 1.9-1.8h1v3.6z"/></svg>'
};

const engines = {
    google: {
        name: 'Google',
        action: 'https://' + 'google.com' + '/search',
        param: 'q',
        placeholder: 'Поиск в Google...'
    },
    duckduckgo: {
        name: 'DuckDuckGo',
        action: 'https://' + 'duckduckgo.com' + '/',
        param: 'q',
        placeholder: 'Приватный поиск DuckDuckGo...'
    },
    yandex: {
        name: 'Яндекс',
        action: 'https://' + 'ya.ru' + '/search/',
        param: 'text',
        placeholder: 'Найдётся всё в Яндексе...'
    }
};

function getFaviconUrl(domain) {
    return 'https://' + 'favicon.yandex.net' + '/favicon/v2/' + encodeURIComponent(domain) + '?size=128';
}

function getFallbackIconUrl(domain) {
    return 'https://' + 'duckduckgo.com' + '/ip3/' + encodeURIComponent(domain) + '.ico';
}

function getDomain(url) {
    try {
        return new URL(url.startsWith('http') ? url : 'https://' + url).hostname;
    } catch {
        return 'google.com';
    }
}

let currentEngineKey = localStorage.getItem('custom_search_engine') || 'google';
if (!engines[currentEngineKey]) currentEngineKey = 'google';

const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const engineBtn = document.getElementById('engineBtn');
const engineMenu = document.getElementById('engineMenu');
const clearBtn = document.getElementById('clearBtn');

function autoResizeInput() {
    searchInput.style.height = '44px';
    const nextHeight = Math.min(searchInput.scrollHeight, 220);
    searchInput.style.height = nextHeight + 'px';
}

function applyEngine(key) {
    const eng = engines[key];
    currentEngineKey = key;
    localStorage.setItem('custom_search_engine', key);
    searchForm.action = eng.action;
    searchInput.name = eng.param;
    searchInput.placeholder = eng.placeholder;
    engineBtn.innerHTML = engineSvgs[key];
}

Object.keys(engines).forEach(key => {
    const eng = engines[key];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'engine-option';
    btn.innerHTML = engineSvgs[key] + '<span>' + eng.name + '</span>';
    btn.addEventListener('click', () => {
        applyEngine(key);
        engineMenu.classList.remove('open');
        searchInput.focus();
    });
    engineMenu.appendChild(btn);
});

engineBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    engineMenu.classList.toggle('open');
    appsPopover.classList.remove('open');
    appsBtn.classList.remove('active');
});

searchInput.addEventListener('input', () => {
    clearBtn.classList.toggle('visible', searchInput.value.length > 0);
    autoResizeInput();
});

searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (searchInput.value.trim()) {
            searchForm.submit();
        }
    }
});

clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.classList.remove('visible');
    autoResizeInput();
    searchInput.focus();
});

applyEngine(currentEngineKey);

// --- Меню "Мои сервисы" ---
const defaultServices = [
    { name: 'Карты', url: 'https://yandex.ru' },
{ name: 'Переводчик', url: 'https://yandex.ru' },
{ name: 'Музыка', url: 'https://yandex.ru' },
{ name: 'Кинопоиск', url: 'https://kinopoisk.ru' },
{ name: 'Диск', url: 'https://google.com' },
{ name: 'Погода', url: 'https://yandex.ru' },
{ name: 'Маркет', url: 'https://yandex.ru' },
{ name: 'Почта', url: 'https://google.com' }
];

let services = JSON.parse(localStorage.getItem('custom_services_list')) || defaultServices;

const appsBtn = document.getElementById('appsBtn');
const appsPopover = document.getElementById('appsPopover');
const serviceFilterInput = document.getElementById('serviceFilterInput');
const servicesGrid = document.getElementById('servicesGrid');
const toggleAddService = document.getElementById('toggleAddService');
const addServiceForm = document.getElementById('addServiceForm');

function renderServices(filterText = '') {
    servicesGrid.innerHTML = '';
    const query = filterText.trim().toLowerCase();

    services.forEach((srv, index) => {
        if (query && !srv.name.toLowerCase().includes(query) && !srv.url.toLowerCase().includes(query)) {
            return;
        }

        const fullUrl = srv.url.startsWith('http') ? srv.url : 'https://' + srv.url;
        const domain = getDomain(fullUrl);

        const a = document.createElement('a');
        a.className = 'service-item';
        a.href = fullUrl;

        const img = document.createElement('img');
        img.src = getFaviconUrl(domain);
        img.onerror = function() {
            this.onerror = null;
            this.src = getFallbackIconUrl(domain);
        };

        const span = document.createElement('span');
        span.textContent = srv.name;

        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'service-del';
        del.textContent = '✕';
        del.title = 'Удалить сервис';
        del.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            services.splice(index, 1);
            localStorage.setItem('custom_services_list', JSON.stringify(services));
            renderServices(serviceFilterInput.value);
        });

        a.appendChild(img);
        a.appendChild(span);
        a.appendChild(del);
        servicesGrid.appendChild(a);
    });
}

appsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = appsPopover.classList.toggle('open');
    appsBtn.classList.toggle('active', isOpen);
    engineMenu.classList.remove('open');
    if (isOpen) {
        serviceFilterInput.value = '';
        renderServices();
        setTimeout(() => serviceFilterInput.focus(), 50);
    }
});

appsPopover.addEventListener('click', (e) => e.stopPropagation());
serviceFilterInput.addEventListener('input', () => renderServices(serviceFilterInput.value));
toggleAddService.addEventListener('click', () => addServiceForm.classList.toggle('open'));

document.getElementById('saveServiceBtn').addEventListener('click', () => {
    const name = document.getElementById('newServiceName').value.trim();
    const url = document.getElementById('newServiceUrl').value.trim();
    if (!name || !url) return;

    services.push({ name, url });
    localStorage.setItem('custom_services_list', JSON.stringify(services));
    document.getElementById('newServiceName').value = '';
    document.getElementById('newServiceUrl').value = '';
    addServiceForm.classList.remove('open');
    renderServices(serviceFilterInput.value);
});

document.addEventListener('click', () => {
    engineMenu.classList.remove('open');
    appsPopover.classList.remove('open');
    appsBtn.classList.remove('active');
});

// --- Нижнее выдвижное табло и фон ---
const defaultLinks = [
    { name: 'YouTube', url: 'https://youtube.com' },
{ name: 'GitHub', url: 'https://github.com' },
{ name: 'ВКонтакте', url: 'https://vk.com' },
{ name: 'Почта', url: 'https://google.com' }
];

let links = JSON.parse(localStorage.getItem('custom_dock_links')) || defaultLinks;
let widgets = JSON.parse(localStorage.getItem('custom_dock_widgets')) || [];
const savedBg = localStorage.getItem('custom_dock_bg');

if (savedBg) {
    document.body.style.backgroundImage = `url('${savedBg}')`;
}

function renderLinks() {
    const dock = document.getElementById('dock');
    const list = document.getElementById('linksList');
    dock.innerHTML = '';
    list.innerHTML = '';

    links.forEach((item, index) => {
        const fullUrl = item.url.startsWith('http') ? item.url : 'https://' + item.url;
        const domain = getDomain(fullUrl);

        const a = document.createElement('a');
        a.className = 'tile';
        a.href = fullUrl;

        const img = document.createElement('img');
        img.src = getFaviconUrl(domain);
        img.onerror = function() {
            this.onerror = null;
            this.src = getFallbackIconUrl(domain);
        };

        const span = document.createElement('span');
        span.textContent = item.name;

        a.appendChild(img);
        a.appendChild(span);
        dock.appendChild(a);

        const div = document.createElement('div');
        div.className = 'list-item';

        const labelSpan = document.createElement('span');
        labelSpan.innerHTML = `${item.name} <small style="color:#777">(${domain})</small>`;

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'del-btn';
        delBtn.title = 'Удалить';
        delBtn.textContent = '✕';
        delBtn.addEventListener('click', () => {
            links.splice(index, 1);
            localStorage.setItem('custom_dock_links', JSON.stringify(links));
            renderLinks();
        });

        div.appendChild(labelSpan);
        div.appendChild(delBtn);
        list.appendChild(div);
    });
}

function renderWidgets() {
    const area = document.getElementById('widgetsArea');
    const list = document.getElementById('widgetsList');
    area.innerHTML = '';
    list.innerHTML = '';

    widgets.forEach((w, index) => {
        const card = document.createElement('div');
        card.className = 'widget-card';

        const temp = document.createElement('div');
        temp.innerHTML = w.code;

        const scripts = temp.querySelectorAll('script');
        scripts.forEach(oldScript => {
            const newScript = document.createElement('script');
            Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
            newScript.textContent = oldScript.textContent;
            oldScript.parentNode.replaceChild(newScript, oldScript);
        });

        while (temp.firstChild) {
            card.appendChild(temp.firstChild);
        }
        area.appendChild(card);

        const div = document.createElement('div');
        div.className = 'list-item';

        const titleSpan = document.createElement('span');
        titleSpan.textContent = w.title || 'Виджет #' + (index + 1);

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'del-btn';
        delBtn.title = 'Удалить';
        delBtn.textContent = '✕';
        delBtn.addEventListener('click', () => {
            widgets.splice(index, 1);
            localStorage.setItem('custom_dock_widgets', JSON.stringify(widgets));
            renderWidgets();
        });

        div.appendChild(titleSpan);
        div.appendChild(delBtn);
        list.appendChild(div);
    });
}

document.getElementById('addSite').addEventListener('click', () => {
    const name = document.getElementById('siteName').value.trim();
    const url = document.getElementById('siteUrl').value.trim();
    if (!name || !url) return;

    links.push({ name, url });
    localStorage.setItem('custom_dock_links', JSON.stringify(links));
    document.getElementById('siteName').value = '';
    document.getElementById('siteUrl').value = '';
    renderLinks();
});

document.getElementById('addWidget').addEventListener('click', () => {
    const title = document.getElementById('widgetTitle').value.trim();
    const code = document.getElementById('widgetCode').value.trim();
    if (!code) return;

    widgets.push({ title: title || 'Пользовательский виджет', code });
    localStorage.setItem('custom_dock_widgets', JSON.stringify(widgets));
    document.getElementById('widgetTitle').value = '';
    document.getElementById('widgetCode').value = '';
    renderWidgets();
});

document.getElementById('bgUploadTrigger').addEventListener('click', () => {
    document.getElementById('bgUpload').click();
});

document.getElementById('bgUpload').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(event) {
        const dataUrl = event.target.result;
        try {
            localStorage.setItem('custom_dock_bg', dataUrl);
            document.body.style.backgroundImage = `url('${dataUrl}')`;
        } catch (err) {
            alert('Файл слишком большой. Выберите картинку весом до 3–4 МБ.');
        }
    };
    reader.readAsDataURL(file);
});

document.getElementById('resetBg').addEventListener('click', () => {
    localStorage.removeItem('custom_dock_bg');
    document.body.style.backgroundImage = '';
});

const modal = document.getElementById('modal');
document.getElementById('openSettings').addEventListener('click', () => modal.classList.add('open'));
document.getElementById('closeSettings').addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });

renderServices();
renderLinks();
renderWidgets();
