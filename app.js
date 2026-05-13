// ==================== HSK 1 DATA ====================
const hsk1Data = [
    { char: '爱', pinyin: 'ài', translation: 'Love', meaning: 'Любовь, любить', strokes: 10 },
    { char: '八', pinyin: 'bā', translation: 'Eight', meaning: 'Восемь', strokes: 2 },
    { char: '爸爸', pinyin: 'bàba', translation: 'Father', meaning: 'Папа', strokes: 8, isWord: true },
    { char: '杯子', pinyin: 'bēizi', translation: 'Cup', meaning: 'Чашка, стакан', strokes: 8, isWord: true },
    { char: '北京', pinyin: 'Běijīng', translation: 'Beijing', meaning: 'Пекин', strokes: 8, isWord: true },
    { char: '本', pinyin: 'běn', translation: 'Measure word for books', meaning: 'Счётное слово для книг', strokes: 5 },
    { char: '不', pinyin: 'bù', translation: 'No, not', meaning: 'Нет, не', strokes: 4 },
    { char: '不客气', pinyin: 'bú kèqi', translation: 'You are welcome', meaning: 'Пожалуйста (ответ)', strokes: 11, isWord: true },
    { char: '菜', pinyin: 'cài', translation: 'Dish, vegetable', meaning: 'Блюдо, овощ', strokes: 11 },
    { char: '茶', pinyin: 'chá', translation: 'Tea', meaning: 'Чай', strokes: 9 },
    { char: '吃', pinyin: 'chī', translation: 'Eat', meaning: 'Есть, кушать', strokes: 6 },
    { char: '出租车', pinyin: 'chūzūchē', translation: 'Taxi', meaning: 'Такси', strokes: 14, isWord: true },
    { char: '打电话', pinyin: 'dǎ diànhuà', translation: 'Make a phone call', meaning: 'Звонить по телефону', strokes: 13, isWord: true },
    { char: '大', pinyin: 'dà', translation: 'Big, large', meaning: 'Большой', strokes: 3 },
    { char: '的', pinyin: 'de', translation: 'Possessive particle', meaning: 'Притяжательная частица', strokes: 8 },
    { char: '点', pinyin: 'diǎn', translation: 'A little, o\'clock', meaning: 'Немного, час', strokes: 9 },
    { char: '电脑', pinyin: 'diànnǎo', translation: 'Computer', meaning: 'Компьютер', strokes: 13, isWord: true },
    { char: '电视', pinyin: 'diànshì', translation: 'TV', meaning: 'Телевизор', strokes: 13, isWord: true },
    { char: '电影', pinyin: 'diànyǐng', translation: 'Movie', meaning: 'Фильм', strokes: 15, isWord: true },
    { char: '东西', pinyin: 'dōngxi', translation: 'Thing, stuff', meaning: 'Вещь, штука', strokes: 8, isWord: true },
    { char: '都', pinyin: 'dōu', translation: 'All, both', meaning: 'Все, оба', strokes: 10 },
    { char: '读', pinyin: 'dú', translation: 'Read', meaning: 'Читать', strokes: 10 },
    { char: '对不起', pinyin: 'duìbuqǐ', translation: 'Sorry', meaning: 'Извините', strokes: 11, isWord: true },
    { char: '多', pinyin: 'duō', translation: 'Many, much', meaning: 'Много', strokes: 6 },
    { char: '多少', pinyin: 'duōshao', translation: 'How many, how much', meaning: 'Сколько', strokes: 9, isWord: true },
    { char: '儿子', pinyin: 'érzi', translation: 'Son', meaning: 'Сын', strokes: 5, isWord: true },
    { char: '二', pinyin: 'èr', translation: 'Two', meaning: 'Два', strokes: 2 },
    { char: '饭店', pinyin: 'fàndiàn', translation: 'Restaurant, hotel', meaning: 'Ресторан, отель', strokes: 11, isWord: true },
    { char: '飞机', pinyin: 'fēijī', translation: 'Airplane', meaning: 'Самолёт', strokes: 11, isWord: true },
    { char: '分钟', pinyin: 'fēnzhōng', translation: 'Minute', meaning: 'Минута', strokes: 8, isWord: true },
    { char: '高兴', pinyin: 'gāoxìng', translation: 'Happy', meaning: 'Счастливый, радостный', strokes: 13, isWord: true },
    { char: '个', pinyin: 'gè', translation: 'Measure word', meaning: 'Счётное слово', strokes: 3 },
    { char: '工作', pinyin: 'gōngzuò', translation: 'Work', meaning: 'Работа, работать', strokes: 9, isWord: true },
    { char: '狗', pinyin: 'gǒu', translation: 'Dog', meaning: 'Собака', strokes: 8 },
    { char: '汉语', pinyin: 'Hànyǔ', translation: 'Chinese language', meaning: 'Китайский язык', strokes: 13, isWord: true },
    { char: '好', pinyin: 'hǎo', translation: 'Good, well', meaning: 'Хороший', strokes: 6 },
    { char: '号', pinyin: 'hào', translation: 'Number, date', meaning: 'Номер, число', strokes: 5 },
    { char: '喝', pinyin: 'hē', translation: 'Drink', meaning: 'Пить', strokes: 12 },
    { char: '和', pinyin: 'hé', translation: 'And, with', meaning: 'И, с', strokes: 8 },
    { char: '很', pinyin: 'hěn', translation: 'Very', meaning: 'Очень', strokes: 9 },
    { char: '后面', pinyin: 'hòumian', translation: 'Behind, back', meaning: 'Сзади, позади', strokes: 9, isWord: true },
    { char: '回', pinyin: 'huí', translation: 'Return, go back', meaning: 'Возвращаться', strokes: 6 },
    { char: '会', pinyin: 'huì', translation: 'Can, will, meeting', meaning: 'Мочь, уметь, собрание', strokes: 6 },
    { char: '几', pinyin: 'jǐ', translation: 'How many, several', meaning: 'Сколько, несколько', strokes: 2 },
    { char: '家', pinyin: 'jiā', translation: 'Home, family', meaning: 'Дом, семья', strokes: 10 },
    { char: '叫', pinyin: 'jiào', translation: 'Call, be called', meaning: 'Звать, называться', strokes: 5 },
    { char: '今天', pinyin: 'jīntiān', translation: 'Today', meaning: 'Сегодня', strokes: 8, isWord: true },
    { char: '九', pinyin: 'jiǔ', translation: 'Nine', meaning: 'Девять', strokes: 2 },
    { char: '开', pinyin: 'kāi', translation: 'Open, start, drive', meaning: 'Открывать, начинать', strokes: 4 },
    { char: '看', pinyin: 'kàn', translation: 'Look, see, watch', meaning: 'Смотреть, видеть', strokes: 9 },
    { char: '看见', pinyin: 'kànjiàn', translation: 'See, catch sight of', meaning: 'Увидеть', strokes: 11, isWord: true },
    { char: '块', pinyin: 'kuài', translation: 'Measure word for money', meaning: 'Кусок, юань (разг.)', strokes: 7 },
    { char: '来', pinyin: 'lái', translation: 'Come', meaning: 'Приходить', strokes: 7 },
    { char: '老师', pinyin: 'lǎoshī', translation: 'Teacher', meaning: 'Учитель', strokes: 10, isWord: true },
    { char: '了', pinyin: 'le', translation: 'Particle indicating change', meaning: 'Частица завершённости', strokes: 2 },
    { char: '冷', pinyin: 'lěng', translation: 'Cold', meaning: 'Холодный', strokes: 7 },
    { char: '里', pinyin: 'lǐ', translation: 'Inside, li (distance)', meaning: 'Внутри, ли', strokes: 7 },
    { char: '六', pinyin: 'liù', translation: 'Six', meaning: 'Шесть', strokes: 4 },
    { char: '妈妈', pinyin: 'māma', translation: 'Mother', meaning: 'Мама', strokes: 6, isWord: true },
    { char: '吗', pinyin: 'ma', translation: 'Question particle', meaning: 'Вопросительная частица', strokes: 6 },
    { char: '买', pinyin: 'mǎi', translation: 'Buy', meaning: 'Покупать', strokes: 6 },
    { char: '猫', pinyin: 'māo', translation: 'Cat', meaning: 'Кошка', strokes: 11 },
    { char: '没关系', pinyin: 'méi guānxi', translation: 'It doesn\'t matter', meaning: 'Ничего страшного', strokes: 12, isWord: true },
    { char: '没有', pinyin: 'méiyǒu', translation: 'Not have, there is not', meaning: 'Не иметь, нет', strokes: 12, isWord: true },
    { char: '米饭', pinyin: 'mǐfàn', translation: 'Rice', meaning: 'Рис (варёный)', strokes: 12, isWord: true },
    { char: '名字', pinyin: 'míngzi', translation: 'Name', meaning: 'Имя', strokes: 9, isWord: true },
    { char: '明天', pinyin: 'míngtiān', translation: 'Tomorrow', meaning: 'Завтра', strokes: 12, isWord: true },
    { char: '哪', pinyin: 'nǎ', translation: 'Which', meaning: 'Который, какой', strokes: 9 },
    { char: '哪儿', pinyin: 'nǎr', translation: 'Where', meaning: 'Где', strokes: 9, isWord: true },
    { char: '那', pinyin: 'nà', translation: 'That', meaning: 'Тот, та, то', strokes: 6 },
    { char: '呢', pinyin: 'ne', translation: 'Question particle', meaning: 'Вопросительная частица', strokes: 8 },
    { char: '能', pinyin: 'néng', translation: 'Can, be able to', meaning: 'Мочь, быть способным', strokes: 10 },
    { char: '你', pinyin: 'nǐ', translation: 'You', meaning: 'Ты, вы', strokes: 7 },
    { char: '年', pinyin: 'nián', translation: 'Year', meaning: 'Год', strokes: 6 },
    { char: '女儿', pinyin: 'nǚ\'ér', translation: 'Daughter', meaning: 'Дочь', strokes: 6, isWord: true },
    { char: '朋友', pinyin: 'péngyou', translation: 'Friend', meaning: 'Друг', strokes: 12, isWord: true },
    { char: '漂亮', pinyin: 'piàoliang', translation: 'Beautiful', meaning: 'Красивый', strokes: 15, isWord: true },
    { char: '七', pinyin: 'qī', translation: 'Seven', meaning: 'Семь', strokes: 2 },
    { char: '前面', pinyin: 'qiánmiàn', translation: 'Front, ahead', meaning: 'Впереди, спереди', strokes: 9, isWord: true },
    { char: '钱', pinyin: 'qián', translation: 'Money', meaning: 'Деньги', strokes: 10 },
    { char: '请', pinyin: 'qǐng', translation: 'Please, invite', meaning: 'Пожалуйста, приглашать', strokes: 10 },
    { char: '去', pinyin: 'qù', translation: 'Go', meaning: 'Идти, ехать', strokes: 5 },
    { char: '热', pinyin: 'rè', translation: 'Hot', meaning: 'Горячий, жаркий', strokes: 10 },
    { char: '人', pinyin: 'rén', translation: 'Person, people', meaning: 'Человек, люди', strokes: 2 },
    { char: '认识', pinyin: 'rènshi', translation: 'Know, recognize', meaning: 'Знать, быть знакомым', strokes: 11, isWord: true },
    { char: '三', pinyin: 'sān', translation: 'Three', meaning: 'Три', strokes: 3 },
    { char: '商店', pinyin: 'shāngdiàn', translation: 'Shop, store', meaning: 'Магазин', strokes: 11, isWord: true },
    { char: '上', pinyin: 'shàng', translation: 'Up, above, on', meaning: 'Вверх, на', strokes: 3 },
    { char: '上午', pinyin: 'shàngwǔ', translation: 'Morning', meaning: 'Утро (до полудня)', strokes: 8, isWord: true },
    { char: '少', pinyin: 'shǎo', translation: 'Few, little', meaning: 'Мало', strokes: 4 },
    { char: '谁', pinyin: 'shéi', translation: 'Who', meaning: 'Кто', strokes: 10 },
    { char: '什么', pinyin: 'shénme', translation: 'What', meaning: 'Что, какой', strokes: 7, isWord: true },
    { char: '十', pinyin: 'shí', translation: 'Ten', meaning: 'Десять', strokes: 2 },
    { char: '时候', pinyin: 'shíhou', translation: 'Time, moment', meaning: 'Время, момент', strokes: 10, isWord: true },
    { char: '是', pinyin: 'shì', translation: 'Be, is, am, are', meaning: 'Быть, является', strokes: 9 },
    { char: '书', pinyin: 'shū', translation: 'Book', meaning: 'Книга', strokes: 4 },
    { char: '水', pinyin: 'shuǐ', translation: 'Water', meaning: 'Вода', strokes: 4 },
    { char: '水果', pinyin: 'shuǐguǒ', translation: 'Fruit', meaning: 'Фрукты', strokes: 12, isWord: true },
    { char: '睡觉', pinyin: 'shuìjiào', translation: 'Sleep', meaning: 'Спать', strokes: 17, isWord: true },
    { char: '说', pinyin: 'shuō', translation: 'Speak, say', meaning: 'Говорить, сказать', strokes: 9 },
    { char: '四', pinyin: 'sì', translation: 'Four', meaning: 'Четыре', strokes: 5 },
    { char: '岁', pinyin: 'suì', translation: 'Year (of age)', meaning: 'Год (возраст)', strokes: 6 },
    { char: '他', pinyin: 'tā', translation: 'He, him', meaning: 'Он', strokes: 5 },
    { char: '她', pinyin: 'tā', translation: 'She, her', meaning: 'Она', strokes: 6 },
    { char: '太', pinyin: 'tài', translation: 'Too, very', meaning: 'Слишком, очень', strokes: 4 },
    { char: '天气', pinyin: 'tiānqì', translation: 'Weather', meaning: 'Погода', strokes: 8, isWord: true },
    { char: '听', pinyin: 'tīng', translation: 'Listen, hear', meaning: 'Слушать, слышать', strokes: 7 },
    { char: '同学', pinyin: 'tóngxué', translation: 'Classmate', meaning: 'Одноклассник', strokes: 11, isWord: true },
    { char: '喂', pinyin: 'wèi', translation: 'Hello (on phone)', meaning: 'Алло (по телефону)', strokes: 12 },
    { char: '我', pinyin: 'wǒ', translation: 'I, me', meaning: 'Я', strokes: 7 },
    { char: '我们', pinyin: 'wǒmen', translation: 'We, us', meaning: 'Мы', strokes: 10, isWord: true },
    { char: '五', pinyin: 'wǔ', translation: 'Five', meaning: 'Пять', strokes: 4 },
    { char: '喜欢', pinyin: 'xǐhuan', translation: 'Like', meaning: 'Нравиться, любить', strokes: 16, isWord: true },
    { char: '下', pinyin: 'xià', translation: 'Down, below', meaning: 'Вниз, под', strokes: 3 },
    { char: '下午', pinyin: 'xiàwǔ', translation: 'Afternoon', meaning: 'После полудня', strokes: 8, isWord: true },
    { char: '下雨', pinyin: 'xià yǔ', translation: 'Rain', meaning: 'Идёт дождь', strokes: 11, isWord: true },
    { char: '先生', pinyin: 'xiānsheng', translation: 'Mr., husband', meaning: 'Господин, муж', strokes: 10, isWord: true },
    { char: '现在', pinyin: 'xiànzài', translation: 'Now', meaning: 'Сейчас, теперь', strokes: 11, isWord: true },
    { char: '想', pinyin: 'xiǎng', translation: 'Think, want', meaning: 'Думать, хотеть', strokes: 13 },
    { char: '小', pinyin: 'xiǎo', translation: 'Small, little', meaning: 'Маленький', strokes: 3 },
    { char: '小姐', pinyin: 'xiǎojiě', translation: 'Miss', meaning: 'Мисс, молодая леди', strokes: 11, isWord: true },
    { char: '些', pinyin: 'xiē', translation: 'Some, few', meaning: 'Некоторые, немного', strokes: 8 },
    { char: '写', pinyin: 'xiě', translation: 'Write', meaning: 'Писать', strokes: 5 },
    { char: '谢谢', pinyin: 'xièxie', translation: 'Thank you', meaning: 'Спасибо', strokes: 17, isWord: true },
    { char: '星期', pinyin: 'xīngqī', translation: 'Week', meaning: 'Неделя', strokes: 12, isWord: true },
    { char: '学生', pinyin: 'xuésheng', translation: 'Student', meaning: 'Студент, ученик', strokes: 11, isWord: true },
    { char: '学习', pinyin: 'xuéxí', translation: 'Study, learn', meaning: 'Учиться, изучать', strokes: 13, isWord: true },
    { char: '学校', pinyin: 'xuéxiào', translation: 'School', meaning: 'Школа', strokes: 13, isWord: true },
    { char: '一', pinyin: 'yī', translation: 'One', meaning: 'Один', strokes: 1 },
    { char: '一点儿', pinyin: 'yìdiǎnr', translation: 'A little bit', meaning: 'Немного', strokes: 10, isWord: true }
];

