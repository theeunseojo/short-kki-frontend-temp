// ===== Recipe Data =====
const recipes = [
    {
        id: 1,
        title: "5분 완성! 크리미 명란 파스타",
        description: "진짜 간단한데 레스토랑 맛! 명란 터뜨리는 순간이 포인트 🍝",
        category: "western",
        time: "5분",
        difficulty: "초급",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&q=80",
        chef: {
            name: "요리왕루피",
            avatar: "👨‍🍳",
            followers: "12.3만"
        },
        likes: "2.4만",
        comments: "892",
        saves: "5.1천",
        ingredients: [
            { emoji: "🍝", name: "파스타" },
            { emoji: "🐟", name: "명란" },
            { emoji: "🧈", name: "버터" },
            { emoji: "🧀", name: "파마산" }
        ],
        steps: [
            { text: "파스타를 알단테로 삶아주세요.", tip: "소금을 충분히 넣어야 해요!" },
            { text: "팬에 버터를 녹이고 마늘을 볶아주세요." },
            { text: "삶은 면을 넣고 면수를 조금 추가해요." },
            { text: "불을 끄고 명란을 올려 섞어주세요.", tip: "열에 명란이 익으면 식감이 퍽퍽해져요" },
            { text: "파마산 치즈와 후추로 마무리!" }
        ],
        liked: false,
        saved: false
    },
    {
        id: 2,
        title: "달달한 꿀호떡 at home 🍯",
        description: "겨울엔 역시 따끈한 호떡! 속이 꽉 찬 비법 공개",
        category: "dessert",
        time: "15분",
        difficulty: "중급",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
        chef: {
            name: "디저트요정",
            avatar: "🧁",
            followers: "8.7만"
        },
        likes: "3.8만",
        comments: "1.2천",
        saves: "8.4천",
        ingredients: [
            { emoji: "🌾", name: "밀가루" },
            { emoji: "🍯", name: "꿀" },
            { emoji: "🥜", name: "견과류" },
            { emoji: "🧈", name: "버터" }
        ],
        steps: [
            { text: "밀가루, 찹쌀가루를 섞고 이스트를 넣어주세요." },
            { text: "따뜻한 물로 반죽해서 30분 발효해요.", tip: "따뜻한 곳에 두면 더 빨리 발효돼요" },
            { text: "흑설탕, 견과류로 속을 만들어요." },
            { text: "반죽을 펴고 속을 넣어 동그랗게 빚어요." },
            { text: "버터 두른 팬에서 노릇하게 구워주세요!", tip: "뒤집개로 살짝 눌러주면 더 바삭" }
        ],
        liked: false,
        saved: false
    },
    {
        id: 3,
        title: "매콤 달콤 닭갈비 한판 🔥",
        description: "캠핑 느낌 그대로, 철판 없어도 OK! 치즈 추가 필수",
        category: "korean",
        time: "25분",
        difficulty: "중급",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
        chef: {
            name: "불맛요리사",
            avatar: "🔥",
            followers: "15.2만"
        },
        likes: "5.2만",
        comments: "2.1천",
        saves: "12천",
        ingredients: [
            { emoji: "🍗", name: "닭고기" },
            { emoji: "🌶️", name: "고추장" },
            { emoji: "🧀", name: "모짜렐라" },
            { emoji: "🥬", name: "양배추" }
        ],
        steps: [
            { text: "닭다리살을 한입 크기로 잘라주세요." },
            { text: "고추장, 고춧가루, 간장, 설탕으로 양념을 만들어요.", tip: "간장보다 물엿을 쓰면 더 윤기나요" },
            { text: "닭고기에 양념을 넣고 30분 재워요." },
            { text: "양배추, 떡, 고구마를 함께 볶아요." },
            { text: "가운데 치즈를 넣고 녹으면 완성!" }
        ],
        liked: false,
        saved: false
    },
    {
        id: 4,
        title: "3분 아보카도 토스트 🥑",
        description: "브런치 카페 인기 메뉴를 집에서! 꿀조합 공개",
        category: "quick",
        time: "3분",
        difficulty: "초급",
        image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800&q=80",
        chef: {
            name: "건강한아침",
            avatar: "🌅",
            followers: "6.4만"
        },
        likes: "1.9만",
        comments: "567",
        saves: "4.3천",
        ingredients: [
            { emoji: "🥑", name: "아보카도" },
            { emoji: "🍞", name: "식빵" },
            { emoji: "🥚", name: "계란" },
            { emoji: "🧂", name: "소금" }
        ],
        steps: [
            { text: "식빵을 바삭하게 토스트해요." },
            { text: "아보카도를 반으로 갈라 숟가락으로 퍼내요." },
            { text: "포크로 으깨면서 레몬즙, 소금을 넣어요.", tip: "레몬즙이 변색도 막아줘요!" },
            { text: "빵 위에 듬뿍 올리고 후추를 뿌려요." },
            { text: "반숙 계란이나 토마토를 올리면 완성!" }
        ],
        liked: false,
        saved: false
    },
    {
        id: 5,
        title: "두부 스테이크 🌿 비건 레시피",
        description: "고기보다 맛있다고? 바삭한 두부의 마법",
        category: "vegan",
        time: "20분",
        difficulty: "초급",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
        chef: {
            name: "채식주의자",
            avatar: "🌱",
            followers: "9.1만"
        },
        likes: "2.7만",
        comments: "943",
        saves: "6.2천",
        ingredients: [
            { emoji: "🥜", name: "두부" },
            { emoji: "🧄", name: "마늘" },
            { emoji: "🍄", name: "버섯" },
            { emoji: "🥦", name: "브로콜리" }
        ],
        steps: [
            { text: "두부를 무거운 것으로 30분간 눌러 물기를 빼요.", tip: "물기가 잘 빠져야 바삭해져요" },
            { text: "두부를 두툼하게 잘라 소금, 후추로 밑간해요." },
            { text: "전분을 살짝 묻혀 노릇하게 구워요." },
            { text: "간장, 올리고당, 마늘로 소스를 만들어요." },
            { text: "소스를 끼얹고 깨를 뿌려 완성!" }
        ],
        liked: false,
        saved: false
    },
    {
        id: 6,
        title: "육회 비빔밥 한그릇 🥩",
        description: "신선한 육회와 함께하는 특별한 비빔밥",
        category: "korean",
        time: "15분",
        difficulty: "중급",
        image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=800&q=80",
        chef: {
            name: "한식대가",
            avatar: "👨‍🍳",
            followers: "21.5만"
        },
        likes: "8.3만",
        comments: "3.4천",
        saves: "15천",
        ingredients: [
            { emoji: "🥩", name: "육회용 소고기" },
            { emoji: "🍳", name: "달걀노른자" },
            { emoji: "🌶️", name: "고추장" },
            { emoji: "🥒", name: "오이" }
        ],
        steps: [
            { text: "육회용 소고기를 얇게 채 썰어요." },
            { text: "참기름, 간장, 설탕으로 양념해요.", tip: "배즙을 넣으면 더 부드러워요" },
            { text: "밥 위에 각종 야채와 육회를 올려요." },
            { text: "달걀 노른자를 가운데 올려요." },
            { text: "고추장과 참기름을 넣고 쓱쓱 비벼요!" }
        ],
        liked: false,
        saved: false
    },
    {
        id: 7,
        title: "원팟 토마토 파스타 🍅",
        description: "냄비 하나로 완성! 설거지 걱정 없는 파스타",
        category: "western",
        time: "15분",
        difficulty: "초급",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
        chef: {
            name: "요리왕루피",
            avatar: "👨‍🍳",
            followers: "12.3만"
        },
        likes: "4.1만",
        comments: "1.5천",
        saves: "9.2천",
        ingredients: [
            { emoji: "🍝", name: "파스타" },
            { emoji: "🍅", name: "토마토" },
            { emoji: "🧄", name: "마늘" },
            { emoji: "🌿", name: "바질" }
        ],
        steps: [
            { text: "냄비에 파스타, 토마토, 물을 넣어요." },
            { text: "마늘과 올리브오일을 추가해요." },
            { text: "중불에서 10분간 끓여요." },
            { text: "면이 익으면 바질을 올려요." },
            { text: "파마산 치즈를 뿌려 완성!" }
        ],
        liked: false,
        saved: false
    },
    {
        id: 8,
        title: "초간단 계란볶음밥 🍳",
        description: "냉장고 털이 끝판왕! 5분이면 OK",
        category: "quick",
        time: "5분",
        difficulty: "초급",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
        chef: {
            name: "자취생밥상",
            avatar: "🏠",
            followers: "18.9만"
        },
        likes: "6.7만",
        comments: "2.8천",
        saves: "14천",
        ingredients: [
            { emoji: "🍚", name: "밥" },
            { emoji: "🥚", name: "계란" },
            { emoji: "🧅", name: "파" },
            { emoji: "🧈", name: "버터" }
        ],
        steps: [
            { text: "계란을 풀어 먼저 스크램블해요." },
            { text: "버터를 녹이고 밥을 넣어요." },
            { text: "간장으로 간을 해요." },
            { text: "스크램블한 계란을 넣고 섞어요." },
            { text: "파를 송송 썰어 올리면 완성!" }
        ],
        liked: false,
        saved: false
    }
];

