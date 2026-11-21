const CONFIG = {
    profile: {
        name: { en: "Mursal Al-Mansouri", ar: "مرسل محمد المنصوري" },
        role: { en: "Management Information Systems (MIS)", ar: "نظم المعلومات الإدارية (MIS)" },
        typedRoles: {
            en: ["MIS Student", "Web Developer", "Digital Solutions Builder", "Tech Enthusiast"],
            ar: ["طالب نظم معلومات إدارية", "مطور ويب", "مبتكر حلول رقمية", "شغوف بالتقنية"]
        },
        description: {
            en: "Bridging the gap between Business and Technology. I strive to develop my skills in IT and Information Systems, building digital solutions that combine technology with business needs.",
            ar: "أسعى إلى تطوير مهاراتي في التقنية ونظم المعلومات، وبناء حلول رقمية تجمع بين التقنية واحتياجات الأعمال."
        },
        avatar: "profile.jpg"
    },
    social: {
        email: "mursalalmansouri21@gmail.com",
        whatsapp: "967739841101",
        linkedin: "https://www.linkedin.com/in/mursal-al-mansouri-21438a431/",
        github: "https://github.com/mursal-mansouri"
    },
    stats: [
        { id: "age", value: "20", label: { en: "Years Old", ar: "سنة" }, plus: false },
        { id: "location", value: "📍", label: { en: "Sanaa, Yemen", ar: "صنعاء، اليمن" }, plus: false },
        { id: "projects", value: "+5", label: { en: "Projects", ar: "مشاريع" }, plus: false }
    ],
    about: {
        en: "MIS student interested in modern technology and digital solutions, striving to develop skills in combining technical aspects with an understanding of business and user needs.",
        ar: "طالب في تخصص نظم المعلومات الإدارية (MIS)، مهتم بالتقنية والحلول الرقمية الحديثة، وأسعى إلى تطوير مهاراتي في الجمع بين الجانب التقني وفهم احتياجات الأعمال والمستخدمين."
    },
    skills: {
        categories: [
            { id: "mis", label: { en: "Systems & Analysis", ar: "نظم وتحليل" } },
            { id: "tech", label: { en: "Development & Design", ar: "تطوير وتصميم" } },
            { id: "business", label: { en: "Business Management", ar: "إدارة الأعمال" } },
            { id: "soft", label: { en: "Professional Skills", ar: "مهارات مهنية" } }
        ],
        items: [
            { name: "Web Development", category: "tech" },
            { name: "Systems Analysis", category: "mis" },
            { name: "Business Strategy", category: "business" },
            { name: "Problem Solving", category: "soft" },
            { name: "Databases", category: "tech" },
            { name: "Project Management", category: "business" }
        ]
    },
    currentlyLearning: [
        {
            icon: "fa-laptop-code",
            title: { en: "Web Development", ar: "تطوير الويب" },
            description: { en: "Building responsive interfaces and practical web experiences.", ar: "بناء واجهات متجاوبة وتجارب ويب عملية." }
        },
        {
            icon: "fa-diagram-project",
            title: { en: "Systems Analysis", ar: "تحليل النظم" },
            description: { en: "Understanding requirements, users, and business processes.", ar: "فهم المتطلبات والمستخدمين وإجراءات الأعمال." }
        },
        {
            icon: "fa-database",
            title: { en: "Databases", ar: "قواعد البيانات" },
            description: { en: "Learning how to organize data for information systems.", ar: "التعرف على تنظيم البيانات لخدمة نظم المعلومات." }
        },
        {
            icon: "fa-briefcase",
            title: { en: "Digital Business", ar: "الأعمال الرقمية" },
            description: { en: "Exploring how technology supports business needs.", ar: "استكشاف دور التقنية في دعم احتياجات الأعمال." }
        }
    ],
    projects: [],
    journey: [
        {
            year: "2026 - Present",
            title: { en: "University Student (MIS)", ar: "طالب جامعي (نظم معلومات إدارية)" },
            desc: { en: "Deepening knowledge in bridging business and IT.", ar: "تعميق المعرفة في الربط بين الأعمال وتقنية المعلومات." },
            type: "education" // education, work, course
        },
        {
            year: "2024 - 2025",
            title: { en: "Web Development Learning", ar: "تعلم تطوير الويب" },
            desc: { en: "Mastering frontend and backend technologies.", ar: "إتقان تقنيات الواجهات الأمامية والخلفية." },
            type: "course"
        }
    ],
    i18n: {
        nav_home: { en: "Home", ar: "الرئيسية" },
        nav_about: { en: "About", ar: "عني" },
        nav_skills: { en: "Skills", ar: "المهارات" },
        nav_learning: { en: "Learning", ar: "أتعلم حالياً" },
        nav_contact: { en: "Contact", ar: "تواصل" },
        btn_explore: { en: "Explore My Skills", ar: "استكشف مهاراتي" },
        btn_contact: { en: "Contact Me", ar: "تواصل معي" },
        title_about: { en: "About Me", ar: "من أنا؟" },
        hero_terminal: { en: "Digital solutions connecting business and technology", ar: "حلول رقمية تربط الأعمال بالتقنية" },
        stat_year_value: { en: "First year", ar: "السنة الأولى" },
        stat_learning: { en: "On the MIS and development path", ar: "في مسار نظم المعلومات والتطوير" },
        stat_projects: { en: "Practical web and business systems projects", ar: "مشاريع ويب ونظم أعمال" },
        stat_mis: { en: "A major combining business and technology", ar: "تخصص يجمع بين الأعمال والتقنية" },
        title_skills: { en: "My Skills", ar: "مهاراتي" },
        title_learning: { en: "Currently Learning", ar: "أتعلم حالياً" },
        learning_subtext: { en: "Topics I am currently exploring and developing.", ar: "موضوعات أركز على تعلمها وتطويرها في هذه الفترة." },
        title_projects: { en: "My Projects", ar: "مشاريعي التطبيقية" },
        projects_subtext: { en: "Practical projects connecting web development and business systems.", ar: "مشاريع تطبيقية تجمع بين تطوير الويب ونظم الأعمال." },
        project_unavailable: { en: "Coming soon", ar: "قريباً" },
        title_journey: { en: "My Journey", ar: "رحلتي" },
        title_contact: { en: "Get In Touch", ar: "لنتواصل" },
        filter_all: { en: "All", ar: "الكل" },
        placeholder_search: { en: "Search projects...", ar: "ابحث في المشاريع..." },
        footer_rights: { en: "All rights reserved", ar: "جميع الحقوق محفوظة" },
        form_name: { en: "Your Name", ar: "الاسم" },
        form_email: { en: "Your Email", ar: "البريد الإلكتروني" },
        form_msg: { en: "Message", ar: "الرسالة" },
        form_send: { en: "Send Message", ar: "إرسال الرسالة" },
        cmd_placeholder: { en: "Search or jump to... (ESC to close)", ar: "ابحث أو انتقل إلى... (ESC للإغلاق)" },
        cmd_no_results: { en: "No results found.", ar: "لم يتم العثور على نتائج." },
        copied: { en: "Copied!", ar: "تم النسخ!" },
        hud_system_online: { en: "SYSTEM ONLINE", ar: "النظام متصل" },
        hud_location: { en: "Sanaa, Yemen", ar: "صنعاء، اليمن" },
        hud_uptime: { en: "STATUS: ACTIVE", ar: "الحالة: نشط" },
        hl_acad_tag: { en: "ACADEMICS", ar: "المستوى الأكاديمي" },
        hl_acad_val: { en: "MIS Bachelor Student", ar: "طالب نظم معلومات إدارية" },
        hl_focus_tag: { en: "FOCUS AREA", ar: "مجال التركيز" },
        hl_focus_val: { en: "Web & Digital Solutions", ar: "تطوير الويب والحلول الرقمية" },
        hl_project_tag: { en: "CORE STRENGTH", ar: "الجانب التطبيقي" },
        hl_project_val: { en: "E-Commerce & Systems Analysis", ar: "التجارة الإلكترونية وتحليل النظم" },
        live_status_tag: { en: "LIVE STATUS", ar: "الحالة الحالية" },
        live_status_sub: { en: "UPDATED JUST NOW", ar: "محدث الآن" },
        live_status_text: { 
            en: "Focusing on combining information systems, modern web development, and digital business solutions.",
            ar: "أركز حاليًا على الجمع بين نظم المعلومات الإدارية، تطوير الويب الحديث، والحلول الرقمية للأعمال."
        },
        skills_subtext: { en: "Explore core competencies grouped by domain", ar: "استكشف مهاراتي التقنية والإدارية مقسمة حسب التخصص" },
        view_graph: { en: "Graph", ar: "مخطط" },
        view_cards: { en: "Cards", ar: "بطاقات" },
        view_list: { en: "List", ar: "قائمة" },
        open_project: { en: "Open project details", ar: "عرض تفاصيل المشروع" },
        project_demo: { en: "Live demo", ar: "عرض مباشر" },
        project_code: { en: "Source code", ar: "الشيفرة" },
        contact_email: { en: "Email", ar: "البريد الإلكتروني" },
        contact_whatsapp: { en: "WhatsApp", ar: "واتساب" },
        contact_email_cta: { en: "Send an email", ar: "إرسال بريد إلكتروني" },
        contact_whatsapp_cta: { en: "Contact via WhatsApp", ar: "تواصل عبر واتساب" },
        contact_linkedin_cta: { en: "Visit profile", ar: "زيارة الملف الشخصي" },
        contact_github_cta: { en: "View projects", ar: "عرض المشاريع" },
        copy: { en: "Copy", ar: "نسخ" },
        journey_subtext: { en: "Academic growth and technical milestones timeline", ar: "المحطات الرئيسية في مسيرتي الأكاديمية والتقنية" },
        contact_subtext: { en: "Open for opportunities, projects, and collaborations", ar: "جاهز للتواصل ومناقشة المشاريع والفرص المهنية" },
        about_badge: { en: "PERSONAL PROFILE", ar: "نبذة تعريفية" },
        about_hl_1: { en: "Bridging the gap between technology & business strategy", ar: "الربط بين التقنية واستراتيجيات الأعمال" },
        about_hl_2: { en: "Designing responsive, intuitive & modern web interfaces", ar: "تصميم واجهات وتجارب استخدام متجاوبة وعصرية" },
        social_networks: { en: "Professional Networks", ar: "شبكات التواصل المهني" }
    }
};