// ==================== APP LOGIC ====================

// --- State ---
let score = 0;
let streak = 0;
let learnedCount = 0;
let currentLevel = 1;
let currentWordIndex = 0;

// Settings
let isAutoVoice = true;
let isSlowVoice = false;
let isLeftHand = false;
let brushColor = '#2c3e50';

// Canvas context
let drawingCtx = null;
let isDrawing = false;
let lastX = 0;
let lastY = 0;

// Speech Synthesis
const synth = window.speechSynthesis;

// Telegram Web App Init
if (window.Telegram && window.Telegram.WebApp) {
    const tg = window.Telegram.WebApp;
    tg.expand();
    tg.ready();
    tg.setHeaderColor('#1a1a2e');
    tg.setBackgroundColor('#1a1a2e');
}

// --- DOM Elements ---
const screens = {
    loading: document.getElementById('loadingScreen'),
    menu: document.getElementById('mainMenu'),
    game: document.getElementById('gameScreen'),
    progress: document.getElementById('progressScreen'),
    settings: document.getElementById('settingsScreen')
};

// Canvas elements
const canvas = document.getElementById('drawingCanvas');
const canvasOverlay = document.getElementById('canvasOverlay');

// Navigation functions
function showScreen(screenId) {
    Object.values(screens).forEach(screen => screen.classList.add('hidden'));
    screens[screenId].classList.remove('hidden');
}

