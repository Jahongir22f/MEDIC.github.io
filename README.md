# MEDIC - AI Wellness Assistant 🩺

MEDIC is a voice-powered AI wellness assistant that provides health guidance and support in multiple languages. Built with modern web technologies and featuring a glassmorphism design.

## ⚠️ Important Medical Disclaimer

**MEDIC does not provide medical diagnosis or treatment. This assistant is for educational and wellness support only. Always consult a qualified doctor for medical concerns.**

## 🌟 Features

### 🎤 Voice Interface
- **Voice Recognition**: Speak naturally to MEDIC
- **Voice Responses**: AI responds with both text and speech
- **Real-time Processing**: Instant speech-to-text conversion
- **Smooth Animations**: Visual feedback during listening

### 📷 Camera Integration
- **Visual Assessment**: Show areas of concern via camera
- **Body Area Recognition**: AI acknowledges shown areas
- **Safe Responses**: Always recommends professional medical consultation
- **Privacy-First**: No images are stored or transmitted

### 🌍 Multilingual Support
- **Auto-Detection**: Automatically detects spoken language
- **Supported Languages**:
  - English
  - Russian (Русский)
  - Korean (한국어)
  - Uzbek (O'zbek)
- **Localized Responses**: AI responds in detected language

### 🎨 Modern Design
- **Glassmorphism UI**: Beautiful translucent design
- **Dark/Light Themes**: Toggle between themes
- **Responsive Layout**: Works on all devices
- **Smooth Animations**: Polished user experience
- **Accessibility**: Screen reader friendly

### 🔒 Medical Safety Features
- **Disclaimer Warnings**: Prominent medical disclaimers
- **Safe Responses**: Never provides diagnosis or medication advice
- **Professional Referrals**: Always recommends consulting doctors
- **General Wellness**: Focuses on basic wellness advice (rest, hydration)

## 🚀 Getting Started

### Prerequisites
- Modern web browser with microphone access
- HTTPS connection (required for microphone/camera APIs)

### Installation

1. **Clone the repository**:
```bash
git clone <repository-url>
cd medic-ai-assistant
```

2. **Serve the files**:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

3. **Open in browser**:
Navigate to `http://localhost:8000`

### Deployment

#### Netlify
1. Connect your GitHub repository to Netlify
2. Deploy with default settings
3. Enable HTTPS (automatic)

#### Vercel
1. Import project from GitHub
2. Deploy with default settings
3. HTTPS enabled by default

## 🛠️ Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **APIs**: Web Speech API, Camera API
- **Design**: Glassmorphism, CSS Grid/Flexbox
- **PWA**: Service Worker, Web App Manifest
- **Fonts**: Inter (Google Fonts)

## 📱 Browser Compatibility

### Voice Recognition
- ✅ Chrome/Chromium (recommended)
- ✅ Edge
- ✅ Safari (limited)
- ❌ Firefox (not supported)

### Camera Access
- ✅ All modern browsers with HTTPS
- ⚠️ Requires user permission

## 🔧 Configuration

### Language Settings
Languages are auto-detected but can be customized in `script.js`:

```javascript
const languages = {
    'ru': /[а-яё]/i,
    'ko': /[가-힣]/,
    'uz': /[ўғқҳ]/i,
    'en': /^[a-z\s.,!?'"]+$/i
};
```

### Response Templates
Medical responses can be customized in the `generateMedicResponse` method:

```javascript
const responses = {
    en: {
        pain: "Your custom response...",
        fever: "Your custom response...",
        // ...
    }
};
```

## 🎯 Usage Examples

### Voice Interaction
1. Click "Talk to MEDIC"
2. Speak your health concern
3. Receive voice and text response
4. Get professional medical referral

### Camera Assessment
1. Click "Show Area of Concern"
2. Allow camera access
3. Point to area of discomfort
4. Capture image
5. Receive general guidance

## 🔐 Privacy & Security

- **No Data Storage**: No personal health data is stored
- **Local Processing**: Speech recognition happens locally
- **No Image Upload**: Camera captures are processed locally only
- **HTTPS Required**: Secure connection for API access
- **No Tracking**: No analytics or user tracking

## 🚨 Medical Safety Guidelines

MEDIC follows strict medical safety protocols:

1. **Never diagnoses** medical conditions
2. **Never recommends** specific medications
3. **Always suggests** consulting healthcare professionals
4. **Provides only** general wellness advice
5. **Includes disclaimers** in all responses

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Development Guidelines
- Maintain medical safety standards
- Test across multiple browsers
- Ensure accessibility compliance
- Follow existing code style
- Add appropriate comments

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ⚠️ Legal Disclaimer

MEDIC is an educational tool and wellness assistant. It is not intended to replace professional medical advice, diagnosis, or treatment. Always seek the advice of qualified healthcare providers with questions about medical conditions.

## 🆘 Support

For technical issues or questions:
1. Check browser compatibility
2. Ensure HTTPS connection
3. Verify microphone permissions
4. Review console for errors

---

**Remember: MEDIC is here to support your wellness journey, but always consult healthcare professionals for medical concerns.** 🏥