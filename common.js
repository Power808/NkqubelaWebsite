/**
 * NKQUBELA TECHNOLOGIES - Common JavaScript
 * A modular, framework-free approach to UI components.
 */

// --- Tailwind Configuration ---
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            maxWidth: { '1200': '75rem' },
            height: { '109': '6.8125rem', '397': '24.8125rem', '687': '42.9375rem', '650': '40.625rem' },
            width: { '109': '6.8125rem', '397': '24.8125rem', '526': '32.875rem', '770': '48.125rem', '687': '42.9375rem' },
            gap: { '30': '1.875rem', '14': '0.875rem', '13': '3.125rem' },
            boxShadow: {
                'hero-box': '0px 10px 20px 0px #00000026',
                'round-box': '0px 6px 10px 0px #00000026',
                'darkmd': 'rgba(145, 158, 171, 0.2) 0px 0px 2px 0px, rgba(145, 158, 171, 0.12) 0px 12px 24px -4px',
            },
            borderRadius: { '14': '0.875rem', '22': '1.375rem', '166': '10.375rem', '182': '11.375rem', '214': '13.375rem' },
            colors: {
                primary: '#2F73F2',
                secondary: '#102C46',
                SereneSky: '#8FACC6',
                ElectricAqua: '#46C4FF',
                RegalBlue: '#13439B',
                LightYellow: '#FFE15A',
                IcyBreeze: '#EFFBFF',
                PaleCyan: '#CFF4FF',
                Aquamarine: '#7DF9C2',
                MidnightNavyText: '#102D47',
                SlateBlueText: '#547593',
                PaleSkyBlu: '#E0F7FF',
                MistyTealText: '#6F9DAC',
                OliveDrab: '#73713C',
                CadetBlue: '#879AAC',
                Dandelion: '#F2EC1D',
                SkyBlueMist: '#C0D5FB',
                LightSkyBlue: '#B2D5EA',
                Salem: '#1C7C52',
                YellowRating: '#FAB446',
                PaleCerulean: '#A3BBD1',
                PeriwinkleBorder: '#C0D5FB',
                LightBlueBorder: '#4F8BFB',
                OceanDepthsDarkBorder: '#224767',
                PowderBlueBorder: '#E1F1F6',
                darkLineColor: '#24497c',
                darkmode: '#011120',
                darklight: '#0d1a2c',
                darktext: '#7F8487',
                dark_border: '#224767',
                dark_input: '#1B2430',
            },
            fontSize: {
                '53': ['3.3125rem', { lineHeight: '3.875rem' }],
                '40': ['2.5rem', { lineHeight: '3.4375rem' }],
                '36': ['2.25rem', { lineHeight: '2.625rem' }],
                '28': ['1.75rem', { lineHeight: '2.25rem' }],
                '24': ['1.5rem', { lineHeight: '2rem' }],
                '22': ['1.375rem', { lineHeight: '2rem' }],
                '20': ['1.25rem', { lineHeight: '2.125rem' }],
                '17': ['1.0625rem', { lineHeight: '1.4875rem' }],
            },
        },
    },
};