// App Initialization
window.addEventListener('load', () => {
    // Setup Canvas
    setupCanvas();
    
    // Setup characters grid in progress screen
    populateProgressGrid();

    // Setup event listeners
    setupEventListeners();

    // Update menu stats
    updateMenuStats();

    // Simulate loading delay for effect
    setTimeout(() => {
        screens.loading.style.opacity = '0';
        setTimeout(() => {
            showScreen('menu');
        }, 500);
    }, 1500);
});

// --- Event Listeners Setup ---
function setupEventListeners() {
    // Menu Buttons
    document.getElementById('startBtn').addEventListener('click', () => {
        startNewGame();
    });
    document.getElementById('continueBtn').addEventListener('click', () => {
        startNewGame();
    });
    document.getElementById('progressBtn').addEventListener('click', () => {
        updateProgressScreen();
        showScreen('progress');
    });
    document.getElementById('settingsBtn').addEventListener('click', () => {
        showScreen('settings');
    });

    // Back Buttons
    document.getElementById('menuBackBtn').addEventListener('click', () => showScreen('menu'));
    document.getElementById('progressBackBtn').addEventListener('click', () => showScreen('menu'));
    document.getElementById('settingsBackBtn').addEventListener('click', () => showScreen('menu'));

    // Canvas Tools
    document.getElementById('clearCanvasBtn').addEventListener('click', clearCanvas);
    document.getElementById('undoBtn').addEventListener('click', clearCanvas); // Simple undo = clear for now
    
    // Canvas Overlay
    canvasOverlay.addEventListener('click', () => {
        canvasOverlay.classList.add('hidden');
    });
    canvasOverlay.addEventListener('touchstart', (e) => {
        e.preventDefault();
        canvasOverlay.classList.add('hidden');
    });

    // Game Actions
    document.getElementById('checkBtn').addEventListener('click', handleCheckAction);
    document.getElementById('feedbackBtn').addEventListener('click', handleNextWord);

    // Audio Buttons
    document.getElementById('playNormalBtn').addEventListener('click', () => playAudio(false));
    document.getElementById('playSlowBtn').addEventListener('click', () => playAudio(true));
    document.getElementById('autoPlayBtn').addEventListener('click', (e) => {
        isAutoVoice = !isAutoVoice;
        e.currentTarget.classList.toggle('active', isAutoVoice);
    });

    // Settings
    document.getElementById('autoVoiceToggle').addEventListener('change', (e) => isAutoVoice = e.target.checked);
    document.getElementById('slowVoiceToggle').addEventListener('change', (e) => isSlowVoice = e.target.checked);
    
    // Color Picker
    document.querySelectorAll('.color-option').forEach(option => {
        option.addEventListener('click', (e) => {
            document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('active'));
            e.target.classList.add('active');
            brushColor = e.target.dataset.color;
        });
    });
}

