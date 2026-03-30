document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            navbar.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // Simple chat simulation for demo
    const chatInputBox = document.querySelector('.chat-input-box input');
    const sendBtn = document.querySelector('.chat-input-box .primary-text');
    const chatArea = document.querySelector('.app-chat-panel .chat-area');

    function addMessage(text, isUser = false) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg ${isUser ? 'user-msg' : 'ai-msg'} fade-in`;
        
        let avatarHTML = isUser ? '' : `<div class="chat-avatar"><i class="ph-scales"></i></div>`;
        let bubbleHTML = `<div class="chat-bubble">${text}</div>`;
        
        if (isUser) {
            msgDiv.innerHTML = bubbleHTML;
        } else {
            msgDiv.innerHTML = avatarHTML + bubbleHTML;
        }
        
        chatArea.appendChild(msgDiv);
        chatArea.scrollTop = chatArea.scrollHeight;
    }

    function handleSend() {
        const text = chatInputBox.value.trim();
        if(!text) return;

        // User message
        addMessage(text, true);
        chatInputBox.value = '';

        // Simulate AI typing and response
        setTimeout(() => {
            const responses = [
                "That's a great question. Let me check the document.",
                "Based on my analysis, the clause you mentioned is standard for this jurisdiction.",
                "I found a potential risk associated with that section. The liability is uncapped."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage(randomResponse, false);
        }, 1200);
    }

    if(sendBtn) {
        sendBtn.addEventListener('click', handleSend);
    }

    if(chatInputBox) {
        chatInputBox.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Button actions for CTA and Hero
    const scrollToSection = (id) => {
        const targetElement = document.querySelector(id);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    };

    const navCta = document.getElementById('nav-cta');
    const heroAnalyze = document.getElementById('hero-cta-analyze');
    const heroFeatures = document.getElementById('hero-cta-features');

    if (navCta) navCta.addEventListener('click', () => scrollToSection('#app-demo'));
    if (heroAnalyze) heroAnalyze.addEventListener('click', () => scrollToSection('#app-demo'));
    if (heroFeatures) heroFeatures.addEventListener('click', () => scrollToSection('#features'));

    // Fullscreen Assistant Interaction
    const inlineChatPanel = document.querySelector('.app-chat-panel');
    const fsOverlay = document.getElementById('fs-assistant-overlay');
    const fsLoader = document.getElementById('fs-loader');
    const fsPanel = document.getElementById('fs-assistant-panel');
    const btnCloseFs = document.getElementById('btn-close-fs');

    if (inlineChatPanel) {
        inlineChatPanel.addEventListener('click', () => {
            // Document body scroll lock
            document.body.style.overflow = 'hidden';
            
            // Show overlay and loader
            fsOverlay.classList.add('active');
            fsLoader.classList.add('show');
            fsPanel.classList.remove('show');

            // Simulate secure connection loading
            setTimeout(() => {
                fsLoader.classList.remove('show');
                
                // Slight delay before showing panel for smooth transition
                setTimeout(() => {
                    fsPanel.classList.add('show');
                }, 300);
            }, 1200);
        });
    }

    if (btnCloseFs) {
        btnCloseFs.addEventListener('click', () => {
            document.body.style.overflow = '';
            fsOverlay.classList.remove('active');
            fsPanel.classList.remove('show');
            fsLoader.classList.remove('show');
        });
    }

    // Fullscreen chat simulation
    const fsChatInputBox = document.getElementById('fs-chat-input');
    const fsSendBtn = document.getElementById('fs-btn-send');
    const fsChatArea = document.getElementById('fs-chat-area');

    function addFsMessage(text, isUser = false) {
        if (!fsChatArea) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg ${isUser ? 'user-msg' : 'ai-msg'} fade-in`;
        
        let avatarHTML = isUser ? '' : `<div class="chat-avatar"><i class="ph-scales"></i></div>`;
        let bubbleHTML = `<div class="chat-bubble">${text}</div>`;
        
        if (isUser) {
            msgDiv.innerHTML = bubbleHTML;
        } else {
            msgDiv.innerHTML = avatarHTML + bubbleHTML;
        }
        
        fsChatArea.appendChild(msgDiv);
        fsChatArea.scrollTop = fsChatArea.scrollHeight;
    }

    function handleFsSend() {
        if (!fsChatInputBox) return;
        const text = fsChatInputBox.value.trim();
        if(!text) return;

        addFsMessage(text, true);
        fsChatInputBox.value = '';

        setTimeout(() => {
            const responses = [
                "That's a vital point. Let me scan the associated annexures.",
                "Reviewing the precedent... The clause seems overly broad. I suggest tightening the language.",
                "I've flagged a compliance issue regarding this specific section under current regulations."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addFsMessage(randomResponse, false);
        }, 1200);
    }

    if (fsSendBtn) {
        fsSendBtn.addEventListener('click', handleFsSend);
    }

    if (fsChatInputBox) {
        fsChatInputBox.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleFsSend();
        });
    }

    // --- Micro Animations & Scroll Reveals --- //
    // Programmatically add reveal classes to elements (exclude hero content to let 3D entry handle it)
    const elementsToAnimate = document.querySelectorAll('.feature-card, .step, .trust-item, .section-header, .app-ui-wrapper');
    elementsToAnimate.forEach(el => el.classList.add('reveal'));

    // Set up observer to trigger CSS transition when scrolled into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        scrollObserver.observe(el);
    });

    // Add staggered delay to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 50}ms`;
    });

    // Add staggered delay to steps
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        step.style.transitionDelay = `${index * 100}ms`;
    });

    // --- Page Preloader & 3D Hero Entrance --- //
    window.addEventListener('load', () => {
        const preloader = document.getElementById('page-loader');
        const heroSection = document.querySelector('.hero');
        
        // Ensure minimum loader display time for animation completion
        setTimeout(() => {
            if (preloader) {
                preloader.classList.add('hidden');
            }
            // Trigger 3D entrance
            if (heroSection) {
                setTimeout(() => {
                    heroSection.classList.add('loaded');
                }, 300); // Wait a tiny bit after loader fades
            }
        }, 1200);
    });
});