// ===== Chef Data =====
const chefs = [
    { id: 1, name: "요리왕루피", avatar: "👨‍🍳", followers: "12.3만" },
    { id: 2, name: "디저트요정", avatar: "🧁", followers: "8.7만" },
    { id: 3, name: "불맛요리사", avatar: "🔥", followers: "15.2만" },
    { id: 4, name: "한식대가", avatar: "👨‍🍳", followers: "21.5만" },
    { id: 5, name: "채식주의자", avatar: "🌱", followers: "9.1만" },
    { id: 6, name: "자취생밥상", avatar: "🏠", followers: "18.9만" },
    { id: 7, name: "건강한아침", avatar: "🌅", followers: "6.4만" }
];

// ===== State =====
let currentPage = 'home';
let currentCategory = 'all';

// ===== DOM Elements =====
const homePage = document.getElementById('homePage');
const shortsPage = document.getElementById('shortsPage');
const shortsContainer = document.getElementById('shortsContainer');
const navItems = document.querySelectorAll('.nav-item');
const backToHomeBtn = document.getElementById('backToHome');

// ===== Initialize App =====
function init() {
    renderCurationContent();
    setupEventListeners();
}

// ===== Render Curation Content =====
function renderCurationContent() {
    renderTrendingSection();
    renderQuickSection();
    renderChefsSection();
    renderKoreanSection();
    renderDessertSection();
    renderVeganSection();
}