// --- Game Logic ---
function startNewGame() {
    currentWordIndex = Math.floor(Math.random() * hsk1Data.length);
    loadCurrentWord();
    showScreen('game');
}

function loadCurrentWord() {
    const word = hsk1Data[currentWordIndex];
    
    // Update UI
    document.getElementById('charHanzi').textContent = word.char;
    document.getElementById('charPinyin').textContent = word.pinyin;
    document.getElementById('charTranslation').textContent = word.translation;
    document.getElementById('charMeaning').textContent = word.meaning;
    document.getElementById('strokeCount').textContent = word.strokes;

    // Reset canvas
    clearCanvas();
    canvasOverlay.classList.remove('hidden');
    
    // Reset badges
    document.getElementById('newBadge').style.display = 'block';
    document.getElementById('masteredBadge').style.display = 'none';

    // Play audio
    if (isAutoVoice) {
        setTimeout(() => playAudio(isSlowVoice), 500);
    }
}

function handleCheckAction() {
    // In a real app with HanziWriter, we would verify the strokes here.
    // For now, we accept any drawing as correct to show the flow.
    
    // Calculate rewards
    const xpEarned = 50 + (streak * 5);
    score += xpEarned;
    streak += 1;
    learnedCount = Math.min(learnedCount + 1, hsk1Data.length);
    
    // Update Stats
    document.getElementById('gameScore').textContent = score;
    document.getElementById('gameStreak').textContent = streak;
    updateLevel();

    // Show Feedback Modal
    const modal = document.getElementById('feedbackModal');
    document.getElementById('feedbackTitle').textContent = 'Отлично!';
    document.getElementById('feedbackMessage').textContent = `Ты правильно нарисовал иероглиф ${hsk1Data[currentWordIndex].char}!`;
    document.getElementById('feedbackRewards').innerHTML = `
        <div class="reward"><span class="reward-icon">⭐</span><span class="reward-value">+${xpEarned} XP</span></div>
        <div class="reward"><span class="reward-icon">🔥</span><span class="reward-value">Серия x${streak}</span></div>
    `;
    modal.classList.remove('hidden');
    
    // Mark as mastered visually
    document.getElementById('newBadge').style.display = 'none';
    document.getElementById('masteredBadge').style.display = 'block';
}

