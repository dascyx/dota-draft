// Получаем данные из Telegram WebApp
const tg = window.Telegram.WebApp;
tg.expand(); // Растягиваем на весь экран

// Главный объект с данными
const DATA = {
    heroes: {
        'pudge': {
            name: 'Pudge',
            role: 'Mid/Offlane',
            winrate: '49.7%',
            items: ['Power Treads', 'Blink Dagger', 'Aghanims Scepter', 'Blade Mail']
        },
        'invoker': {
            name: 'Invoker',
            role: 'Mid',
            winrate: '51.2%',
            items: ['Null Talisman', 'Phase Boots', 'Aghanims Scepter', 'Black King Bar']
        },
        'phantom assassin': {
            name: 'Phantom Assassin',
            role: 'Carry',
            winrate: '52.3%',
            items: ['Power Treads', 'Battle Fury', 'Black King Bar', 'Butterfly']
        }
    },
    meta: {
        carry: ['Phantom Assassin', 'Juggernaut', 'Terrorblade', 'Spectre'],
        mid: ['Invoker', 'Storm Spirit', 'Puck', 'Ember Spirit'],
        offlane: ['Axe', 'Centaur', 'Timbersaw', 'Mars'],
        support: ['Crystal Maiden', 'Lion', 'Rubick', 'Oracle']
    },
    counters: {
        'pudge': ['Axe', 'Legion Commander', 'Doom'],
        'invoker': ['Huskar', 'Viper', 'Templar Assassin'],
        'phantom assassin': ['Axe', 'Legion Commander', 'Ursa']
    }
};

// ========== НАВИГАЦИЯ ==========

function showPage(pageId) {
    // Скрываем все страницы
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById('mainMenu').style.display = 'none';
    
    // Показываем нужную
    const page = document.getElementById(pageId);
    if (page) {
        page.style.display = 'block';
    }
}

function goBack() {
    // Скрываем все страницы
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById('mainMenu').style.display = 'block';
}

// ========== МЕНЮ ==========

function showMeta() {
    showPage('pageMeta');
    loadMeta();
}

function showSearch() {
    showPage('pageSearch');
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').innerHTML = '';
}

function showBuilds() {
    showPage('pageBuilds');
    document.getElementById('buildInput').value = '';
    document.getElementById('buildResults').innerHTML = '';
}

function showCounters() {
    showPage('pageCounters');
    document.getElementById('counterInput').value = '';
    document.getElementById('counterResults').innerHTML = '';
}

function showDraft() {
    showPage('pageDraft');
    document.getElementById('draftInput').value = '';
    document.getElementById('draftResults').innerHTML = '';
}

function showPatch() {
    showPage('pagePatch');
    loadPatch();
}

function showFavorites() {
    showPage('pageFavorites');
    loadFavorites();
}

function showHistory() {
    showPage('pageHistory');
    loadHistory();
}

// ========== МЕТА ==========

function loadMeta() {
    const container = document.getElementById('metaContent');
    
    let html = '';
    for (const [role, heroes] of Object.entries(DATA.meta)) {
        const emoji = {
            carry: '👑',
            mid: '⚡',
            offlane: '🛡️',
            support: '💫'
        }[role] || '•';
        
        html += `<h3>${emoji} ${role.toUpperCase()}</h3>`;
        heroes.forEach((h, i) => {
            html += `<div class="hero-card">
                <div class="name">${i+1}. ${h}</div>
            </div>`;
        });
    }
    
    container.innerHTML = html;
}

// ========== ПОИСК ==========

function searchHero() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const container = document.getElementById('searchResults');
    
    if (!query) {
        container.innerHTML = '';
        return;
    }
    
    let html = '';
    let found = false;
    
    for (const [key, hero] of Object.entries(DATA.heroes)) {
        if (key.includes(query) || hero.name.toLowerCase().includes(query)) {
            found = true;
            html += `<div class="hero-card">
                <div class="name">${hero.name}</div>
                <div class="info">Роль: ${hero.role} | Win Rate: ${hero.winrate}</div>
            </div>`;
        }
    }
    
    if (!found) {
        html = '<div class="loading">❌ Герой не найден</div>';
    }
    
    container.innerHTML = html;
}

// ========== СБОРКИ ==========

function getBuild() {
    const query = document.getElementById('buildInput').value.toLowerCase();
    const container = document.getElementById('buildResults');
    
    if (!query) {
        container.innerHTML = '';
        return;
    }
    
    const hero = DATA.heroes[query];
    
    if (!hero) {
        container.innerHTML = '<div class="loading">❌ Герой не найден</div>';
        return;
    }
    
    let html = `<div class="hero-card">
        <div class="name">🛠 Сборка для ${hero.name}</div>
        <div class="info">Роль: ${hero.role}</div>
        <br>
        <div><strong>Предметы:</strong></div>
    `;
    
    hero.items.forEach(item => {
        html += `<div>• ${item}</div>`;
    });
    
    html += `</div>`;
    container.innerHTML = html;
}