// ===== Render Sections =====
function renderTrendingSection() {
    const container = document.getElementById('trendingScroll');
    const trending = [...recipes].sort((a, b) =>
        parseFloat(b.likes.replace(/[^0-9.]/g, '')) - parseFloat(a.likes.replace(/[^0-9.]/g, ''))
    ).slice(0, 6);

    container.innerHTML = trending.map((recipe, index) => createRecipeCardHTML(recipe, index + 1)).join('');
    setupRecipeCardClicks(container);
}

function renderQuickSection() {
    const container = document.getElementById('quickScroll');
    const quick = recipes.filter(r => r.category === 'quick' || parseInt(r.time) <= 10);

    container.innerHTML = quick.map(recipe => createRecipeCardHTML(recipe)).join('');
    setupRecipeCardClicks(container);
}

function renderChefsSection() {
    const container = document.getElementById('chefsScroll');
    container.innerHTML = chefs.map(chef => createChefCardHTML(chef)).join('');
}

function renderKoreanSection() {
    const container = document.getElementById('koreanScroll');
    const korean = recipes.filter(r => r.category === 'korean');

    container.innerHTML = korean.map(recipe => createRecipeCardHTML(recipe)).join('');
    setupRecipeCardClicks(container);
}

function renderDessertSection() {
    const container = document.getElementById('dessertScroll');
    const dessert = recipes.filter(r => r.category === 'dessert');

    container.innerHTML = dessert.map(recipe => createRecipeCardHTML(recipe)).join('');
    setupRecipeCardClicks(container);
}