function handleNextWord() {
    document.getElementById('feedbackModal').classList.add('hidden');
    
    // Pick next random word
    currentWordIndex = Math.floor(Math.random() * hsk1Data.length);
    loadCurrentWord();
}

function updateLevel() {
    currentLevel = Math.floor(score / 500) + 1;
    const currentLevelXp = score % 500;
    const progressPercent = (currentLevelXp / 500) * 100;
    
    document.getElementById('levelNum').textContent = currentLevel;
    document.getElementById('xpFill').style.width = `${progressPercent}%`;
}

function updateMenuStats() {
    document.getElementById('menuScore').textContent = score;
    document.getElementById('menuStreak').textContent = streak;
    document.getElementById('menuLearned').textContent = learnedCount;
}

// --- Audio (Web Speech API) ---
function playAudio(slow = false) {
    if (!synth) return;
    
    const word = hsk1Data[currentWordIndex];
    const utterance = new SpeechSynthesisUtterance(word.char);
    utterance.lang = 'zh-CN';
    if (slow) {
        utterance.rate = 0.5;
    }
    
    // Highlight button
    const btnId = slow ? 'playSlowBtn' : 'playNormalBtn';
    const btn = document.getElementById(btnId);
    btn.classList.add('playing');
    
    utterance.onend = () => {
        btn.classList.remove('playing');
    };
    
    synth.cancel(); // Cancel any ongoing speech
    synth.speak(utterance);
}

