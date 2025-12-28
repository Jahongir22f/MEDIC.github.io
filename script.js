class MedicAI {
    constructor() {
        this.isListening = false;
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.currentLanguage = 'auto';
        this.cameraStream = null;
        
        this.initializeElements();
        this.initializeSpeechRecognition();
        this.bindEvents();
        this.loadLanguageSettings();
    }

    initializeElements() {
        this.talkButton = document.getElementById('talkButton');
        this.listeningIndicator = document.getElementById('listeningIndicator');
        this.cameraButton = document.getElementById('cameraButton');
        this.cameraContainer = document.getElementById('cameraContainer');
        this.cameraVideo = document.getElementById('cameraVideo');
        this.captureButton = document.getElementById('captureButton');
        this.closeCameraButton = document.getElementById('closeCameraButton');
        this.responseSection = document.getElementById('responseSection');
        this.responseText = document.getElementById('responseText');
        this.playAudioButton = document.getElementById('playAudioButton');
        this.detectedLanguage = document.getElementById('detectedLanguage');
    }

    initializeSpeechRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.maxAlternatives = 1;
            
            this.recognition.onstart = () => {
                this.isListening = true;
                this.updateListeningUI(true);
            };
            
            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                const confidence = event.results[0][0].confidence;
                
                this.detectLanguage(transcript);
                this.processUserInput(transcript);
            };
            
            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.showResponse('Sorry, I had trouble hearing you. Please try again.');
                this.updateListeningUI(false);
            };
            
            this.recognition.onend = () => {
                this.isListening = false;
                this.updateListeningUI(false);
            };
        } else {
            console.warn('Speech recognition not supported');
            this.showResponse('Speech recognition is not supported in your browser. Please type your message.');
        }
    }

    bindEvents() {
        this.talkButton.addEventListener('click', () => this.toggleListening());
        this.cameraButton.addEventListener('click', () => this.toggleCamera());
        this.captureButton.addEventListener('click', () => this.captureImage());
        this.closeCameraButton.addEventListener('click', () => this.closeCamera());
        this.playAudioButton.addEventListener('click', () => this.playAudioResponse());
    }

    toggleListening() {
        if (!this.recognition) {
            this.showResponse('Speech recognition is not available in your browser.');
            return;
        }

        if (this.isListening) {
            this.recognition.stop();
        } else {
            this.recognition.start();
        }
    }

    updateListeningUI(listening) {
        if (listening) {
            this.talkButton.classList.add('listening');
            this.talkButton.querySelector('.button-text').textContent = 'Listening...';
            this.listeningIndicator.classList.remove('hidden');
        } else {
            this.talkButton.classList.remove('listening');
            this.talkButton.querySelector('.button-text').textContent = 'Talk to MEDIC';
            this.listeningIndicator.classList.add('hidden');
        }
    }

    async toggleCamera() {
        if (this.cameraStream) {
            this.closeCamera();
        } else {
            await this.openCamera();
        }
    }

    async openCamera() {
        try {
            this.cameraStream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: 'user' } 
            });
            this.cameraVideo.srcObject = this.cameraStream;
            this.cameraContainer.classList.remove('hidden');
            this.cameraButton.querySelector('.button-text').textContent = 'Close Camera';
        } catch (error) {
            console.error('Camera access error:', error);
            this.showResponse('Unable to access camera. Please check your permissions.');
        }
    }

    closeCamera() {
        if (this.cameraStream) {
            this.cameraStream.getTracks().forEach(track => track.stop());
            this.cameraStream = null;
        }
        this.cameraContainer.classList.add('hidden');
        this.cameraButton.querySelector('.button-text').textContent = 'Show Area of Concern';
    }

    captureImage() {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        
        canvas.width = this.cameraVideo.videoWidth;
        canvas.height = this.cameraVideo.videoHeight;
        
        context.drawImage(this.cameraVideo, 0, 0);
        
        // Simulate body area analysis
        this.analyzeBodyArea();
        this.closeCamera();
    }

    analyzeBodyArea() {
        const responses = [
            "I can see you're pointing to an area of concern. While I cannot diagnose medical conditions, discomfort in this area can have various causes. If the pain persists or is severe, please consult a healthcare professional.",
            "I notice you're showing me a specific area. As an AI assistant, I cannot provide medical diagnosis. For any persistent discomfort or pain, it's best to speak with a qualified doctor who can properly examine you.",
            "Thank you for showing me the area. Remember, I'm not a medical professional and cannot diagnose conditions. If you're experiencing ongoing symptoms, please consider consulting with a healthcare provider."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        this.showResponse(randomResponse);
    }

    detectLanguage(text) {
        // Simple language detection based on character patterns
        const languages = {
            'ru': /[а-яё]/i,
            'ko': /[가-힣]/,
            'uz': /[ўғқҳ]/i,
            'en': /^[a-z\s.,!?'"]+$/i
        };

        let detectedLang = 'en'; // default
        
        for (const [lang, pattern] of Object.entries(languages)) {
            if (pattern.test(text)) {
                detectedLang = lang;
                break;
            }
        }

        this.currentLanguage = detectedLang;
        this.updateLanguageDisplay(detectedLang);
    }

    updateLanguageDisplay(lang) {
        const languageNames = {
            'en': 'English',
            'ru': 'Русский',
            'ko': '한국어',
            'uz': 'O\'zbek'
        };
        
        this.detectedLanguage.textContent = `Language: ${languageNames[lang] || 'Auto-detect'}`;
    }

    processUserInput(input) {
        // Simulate AI processing delay
        setTimeout(() => {
            const response = this.generateMedicResponse(input);
            this.showResponse(response);
        }, 1000);
    }

    generateMedicResponse(input) {
        const lowerInput = input.toLowerCase();
        
        // Medical safety responses in multiple languages
        const responses = {
            en: {
                pain: "I understand you're experiencing discomfort. While I can't diagnose medical conditions, pain can have many causes. If it's severe or persistent, please consult a healthcare professional. In the meantime, rest and staying hydrated may help.",
                fever: "Fever can be concerning. I'm not a doctor, but generally staying hydrated, resting, and monitoring your temperature is important. If your fever is high or lasts more than a few days, please see a medical professional.",
                headache: "Headaches are common but can have various causes. I cannot provide medical diagnosis, but rest, hydration, and avoiding bright lights might help. If headaches are severe or frequent, please consult a doctor.",
                general: "Thank you for sharing your concern with me. As an AI wellness assistant, I cannot provide medical diagnosis or treatment. I recommend speaking with a qualified healthcare professional about your symptoms. Remember to stay hydrated, get adequate rest, and take care of yourself."
            },
            ru: {
                pain: "Я понимаю, что вы испытываете дискомфорт. Хотя я не могу диагностировать медицинские состояния, боль может иметь множество причин. Если она сильная или постоянная, обратитесь к врачу. Пока что отдых и обильное питье могут помочь.",
                fever: "Лихорадка может вызывать беспокойство. Я не врач, но обычно важно пить много жидкости, отдыхать и следить за температурой. Если температура высокая или держится несколько дней, обратитесь к врачу.",
                headache: "Головные боли распространены, но могут иметь различные причины. Я не могу поставить медицинский диагноз, но отдых, питье и избегание яркого света могут помочь. При сильных или частых головных болях обратитесь к врачу.",
                general: "Спасибо, что поделились со мной своей проблемой. Как ИИ-помощник по здоровью, я не могу ставить диагноз или назначать лечение. Рекомендую обратиться к квалифицированному врачу по поводу ваших симптомов. Не забывайте пить воду, достаточно отдыхать и заботиться о себе."
            }
        };

        const langResponses = responses[this.currentLanguage] || responses.en;
        
        // Simple keyword matching
        if (lowerInput.includes('pain') || lowerInput.includes('hurt') || lowerInput.includes('боль') || lowerInput.includes('болит')) {
            return langResponses.pain;
        } else if (lowerInput.includes('fever') || lowerInput.includes('temperature') || lowerInput.includes('лихорадка') || lowerInput.includes('температура')) {
            return langResponses.fever;
        } else if (lowerInput.includes('headache') || lowerInput.includes('head') || lowerInput.includes('головная боль') || lowerInput.includes('голова')) {
            return langResponses.headache;
        } else {
            return langResponses.general;
        }
    }

    showResponse(text) {
        this.responseText.textContent = text;
        this.responseSection.classList.remove('hidden');
        this.responseSection.classList.add('fade-in');
        this.playAudioButton.classList.remove('hidden');
        
        // Auto-play audio response
        this.speakResponse(text);
    }

    speakResponse(text) {
        if (this.synthesis) {
            // Cancel any ongoing speech
            this.synthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            
            // Set language based on detected language
            const voiceLangs = {
                'en': 'en-US',
                'ru': 'ru-RU',
                'ko': 'ko-KR',
                'uz': 'en-US' // Fallback to English for Uzbek
            };
            
            utterance.lang = voiceLangs[this.currentLanguage] || 'en-US';
            utterance.rate = 0.9;
            utterance.pitch = 1;
            utterance.volume = 0.8;
            
            this.synthesis.speak(utterance);
        }
    }

    playAudioResponse() {
        const text = this.responseText.textContent;
        if (text) {
            this.speakResponse(text);
        }
    }

    loadLanguageSettings() {
        // Load saved language preference
        const savedLang = localStorage.getItem('medic-language');
        if (savedLang) {
            this.currentLanguage = savedLang;
            this.updateLanguageDisplay(savedLang);
        }
    }

    saveLanguageSettings() {
        localStorage.setItem('medic-language', this.currentLanguage);
    }
}

// Initialize MEDIC when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.medicAI = new MedicAI();
    
    // Add theme toggle functionality
    const addThemeToggle = () => {
        const themeToggle = document.createElement('button');
        themeToggle.innerHTML = '🌙';
        themeToggle.className = 'theme-toggle';
        themeToggle.style.cssText = `
            position: fixed;
            top: 30px;
            right: 30px;
            background: var(--bg-primary);
            border: 2px solid var(--border-color);
            border-radius: 50%;
            width: 60px;
            height: 60px;
            font-size: 1.5rem;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: var(--shadow-light);
            color: var(--text-primary);
        `;
        
        themeToggle.addEventListener('mouseenter', () => {
            themeToggle.style.transform = 'scale(1.1)';
            themeToggle.style.boxShadow = 'var(--shadow-medium)';
        });
        
        themeToggle.addEventListener('mouseleave', () => {
            themeToggle.style.transform = 'scale(1)';
            themeToggle.style.boxShadow = 'var(--shadow-light)';
        });
        
        themeToggle.addEventListener('click', () => {
            const isDark = document.body.hasAttribute('data-theme');
            if (isDark) {
                document.body.removeAttribute('data-theme');
                themeToggle.innerHTML = '🌙';
                localStorage.setItem('medic-theme', 'light');
            } else {
                document.body.setAttribute('data-theme', 'dark');
                themeToggle.innerHTML = '☀️';
                localStorage.setItem('medic-theme', 'dark');
            }
        });
        
        // Load saved theme
        const savedTheme = localStorage.getItem('medic-theme');
        if (savedTheme === 'dark') {
            document.body.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = '☀️';
        }
        
        document.body.appendChild(themeToggle);
    };
    
    addThemeToggle();
});

// Service Worker Registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}