function renderVeganSection() {
    const container = document.getElementById('veganScroll');
    const vegan = recipes.filter(r => r.category === 'vegan');

    container.innerHTML = vegan.map(recipe => createRecipeCardHTML(recipe)).join('');
    setupRecipeCardClicks(container);
}

// ===== Create Recipe Card HTML (Curation) =====
function createRecipeCardHTML(recipe, rank = null) {
    return `
        <div class="recipe-card" data-id="${recipe.id}">
            <div class="recipe-card-image" style="background-image: url('${recipe.image}')">
                ${rank ? `<span class="recipe-card-badge">TOP ${rank}</span>` : ''}
                <span class="recipe-card-time">⏱️ ${recipe.time}</span>
            </div>
            <h3 class="recipe-card-title">${recipe.title}</h3>
            <span class="recipe-card-chef">${recipe.chef.name}</span>
        </div>
    `;
}

// ===== Create Chef Card HTML =====
function createChefCardHTML(chef) {
    return `
        <div class="chef-card" data-id="${chef.id}">
            <div class="chef-avatar-large">
                <div class="chef-avatar-inner">${chef.avatar}</div>
            </div>
            <span class="chef-card-name">${chef.name}</span>
            <span class="chef-card-followers">${chef.followers}</span>
        </div>
    `;
}

// ===== Setup Recipe Card Clicks =====
function setupRecipeCardClicks(container) {
    container.querySelectorAll('.recipe-card').forEach(card => {
        card.addEventListener('click', () => {
            const recipeId = parseInt(card.dataset.id);
            openShortsWithRecipe(recipeId);
        });
    });
}

// ===== Open Shorts with Recipe =====
function openShortsWithRecipe(recipeId) {
    switchPage('shorts');
    renderShorts();

    // Scroll to the specific recipe
    const recipeIndex = recipes.findIndex(r => r.id === recipeId);
    if (recipeIndex >= 0) {
        setTimeout(() => {
            const cards = shortsContainer.querySelectorAll('.shorts-card');
            if (cards[recipeIndex]) {
                cards[recipeIndex].scrollIntoView({ behavior: 'instant' });
            }
        }, 100);
    }
}

// ===== Render Shorts =====
function renderShorts(category = 'all') {
    const filteredRecipes = category === 'all'
        ? recipes
        : recipes.filter(r => r.category === category);

    shortsContainer.innerHTML = filteredRecipes.map(recipe => createShortsCardHTML(recipe)).join('');
    setupShortsInteractions();
    setupScrollObserver();
}