// --- Canvas Drawing Logic ---
function setupCanvas() {
    // The frame is 280x280
    canvas.width = 280;
    canvas.height = 280;
    drawingCtx = canvas.getContext('2d');
    
    drawingCtx.lineWidth = 12;
    drawingCtx.lineCap = 'round';
    drawingCtx.lineJoin = 'round';
    
    // Mouse Events
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Touch Events
    canvas.addEventListener('touchstart', startDrawingTouch, { passive: false });
    canvas.addEventListener('touchmove', drawTouch, { passive: false });
    canvas.addEventListener('touchend', stopDrawing);
}

function getCursorPosition(e) {
    const rect = canvas.getBoundingClientRect();
    let clientX = e.clientX;
    let clientY = e.clientY;
    
    if (e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    }
    
    return {
        x: clientX - rect.left,
        y: clientY - rect.top
    };
}

function startDrawing(e) {
    isDrawing = true;
    const pos = getCursorPosition(e);
    lastX = pos.x;
    lastY = pos.y;
    
    drawingCtx.beginPath();
    drawingCtx.strokeStyle = brushColor;
    drawingCtx.moveTo(lastX, lastY);
    drawingCtx.lineTo(lastX, lastY);
    drawingCtx.stroke();
    
    // Hide overlay if it's there
    canvasOverlay.classList.add('hidden');
}

