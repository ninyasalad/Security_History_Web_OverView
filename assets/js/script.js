document.addEventListener('DOMContentLoaded', () => {
    const revealTargets = document.querySelectorAll('[data-reveal]');
    const marqueeTrack = document.querySelector('.marquee-track');

    initPageLoader();
    setupReveal(revealTargets);
    cloneMarquee(marqueeTrack);
    initCyberTimeline(); // 啟動時間軸模組
});

function initPageLoader() {
    const loader = document.querySelector('[data-page-loader]');
    const progressFill = loader?.querySelector('[data-loader-progress]');
    const progressLabel = loader?.querySelector('[data-loader-percent]');
    const progressbar = loader?.querySelector('.page-loader__bar');

    if (!loader) return;

    document.body.classList.add('is-loading');
    document.documentElement.classList.add('is-loading');

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress > 100) progress = 100;

        progressFill.style.width = `${progress}%`;
        progressLabel.textContent = `${progress}%`;
        progressbar.setAttribute('aria-valuenow', String(progress));

        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.transition = 'opacity 0.5s ease';
                setTimeout(() => {
                    loader.remove();
                    document.body.classList.remove('is-loading');
                    document.documentElement.classList.remove('is-loading');
                }, 500);
            }, 500);
        }
    }, 150);
}

function setupReveal(targets) {
    if (!targets.length) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    targets.forEach((target) => observer.observe(target));
}

function cloneMarquee(track) {
    if (!track) return;
    const items = Array.from(track.children);
    items.forEach(item => {
        const clone = item.cloneNode(true);
        track.appendChild(clone);
    });
}

function initCyberTimeline() {
    const track = document.getElementById('timeline-track');
    const display = document.getElementById('event-display');
    const titleEl = document.getElementById('event-title');
    const descEl = document.getElementById('event-desc');
    const linkEl = document.getElementById('event-link');

    if (!track || !display) return;

    // 資安歷史資料庫
    const cyberHistory = [
        { 
            year: 1988, 
            title: "> 莫里斯蠕蟲 (Morris Worm)", 
            desc: "史上第一支透過網際網路廣泛傳播的蠕蟲病毒，原本只是實驗，卻意外癱瘓了當時全球約10%的聯網電腦，促成了最早的 CERT (電腦緊急應變小組) 成立。", 
            link: "https://zh.wikipedia.org/zh-tw/%E8%8E%AB%E9%87%8C%E6%96%AF%E8%A0%95%E8%99%AB" 
        },
        { 
            year: 1997, 
            title: "> Nmap 首次釋出", 
            desc: "由 Gordon Lyon 開發的網路掃描與嗅探工具首度發表於 Phrack 雜誌，成為日後滲透測試與網路安全防護不可或缺的基石。", 
            link: "https://zh.wikipedia.org/zh-tw/Nmap" 
        },
        { 
            year: 2000, 
            title: "> ILOVEYOU 病毒", 
            desc: "以「我愛你」為標題的強大社交工程釣魚信件，感染了全球數千萬台電腦，造成數十億美元損失，顯示了人為疏失在資安上的破壞力。", 
            link: "https://zh.wikipedia.org/zh-tw/ILOVEYOU" 
        },
        { 
            year: 2003, 
            title: "> Metasploit 專案啟動", 
            desc: "H.D. Moore 啟動了這個開源的滲透測試框架，大幅降低了漏洞利用的門檻，徹底改變了資安攻防的生態與安全研究的進展。", 
            link: "https://zh.wikipedia.org/zh-tw/Metasploit_Project" 
        },
        { 
            year: 2010, 
            title: "> 震網 (Stuxnet)", 
            desc: "首個已知專門針對工業控制系統（SCADA）的蠕蟲病毒，成功破壞了伊朗的核離心機，正式標誌著「網路戰」從虛擬跨入實體破壞。", 
            link: "https://zh.wikipedia.org/zh-tw/%E9%9C%87%E7%BD%91" 
        },
        { 
            year: 2017, 
            title: "> WannaCry 勒索軟體", 
            desc: "利用外流的「永恆之藍(EternalBlue)」漏洞進行全球性傳播，將受害者檔案加密並勒索比特幣，影響上百個國家的醫療與政府系統。", 
            link: "https://zh.wikipedia.org/zh-tw/WannaCry" 
        }
    ];

    // 動態生成時間軸節點
    cyberHistory.forEach((event) => {
        const node = document.createElement('button');
        node.className = 'timeline-node';
        node.textContent = event.year;
        
        node.addEventListener('click', () => {
            // 移除所有節點的 active 狀態
            document.querySelectorAll('.timeline-node').forEach(n => n.classList.remove('is-active'));
            node.classList.add('is-active');

            // 觸發切換動畫
            display.classList.add('fade-out');
            
            setTimeout(() => {
                titleEl.textContent = event.title;
                descEl.textContent = event.desc;
                linkEl.href = event.link;
                linkEl.style.display = 'inline-block';
                
                display.classList.remove('fade-out');
            }, 400); // 等待淡出動畫結束再替換文字
        });

        track.appendChild(node);
    });
}