// ===== Create Shorts Card HTML =====
function createShortsCardHTML(recipe) {
    return `
        <article class="shorts-card" data-id="${recipe.id}">
            <div class="shorts-media" style="background-image: url('${recipe.image}')"></div>
            
            <div class="shorts-content">
                <div class="recipe-info">
                    <div class="recipe-tags">
                        <span class="recipe-tag time">⏱️ ${recipe.time}</span>
                        <span class="recipe-tag difficulty">📊 ${recipe.difficulty}</span>
                    </div>
                    
                    <h2 class="recipe-title">${recipe.title}</h2>
                    <p class="recipe-description">${recipe.description}</p>
                    
                    <div class="ingredients-preview">
                        ${recipe.ingredients.map(ing => `
                            <span class="ingredient-pill">
                                <span class="emoji">${ing.emoji}</span>
                                ${ing.name}
                            </span>
                        `).join('')}
                    </div>
                    
                    <div class="chef-info">
                        <div class="chef-avatar">${recipe.chef.avatar}</div>
                        <div class="chef-details">
                            <span class="chef-name">${recipe.chef.name}</span>
                            <span class="chef-followers">팔로워 ${recipe.chef.followers}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="shorts-actions">
                <button class="action-btn like-btn ${recipe.liked ? 'liked' : ''}" data-id="${recipe.id}">
                    <div class="action-icon">
                        <svg viewBox="0 0 24 24" fill="${recipe.liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                    </div>
                    <span class="action-count">${recipe.likes}</span>
                </button>
                
                <button class="action-btn comment-btn" data-id="${recipe.id}">
                    <div class="action-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                        </svg>
                    </div>
                    <span class="action-count">${recipe.comments}</span>
                </button>
                
                <button class="action-btn save-btn ${recipe.saved ? 'saved' : ''}" data-id="${recipe.id}">
                    <div class="action-icon">
                        <svg viewBox="0 0 24 24" fill="${recipe.saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                        </svg>
                    </div>
                    <span class="action-count">${recipe.saves}</span>
                </button>
                
                <button class="action-btn share-btn" data-id="${recipe.id}">
                    <div class="action-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="18" cy="5" r="3"/>
                            <circle cx="6" cy="12" r="3"/>
                            <circle cx="18" cy="19" r="3"/>
                            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
                        </svg>
                    </div>
                    <span class="action-count">공유</span>
                </button>
                
                <button class="action-btn steps-btn" data-id="${recipe.id}">
                    <div class="action-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="8" y1="6" x2="21" y2="6"/>
                            <line x1="8" y1="12" x2="21" y2="12"/>
                            <line x1="8" y1="18" x2="21" y2="18"/>
                            <line x1="3" y1="6" x2="3.01" y2="6"/>
                            <line x1="3" y1="12" x2="3.01" y2="12"/>
                            <line x1="3" y1="18" x2="3.01" y2="18"/>
                        </svg>
                    </div>
                    <span class="action-count">레시피</span>
                </button>
            </div>
            
            <div class="progress-indicator">
                <div class="progress-bar"></div>
            </div>
        </article>
    `;
}

// ===== Setup Event Listeners =====
function setupEventListeners() {
    // Bottom navigation
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;

            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            if (page === 'home') {
                switchPage('home');
            } else if (page === 'shorts') {
                switchPage('shorts');
                renderShorts();
            }
        });
    });

    // Back button
    if (backToHomeBtn) {
        backToHomeBtn.addEventListener('click', () => {
            switchPage('home');
            navItems.forEach(i => i.classList.remove('active'));
            document.querySelector('[data-page="home"]').classList.add('active');
        });
    }

    // Category tabs in shorts page
    document.querySelectorAll('.shorts-page .tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.shorts-page .tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentCategory = tab.dataset.category;
            renderShorts(currentCategory);
        });
    });

    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    searchRecipes(query);
                }
            }
        });
    }

    // Hero button
    const heroBtn = document.querySelector('.hero-btn');
    if (heroBtn) {
        heroBtn.addEventListener('click', () => {
            switchPage('shorts');
            renderShorts('western');
            navItems.forEach(i => i.classList.remove('active'));
            document.querySelector('[data-page="shorts"]').classList.add('active');
        });
    }

    // Quick categories
    document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', () => {
            const categoryName = item.querySelector('span').textContent;
            const categoryMap = {
                '한식': 'korean',
                '양식': 'western',
                '중식': 'chinese',
                '일식': 'japanese',
                '디저트': 'dessert',
                '샐러드': 'vegan'
            };
            const category = categoryMap[categoryName] || 'all';
            switchPage('shorts');
            renderShorts(category);
            navItems.forEach(i => i.classList.remove('active'));
            document.querySelector('[data-page="shorts"]').classList.add('active');
        });
    });
}

// ===== Switch Page =====
function switchPage(page) {
    currentPage = page;

    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    if (page === 'home') {
        homePage.classList.add('active');
    } else if (page === 'shorts') {
        shortsPage.classList.add('active');
    }
}