function startDrawingTouch(e) {
    e.preventDefault();
    startDrawing(e);
}

function draw(e) {
    if (!isDrawing) return;
    const pos = getCursorPosition(e);
    
    drawingCtx.beginPath();
    drawingCtx.moveTo(lastX, lastY);
    drawingCtx.lineTo(pos.x, pos.y);
    drawingCtx.strokeStyle = brushColor;
    drawingCtx.stroke();
    
    lastX = pos.x;
    lastY = pos.y;
}

function drawTouch(e) {
    e.preventDefault();
    draw(e);
}

function stopDrawing() {
    if (isDrawing) {
        drawingCtx.closePath();
        isDrawing = false;
    }
}

function clearCanvas() {
    drawingCtx.clearRect(0, 0, canvas.width, canvas.height);
}

// --- Progress Screen Logic ---
function updateProgressScreen() {
    document.getElementById('totalLearned').textContent = learnedCount;
    document.getElementById('totalMastered').textContent = Math.floor(learnedCount * 0.8); // Mocked data
    
    document.getElementById('dashStreak').textContent = streak;
    document.getElementById('dashScore').textContent = score;
    document.getElementById('dashTime').textContent = Math.floor(score / 150) + 'м';
    
    const progressPercent = Math.min(Math.round((learnedCount / hsk1Data.length) * 100), 100);
    document.getElementById('progressPercent').textContent = progressPercent + '%';
    
    // Update SVG ring
    const ring = document.getElementById('progressRing');
    const radius = ring.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (progressPercent / 100) * circumference;
    ring.style.strokeDasharray = `${circumference} ${circumference}`;
    ring.style.strokeDashoffset = offset;
}

function populateProgressGrid() {
    const grid = document.getElementById('charactersGrid');
    grid.innerHTML = '';
    
    hsk1Data.forEach((word, index) => {
        const charDiv = document.createElement('div');
        charDiv.className = 'grid-char';
        // Randomly assign mastered for demo purposes
        if (index < learnedCount) charDiv.classList.add('mastered');
        
        charDiv.innerHTML = `
            <div class="grid-char-hanzi">${word.char}</div>
            <div class="grid-char-pinyin">${word.pinyin}</div>
        `;
        
        charDiv.addEventListener('click', () => {
            currentWordIndex = index;
            loadCurrentWord();
            showScreen('game');
        });
        
        grid.appendChild(charDiv);
    });
}
