import React, { useState, useEffect } from 'react';
import { FiMic, FiMicOff } from 'react-icons/fi';
import './VoiceSearch.css';

const VoiceSearch = ({ onSearch }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if browser supports speech recognition and if HTTPS
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const isHttps = window.location.protocol === 'https:' || window.location.hostname === 'localhost';
    
    if (!SpeechRecognition) {
      setError('Voice search is not supported in this browser. Please use Chrome or Edge.');
    } else if (!isHttps) {
      setError('Voice search requires HTTPS connection or localhost for security reasons.');
    } else {
      setIsSupported(true);
    }
  }, []);

  const startListening = () => {
    if (!isSupported) {
      console.log('Voice search is not supported in this browser. Please try Chrome or Edge.');
      return;
    }

    // Check if SpeechRecognition is available
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error('Speech Recognition API not available');
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript('');
      console.log('Voice recognition started');
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setTranscript(transcript);
      console.log('Voice result:', transcript);
      
      // Auto-submit after getting result
      if (transcript.trim()) {
        setTimeout(() => {
          onSearch(transcript);
          stopListening();
        }, 1000);
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      
      if (event.error === 'no-speech') {
        console.log('No speech detected');
        // Don't show alert, just log it
      } else if (event.error === 'not-allowed') {
        console.log('Microphone access denied');
        // Show user-friendly message
        alert('Microphone access is required for voice search. Please allow microphone access in your browser settings.');
      } else if (event.error === 'network') {
        console.log('Network error occurred');
        alert('Network error occurred. Please check your internet connection.');
      } else if (event.error === 'service-not-allowed') {
        console.log('Speech recognition service not allowed');
        alert('Speech recognition is not allowed. Please check your browser settings.');
      } else {
        console.log('Voice search failed:', event.error);
        alert('Voice search failed. Please try again.');
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      console.log('Voice recognition ended');
    };

    recognition.onnomatch = (event) => {
      console.log('No speech match found');
      setIsListening(false);
    };

    recognition.onspeechstart = () => {
      console.log('Speech detected');
    };

    recognition.onspeechend = () => {
      console.log('Speech ended');
    };

    try {
      recognition.start();
    } catch (error) {
      console.error('Failed to start speech recognition:', error);
      setIsListening(false);
      alert('Failed to start voice search. Please check your browser settings.');
    }
  };

  const stopListening = () => {
    setIsListening(false);
    setTranscript('');
  };

  const handleClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  if (!isSupported) {
    return null;
  }

  return (
    <div className="voice-search">
      <button
        className={`voice-search-btn ${isListening ? 'listening' : ''} ${!isSupported ? 'disabled' : ''}`}
        onClick={handleClick}
        title={error || (isListening ? 'Stop listening' : 'Start voice search')}
        disabled={!isSupported}
      >
        {isListening ? <FiMicOff /> : <FiMic />}
        <span className="voice-search-text">
          {isListening ? 'Listening...' : 'Voice Search'}
        </span>
      </button>
      
      {transcript && (
        <div className="voice-transcript">
          <span className="transcript-text">"{transcript}"</span>
        </div>
      )}
      
      {error && (
        <div className="voice-error">
          {error}
        </div>
      )}
      
      {isListening && (
        <div className="voice-indicator">
          <div className="voice-wave"></div>
          <div className="voice-wave"></div>
          <div className="voice-wave"></div>
        </div>
      )}
    </div>
  );
};

export default VoiceSearch;
