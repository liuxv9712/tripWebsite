// 移动端导航切换
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// 文章数据
const articles = [
    {
        id: 1,
        title: '瑞士阿尔卑斯山之旅',
        category: '欧洲',
        excerpt: '体验壮丽的雪山美景和清新的空气，感受大自然的鬼斧神工',
        content: `
            <p>瑞士阿尔卑斯山是欧洲最著名的山脉之一，以其壮丽的雪山美景和清新的空气而闻名。这次旅行让我深深感受到了大自然的鬼斧神工。</p>
            
            <h2>最佳旅行时间</h2>
            <p>夏季（6-9月）是徒步和观赏野花的最佳时期，而冬季（12-3月）则是滑雪爱好者的天堂。无论哪个季节，阿尔卑斯山都有其独特的魅力。</p>
            
            <h2>必去景点</h2>
            <ul>
                <li><strong>少女峰</strong> - 欧洲之巅，海拔4158米</li>
                <li><strong>马特洪峰</strong> - 瑞士最著名的山峰</li>
                <li><strong>卢塞恩湖</strong> - 如诗如画的湖泊</li>
                <li><strong>因特拉肯</strong> - 背靠两座雪山的美丽小镇</li>
            </ul>
            
            <h2>旅行建议</h2>
            <p>建议购买瑞士旅行通票，可以无限次乘坐火车、巴士和游船。山区天气变化多端，记得带上保暖衣物。提前预订山顶酒店，夏季尤其热门。</p>
            
            <p>这次瑞士之旅让我重新认识了自然的力量和美丽。如果你也热爱大自然，瑞士阿尔卑斯山绝对值得一去！</p>
        `,
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800',
        date: '2024-01-15',
        author: '旅行者小明'
    },
    {
        id: 2,
        title: '巴厘岛度假指南',
        category: '亚洲',
        excerpt: '探索热带天堂，享受阳光、沙滩和独特的文化体验',
        content: `
            <p>巴厘岛是印度尼西亚最受欢迎的旅游目的地之一，被称为"神仙岛"。这里有美丽的海滩、丰富的文化和令人惊叹的自然景观。</p>
            
            <h2>最佳旅行时间</h2>
            <p>4月至10月是干季，天气干燥，阳光充足，是最佳旅行时间。11月至3月是雨季，虽然雨水较多，但游客较少，价格也更优惠。</p>
            
            <h2>必去景点</h2>
            <ul>
                <li><strong>乌布</strong> - 艺术与文化的中心，有梯田和寺庙</li>
                <li><strong>库塔海滩</strong> - 冲浪爱好者的天堂</li>
                <li><strong>海神庙</strong> - 巴厘岛最著名的寺庙</li>
                <li><strong>德格拉朗梯田</strong> - 绝美的绿色梯田景观</li>
            </ul>
            
            <h2>文化体验</h2>
            <p>巴厘岛有独特的印度教文化，建议参加一场传统的巴厘舞表演，或者参观当地的寺庙。别忘了体验传统的巴厘按摩和水疗。</p>
            
            <p>巴厘岛是一个能够让你放松身心、重新充电的地方。无论你是想冒险还是想放松，这里都能满足你的需求。</p>
        `,
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
        date: '2024-01-10',
        author: '旅行达人小李'
    },
    {
        id: 3,
        title: '京都古韵之旅',
        category: '亚洲',
        excerpt: '漫步在千年古都，感受传统与现代的完美融合',
        content: `
            <p>京都是日本最古老的城市之一，拥有超过1000年的历史。这里保存着大量的传统文化和建筑，是体验日本传统文化的绝佳去处。</p>
            
            <h2>最佳旅行时间</h2>
            <p>春季（3-5月）的樱花季和秋季（9-11月）的红叶季是最佳旅行时间，景色美不胜收。夏季炎热，冬季寒冷，游客较少。</p>
            
            <h2>必去景点</h2>
            <ul>
                <li><strong>清水寺</strong> - 京都最著名的寺庙之一</li>
                <li><strong>金阁寺</strong> - 金碧辉煌的禅宗寺庙</li>
                <li><strong>伏见稻荷大社</strong> - 千本鸟居的所在地</li>
                <li><strong>祇园</strong> - 传统的艺伎区</li>
            </ul>
            
            <h2>美食推荐</h2>
            <p>京都以其精致的料理闻名，一定要尝试怀石料理、抹茶甜点和传统的京都料理。祇园周边有许多高品质的餐厅。</p>
            
            <p>京都是一个能够让你穿越回古代日本的城市。漫步在古老的街道上，感受传统与现代的完美融合，是一次难忘的旅行体验。</p>
        `,
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800',
        date: '2024-01-05',
        author: '文化爱好者'
    },
    {
        id: 4,
        title: '意大利托斯卡纳自驾',
        category: '欧洲',
        excerpt: '穿越葡萄园和橄榄林，体验意大利乡村的浪漫',
        content: `
            <p>托斯卡纳是意大利最美丽的地区之一，以其起伏的丘陵、葡萄园、橄榄林和中世纪小镇而闻名。自驾是探索这个地区的最佳方式。</p>
            
            <h2>路线规划</h2>
            <p>建议从佛罗伦萨出发，沿着乡村公路穿越锡耶纳、圣吉米尼亚诺、蒙特普齐亚诺等小镇。全程约3-5天，可以慢慢品味托斯卡纳的美。</p>
            
            <h2>必去小镇</h2>
            <ul>
                <li><strong>锡耶纳</strong> - 中世纪古城，有美丽的广场</li>
                <li><strong>圣吉米尼亚诺</strong> - 塔楼之城，世界遗产</li>
                <li><strong>蒙特普齐亚诺</strong> - 葡萄酒小镇</li>
                <li><strong>皮恩扎</strong> - 文艺复兴小镇</li>
            </ul>
            
            <h2>美食与美酒</h2>
            <p>托斯卡纳以美食和美酒闻名，一定要品尝当地的基安蒂葡萄酒、野猪肉酱面条和牛排。小镇上的餐厅都有地道的托斯卡纳料理。</p>
            
            <p>托斯卡纳的乡村风光如诗如画，每一次转弯都有新的惊喜。这是一次放松身心、享受生活的旅行。</p>
        `,
        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800',
        date: '2024-01-20',
        author: '自驾爱好者'
    },
    {
        id: 5,
        title: '新西兰南岛环游',
        category: '大洋洲',
        excerpt: '探索中土世界，体验极限运动和自然奇观',
        content: `
            <p>新西兰南岛以其壮丽的自然景观而闻名，是《指环王》电影的取景地。这里有雪山、湖泊、峡湾和草原，是户外爱好者的天堂。</p>
            
            <h2>最佳旅行时间</h2>
            <p>夏季（12-2月）是最佳旅行时间，天气温暖，适合各种户外活动。冬季（6-8月）可以滑雪，也是热门季节。</p>
            
            <h2>必去景点</h2>
            <ul>
                <li><strong>米尔福德峡湾</strong> - 世界自然遗产</li>
                <li><strong>皇后镇</strong> - 极限运动之都</li>
                <li><strong>库克山</strong> - 新西兰最高峰</li>
                <li><strong>特卡波湖</strong> - 观星的绝佳地点</li>
            </ul>
            
            <h2>极限运动</h2>
            <p>皇后镇是极限运动的天堂，可以体验蹦极、跳伞、喷射快艇等刺激活动。如果你喜欢冒险，一定不要错过！</p>
            
            <p>新西兰南岛的自然美景令人叹为观止，这是一次能够让你重新认识自然力量的旅行。</p>
        `,
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
        date: '2024-01-25',
        author: '冒险家'
    },
    {
        id: 6,
        title: '美国大峡谷国家公园',
        category: '美洲',
        excerpt: '见证地球的奇迹，感受大自然的壮丽',
        content: `
            <p>大峡谷是美国最著名的国家公园之一，以其壮观的峡谷景观而闻名。这个巨大的峡谷是科罗拉多河数百万年侵蚀的结果，是地球上最壮丽的自然景观之一。</p>
            
            <h2>最佳旅行时间</h2>
            <p>春季（3-5月）和秋季（9-11月）是最佳旅行时间，天气宜人。夏季炎热，冬季寒冷，但游客较少。</p>
            
            <h2>观景点</h2>
            <ul>
                <li><strong>南缘</strong> - 全年开放，设施完善</li>
                <li><strong>北缘</strong> - 更安静，视野更开阔</li>
                <li><strong>天空步道</strong> - 玻璃桥，惊险刺激</li>
                <li><strong>日出点和日落点</strong> - 最佳观景地点</li>
            </ul>
            
            <h2>徒步路线</h2>
            <p>有多条徒步路线可以选择，从轻松的步道到挑战性的峡谷徒步都有。记得带上充足的水和防晒用品。</p>
            
            <p>大峡谷的壮观景象让人震撼，这是一次能够让你感受到大自然力量的旅行。站在峡谷边缘，你会觉得自己是如此渺小。</p>
        `,
        image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=800',
        date: '2024-01-30',
        author: '自然爱好者'
    }
];

