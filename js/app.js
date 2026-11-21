// ===== ASHZAEEN-INSPIRED INTERACTIVE PORTFOLIO APP =====

const state = {
    lang: localStorage.getItem('lang') || 'ar',
    theme: localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
    isCommandPaletteOpen: false,
    skillsView: 'cards', // graph | cards | list
    skillsFilter: 'all',
    graphNodes: [],
    graphEdges: [],
    graphAnimId: null,
    dragNode: null
};

// DOM Elements
const els = {
    html: document.documentElement,
    themeBtn: document.getElementById('theme-btn'),
    langBtn: document.getElementById('lang-btn'),
    cmdBtn: document.getElementById('cmd-btn'),
    cmdPalette: document.getElementById('cmd-palette'),
    cmdInput: document.getElementById('cmd-input'),
    cmdResults: document.getElementById('cmd-results'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    navLinks: document.querySelector('.nav-links'),
    navbar: document.getElementById('navbar'),
    loader: document.getElementById('loader')
};

// ===== Initialize =====
function init() {
    setTheme(state.theme);
    setLang(state.lang);
    renderContent();
    setupEventListeners();
    setupScroll();
    setupParticles();
    setupSkillsViewToggle();
    
    setTimeout(() => {
        els.loader.classList.add('hidden');
    }, 500);
}

// ===== Theme =====
function setTheme(theme) {
    state.theme = theme;
    els.html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    const icon = els.themeBtn.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

function toggleTheme() {
    setTheme(state.theme === 'dark' ? 'light' : 'dark');
    // Re-render graph with new colors
    if (state.skillsView === 'graph') {
        initSkillsGraph(state.skillsFilter);
    }
}

// ===== Language =====
function setLang(lang) {
    state.lang = lang;
    els.html.setAttribute('lang', lang);
    els.html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('lang', lang);
    els.langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';
    
    updateTranslations();
}

function toggleLang() {
    setLang(state.lang === 'ar' ? 'en' : 'ar');
    renderContent();
}

function t(key) {
    if (CONFIG.i18n[key]) return CONFIG.i18n[key][state.lang];
    return key;
}

function updateTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (CONFIG.i18n[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = CONFIG.i18n[key][state.lang];
            } else {
                el.textContent = CONFIG.i18n[key][state.lang];
            }
        }
    });
}

// ===== Render Content =====
function renderContent() {
    // Hero
    const heroName = document.getElementById('hero-name');
    if (heroName) heroName.textContent = CONFIG.profile.name[state.lang];
    
    const heroDesc = document.getElementById('hero-desc');
    if (heroDesc) heroDesc.textContent = CONFIG.profile.description[state.lang];
    
    // Role badges
    const roleBadges = document.querySelector('.hero-role-badges');
    if (roleBadges && CONFIG.profile.typedRoles) {
        const roles = CONFIG.profile.typedRoles[state.lang];
        roleBadges.innerHTML = roles.map((role, i) => {
            return `<span>${role}</span>${i < roles.length - 1 ? '<span class="role-sep">•</span>' : ''}`;
        }).join('');
    }
    
    // About
    const aboutText = document.getElementById('about-text');
    if (aboutText) aboutText.textContent = CONFIG.about[state.lang];
    
    // Skills
    renderSkills();

    // Currently learning
    renderCurrentlyLearning();
    
    // Journey
    renderJourney();
    
    // Social Links
    document.querySelectorAll('.social-whatsapp').forEach(a => a.href = `https://wa.me/${CONFIG.social.whatsapp}`);
    document.querySelectorAll('.social-email').forEach(a => a.href = `mailto:${CONFIG.social.email}`);
    document.querySelectorAll('.social-linkedin').forEach(a => a.href = CONFIG.social.linkedin);
    document.querySelectorAll('.social-github').forEach(a => a.href = CONFIG.social.github);
    
    // Hero social links
    document.querySelectorAll('.hero-whatsapp, .hero-contact-link').forEach(a => a.href = `https://wa.me/${CONFIG.social.whatsapp}`);
    document.querySelectorAll('.hero-github').forEach(a => a.href = CONFIG.social.github);
    document.querySelectorAll('.hero-linkedin').forEach(a => a.href = CONFIG.social.linkedin);
    document.querySelectorAll('.hero-email').forEach(a => a.href = `mailto:${CONFIG.social.email}`);
}

