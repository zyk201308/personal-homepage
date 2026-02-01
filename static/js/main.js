// 平滑滚动到锚点
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// 页面加载动画
document.addEventListener('DOMContentLoaded', function() {
    // 为各个区块添加淡入动画
    const sections = document.querySelectorAll('.section');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // 主页区域文字动画
    const heroText = document.querySelector('.hero-text');
    if (heroText) {
        heroText.style.opacity = '0';
        heroText.style.transform = 'translateX(-30px)';
        heroText.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            heroText.style.opacity = '1';
            heroText.style.transform = 'translateX(0)';
        }, 200);
    }

    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        heroImage.style.opacity = '0';
        heroImage.style.transform = 'translateX(30px)';
        heroImage.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'translateX(0)';
        }, 400);
    }
});

// 动态更新导航栏活动状态
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = '#3498db';
        }
    });
});

console.log('个人主页已加载 | Personal Homepage Loaded');

// 打字机效果
const typingTexts = [
    "热爱编程 · 享受学习",
    "喜欢探索 · 勇于尝试",
    "不断成长 · 追求卓越",
    "热爱编程 · 享受学习"
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 100;
const deletingSpeed = 50;
const pauseTime = 2000;

function typeWriter() {
    const currentText = typingTexts[textIndex];
    const typingElement = document.getElementById('hero-subtitle');

    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeWriter, pauseTime);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typingTexts.length;
        setTimeout(typeWriter, typingSpeed);
    } else {
        setTimeout(typeWriter, isDeleting ? deletingSpeed : typingSpeed);
    }
}

// 页面加载后启动打字机效果
setTimeout(typeWriter, 1000);

// 留言板功能
const guestbookForm = document.getElementById('guestbookForm');
const messagesList = document.getElementById('messagesList');

// 从 localStorage 加载留言
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('guestbookMessages') || '[]');
    if (messages.length === 0) {
        return;
    }
    
    // 清空当前留言列表（保留示例）
    const sampleMessage = messagesList.querySelector('.message-item');
    messagesList.innerHTML = '';
    
    // 添加所有留言
    messages.forEach(message => {
        addMessageToDOM(message);
    });
}

// 添加留言到 DOM
function addMessageToDOM(message) {
    const messageItem = document.createElement('div');
    messageItem.className = 'message-item';
    messageItem.innerHTML = `
        <div class="message-header">
            <span class="message-author">${escapeHtml(message.name)}</span>
            <span class="message-time">${message.time}</span>
        </div>
        <p class="message-content">${escapeHtml(message.content)}</p>
    `;
    messagesList.insertBefore(messageItem, messagesList.firstChild);
}

// 防止 XSS 攻击
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 获取当前时间
function getCurrentTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

// 处理表单提交
guestbookForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nameInput = document.getElementById('visitorName');
    const messageInput = document.getElementById('visitorMessage');
    
    const newMessage = {
        name: nameInput.value.trim(),
        content: messageInput.value.trim(),
        time: getCurrentTime()
    };
    
    // 获取现有留言
    const messages = JSON.parse(localStorage.getItem('guestbookMessages') || '[]');
    messages.push(newMessage);
    
    // 限制留言数量（最多50条）
    if (messages.length > 50) {
        messages.shift();
    }
    
    // 保存到 localStorage
    localStorage.setItem('guestbookMessages', JSON.stringify(messages));
    
    // 添加到页面
    addMessageToDOM(newMessage);
    
    // 清空表单
    nameInput.value = '';
    messageInput.value = '';
    
    // 显示成功提示
    alert('留言发送成功！/ Message sent successfully!');
});

// 页面加载时加载留言
document.addEventListener('DOMContentLoaded', loadMessages);