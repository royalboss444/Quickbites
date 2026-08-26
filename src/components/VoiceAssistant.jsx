import React, { useState, useEffect, useRef } from 'react';
import { FiVolume2, FiVolumeX } from 'react-icons/fi';
import './VoiceAssistant.css';

const VoiceAssistant = () => {
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const [currentElement, setCurrentElement] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speechSynthesisRef = useRef(null);
  const timeoutRef = useRef(null);

  // Element descriptions in Hindi
  const elementDescriptions = {
    // Navigation
    'navbar-logo': 'यह QuickBite का लोगो है, होम पेज पर ले जाता है',
    'nav-link': 'यह नेविगेशन लिंक है',
    'cart-link': 'यह आपका कार्ट है, यहां आपकी सभी आइटम्स हैं',
    'notification-bell': 'यह नोटिफिकेशन बेल है, सभी अपडेट्स यहां मिलती हैं',
    'language-toggle': 'यह लैंग्वेज सेलेक्टर है, हिंदी और इंग्लिश बदल सकते हैं',
    'theme-toggle': 'यह थीम टॉगल है, डार्क और लाइट मोड बदलता है',
    'menu-toggle-btn': 'यह मोबाइल मेन्यू बटन है',
    
    // Search
    'navbar-search-desktop': 'यह सर्च बार है, रेस्टोरेंट और खाना खोज सकते हैं',
    'voice-search-btn': 'यह वॉइस सर्च बटन है, बोलकर खोज सकते हैं',
    
    // Hero Section
    'hero-section': 'यह हीरो सेक्शन है, QuickBite का मुख्य हिस्सा',
    'search-bar': 'यह सर्च बार है, अपना पसंदीदा खाना खोजें',
    'category-section': 'यह कैटेगरी सेक्शन है, विभिन्न खाना कैटेगरीज़',
    'category-card': 'यह खाना कैटेगरी कार्ड है',
    
    // Restaurant Cards
    'restaurant-card': 'यह रेस्टोरेंट कार्ड है, रेस्टोरेंट की जानकारी',
    'restaurant-name': 'यह रेस्टोरेंट का नाम है',
    'restaurant-cuisine': 'यह रेस्टोरेंट का क्यूज़ीन टाइप है',
    'restaurant-rating': 'यह रेस्टोरेंट की रेटिंग है',
    'restaurant-delivery': 'यह डिलीवरी टाइम है',
    'restaurant-image': 'यह रेस्टोरेंट की फोटो है',
    
    // Food Cards
    'food-card': 'यह फूड कार्ड है, खाने का विवरण',
    'food-name': 'यह खाने का नाम है',
    'food-price': 'यह खाने की कीमत है',
    'food-desc': 'यह खाने का विवरण है',
    'add-item-btn': 'यह कार्ट में जोड़ने का बटन है',
    'customize-btn': 'यह कस्टमाइज़ बटन है, खाना कस्टमाइज़ कर सकते हैं',
    'qty-selector': 'यह क्वांटिटी सेलेक्टर है',
    
    // Cart
    'cart-page': 'यह कार्ट पेज है, आपकी खरीदारी की लिस्ट',
    'cart-item': 'यह कार्ट आइटम है',
    'cart-item-name': 'यह आइटम का नाम है',
    'cart-item-price': 'यह आइटम की कीमत है',
    'cart-quantity': 'यह आइटम की मात्रा है',
    'checkout-btn': 'यह चेकआउट बटन है, ऑर्डर पूरा करने के लिए',
    
    // Checkout
    'checkout-page': 'यह चेकआउट पेज है, ऑर्डर कंप्लीट करें',
    'delivery-address': 'यह डिलीवरी एड्रेस सेक्शन है',
    'payment-method': 'यह पेमेंट मेथड सेक्शन है',
    'place-order-btn': 'यह ऑर्डर देने का बटन है',
    
    // Order History
    'orders-page': 'यह ऑर्डर हिस्ट्री पेज है, आपके पुराने ऑर्डर',
    'order-card': 'यह ऑर्डर कार्ड है, ऑर्डर की जानकारी',
    'order-status': 'यह ऑर्डर स्टेटस है',
    
    // Features
    'loyalty-card': 'यह लॉयल्टी कार्ड है, आपके पॉइंट्स और बैज',
    'referral-system': 'यह रेफरल सिस्टम है, दोस्तों को रेफर करें',
    'order-analytics': 'यह ऑर्डर एनालिटिक्स है, आपके खर्च का विवरण',
    'food-customization': 'यह फूड कस्टमाइज़ेशन है, खाना अपने अनुसार बनाएं',
    
    // Footer
    'footer': 'यह फूटर है, वेबसाइट का निचला हिस्सा',
    'footer-link': 'यह फूटर लिंक है',
    
    // General
    'button': 'यह बटन है',
    'link': 'यह लिंक है',
    'input': 'यह इनपुट फील्ड है',
    'image': 'यह इमेज है',
    'text': 'यह टेक्स्ट है',
    'heading': 'यह हेडिंग है',
    'paragraph': 'यह पैराग्राफ है'
  };

  useEffect(() => {
    // Initialize speech synthesis
    speechSynthesisRef.current = window.speechSynthesis;
    
    // Load voices
    const loadVoices = () => {
      const voices = speechSynthesisRef.current.getVoices();
      console.log('Available voices:', voices.map(v => `${v.name} (${v.lang})`));
    };
    
    // Load voices immediately if available
    if (speechSynthesisRef.current.getVoices().length > 0) {
      loadVoices();
    } else {
      // Wait for voices to load
      speechSynthesisRef.current.onvoiceschanged = loadVoices;
    }
    
    // Add hover listeners
    const handleMouseEnter = (event) => {
      if (!isVoiceEnabled) return;
      
      const element = event.target;
      
      // Additional safety check
      if (!element || !element.tagName) {
        return;
      }
      
      const description = getElementDescription(element);
      
      if (description) {
        // Clear any existing timeout
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        
        setCurrentElement(element);
        speak(description);
      }
    };

    const handleMouseLeave = (event) => {
      if (!isVoiceEnabled) return;
      
      // Clear any existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      // Stop current speech
      stopSpeaking();
      
      // Set timeout to clear current element after a short delay
      timeoutRef.current = setTimeout(() => {
        setCurrentElement(null);
      }, 100);
    };

    // Add event listeners to document
    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    return () => {
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
      
      // Cleanup
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      stopSpeaking();
    };
  }, [isVoiceEnabled]);

  const getElementDescription = (element) => {
    // Check if element exists and has tagName
    if (!element || !element.tagName) {
      return null;
    }
    
    // Check for specific classes and IDs first
    const className = element.className || '';
    const id = element.id || '';
    const tagName = element.tagName.toLowerCase();
    
    // Check for specific classes
    for (const [key, value] of Object.entries(elementDescriptions)) {
      if (className.includes(key) || id === key) {
        return value;
      }
    }
    
    // Check for tag names
    if (elementDescriptions[tagName]) {
      return elementDescriptions[tagName];
    }
    
    // Check for common patterns
    if (className.includes('btn') || className.includes('button')) {
      return elementDescriptions.button;
    }
    
    if (className.includes('link') || tagName === 'a') {
      return elementDescriptions.link;
    }
    
    if (tagName === 'input' || tagName === 'textarea') {
      return elementDescriptions.input;
    }
    
    if (tagName === 'img') {
      return elementDescriptions.image;
    }
    
    if (tagName === 'h1' || tagName === 'h2' || tagName === 'h3' || tagName === 'h4' || tagName === 'h5' || tagName === 'h6') {
      return elementDescriptions.heading;
    }
    
    if (tagName === 'p') {
      return elementDescriptions.paragraph;
    }
    
    // Try to get meaningful text content
    const text = element.textContent?.trim();
    if (text && text.length > 0 && text.length < 100) {
      return `यह ${text} है`;
    }
    
    return null;
  };

  const speak = (text) => {
    if (!speechSynthesisRef.current) return;
    
    // Stop any current speech
    stopSpeaking();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'hi-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1.2; // Higher pitch for female voice
    utterance.volume = 0.8;
    
    // Try to get female voice
    const voices = speechSynthesisRef.current.getVoices();
    const femaleVoice = voices.find(voice => 
      voice.lang.includes('hi') && 
      (voice.name.includes('Female') || 
       voice.name.includes('female') || 
       voice.name.includes('Woman') || 
       voice.name.includes('woman') ||
       voice.name.includes('Google') ||
       voice.name.includes('Microsoft'))
    );
    
    // Fallback to any Hindi voice or default
    const selectedVoice = femaleVoice || 
                         voices.find(voice => voice.lang.includes('hi')) || 
                         voices.find(voice => voice.lang.includes('en')) ||
                         voices[0];
    
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      console.log('Using voice:', selectedVoice.name, selectedVoice.lang);
    } else {
      console.log('Using default voice');
    }
    
    utterance.onstart = () => {
      setIsSpeaking(true);
      console.log('Started speaking:', text);
    };
    
    utterance.onend = () => {
      setIsSpeaking(false);
      console.log('Finished speaking');
    };
    
    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
      setIsSpeaking(false);
    };
    
    try {
      speechSynthesisRef.current.speak(utterance);
    } catch (error) {
      console.error('Error speaking:', error);
      setIsSpeaking(false);
    }
  };

  const stopSpeaking = () => {
    if (speechSynthesisRef.current) {
      speechSynthesisRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  const toggleVoiceAssistant = () => {
    setIsVoiceEnabled(!isVoiceEnabled);
    
    if (!isVoiceEnabled) {
      // Speak welcome message when enabling
      setTimeout(() => {
        speak('नमस्ते! मैं आपकी वॉइस असिस्टेंट हूं। किसी भी एलिमेंट पर कर्सर ले जाएं, मैं बताऊंगी यह क्या है');
      }, 500);
    } else {
      stopSpeaking();
      speak('वॉइस असिस्टेंट बंद हो गया है');
    }
  };

  const testVoice = () => {
    speak('यह वॉइस टेस्ट है। मैं ठीक काम कर रही हूं');
  };

  return (
    <div className="voice-assistant">
      <button
        className={`voice-assistant-btn ${isVoiceEnabled ? 'enabled' : ''} ${isSpeaking ? 'speaking' : ''}`}
        onClick={toggleVoiceAssistant}
        title={isVoiceEnabled ? 'Voice Assistant Enabled' : 'Enable Voice Assistant'}
      >
        {isSpeaking ? (
          <div className="speaking-indicator">
            <FiVolume2 />
            <div className="sound-waves">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        ) : (
          <FiVolumeX />
        )}
        <span className="assistant-text">
          {isVoiceEnabled ? 'वॉइस ऑन' : 'वॉइस ऑफ'}
        </span>
      </button>
      
      {/* Test voice button */}
      {isVoiceEnabled && (
        <button
          className="test-voice-btn"
          onClick={testVoice}
          title="Test Voice"
        >
          🎤 टेस्ट
        </button>
      )}
      
      {currentElement && isVoiceEnabled && (
        <div className="voice-tooltip">
          <div className="tooltip-content">
            <div className="tooltip-icon">🎤</div>
            <div className="tooltip-text">
              {getElementDescription(currentElement)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceAssistant;