function renderCurrentlyLearning() {
    const container = document.getElementById('learning-grid');
    if (!container) return;

    container.innerHTML = CONFIG.currentlyLearning.map(item => `
        <article class="learning-card shimmer-card" data-aos="fade-up">
            <div class="learning-icon"><i class="fas ${item.icon}" aria-hidden="true"></i></div>
            <h3>${item.title[state.lang]}</h3>
            <p>${item.description[state.lang]}</p>
        </article>
    `).join('');
}

// ===== Skills Rendering =====
function renderSkills(filterCat = 'all') {
    // Categories
    const catContainer = document.getElementById('skills-categories');
    if (catContainer) {
        catContainer.innerHTML = `
            <button class="skill-cat-btn ${filterCat === 'all' ? 'active' : ''}" data-cat="all">
                ${CONFIG.i18n.filter_all[state.lang]}
            </button>
            ${CONFIG.skills.categories.map(c => `
                <button class="skill-cat-btn ${filterCat === c.id ? 'active' : ''}" data-cat="${c.id}">
                    ${c.label[state.lang]}
                </button>
            `).join('')}
        `;
    }
    
    const filtered = filterCat === 'all' ? CONFIG.skills.items : CONFIG.skills.items.filter(i => i.category === filterCat);
    state.skillsFilter = filterCat;
    
    // Cards View
    const itemsContainer = document.getElementById('skills-items');
    if (itemsContainer) {
        itemsContainer.innerHTML = filtered.map(skill => `
            <div class="skill-item skill-badge shimmer-card">
                <span class="skill-badge-mark" aria-hidden="true">✦</span>
                <span class="skill-name">${skill.name}</span>
            </div>
        `).join('');
    }
    
    // List View
    const listContainer = document.getElementById('skills-list-items');
    if (listContainer) {
        const grouped = {};
        CONFIG.skills.categories.forEach(c => { grouped[c.id] = { label: c.label, items: [] }; });
        const itemsToShow = filterCat === 'all' ? CONFIG.skills.items : CONFIG.skills.items.filter(i => i.category === filterCat);
        
        itemsToShow.forEach(skill => {
            if (grouped[skill.category]) {
                grouped[skill.category].items.push(skill);
            }
        });
        
        listContainer.innerHTML = Object.entries(grouped)
            .filter(([_, g]) => g.items.length > 0)
            .map(([id, group]) => `
                <div class="skills-list-category">
                    <h4 data-id="${id}">${group.label[state.lang]}</h4>
                    <div class="skills-pill-container">
                        ${group.items.map(s => `
                            <div class="skill-pill">
                                <div class="skill-pill-logo">${s.name.charAt(0)}</div>
                                <span>${s.name}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('');
    }
    
    // Re-bind category buttons
    document.querySelectorAll('.skill-cat-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            renderSkills(e.currentTarget.dataset.cat);
            if (state.skillsView === 'graph') {
                initSkillsGraph(e.currentTarget.dataset.cat);
            }
        });
    });
}