// 评论数据
let comments = {
    1: [
        {
            author: '游客A',
            date: '2024-01-16',
            content: '这篇文章太棒了！我已经计划明年去瑞士旅行了。'
        },
        {
            author: '游客B',
            date: '2024-01-17',
            content: '感谢分享，非常有用的信息！'
        }
    ],
    2: [
        {
            author: '旅行者C',
            date: '2024-01-11',
            content: '巴厘岛真的是天堂，每年都要去一次！'
        }
    ],
    3: [
        {
            author: '文化迷D',
            date: '2024-01-06',
            content: '京都有太多值得一去的地方了，建议多待几天。'
        }
    ],
    4: [],
    5: [],
    6: []
};

// 文章列表页面功能
if (document.querySelector('.articles-container')) {
    renderArticles();
    setupArticleFilters();
}

function renderArticles(filteredArticles = articles) {
    const container = document.querySelector('.articles-container');
    if (!container) return;

    container.innerHTML = filteredArticles.map(article => `
        <article class="featured-card">
            <div class="card-image">
                <img src="${article.image}" alt="${article.title}">
            </div>
            <div class="card-content">
                <span class="category">${article.category}</span>
                <h3>${article.title}</h3>
                <p>${article.excerpt}</p>
                <div class="article-meta">
                    <span>${article.date}</span>
                    <span>•</span>
                    <span>${article.author}</span>
                </div>
                <a href="article-detail.html?id=${article.id}" class="read-more">阅读更多</a>
            </div>
        </article>
    `).join('');
}