// --- Core Application Logic ---
const App = {
    init() {
        this.loadHeaderFooter();
        this.initAOS();
        this.initTheme();
        this.initStickyHeader();
        this.initMobileMenu();
        this.initModals();
        this.initScrollToTop();
        this.initDropdowns();
    },

    initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true,
                offset: 50,
            });
        }
    },

    loadHeaderFooter() {
        const headerPlaceholder = document.getElementById('header-placeholder');
        const footerPlaceholder = document.getElementById('footer-placeholder');

        if (headerPlaceholder) headerPlaceholder.innerHTML = this.getHeaderHTML();
        if (footerPlaceholder) footerPlaceholder.innerHTML = this.getFooterHTML();
    },

    getHeaderHTML() {
        return `
        <header id="header" class="fixed h-24 top-0 py-1 z-50 w-full bg-transparent transition-all duration-300">
            <div class="container">
                <div class="flex items-center justify-between py-6">
                    <a href="index.html" class="flex items-center flex-shrink-0">
                        <img src="./public/images/logo/Nkqubela-Technologies-Logo.png" alt="Nkqubela Logo" class="h-16 w-auto dark:brightness-200 contrast-125 transition-all">
                    </a>
                    <ul class="hidden xl:flex flex-grow items-center justify-center space-x-6">
                        <li><a href="index.html" class="nav-link">Home</a></li>
                        <li><a href="about.html" class="nav-link">About Us</a></li>
                        <li><a href="services.html" class="nav-link">Services</a></li>
                        <li><a href="csi.html" class="nav-link">CSI Programmes</a></li>
                        <li><a href="team.html" class="nav-link">Meet The Team</a></li>
                        <li><a href="careers.html" class="nav-link">Careers</a></li>
                        <li><a href="contact.html" class="nav-link">Contact</a></li>
                    </ul>
                    <div class="flex items-center space-x-2 lg:space-x-4 flex-shrink-0">
                        <button id="themeToggle" aria-label="Toggle theme" class="custom-theme-toggle">
                            <span class="toggle-track">
                                <span class="toggle-thumb">
                                    <span class="toggle-dot"></span>
                                </span>
                            </span>
                        </button>
                        <a href="https://www.linkedin.com/company/nkqubela-technologies" target="_blank" class="text-MidnightNavyText dark:text-white hover:text-primary transition-colors">
                            <span class="iconify text-2xl" data-icon="fe:linkedin"></span>
                        </a>
                        <button id="mobileMenuToggle" class="mobile-toggle xl:hidden" aria-label="Toggle mobile menu">
                            <span class="hamburger-line"></span>
                            <span class="hamburger-line mt-1.5"></span>
                            <span class="hamburger-line mt-1.5"></span>
                        </button>
                    </div>
                </div>
            </div>
        </header>

        <div id="mobileMenuOverlay" class="fixed top-0 left-0 w-full h-full bg-black/50 z-40 hidden backdrop-blur-sm transition-all duration-300"></div>
        <div id="mobileMenu" class="mobile-menu closed xl:hidden fixed top-0 right-0 h-full w-full bg-white dark:bg-darkmode shadow-2xl max-w-xs z-50 transition-transform duration-300">
            <div class="flex items-center justify-between p-6 border-b dark:border-dark_border">
                <img src="./public/images/logo/Nkqubela-Technologies-Logo.png" alt="Nkqubela Logo" class="h-12 w-auto">
                <button id="closeMobileMenu" class="p-2 hover:bg-gray-100 dark:hover:bg-dark_input rounded-full transition-colors">
                    <span class="iconify text-2xl dark:text-white" data-icon="ic:round-close"></span>
                </button>
            </div>
            <nav class="flex flex-col p-6 space-y-2">
                <a href="index.html" class="mobile-nav-link">Home</a>
                <a href="about.html" class="mobile-nav-link">About Us</a>
                <a href="services.html" class="mobile-nav-link">Our Services</a>
                <a href="csi.html" class="mobile-nav-link">CSI Programmes</a>
                <a href="team.html" class="mobile-nav-link">Meet The Team</a>
                <a href="careers.html" class="mobile-nav-link">Careers</a>
                <a href="contact.html" class="mobile-nav-link">Contact</a>
            </nav>
        </div>

        <div id="signInModal" class="modal hidden">
            <div class="modal-content">
                <button onclick="App.closeSignIn()" class="modal-close"><span class="iconify" data-icon="ic:round-close"></span></button>
                <h2 class="text-3xl font-bold mb-8 dark:text-white">Welcome Back</h2>
                <form class="space-y-4">
                    <input type="email" placeholder="Email Address" class="form-input">
                    <input type="password" placeholder="Password" class="form-input">
                    <button type="submit" class="w-full btn !py-4 shadow-lg shadow-primary/30">Sign In Now</button>
                </form>
                <p class="mt-6 dark:text-darktext text-sm">New here? <a href="#" onclick="App.switchToSignUp(event)" class="text-primary font-bold hover:underline">Create an account</a></p>
            </div>
        </div>

        <div id="signUpModal" class="modal hidden">
            <div class="modal-content">
                <button onclick="App.closeSignUp()" class="modal-close"><span class="iconify" data-icon="ic:round-close"></span></button>
                <h2 class="text-3xl font-bold mb-8 dark:text-white">Join the Community</h2>
                <form class="space-y-4">
                    <input type="text" placeholder="Full Name" class="form-input">
                    <input type="email" placeholder="Email Address" class="form-input">
                    <input type="password" placeholder="Password" class="form-input">
                    <button type="submit" class="w-full btn !py-4 shadow-lg shadow-primary/30">Get Started</button>
                </form>
                <p class="mt-6 dark:text-darktext text-sm">Already have an account? <a href="#" onclick="App.switchToSignIn(event)" class="text-primary font-bold hover:underline">Sign In</a></p>
            </div>
        </div>
        `;
    },

    getFooterHTML() {
        return `
        <footer class="bg-secondary dark:bg-darklight py-20">
            <div class="container overflow-hidden">
                <div class="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-12" data-aos="fade-up">
                    <div class="space-y-6">
                        <a href="index.html">
                            <img src="./public/images/logo/Nkqubela-Technologies-Logo.png" alt="Nkqubela Logo" class="h-16 w-auto brightness-200 contrast-125 transition-all">
                        </a>
                        <p class="text-white dark:text-darktext leading-relaxed">
                            Simplifying Complexity. Where Technology Meets Tomorrow. Delivering innovative ICT solutions across South Africa.
                        </p>
                        <div class="flex space-x-4">
                            <a href="https://www.linkedin.com/company/nkqubela-technologies" target="_blank" class="social-icon"><span class="iconify" data-icon="fe:linkedin"></span></a>
                            <a href="#" class="social-icon"><span class="iconify" data-icon="fe:facebook"></span></a>
                            <a href="#" class="social-icon"><span class="iconify" data-icon="fe:twitter"></span></a>
                        </div>
                    </div>
                    <div>
                        <h3 class="text-white font-bold text-xl mb-8">Quick Links</h3>
                        <ul class="space-y-4">
                            <li><a href="index.html" class="footer-link">Home</a></li>
                            <li><a href="about.html" class="footer-link">About Us</a></li>
                            <li><a href="services.html" class="footer-link">Our Offerings</a></li>
                            <li><a href="team.html" class="footer-link">Meet The Team</a></li>
                            <li><a href="csi.html" class="footer-link">CSI Programmes</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="text-white font-bold text-xl mb-8">Contact Us</h3>
                        <ul class="space-y-4 text-white dark:text-darktext">
                            <li class="flex items-start gap-3">
                                <span class="iconify text-primary text-xl mt-1" data-icon="ic:round-location-on"></span>
                                <span>Office 1, Palm Square Business Park, Beacon Bay, East London, 5205</span>
                            </li>
                            <li class="flex items-center gap-3">
                                <span class="iconify text-primary text-xl" data-icon="ic:round-phone"></span>
                                <span>+27 43 050 0821</span>
                            </li>
                            <li class="flex items-center gap-3">
                                <span class="iconify text-primary text-xl" data-icon="ic:round-email"></span>
                                <span>Info@nkqubela.co.za</span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="text-white font-bold text-xl mb-8">Search</h3>
                        <p class="text-white dark:text-darktext mb-6">Looking for something specific?</p>
                        <form class="flex" onsubmit="event.preventDefault()">
                            <input type="text" placeholder="Search..." class="bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 w-full text-white focus:outline-none focus:border-primary">
                            <button class="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-r-lg transition-colors">
                                <span class="iconify" data-icon="ic:round-search"></span>
                            </button>
                        </form>
                    </div>
                </div>
                <div class="border-t border-white/5 mt-20 pt-10 text-center">
                    <p class="text-white dark:text-darktext text-sm">&copy; 2024 Nkqubela Technologies. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
        `;
    },

    initTheme() {
        const themeToggle = document.getElementById('themeToggle');
        const html = document.documentElement;
        const currentTheme = localStorage.getItem('theme') || 'light';

        if (currentTheme === 'dark') html.classList.add('dark');

        if (themeToggle) {
            themeToggle.onclick = () => {
                html.classList.toggle('dark');
                const theme = html.classList.contains('dark') ? 'dark' : 'light';
                localStorage.setItem('theme', theme);
            };
        }
    },

    initStickyHeader() {
        const header = document.getElementById('header');
        if (!header) return;

        window.onscroll = () => {
            if (window.scrollY >= 50) {
                header.classList.add('header-sticky');
            } else {
                header.classList.remove('header-sticky');
            }

            const scrollToTopBtn = document.getElementById('scrollToTop');
            if (scrollToTopBtn) {
                if (window.scrollY > 300) {
                    scrollToTopBtn.classList.remove('hidden');
                } else {
                    scrollToTopBtn.classList.add('hidden');
                }
            }
        };
    },

    initMobileMenu() {
        const toggle = document.getElementById('mobileMenuToggle');
        const menu = document.getElementById('mobileMenu');
        const close = document.getElementById('closeMobileMenu');
        const overlay = document.getElementById('mobileMenuOverlay');

        if (!toggle || !menu) return;

        const openMenu = () => {
            menu.classList.replace('closed', 'open');
            toggle.classList.add('active');
            overlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        };

        const closeMenu = () => {
            menu.classList.replace('open', 'closed');
            toggle.classList.remove('active');
            overlay.classList.add('hidden');
            document.body.style.overflow = '';
        };

        toggle.onclick = openMenu;
        close.onclick = closeMenu;
        overlay.onclick = closeMenu;
    },

    initModals() {
        const modals = ['signInModal', 'signUpModal'];
        modals.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.onclick = (e) => {
                    if (e.target === el) this[id === 'signInModal' ? 'closeSignIn' : 'closeSignUp']();
                };
            }
        });
    },

    openSignIn(e) {
        if (e) e.preventDefault();
        document.getElementById('signInModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    },

    closeSignIn() {
        document.getElementById('signInModal').classList.add('hidden');
        document.body.style.overflow = '';
    },

    openSignUp(e) {
        if (e) e.preventDefault();
        document.getElementById('signUpModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    },

    closeSignUp() {
        document.getElementById('signUpModal').classList.add('hidden');
        document.body.style.overflow = '';
    },

    switchToSignUp(e) {
        this.closeSignIn();
        this.openSignUp(e);
    },

    switchToSignIn(e) {
        this.closeSignUp();
        this.openSignIn(e);
    },

    initScrollToTop() {
        const btn = document.getElementById('scrollToTop');
        if (btn) btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    initDropdowns() {
        // Dropdown logic is primarily CSS-driven based on current HTML structure,
        // but we can add touch support here if needed.
    }
};

// Initialize App on DOM load
document.addEventListener('DOMContentLoaded', () => App.init());
