// 12星座數據
const zodiacData = [
    {
        name: '牡羊座',
        icon: '♈',
        date: '3月21日 - 4月19日',
        color: '#FF6B6B',
        desc: '熱情、勇敢、積極進取',
        element: '火',
        ruler: '火星',
        strength: ['勇敢', '積極', '領導力強'],
        weakness: ['衝動', '易怒', '缺乏耐心'],
        compatibility: {
            '獅子座': 95,
            '射手座': 90,
            '雙魚座': 45,
            '天蠍座': 50
        }
    },
    {
        name: '金牛座',
        icon: '♉',
        date: '4月20日 - 5月20日',
        color: '#4ECDC4',
        desc: '穩定、可靠、務實謹慎',
        element: '土',
        ruler: '金星',
        strength: ['忠誠', '可靠', '耐心'],
        weakness: ['固執', '缺乏靈活性', '物質主義'],
        compatibility: {
            '處女座': 95,
            '摩羯座': 90,
            '雙子座': 40,
            '獅子座': 50
        }
    },
    {
        name: '雙子座',
        icon: '♊',
        date: '5月21日 - 6月20日',
        color: '#FFE66D',
        desc: '靈活、聰慧、好奇心強',
        element: '風',
        ruler: '水星',
        strength: ['聰慧', '靈活', '溝通好'],
        weakness: ['善變', '易緊張', '心不在焉'],
        compatibility: {
            '天秤座': 95,
            '水瓶座': 90,
            '金牛座': 40,
            '雙魚座': 50
        }
    },
    {
        name: '巨蟹座',
        icon: '♋',
        date: '6月21日 - 7月22日',
        color: '#A8E6CF',
        desc: '溫柔、體貼、重視家庭',
        element: '水',
        ruler: '月亮',
        strength: ['溫暖', '保護欲', '直覺強'],
        weakness: ['易傷感', '依賴性強', '防衛心重'],
        compatibility: {
            '天蠍座': 95,
            '雙魚座': 90,
            '牡羊座': 45,
            '天秤座': 50
        }
    },
    {
        name: '獅子座',
        icon: '♌',
        date: '7月23日 - 8月22日',
        color: '#FFB6B9',
        desc: '高貴、自信、領導力強',
        element: '火',
        ruler: '太陽',
        strength: ['自信', '慷慨', '領導力'],
        weakness: ['傲慢', '虛榮', '驕傲'],
        compatibility: {
            '牡羊座': 95,
            '射手座': 90,
            '水瓶座': 40,
            '金牛座': 50
        }
    },
    {
        name: '處女座',
        icon: '♍',
        date: '8月23日 - 9月22日',
        color: '#FFC993',
        desc: '細心、完美、分析力強',
        element: '土',
        ruler: '水星',
        strength: ['細心', '聰慧', '勤勞'],
        weakness: ['挑剔', '焦慮', '過度分析'],
        compatibility: {
            '金牛座': 95,
            '摩羯座': 90,
            '射手座': 40,
            '雙魚座': 50
        }
    },
    {
        name: '天秤座',
        icon: '♎',
        date: '9月23日 - 10月22日',
        color: '#FFD4E5',
        desc: '優雅、平衡、善於溝通',
        element: '風',
        ruler: '金星',
        strength: ['公正', '優雅', '善於交際'],
        weakness: ['優柔寡斷', '易受影響', '缺乏決心'],
        compatibility: {
            '雙子座': 95,
            '水瓶座': 90,
            '巨蟹座': 50,
            '摩羯座': 40
        }
    },
    {
        name: '天蠍座',
        icon: '♏',
        date: '10月23日 - 11月21日',
        color: '#8FD3F4',
        desc: '神秘、深情、意志堅強',
        element: '水',
        ruler: '冥王星',
        strength: ['堅定', '執著', '神秘感'],
        weakness: ['猜疑', '報復心強', '過度占有'],
        compatibility: {
            '巨蟹座': 95,
            '雙魚座': 90,
            '獅子座': 50,
            '水瓶座': 40
        }
    },
    {
        name: '射手座',
        icon: '♐',
        date: '11月22日 - 12月21日',
        color: '#D4F1F4',
        desc: '樂觀、冒險、熱愛自由',
        element: '火',
        ruler: '木星',
        strength: ['樂觀', '冒險', '熱情'],
        weakness: ['不負責任', '魯莽', '自大'],
        compatibility: {
            '牡羊座': 90,
            '獅子座': 90,
            '處女座': 40,
            '雙魚座': 50
        }
    },
    {
        name: '摩羯座',
        icon: '♑',
        date: '12月22日 - 1月19日',
        color: '#E0BBE4',
        desc: '嚴謹、有責任感、持之以恆',
        element: '土',
        ruler: '土星',
        strength: ['責任感', '紀律', '實際'],
        weakness: ['冷漠', '保守', '缺乏幽默'],
        compatibility: {
            '金牛座': 90,
            '處女座': 90,
            '天秤座': 40,
            '巨蟹座': 50
        }
    },
    {
        name: '水瓶座',
        icon: '♒',
        date: '1月20日 - 2月18日',
        color: '#AAB8FE',
        desc: '創新、獨立、理想主義',
        element: '風',
        ruler: '天王星',
        strength: ['創新', '獨立', '理想'],
        weakness: ['冷漠', '古怪', '不切實際'],
        compatibility: {
            '雙子座': 90,
            '天秤座': 90,
            '獅子座': 40,
            '天蠍座': 40
        }
    },
    {
        name: '雙魚座',
        icon: '♓',
        date: '2月19日 - 3月20日',
        color: '#FCBAD3',
        desc: '敏感、富有同情心、夢想家',
        element: '水',
        ruler: '海王星',
        strength: ['同情心', '創意', '敏感'],
        weakness: ['逃避現實', '依賴', '自憐'],
        compatibility: {
            '巨蟹座': 90,
            '天蠍座': 90,
            '牡羊座': 45,
            '射手座': 50
        }
    }
];