// ========== КОНТР-ПИКИ ==========

function getCounters() {
    const query = document.getElementById('counterInput').value.toLowerCase();
    const container = document.getElementById('counterResults');
    
    if (!query) {
        container.innerHTML = '';
        return;
    }
    
    const counters = DATA.counters[query];
    
    if (!counters) {
        container.innerHTML = '<div class="loading">❌ Нет данных для этого героя</div>';
        return;
    }
    
    let html = `<div class="hero-card">
        <div class="name">⚔️ Контр-пики для ${query}</div>
        <br>
        <div><strong>Сильные противники:</strong></div>
    `;
    
    counters.forEach(h => {
        html += `<div>• ${h}</div>`;
    });
    
    html += `</div>`;
    container.innerHTML = html;
}

// ========== ДРАФТ ==========

function analyzeDraft() {
    const query = document.getElementById('draftInput').value;
    const container = document.getElementById('draftResults');
    
    if (!query) {
        container.innerHTML = '';
        return;
    }
    
    const heroes = query.split(',').map(h => h.trim());
    
    let html = `<div class="hero-card">
        <div class="name">🎯 Анализ драфта</div>
        <div>Команда: ${heroes.join(', ')}</div>
        <br>
        <div><strong>Сильные стороны:</strong></div>
        <div>• Хорошая инициация</div>
        <div>• Много контроля</div>
        <br>
        <div><strong>Слабые стороны:</strong></div>
        <div>• Мало урона по зданиям</div>
        <div>• Нет чистки иллюзий</div>
        <br>
        <div><strong>Рекомендации:</strong></div>
        <div>• Добавьте керри с высоким уроном</div>
        <div>• Нужен герой для пуша</div>
    </div>`;
    
    container.innerHTML = html;
}

// ========== ПАТЧИ ==========

function loadPatch() {
    const container = document.getElementById('patchContent');
    
    const patches = [
        {
            version: '7.37',
            date: '25.08.2024',
            changes: [
                'Faceless Void: Time Walk CD 13→15',
                'Invoker: EMP урон +20%',
                'Sniper: Shrapnel урон -15%',
                'Aghanim\'s Scepter: стоимость +200'
            ]
        },
        {
            version: '7.36',
            date: '15.07.2024',
            changes: [
                'Pudge: Rot урон +5%',
                'Storm Spirit: Overload урон +10%',
                'Blink Dagger: CD 15→14'
            ]
        }
    ];
    
    let html = '';
    patches.forEach(patch => {
        html += `<div class="hero-card">
            <div class="name">📜 Патч ${patch.version}</div>
            <div class="info">📅 ${patch.date}</div>
            <br>
            <div><strong>Изменения:</strong></div>
        `;
        patch.changes.forEach(change => {
            html += `<div>• ${change}</div>`;
        });
        html += `</div>`;
    });
    
    container.innerHTML = html;
}

// ========== ИЗБРАННОЕ ==========

function loadFavorites() {
    const container = document.getElementById('favoritesContent');
    
    // Заглушка - в реальности данные из базы
    const favorites = ['Pudge', 'Invoker', 'Phantom Assassin'];
    
    if (favorites.length === 0) {
        container.innerHTML = '<div class="loading">⭐ Нет избранных героев</div>';
        return;
    }
    
    let html = '';
    favorites.forEach(name => {
        html += `<div class="hero-card">
            <div class="name">⭐ ${name}</div>
        </div>`;
    });
    
    container.innerHTML = html;
}

// ========== ИСТОРИЯ ==========

function loadHistory() {
    const container = document.getElementById('historyContent');
    
    // Заглушка
    const history = [
        { heroes: 'Pudge, Invoker, Axe', date: '25.08.2024' },
        { heroes: 'Phantom Assassin, Crystal Maiden, Centaur', date: '24.08.2024' }
    ];
    
    if (history.length === 0) {
        container.innerHTML = '<div class="loading">📋 Нет истории</div>';
        return;
    }
    
    let html = '';
    history.forEach(item => {
        html += `<div class="hero-card">
            <div class="name">📋 ${item.heroes}</div>
            <div class="info">📅 ${item.date}</div>
        </div>`;
    });
    
    container.innerHTML = html;
}

// ========== ОТПРАВКА ДАННЫХ В БОТ ==========

// Когда пользователь нажимает на героя, можно отправить данные в бота
function sendToBot(data) {
    tg.sendData(JSON.stringify(data));
}

// Закрыть приложение
function closeApp() {
    tg.close();
}

console.log('🚀 Dota 2 Draft Assistant загружен!');