// ===== Skills Graph (Interactive Canvas) =====
function initSkillsGraph(filterCat = 'all') {
    const canvas = document.getElementById('skills-graph-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * (window.devicePixelRatio || 1);
    canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    canvas.style.width = rect.width + 'px';
    
    const W = canvas.width;
    const H = canvas.height;
    const scale = window.devicePixelRatio || 1;
    
    const isDark = state.theme === 'dark';
    const goldColor = isDark ? '#c4a050' : '#a37c27';
    const textColor = isDark ? '#ede8df' : '#1c1a17';
    const dimColor = isDark ? 'rgba(237,232,223,0.3)' : 'rgba(28,26,23,0.3)';
    const lineColor = isDark ? 'rgba(196,160,80,0.15)' : 'rgba(163,124,39,0.15)';
    const nodeBg = isDark ? '#1a1814' : '#ffffff';
    
    // Build nodes from skills
    const skills = filterCat === 'all' ? CONFIG.skills.items : CONFIG.skills.items.filter(s => s.category === filterCat);
    
    // Center node
    const centerNode = {
        x: W / 2,
        y: H / 2,
        vx: 0, vy: 0,
        radius: 30 * scale,
        label: state.lang === 'ar' ? 'المهارات' : 'Skills',
        isCenter: true,
        color: goldColor
    };
    
    // Category nodes
    const categories = filterCat === 'all' ? CONFIG.skills.categories : CONFIG.skills.categories.filter(c => c.id === filterCat);
    const catNodes = categories.map((c, i) => {
        const angle = (Math.PI * 2 / categories.length) * i - Math.PI / 2;
        const dist = Math.min(W, H) * 0.28;
        return {
            x: W / 2 + Math.cos(angle) * dist,
            y: H / 2 + Math.sin(angle) * dist,
            vx: 0, vy: 0,
            radius: 22 * scale,
            label: c.label[state.lang],
            catId: c.id,
            isCategory: true,
            color: goldColor
        };
    });
    
    // Skill nodes
    const skillNodes = [];
    catNodes.forEach(catNode => {
        const catSkills = skills.filter(s => s.category === catNode.catId);
        catSkills.forEach((s, si) => {
            const angle = (Math.PI * 2 / Math.max(catSkills.length, 1)) * si;
            const dist = 70 * scale + Math.random() * 30 * scale;
            skillNodes.push({
                x: catNode.x + Math.cos(angle) * dist,
                y: catNode.y + Math.sin(angle) * dist,
                vx: 0, vy: 0,
                radius: 16 * scale,
                label: s.name,
                catId: s.category,
                isSkill: true,
                color: goldColor
            });
        });
    });
    
    const nodes = [centerNode, ...catNodes, ...skillNodes];
    
    // Edges
    const edges = [];
    catNodes.forEach(cn => {
        edges.push({ from: centerNode, to: cn });
    });
    skillNodes.forEach(sn => {
        const parent = catNodes.find(c => c.catId === sn.catId);
        if (parent) edges.push({ from: parent, to: sn });
    });
    
    state.graphNodes = nodes;
    state.graphEdges = edges;
    
    // Physics simulation
    function simulate() {
        // Repulsion between all nodes
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[j].x - nodes[i].x;
                const dy = nodes[j].y - nodes[i].y;
                const dist = Math.sqrt(dx * dx + dy * dy) || 1;
                const minDist = (nodes[i].radius + nodes[j].radius) * 2;
                if (dist < minDist) {
                    const force = (minDist - dist) / dist * 0.3;
                    nodes[i].vx -= dx * force;
                    nodes[i].vy -= dy * force;
                    nodes[j].vx += dx * force;
                    nodes[j].vy += dy * force;
                }
            }
        }
        
        // Attraction along edges
        edges.forEach(e => {
            const dx = e.to.x - e.from.x;
            const dy = e.to.y - e.from.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            const targetDist = e.from.isCenter ? 140 * scale : 80 * scale;
            const force = (dist - targetDist) / dist * 0.02;
            if (!e.from.isCenter) {
                e.from.vx += dx * force;
                e.from.vy += dy * force;
            }
            e.to.vx -= dx * force;
            e.to.vy -= dy * force;
        });
        
        // Gravity toward center
        nodes.forEach(n => {
            if (!n.isCenter) {
                n.vx += (W / 2 - n.x) * 0.0005;
                n.vy += (H / 2 - n.y) * 0.0005;
            }
        });
        
        // Apply velocity with damping
        nodes.forEach(n => {
            if (n === state.dragNode) return;
            n.vx *= 0.9;
            n.vy *= 0.9;
            n.x += n.vx;
            n.y += n.vy;
            // Bounds
            n.x = Math.max(n.radius, Math.min(W - n.radius, n.x));
            n.y = Math.max(n.radius, Math.min(H - n.radius, n.y));
        });
    }
    
    function draw() {
        ctx.clearRect(0, 0, W, H);
        
        // Draw edges
        edges.forEach(e => {
            ctx.beginPath();
            ctx.moveTo(e.from.x, e.from.y);
            ctx.lineTo(e.to.x, e.to.y);
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 1 * scale;
            ctx.stroke();
        });
        
        // Draw nodes
        nodes.forEach(n => {
            // Node circle
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
            ctx.fillStyle = nodeBg;
            ctx.fill();
            ctx.strokeStyle = n.isCenter ? goldColor : (n.isCategory ? goldColor : dimColor);
            ctx.lineWidth = (n.isCenter ? 2 : 1) * scale;
            ctx.stroke();
            
            // Glow for center
            if (n.isCenter) {
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.radius + 4 * scale, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(196,160,80,0.2)';
                ctx.lineWidth = 1 * scale;
                ctx.stroke();
            }
            
            // Label
            ctx.fillStyle = n.isCenter || n.isCategory ? goldColor : textColor;
            ctx.font = `${n.isCenter ? 'bold ' : ''}${(n.isCenter ? 10 : n.isCategory ? 9 : 7.5) * scale}px Cairo, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            // Truncate label if needed
            let label = n.label;
            const maxW = n.radius * 1.8;
            if (ctx.measureText(label).width > maxW) {
                while (ctx.measureText(label + '…').width > maxW && label.length > 1) {
                    label = label.slice(0, -1);
                }
                label += '…';
            }
            ctx.fillText(label, n.x, n.y);
            
            // Level indicator for skill nodes
        });
    }
    
    function loop() {
        simulate();
        draw();
        state.graphAnimId = requestAnimationFrame(loop);
    }
    
    // Cancel previous animation
    if (state.graphAnimId) cancelAnimationFrame(state.graphAnimId);
    loop();
    
    // Drag interaction
    canvas.onmousedown = canvas.ontouchstart = (e) => {
        e.preventDefault();
        const pos = getCanvasPos(e, canvas, scale);
        state.dragNode = nodes.find(n => {
            const dx = pos.x - n.x;
            const dy = pos.y - n.y;
            return Math.sqrt(dx * dx + dy * dy) < n.radius + 10 * scale;
        });
    };
    
    canvas.onmousemove = canvas.ontouchmove = (e) => {
        if (state.dragNode) {
            e.preventDefault();
            const pos = getCanvasPos(e, canvas, scale);
            state.dragNode.x = pos.x;
            state.dragNode.y = pos.y;
            state.dragNode.vx = 0;
            state.dragNode.vy = 0;
        }
    };
    
    canvas.onmouseup = canvas.ontouchend = () => {
        state.dragNode = null;
    };
}

function getCanvasPos(e, canvas, scale) {
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches ? e.touches[0] : e;
    return {
        x: (touch.clientX - rect.left) * scale,
        y: (touch.clientY - rect.top) * scale
    };
}

// ===== Skills View Toggle =====
function setupSkillsViewToggle() {
    document.querySelectorAll('.view-ctrl-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            state.skillsView = view;
            
            document.querySelectorAll('.view-ctrl-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            document.querySelectorAll('.skills-view').forEach(v => v.classList.remove('active'));
            
            if (view === 'graph') {
                document.getElementById('skills-graph-container').classList.add('active');
                initSkillsGraph();
            } else if (view === 'cards') {
                document.getElementById('skills-cards-container').classList.add('active');
            } else if (view === 'list') {
                document.getElementById('skills-list-container').classList.add('active');
            }
        });
    });
}

// ===== Journey =====
function renderJourney() {
    const container = document.getElementById('journey-timeline');
    if (!container) return;
    
    container.innerHTML = CONFIG.journey.map(j => `
        <div class="journey-card" data-aos="fade-up">
            <div class="journey-date-col">
                <span class="journey-date">${j.year}</span>
                <span class="journey-type-tag">${j.type ? j.type.toUpperCase() : 'MILESTONE'}</span>
            </div>
            <div class="journey-info">
                <h3 class="journey-title">${j.title[state.lang]}</h3>
                <p class="journey-desc">${j.desc[state.lang]}</p>
            </div>
        </div>
    `).join('');
}

// ===== Command Palette =====
function toggleCmdPalette() {
    state.isCommandPaletteOpen = !state.isCommandPaletteOpen;
    if (state.isCommandPaletteOpen) {
        els.cmdPalette.classList.add('active');
        els.cmdInput.focus();
        els.cmdInput.value = '';
        renderCmdResults('');
    } else {
        els.cmdPalette.classList.remove('active');
    }
}

function renderCmdResults(query) {
    const commands = [
        { title: {en:"Go to Home", ar:"الرئيسية"}, icon: "fa-home", action: () => { window.location.hash="#home"; toggleCmdPalette(); } },
        { title: {en:"Go to About", ar:"من أنا"}, icon: "fa-user", action: () => { window.location.hash="#about"; toggleCmdPalette(); } },
        { title: {en:"Go to Skills", ar:"المهارات"}, icon: "fa-laptop-code", action: () => { window.location.hash="#skills"; toggleCmdPalette(); } },
        { title: {en:"Go to Learning", ar:"أتعلم حالياً"}, icon: "fa-book-open", action: () => { window.location.hash="#learning"; toggleCmdPalette(); } },
        { title: {en:"Go to Journey", ar:"رحلتي"}, icon: "fa-history", action: () => { window.location.hash="#journey"; toggleCmdPalette(); } },
        { title: {en:"Go to Contact", ar:"تواصل"}, icon: "fa-envelope", action: () => { window.location.hash="#contact"; toggleCmdPalette(); } },
        { title: {en:"Toggle Theme", ar:"تغيير المظهر"}, icon: "fa-moon", action: () => { toggleTheme(); toggleCmdPalette(); } },
        { title: {en:"Change Language", ar:"تغيير اللغة"}, icon: "fa-language", action: () => { toggleLang(); toggleCmdPalette(); } }
    ];
    
    let filtered = commands;
    if (query) {
        const q = query.toLowerCase();
        filtered = commands.filter(c => c.title[state.lang].toLowerCase().includes(q) || c.title.en.toLowerCase().includes(q));
    }
    
    if (filtered.length === 0) {
        els.cmdResults.innerHTML = `<div class="cmd-no-result">${CONFIG.i18n.cmd_no_results[state.lang]}</div>`;
        return;
    }
    
    els.cmdResults.innerHTML = filtered.map((c, i) => `
        <div class="cmd-item" data-index="${i}">
            <i class="fas ${c.icon}"></i>
            <span>${c.title[state.lang]}</span>
        </div>
    `).join('');
    
    document.querySelectorAll('.cmd-item').forEach((item, idx) => {
        item.addEventListener('click', filtered[idx].action);
    });
}

// ===== Copy to Clipboard =====
async function copyToClipboard(text, element) {
    let copied = false;
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            copied = true;
        } else {
            const input = document.createElement('textarea');
            input.value = text;
            input.setAttribute('readonly', '');
            input.style.position = 'fixed';
            input.style.opacity = '0';
            document.body.appendChild(input);
            input.select();
            copied = document.execCommand('copy');
            input.remove();
        }
    } catch (error) {
        copied = false;
    }
    if (!copied) return;

    const originalText = element.innerHTML;
    element.innerHTML = `<i class="fas fa-check"></i> ${CONFIG.i18n.copied[state.lang]}`;
    element.classList.add('copied');
    setTimeout(() => {
        element.innerHTML = originalText;
        element.classList.remove('copied');
    }, 2000);
}

// ===== Event Listeners =====
function setupEventListeners() {
    els.themeBtn.addEventListener('click', toggleTheme);
    els.langBtn.addEventListener('click', toggleLang);
    els.cmdBtn.addEventListener('click', toggleCmdPalette);
    
    els.mobileMenuBtn.addEventListener('click', () => {
        els.navLinks.classList.toggle('active');
        els.mobileMenuBtn.querySelector('i').classList.toggle('fa-times');
        els.mobileMenuBtn.querySelector('i').classList.toggle('fa-bars');
    });
    
    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.addEventListener('click', () => {
            els.navLinks.classList.remove('active');
            els.mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            els.mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        });
    });
    
    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            toggleCmdPalette();
        }
        if (e.key === 'Escape') {
            if (state.isCommandPaletteOpen) toggleCmdPalette();
            document.getElementById('easter-egg').classList.remove('show');
        }
    });
    
    els.cmdInput.addEventListener('input', (e) => renderCmdResults(e.target.value));
    
    // Easter Egg
    let typedKeys = '';
    window.addEventListener('keydown', (e) => {
        if(e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        typedKeys += e.key.toLowerCase();
        if (typedKeys.includes('mis') || typedKeys.includes('konami')) {
            document.getElementById('easter-egg').classList.add('show');
            typedKeys = ''; 
        }
    });
    
    // Copy buttons (contact section)
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const target = e.currentTarget.dataset.copy;
            copyToClipboard(CONFIG.social[target] || target, e.currentTarget);
        });
    });
    
    // Resize handler for graph
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            if (state.skillsView === 'graph') {
                initSkillsGraph(state.skillsFilter);
            }
        }, 300);
    });
}

// ===== Scroll Effects =====
function setupScroll() {
    const updateScroll = () => {
        if (window.scrollY > 50) {
            els.navbar.classList.add('scrolled');
        } else {
            els.navbar.classList.remove('scrolled');
        }
        
        // Scroll progress
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById('scroll-progress').style.width = scrolled + "%";
        
        // Active Nav
        let current = '';
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });
        document.querySelectorAll('.nav-links a').forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', updateScroll);
    updateScroll();
}

// ===== Particles =====
function setupParticles() {
    if(window.particlesJS) {
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": window.innerWidth < 768 ? 20 : 40 },
                "color": { "value": state.theme === 'dark' ? "#c4a050" : "#a37c27" },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.3 },
                "size": { "value": 2 },
                "line_linked": { "enable": true, "distance": 150, "color": state.theme === 'dark' ? "#8e7437" : "#a37c27", "opacity": 0.15, "width": 1 },
                "move": { "enable": true, "speed": 0.6 }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": false } },
                "modes": { "grab": { "distance": 140, "line_linked": { "opacity": 0.5 } } }
            },
            "retina_detect": true
        });
    }
}

// ===== Init AOS =====
if (window.AOS) AOS.init({ duration: 800, once: true, offset: 50 });

// ===== Run =====
window.addEventListener('DOMContentLoaded', init);