// 頁面加載時初始化
document.addEventListener('DOMContentLoaded', function() {
    renderZodiacCards();
    populateZodiacSelects();
    generateCompatibilityTable();
    setupZodiacCardInteractions();
});

// 生成星座卡片
function renderZodiacCards() {
    const zodiacGrid = document.querySelector('.zodiac-grid');
    zodiacGrid.innerHTML = '';
    
    zodiacData.forEach(zodiac => {
        const card = document.createElement('div');
        card.className = 'zodiac-card clickable-zodiac';
        card.style.setProperty('--zodiac-color', zodiac.color);
        card.innerHTML = `
            <div class="zodiac-icon">${zodiac.icon}</div>
            <h3>${zodiac.name}</h3>
            <p class="zodiac-date">${zodiac.date}</p>
            <p class="zodiac-desc">${zodiac.desc}</p>
            <div class="zodiac-details" style="display: none;">
                <p><strong>元素：</strong> ${zodiac.element}</p>
                <p><strong>守護星：</strong> ${zodiac.ruler}</p>
                <p><strong>優點：</strong> ${zodiac.strength.join('、')}</p>
                <p><strong>缺點：</strong> ${zodiac.weakness.join('、')}</p>
            </div>
        `;
        
        card.addEventListener('click', function() {
            const details = this.querySelector('.zodiac-details');
            details.style.display = details.style.display === 'none' ? 'block' : 'none';
        });
        
        zodiacGrid.appendChild(card);
    });
}

// 填充星座選擇下拉菜單
function populateZodiacSelects() {
    const select1 = document.getElementById('zodiac1');
    const select2 = document.getElementById('zodiac2');
    
    zodiacData.forEach(zodiac => {
        const option1 = document.createElement('option');
        option1.value = zodiac.name;
        option1.textContent = zodiac.name;
        select1.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = zodiac.name;
        option2.textContent = zodiac.name;
        select2.appendChild(option2);
    });
}

// 根據出生日期查找星座
function findMyZodiac() {
    const birthdate = document.getElementById('birthdate').value;
    const resultDiv = document.getElementById('zodiac-result');
    
    if (!birthdate) {
        resultDiv.innerHTML = '<p style="color: #ff9999;">請選擇出生日期</p>';
        return;
    }
    
    const date = new Date(birthdate);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    let zodiacName = '';
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) zodiacName = '牡羊座';
    else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) zodiacName = '金牛座';
    else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) zodiacName = '雙子座';
    else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) zodiacName = '巨蟹座';
    else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) zodiacName = '獅子座';
    else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) zodiacName = '處女座';
    else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) zodiacName = '天秤座';
    else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) zodiacName = '天蠍座';
    else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) zodiacName = '射手座';
    else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) zodiacName = '摩羯座';
    else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) zodiacName = '水瓶座';
    else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) zodiacName = '雙魚座';
    
    const zodiac = zodiacData.find(z => z.name === zodiacName);
    
    resultDiv.innerHTML = `
        <div style="font-size: 2rem; margin-bottom: 1rem;">${zodiac.icon}</div>
        <h3 style="font-size: 1.5rem; color: ${zodiac.color};">${zodiac.name}</h3>
        <p>${zodiac.desc}</p>
        <p style="font-size: 0.9rem; opacity: 0.8;">元素：${zodiac.element} | 守護星：${zodiac.ruler}</p>
    `;
}