function setupArticleFilters() {
    const searchInput = document.querySelector('.search-input');
    const filterBtns = document.querySelectorAll('.filter-btn');

    if (searchInput) {
        searchInput.addEventListener('input', filterArticles);
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterArticles();
        });
    });

    // 检查URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        const categoryMap = {
            'asia': '亚洲',
            'europe': '欧洲',
            'americas': '美洲',
            'oceania': '大洋洲'
        };
        const category = categoryMap[categoryParam];
        if (category) {
            filterBtns.forEach(btn => {
                if (btn.textContent === category) {
                    btn.classList.add('active');
                }
            });
            filterArticles();
        }
    }
}

function filterArticles() {
    const searchTerm = document.querySelector('.search-input')?.value.toLowerCase() || '';
    const activeCategory = document.querySelector('.filter-btn.active')?.textContent || '全部';

    const filtered = articles.filter(article => {
        const matchesSearch = article.title.toLowerCase().includes(searchTerm) ||
                            article.excerpt.toLowerCase().includes(searchTerm);
        const matchesCategory = activeCategory === '全部' || article.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    renderArticles(filtered);
}

// 文章详情页面功能
if (document.querySelector('.article-detail')) {
    renderArticleDetail();
    setupCommentForm();
}

function renderArticleDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const articleId = parseInt(urlParams.get('id'));
    const article = articles.find(a => a.id === articleId);

    if (!article) {
        document.querySelector('.article-detail').innerHTML = '<h1>文章未找到</h1>';
        return;
    }

    document.querySelector('.article-header h1').textContent = article.title;
    document.querySelector('.article-image').src = article.image;
    document.querySelector('.article-image').alt = article.title;
    document.querySelector('.article-meta').innerHTML = `
        <span>${article.date}</span>
        <span>•</span>
        <span>${article.author}</span>
        <span>•</span>
        <span>${article.category}</span>
    `;
    document.querySelector('.article-content').innerHTML = article.content;

    renderComments(articleId);
}

function renderComments(articleId) {
    const commentsList = document.querySelector('.comments-list');
    if (!commentsList) return;

    const articleComments = comments[articleId] || [];
    
    if (articleComments.length === 0) {
        commentsList.innerHTML = '<p style="text-align: center; color: #666;">暂无评论，快来发表第一条评论吧！</p>';
        return;
    }

    commentsList.innerHTML = articleComments.map(comment => `
        <div class="comment">
            <div class="comment-header">
                <span class="comment-author">${comment.author}</span>
                <span class="comment-date">${comment.date}</span>
            </div>
            <div class="comment-body">${comment.content}</div>
        </div>
    `).join('');
}

function setupCommentForm() {
    const commentForm = document.querySelector('.comment-form');
    if (!commentForm) return;

    commentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const urlParams = new URLSearchParams(window.location.search);
        const articleId = parseInt(urlParams.get('id'));
        
        const name = document.querySelector('#comment-name').value;
        const content = document.querySelector('#comment-content').value;

        if (!name || !content) {
            alert('请填写姓名和评论内容');
            return;
        }

        const newComment = {
            author: name,
            date: new Date().toISOString().split('T')[0],
            content: content
        };

        if (!comments[articleId]) {
            comments[articleId] = [];
        }
        comments[articleId].push(newComment);

        renderComments(articleId);
        commentForm.reset();
        alert('评论发表成功！');
    });
}

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
