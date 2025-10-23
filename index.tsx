import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

const content = {
    home: {
        title: "Strona Główna",
        heroTitle: "Witaj na Nowej Stronie",
        heroSubtitle: "Odkryj Info, Linki, Teksty i Wideo w nowoczesnym wydaniu.",
        cta: "Zaczynajmy!"
    },
    info: {
        title: "INFO",
        bgImage: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        image: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        content: `
            <p><strong>Witaj na stronie informacyjnej.</strong> To miejsce, w którym dzielimy się kluczowymi wiadomościami i aktualnościami. Nasz projekt ma na celu dostarczanie wartościowych treści w przystępnej i nowoczesnej formie.</p>
            <p>Regularnie aktualizujemy tę sekcję, aby zapewnić Ci dostęp do najświeższych danych. Dziękujemy za Twoje zainteresowanie i zapraszamy do regularnych odwiedzin.</p>
        `
    },
    links: {
        title: "LINKI",
        intro: "Zebraliśmy tutaj listę przydatnych linków, które mogą Cię zainteresować. Kliknij, aby dowiedzieć się więcej.",
        list: [
            { title: "React", url: "https://react.dev", description: "Oficjalna dokumentacja biblioteki React. Niezbędne źródło wiedzy dla każdego dewelopera." },
            { title: "Unsplash", url: "https://unsplash.com", description: "Darmowe zdjęcia wysokiej jakości, idealne do Twoich projektów." },
            { title: "Google Fonts", url: "https://fonts.google.com", description: "Ogromna biblioteka darmowych krojów pisma do wykorzystania w sieci." },
            { title: "Awwwards", url: "https://www.awwwards.com/", description: "Inspiracje i trendy w projektowaniu stron internetowych z całego świata." }
        ]
    },
    texts: {
        title: "TEXTS",
        bgImage: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        content: `
            <h3>Głębsze Spojrzenie na Nowoczesny Web Design</h3>
            <p>Tworzenie nowoczesnych stron internetowych to proces, który łączy w sobie zarówno sztukę, jak i technologię. Nie chodzi już tylko o estetykę, ale przede wszystkim o doświadczenie użytkownika (UX). Płynne animacje, intuicyjna nawigacja i responsywność na każdym urządzeniu to dziś absolutny standard.</p>
            <p>Ważnym elementem jest również wydajność. Strony muszą ładować się błyskawicznie, aby nie zniechęcić niecierpliwych użytkowników. Techniki takie jak lazy loading obrazów czy optymalizacja kodu JavaScript odgrywają tu kluczową rolę. W tym projekcie staraliśmy się zaimplementować te najlepsze praktyki, aby strona była nie tylko piękna, ale i szybka.</p>
        `
    },
    video: {
        title: "VIDEO",
        intro: "Wizualna prezentacja potrafi wyrazić więcej niż tysiąc słów. Zobacz nasze wideo wprowadzające.",
        videoSrc: "https://www.youtube.com/embed/Cn-a0I22b5I" 
    },
    footer: {
        email: "kontakt@example.com",
        phone: "+48 123 456 789"
    }
};

// FIX: Added `className` to props to allow passing custom classes to the component's wrapper element, fixing type errors.
const AnimateOnScroll = ({ children, animationClass = 'fade-in-up', threshold = 0.1, delay = 0, className = '' }) => {
    const ref = useRef(null);
    useEffect(() => {
        if (!ref.current) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                       if(ref.current) ref.current.classList.add('is-visible');
                    }, delay);
                    observer.unobserve(entry.target);
                }
            },
            { threshold }
        );

        observer.observe(ref.current);

        return () => {
           if(ref.current) observer.unobserve(ref.current);
        };
    }, [threshold, delay]);

    return <div ref={ref} className={`scroll-animation ${animationClass} ${className}`}>{children}</div>;
};