// 檢查星座配對
function checkCompatibility() {
    const zodiac1 = document.getElementById('zodiac1').value;
    const zodiac2 = document.getElementById('zodiac2').value;
    const resultDiv = document.getElementById('compatibility-result');
    
    if (!zodiac1 || !zodiac2) {
        resultDiv.innerHTML = '<p style="color: #ff9999;">請選擇兩個星座</p>';
        return;
    }
    
    const z1 = zodiacData.find(z => z.name === zodiac1);
    const z2 = zodiacData.find(z => z.name === zodiac2);
    
    let compatibility = z1.compatibility[z2.name] || 70;
    
    let compatibilityText = '';
    if (compatibility >= 90) compatibilityText = '完美搭配！ 💕';
    else if (compatibility >= 80) compatibilityText = '很搭配 💕';
    else if (compatibility >= 70) compatibilityText = '可以配搭 💛';
    else if (compatibility >= 50) compatibilityText = '有挑戰 💙';
    else compatibilityText = '需要努力 ⚡';
    
    resultDiv.innerHTML = `
        <div style="display: flex; justify-content: space-around; align-items: center; width: 100%; margin-bottom: 1rem;">
            <div style="font-size: 2rem;">${z1.icon}</div>
            <div style="font-size: 2rem; color: #FFD700;">⚡</div>
            <div style="font-size: 2rem;">${z2.icon}</div>
        </div>
        <h3 style="margin-bottom: 0.5rem;">${zodiac1} × ${zodiac2}</h3>
        <div style="font-size: 3rem; font-weight: bold; color: #FFD700; margin-bottom: 0.5rem;">${compatibility}%</div>
        <p style="font-size: 1.2rem;">${compatibilityText}</p>
    `;
}

// 隨機星座選擇
function randomZodiac() {
    const randomZodiac = zodiacData[Math.floor(Math.random() * zodiacData.length)];
    const resultDiv = document.getElementById('random-result');
    
    resultDiv.innerHTML = `
        <div style="font-size: 2.5rem; margin-bottom: 1rem; animation: spin 1s ease-in-out;">${randomZodiac.icon}</div>
        <h3 style="font-size: 1.5rem; color: ${randomZodiac.color}; margin-bottom: 1rem;">你的今日星座角色</h3>
        <p style="font-size: 1.1rem; font-weight: bold;">${randomZodiac.name}</p>
        <p style="margin-top: 1rem; opacity: 0.8;">"${randomZodiac.desc}"</p>
        <p style="margin-top: 0.5rem; font-size: 0.9rem;">元素：${randomZodiac.element}</p>
    `;
}

// 生成配對表格
function generateCompatibilityTable() {
    const tableContainer = document.getElementById('compatibility-table');
    let tableHTML = '<table><thead><tr><th>星座</th>';
    
    zodiacData.forEach(zodiac => {
        tableHTML += `<th>${zodiac.name}</th>`;
    });
    tableHTML += '</tr></thead><tbody>';
    
    zodiacData.forEach(zodiac1 => {
        tableHTML += `<tr><td><strong>${zodiac1.name}</strong></td>`;
        zodiacData.forEach(zodiac2 => {
            let score = zodiac1.name === zodiac2.name ? '-' : (zodiac1.compatibility[zodiac2.name] || 70);
            let bgColor = '';
            if (score >= 90) bgColor = 'background-color: #90EE90;';
            else if (score >= 80) bgColor = 'background-color: #FFD700;';
            else if (score >= 70) bgColor = 'background-color: #87CEEB;';
            else if (score >= 50) bgColor = 'background-color: #FFB6C1;';
            
            tableHTML += `<td style="${bgColor}">${score}${score !== '-' ? '%' : ''}</td>`;
        });
        tableHTML += '</tr>';
    });
    
    tableHTML += '</tbody></table>';
    tableContainer.innerHTML = tableHTML;
}

// 設置星座卡片互動效果
function setupZodiacCardInteractions() {
    document.querySelectorAll('.zodiac-card').forEach(card => {
        card.style.cursor = 'pointer';
    });
}

// 平滑導航效果
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// 加載完成
window.addEventListener('load', function() {
    console.log('⭐ 星座RPG網站已完全加載');
});