// ===== Search Recipes =====
function searchRecipes(query) {
    const results = recipes.filter(r =>
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.description.toLowerCase().includes(query.toLowerCase()) ||
        r.ingredients.some(ing => ing.name.includes(query))
    );

    if (results.length > 0) {
        switchPage('shorts');
        shortsContainer.innerHTML = results.map(recipe => createShortsCardHTML(recipe)).join('');
        setupShortsInteractions();
        setupScrollObserver();
        navItems.forEach(i => i.classList.remove('active'));
        document.querySelector('[data-page="shorts"]').classList.add('active');
    }
}

// ===== Setup Shorts Interactions =====
function setupShortsInteractions() {
    // Like buttons
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const recipe = recipes.find(r => r.id === id);
            recipe.liked = !recipe.liked;
            btn.classList.toggle('liked');

            const svg = btn.querySelector('svg');
            svg.setAttribute('fill', recipe.liked ? 'currentColor' : 'none');

            if (navigator.vibrate) navigator.vibrate(50);
        });
    });

    // Save buttons
    document.querySelectorAll('.save-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const recipe = recipes.find(r => r.id === id);
            recipe.saved = !recipe.saved;
            btn.classList.toggle('saved');

            const svg = btn.querySelector('svg');
            svg.setAttribute('fill', recipe.saved ? 'currentColor' : 'none');

            if (navigator.vibrate) navigator.vibrate(50);
        });
    });

    // Steps buttons
    document.querySelectorAll('.steps-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            openStepsModal(id);
        });
    });

    // Share buttons
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const recipe = recipes.find(r => r.id === id);

            if (navigator.share) {
                try {
                    await navigator.share({
                        title: recipe.title,
                        text: recipe.description,
                        url: window.location.href
                    });
                } catch (err) {
                    console.log('Share cancelled');
                }
            }
        });
    });

    // Double tap to like
    document.querySelectorAll('.shorts-card').forEach(card => {
        let lastTap = 0;
        card.addEventListener('touchend', (e) => {
            const currentTime = new Date().getTime();
            const tapLength = currentTime - lastTap;
            if (tapLength < 300 && tapLength > 0) {
                const id = parseInt(card.dataset.id);
                const likeBtn = card.querySelector('.like-btn');
                const recipe = recipes.find(r => r.id === id);

                if (!recipe.liked) {
                    recipe.liked = true;
                    likeBtn.classList.add('liked');
                    likeBtn.querySelector('svg').setAttribute('fill', 'currentColor');
                    showHeartAnimation(e);
                }
            }
            lastTap = currentTime;
        });
    });
}

// ===== Heart Animation =====
function showHeartAnimation(e) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.cssText = `
        position: fixed;
        font-size: 80px;
        left: ${e.changedTouches?.[0]?.clientX || e.clientX}px;
        top: ${e.changedTouches?.[0]?.clientY || e.clientY}px;
        transform: translate(-50%, -50%) scale(0);
        animation: heartPop 0.8s ease forwards;
        pointer-events: none;
        z-index: 1000;
    `;
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 800);
}

// Add heart animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes heartPop {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
        50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ===== Scroll Observer =====
function setupScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.progress-bar');
                if (progressBar) {
                    progressBar.style.animation = 'none';
                    progressBar.offsetHeight;
                    progressBar.style.animation = 'progress 10s linear forwards';
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.shorts-card').forEach(card => {
        observer.observe(card);
    });
}

// ===== Steps Modal =====
function openStepsModal(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;

    const modal = document.createElement('div');
    modal.className = 'steps-modal';
    modal.innerHTML = `
        <div class="modal-header">
            <h3 class="modal-title">📝 ${recipe.title}</h3>
            <button class="modal-close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>
        </div>
        <div class="steps-list">
            ${recipe.steps.map((step, i) => `
                <div class="step-card">
                    <div class="step-number">${i + 1}</div>
                    <div class="step-content">
                        <p class="step-text">${step.text}</p>
                        ${step.tip ? `<p class="step-tip">💡 ${step.tip}</p>` : ''}
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    document.body.appendChild(modal);

    requestAnimationFrame(() => {
        modal.classList.add('open');
    });

    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.classList.remove('open');
        setTimeout(() => modal.remove(), 300);
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('open');
            setTimeout(() => modal.remove(), 300);
        }
    });
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', init);