const Header = ({ activePage, onNavigate }) => {
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { hash: '#home', label: 'Home' },
        { hash: '#info', label: 'INFO' },
        { hash: '#links', label: 'LINKI' },
        { hash: '#texts', label: 'TEXTS' },
        { hash: '#video', label: 'VIDEO' }
    ];

    const handleNavClick = (hash) => {
        onNavigate(hash);
        setIsMenuOpen(false);
    };

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
            <div className="container">
                <a href="#home" className="logo" onClick={() => handleNavClick('#home')}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.45L19.5 8.22V15.78L12 19.55L4.5 15.78V8.22L12 4.45Z" fill="var(--primary-color)"/>
                        <path d="M12 13L16 11V14L12 16L8 14V11L12 13Z" fill="var(--secondary-color)"/>
                    </svg>
                    SITE_LOGO
                </a>
                <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <nav className="nav">
                    <ul>
                        {navLinks.map(link => (
                            <li key={link.hash}>
                                <a
                                    href={link.hash}
                                    className={activePage === link.hash ? 'active' : ''}
                                    onClick={() => handleNavClick(link.hash)}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

const Footer = () => (
    <footer className="footer">
        <div className="container">
            <p>&copy; {new Date().getFullYear()} Wszelkie prawa zastrzeżone.</p>
            <p>Kontakt: <a href={`mailto:${content.footer.email}`}>{content.footer.email}</a> | <a href={`tel:${content.footer.phone.replace(/\s/g, '')}`}>{content.footer.phone}</a></p>
        </div>
    </footer>
);

const Page = ({ children, id, title, bgImage = null, className = '' }: { children: any; id: any; title: any; bgImage?: string | null; className?: string; }) => (
    <section 
        id={id} 
        className={`page ${className} ${bgImage ? 'page-with-bg' : ''}`}
        style={bgImage ? { backgroundImage: `url(${bgImage})` } : {}}
    >
        {bgImage && <div className="bg-overlay"></div>}
        <div className="section-divider-top"></div>
        <div className="container">
            <AnimateOnScroll>
                <h2 className="page-title">{title}</h2>
            </AnimateOnScroll>
            {children}
        </div>
        <div className="section-divider-bottom"></div>
    </section>
);

const HomePage = () => {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (videoRef.current) {
                const scrollY = window.scrollY;
                videoRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div id="home">
            <div className="hero">
                <div className="hero-video-wrapper">
                    <video ref={videoRef} autoPlay loop muted playsInline className="hero-video">
                        <source src="https://assets.mixkit.co/videos/preview/mixkit-krakow-poland-city-view-from-a-height-42171-large.mp4" type="video/mp4" />
                    </video>
                </div>
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <AnimateOnScroll animationClass="text-focus-in">
                        <h1 className="hero-title">{content.home.heroTitle}</h1>
                    </AnimateOnScroll>
                     <AnimateOnScroll animationClass="text-focus-in" delay={300}>
                        <p className="hero-subtitle">{content.home.heroSubtitle}</p>
                    </AnimateOnScroll>
                     <AnimateOnScroll animationClass="fade-in-up" delay={600}>
                        <a href="#info" className="cta-button">{content.home.cta}</a>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
};

const InfoPage = () => (
    <Page id="info" title={content.info.title} bgImage={content.info.bgImage}>
        <div className="dual-column-layout">
            <AnimateOnScroll animationClass="slide-in-left" className="column-image">
                <img src={content.info.image} alt="Biurko z laptopem" />
            </AnimateOnScroll>
            <AnimateOnScroll animationClass="slide-in-right" className="column-text">
                <div className="content-container" dangerouslySetInnerHTML={{ __html: content.info.content }}></div>
            </AnimateOnScroll>
        </div>
    </Page>
);

const LinksPage = () => (
    <Page id="links" title={content.links.title}>
        <AnimateOnScroll>
            <p className="intro-text">{content.links.intro}</p>
        </AnimateOnScroll>
        <div className="links-grid">
            {content.links.list.map((link, index) => (
                <AnimateOnScroll key={link.title} delay={index * 150}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="link-card">
                        <div className="link-card-content">
                            <h3 className="link-title">{link.title}</h3>
                            <p className="link-desc">{link.description}</p>
                            <span className="link-action">Odwiedź stronę <span>&rarr;</span></span>
                        </div>
                    </a>
                </AnimateOnScroll>
            ))}
        </div>
    </Page>
);

const TextsPage = () => (
     <Page id="texts" title={content.texts.title} bgImage={content.texts.bgImage}>
        <div className="dual-column-layout reverse">
            <AnimateOnScroll animationClass="slide-in-right" className="column-image">
                <img src={content.texts.image} alt="Spotkanie zespołu" />
            </AnimateOnScroll>
            <AnimateOnScroll animationClass="slide-in-left" className="column-text">
                <div className="content-container" dangerouslySetInnerHTML={{ __html: content.texts.content }}></div>
            </AnimateOnScroll>
        </div>
    </Page>
);

const VideoPage = () => (
    <Page id="video" title={content.video.title} className="video-page-bg">
         <AnimateOnScroll>
            <p className="intro-text">{content.video.intro}</p>
        </AnimateOnScroll>
        <AnimateOnScroll delay={200}>
            <div className="video-wrapper">
                <iframe
                    src={content.video.videoSrc}
                    title="Prezentacja Wideo"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        </AnimateOnScroll>
    </Page>
);


const App = () => {
    const [currentPage, setCurrentPage] = useState(window.location.hash || '#home');
    const mainContentRef = useRef(null);

    useEffect(() => {
        const handleHashChange = () => {
            const newPage = window.location.hash || '#home';
            if (mainContentRef.current) {
                mainContentRef.current.classList.add('fade-out');
                setTimeout(() => {
                    setCurrentPage(newPage);
                    window.scrollTo(0, 0);
                    mainContentRef.current.classList.remove('fade-out');
                }, 300);
            } else {
                 setCurrentPage(newPage);
            }
        };

        window.addEventListener('hashchange', handleHashChange);
        
        const initialPage = window.location.hash || '#home';
        if (initialPage !== currentPage) {
           setCurrentPage(initialPage);
        }

        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);
    
    const handleNavigate = (hash) => {
        if (window.location.hash === hash && hash !== '#home') {
            if (mainContentRef.current) {
                mainContentRef.current.classList.add('fade-out');
                setTimeout(() => {
                    window.scrollTo(0, 0);
                    mainContentRef.current.classList.remove('fade-out');
                }, 300);
            }
        } else {
            window.location.hash = hash;
        }
    };

    const renderPage = () => {
        switch (currentPage) {
            case '#info': return <InfoPage />;
            case '#links': return <LinksPage />;
            case '#texts': return <TextsPage />;
            case '#video': return <VideoPage />;
            case '#home':
            default:
                return <HomePage />;
        }
    };

    return (
        <>
            <style>{`
                :root {
                    --primary-color: #0a2342;
                    --secondary-color: #2ca58d;
                    --accent-color: #f7b32b;
                    --light-color: #f4f4f4;
                    --dark-color: #333;
                    --white-color: #ffffff;
                    --font-primary: 'Montserrat', sans-serif;
                    --font-secondary: 'Poppins', sans-serif;
                    --header-height: 80px;
                }

                *, *::before, *::after {
                    box-sizing: border-box;
                    margin: 0;
                    padding: 0;
                }

                html {
                    scroll-behavior: smooth;
                }

                body {
                    font-family: var(--font-primary);
                    line-height: 1.6;
                    color: var(--dark-color);
                    background: var(--white-color);
                }
                
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 2rem;
                    position: relative;
                    z-index: 2;
                }
                
                /* Header */
                .header {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    z-index: 1000;
                    transition: all 0.3s ease-in-out;
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(10px);
                    -webkit-backdrop-filter: blur(10px);
                    border-bottom: 1px solid transparent;
                }

                .header.scrolled {
                    background: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                    --header-height: 70px;
                }

                .header .container {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    height: var(--header-height);
                    transition: height 0.3s ease-in-out;
                }

                .logo {
                    font-family: var(--font-secondary);
                    font-weight: 700;
                    font-size: 1.5rem;
                    color: var(--primary-color);
                    text-decoration: none;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                
                .nav ul {
                    display: flex;
                    list-style: none;
                }

                .nav a {
                    color: var(--primary-color);
                    text-decoration: none;
                    padding: 1rem;
                    font-weight: 500;
                    position: relative;
                    transition: color 0.3s;
                }

                .nav a::after {
                    content: '';
                    position: absolute;
                    bottom: 0.5rem;
                    left: 1rem;
                    right: 1rem;
                    height: 2px;
                    background-color: var(--secondary-color);
                    transform: scaleX(0);
                    transform-origin: center;
                    transition: transform 0.3s ease-in-out;
                }

                .nav a:hover, .nav a.active {
                    color: var(--secondary-color);
                }
                .nav a.active::after {
                    transform: scaleX(1);
                }

                .menu-toggle { display: none; }
                
                /* Main content & Pages */
                main {
                    padding-top: var(--header-height);
                    transition: opacity 0.3s ease-in-out;
                }

                main.fade-out {
                    opacity: 0;
                    transform: scale(0.98);
                }
                
                .page {
                    padding: 6rem 0;
                    min-height: calc(100vh - var(--header-height) - 100px); /* 100px for footer */
                    overflow: hidden; 
                    position: relative;
                }
                
                .page-title {
                    font-family: var(--font-secondary);
                    font-size: 3rem;
                    color: var(--primary-color);
                    margin-bottom: 3rem;
                    text-align: center;
                    position: relative;
                }

                .page-with-bg .page-title { color: var(--white-color); }

                .page-title::after {
                    content: '';
                    width: 80px;
                    height: 4px;
                    background: var(--secondary-color);
                    position: absolute;
                    bottom: -15px;
                    left: 50%;
                    margin-left: -40px;
                    border-radius: 2px;
                    transform: scaleX(0);
                    transform-origin: center;
                    transition: transform 0.8s cubic-bezier(0.19, 1, 0.22, 1);
                }
                
                .is-visible .page-title::after {
                    transform: scaleX(1);
                }

                .intro-text { text-align: center; max-width: 800px; margin: 0 auto 3rem; font-size: 1.1rem; }
                .page-with-bg .intro-text { color: var(--light-color); }

                /* Parallax BG Section */
                .page-with-bg {
                    background-attachment: fixed;
                    background-position: center;
                    background-repeat: no-repeat;
                    background-size: cover;
                }
                .bg-overlay {
                    position: absolute;
                    top: 0; left: 0; width: 100%; height: 100%;
                    background: rgba(10, 35, 66, 0.8);
                    z-index: 1;
                }
                
                /* Section Dividers */
                .section-divider-top, .section-divider-bottom {
                    position: absolute;
                    left: 0;
                    width: 100%;
                    height: 80px;
                    background-color: var(--white-color);
                    z-index: 5;
                }
                .section-divider-top {
                    top: 0;
                    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 0);
                }
                .page-with-bg .section-divider-top {
                     background-color: transparent;
                }
                
                .section-divider-bottom {
                    bottom: -1px;
                    clip-path: polygon(0 0, 100% 100%, 0 100%);
                }
                .page-with-bg + .page .section-divider-top {
                    clip-path: polygon(0 100%, 100% 0, 100% 100%);
                }


                /* Animation on scroll */
                .scroll-animation {
                    opacity: 0;
                    transition: opacity 0.8s ease-out, transform 0.8s ease-out;
                }
                .scroll-animation.fade-in-up { transform: translateY(50px); }
                .scroll-animation.slide-in-left { transform: translateX(-50px); }
                .scroll-animation.slide-in-right { transform: translateX(50px); }

                .scroll-animation.is-visible {
                    opacity: 1;
                    transform: translate(0, 0);
                }
                
                /* Keyframe Animations */
                 @keyframes text-focus-in {
                  0% { filter: blur(12px) opacity(0); }
                  100% { filter: blur(0px) opacity(1); }
                }
                 .text-focus-in.is-visible {
                    animation: text-focus-in 1s cubic-bezier(0.550, 0.085, 0.680, 0.530) forwards;
                }


                /* Hero Section */
                .hero {
                    position: relative;
                    height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    color: var(--white-color);
                }

                .hero-video-wrapper {
                    position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; z-index: -2;
                }
                .hero-video {
                    width: 100%; height: 100%; object-fit: cover; will-change: transform;
                }

                .hero-overlay {
                    content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                    background: rgba(10, 35, 66, 0.7); z-index: -1;
                }

                .hero-title {
                    font-family: var(--font-secondary); font-size: 4rem; font-weight: 700;
                    margin-bottom: 1rem; text-shadow: 2px 2px 8px rgba(0,0,0,0.5);
                }
                .hero-subtitle { font-size: 1.5rem; margin-bottom: 2rem; font-weight: 400; }

                .cta-button {
                    background: var(--secondary-color); color: white; padding: 1rem 2.5rem;
                    border-radius: 50px; text-decoration: none; font-weight: 700;
                    transition: all 0.4s ease; box-shadow: 0 4px 15px rgba(44, 165, 141, 0.4);
                    background-size: 200% 100%;
                }
                .cta-button:hover {
                    transform: translateY(-5px); box-shadow: 0 8px 25px rgba(44, 165, 141, 0.6);
                    background-image: linear-gradient(to right, var(--accent-color), var(--secondary-color), var(--accent-color));
                    animation: gradient-flow 3s linear infinite;
                }
                @keyframes gradient-flow {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
                }

                /* Dual Column Layout (INFO, TEXTS) */
                .dual-column-layout {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 3rem;
                    align-items: center;
                }
                .dual-column-layout.reverse { grid-template-areas: "text image"; }
                .dual-column-layout .column-image { grid-area: image; }
                .dual-column-layout .column-text { grid-area: text; }
                .dual-column-layout.reverse .column-image { grid-area: image; }
                .dual-column-layout.reverse .column-text { grid-area: text; }
                .column-image img { width: 100%; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
                
                /* Generic Content container */
                .content-container {
                    background: var(--white-color); padding: 2rem 3rem; border-radius: 12px;
                }
                 .content-container p { margin-bottom: 1rem; }
                 .content-container h3 { margin-bottom: 1.5rem; font-size: 1.5rem; color: var(--primary-color); }


                /* Links Page */
                .links-grid {
                    display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;
                }
                .link-card {
                    background: var(--white-color); border-radius: 12px;
                    transition: transform 0.3s, box-shadow 0.3s;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.05);
                    text-decoration: none; display: flex;
                    position: relative; overflow: hidden;
                }
                .link-card::before {
                    content: '';
                    position: absolute;
                    top: 50%; left: 50%;
                    width: 0; height: 0;
                    background: radial-gradient(circle, var(--accent-color) 0%, var(--secondary-color) 100%);
                    border-radius: 50%;
                    transform: translate(-50%, -50%);
                    transition: width 0.5s ease, height 0.5s ease;
                    z-index: 0;
                    opacity: 0.2;
                }
                .link-card:hover::before {
                    width: 300%;
                    height: 300%;
                }
                .link-card:hover {
                    transform: translateY(-10px); box-shadow: 0 15px 30px rgba(0,0,0,0.1);
                }
                .link-card-content {
                    padding: 2rem;
                    display: flex; flex-direction: column;
                    position: relative; z-index: 1;
                }
                .link-title { color: var(--primary-color); margin-bottom: 0.5rem; }
                .link-desc { color: var(--dark-color); font-size: 0.95rem; flex-grow: 1; margin-bottom: 1.5rem; }
                .link-action { color: var(--secondary-color); font-weight: bold; align-self: flex-start; }
                .link-action span { display: inline-block; transition: transform 0.3s; }
                .link-card:hover .link-action span { transform: translateX(5px); }

                /* Video Page */
                 .video-page-bg {
                    background: var(--light-color);
                }
                .video-wrapper {
                    position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;
                    max-width: 1000px; margin: 0 auto; border-radius: 12px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                }
                .video-wrapper iframe {
                    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                }
                
                /* Footer */
                .footer {
                    background: var(--primary-color); color: var(--white-color);
                    text-align: center; padding: 2rem 0;
                }
                .footer a { color: var(--secondary-color); text-decoration: none; }

                /* Responsive Design */
                @media (max-width: 768px) {
                    .hero-title { font-size: 3rem; }
                    .hero-subtitle { font-size: 1.2rem; }
                    .page-title { font-size: 2.5rem; }
                    
                    .dual-column-layout, .dual-column-layout.reverse {
                        grid-template-columns: 1fr;
                        grid-template-areas: "image" "text";
                    }
                    
                    /* Mobile Nav */
                    .nav {
                        position: fixed; top: 0; right: 0; width: 300px; height: 100vh;
                        background: var(--white-color); flex-direction: column;
                        justify-content: center; align-items: center;
                        transform: translateX(100%); transition: transform 0.3s ease-in-out;
                        box-shadow: -5px 0 15px rgba(0,0,0,0.1);
                    }
                    .header.menu-open .nav { transform: translateX(0); }
                    .nav ul { flex-direction: column; width: 100%; text-align: center; }
                    .nav li { width: 100%; }

                    .menu-toggle {
                        display: block; background: none; border: none; cursor: pointer;
                        z-index: 1001; position: relative; width: 30px; height: 22px;
                    }
                    .menu-toggle span {
                        display: block; width: 100%; height: 3px; background: var(--primary-color);
                        border-radius: 3px; transition: all 0.3s; position: absolute;
                    }
                    .menu-toggle span:nth-child(1) { top: 0; }
                    .menu-toggle span:nth-child(2) { top: 50%; transform: translateY(-50%); }
                    .menu-toggle span:nth-child(3) { bottom: 0; }
                    
                    .header.menu-open .menu-toggle span:nth-child(1) { top: 50%; transform: translateY(-50%) rotate(45deg); }
                    .header.menu-open .menu-toggle span:nth-child(2) { opacity: 0; }
                    .header.menu-open .menu-toggle span:nth-child(3) { bottom: 50%; transform: translateY(50%) rotate(-45deg); }
                }
            `}</style>
            <Header activePage={currentPage} onNavigate={handleNavigate} />
            <main ref={mainContentRef}>
                 {renderPage()}
            </main>
            <Footer />
        </>
    );
};

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);