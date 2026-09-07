import React, { useState, useEffect } from 'react';
import { FiCalendar, FiUsers, FiAward, FiClock, FiMapPin, FiTrendingUp, FiHeart, FiShare2 } from 'react-icons/fi';
import './EventSystem.css';

const EventSystem = () => {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Weekend Food Festival',
      description: 'Special discounts on all restaurants this weekend! Get up to 50% off on your favorite dishes.',
      type: 'festival',
      startDate: new Date('2024-01-20'),
      endDate: new Date('2024-01-21'),
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80',
      participants: 1247,
      maxParticipants: 5000,
      rewards: ['50% discount', 'Free delivery', 'Exclusive items'],
      status: 'active',
      location: 'All Restaurants',
      organizer: 'QuickBite'
    },
    {
      id: 2,
      title: 'Pizza Making Contest',
      description: 'Show off your pizza making skills! Win amazing prizes and get featured on our homepage.',
      type: 'contest',
      startDate: new Date('2024-01-25'),
      endDate: new Date('2024-01-25'),
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80',
      participants: 89,
      maxParticipants: 100,
      rewards: ['₹5000 cash prize', 'Free pizza for a month', 'QuickBite VIP status'],
      status: 'upcoming',
      location: 'Downtown Kitchen',
      organizer: 'Pizza Palace'
    },
    {
      id: 3,
      title: 'Healthy Eating Challenge',
      description: 'Join our 7-day healthy eating challenge. Track your meals and win wellness rewards!',
      type: 'challenge',
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-01-21'),
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80',
      participants: 523,
      maxParticipants: 1000,
      rewards: ['Nutrition consultation', 'Healthy meal plans', 'Fitness tracker'],
      status: 'active',
      location: 'Online',
      organizer: 'QuickBite Wellness'
    },
    {
      id: 4,
      title: 'Street Food Carnival',
      description: 'Experience the best street food from around the world in one place!',
      type: 'carnival',
      startDate: new Date('2024-01-28'),
      endDate: new Date('2024-01-30'),
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80',
      participants: 2341,
      maxParticipants: 10000,
      rewards: ['Food vouchers', 'Meet chefs', 'Live cooking demos'],
      status: 'upcoming',
      location: 'City Center',
      organizer: 'Street Food Association'
    }
  ]);

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEvents = events.filter(event => {
    const matchesFilter = filter === 'all' || event.type === filter;
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#28a745';
      case 'upcoming': return '#007bff';
      case 'completed': return '#6c757d';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return '🔴 Live Now';
      case 'upcoming': return '🟡 Coming Soon';
      case 'completed': return '⚪ Completed';
      case 'cancelled': return '❌ Cancelled';
      default: return status;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'festival': return '🎉';
      case 'contest': return '🏆';
      case 'challenge': return '🎯';
      case 'carnival': return '🎪';
      case 'workshop': return '👨‍🍳';
      case 'tasting': return '🍽️';
      default: return '📅';
    }
  };

  const getDaysLeft = (endDate) => {
    const now = new Date();
    const end = new Date(endDate);
    const diffTime = end - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Ended';
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    return `${diffDays} days left`;
  };

  const getParticipantProgress = (participants, maxParticipants) => {
    return (participants / maxParticipants) * 100;
  };

  const handleJoinEvent = (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (event && event.participants < event.maxParticipants) {
      // Update participants count
      setEvents(prev => prev.map(e => 
        e.id === eventId 
          ? { ...e, participants: e.participants + 1 }
          : e
      ));
      
      // Show success message
      alert(`Successfully joined ${event.title}!`);
    }
  };

  const handleShareEvent = (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (event) {
      const shareText = `Check out this amazing event: ${event.title} - ${event.description}`;
      if (navigator.share) {
        navigator.share({
          title: event.title,
          text: shareText,
          url: window.location.href
        });
      } else {
        // Fallback for browsers that don't support Web Share API
        navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
        alert('Event link copied to clipboard!');
      }
    }
  };

  return (
    <div className="event-system">
      <div className="event-header">
        <h2>🎊 Events & Contests</h2>
        <p>Join amazing food events, contests, and festivals!</p>
      </div>

      <div className="event-controls">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Events
          </button>
          <button
            className={`filter-tab ${filter === 'festival' ? 'active' : ''}`}
            onClick={() => setFilter('festival')}
          >
            🎉 Festivals
          </button>
          <button
            className={`filter-tab ${filter === 'contest' ? 'active' : ''}`}
            onClick={() => setFilter('contest')}
          >
            🏆 Contests
          </button>
          <button
            className={`filter-tab ${filter === 'challenge' ? 'active' : ''}`}
            onClick={() => setFilter('challenge')}
          >
            🎯 Challenges
          </button>
        </div>
      </div>

      <div className="events-grid">
        {filteredEvents.map((event) => (
          <div key={event.id} className="event-card">
            <div className="event-image">
              <img src={event.image} alt={event.title} />
              <div className="event-type-badge">
                {getTypeIcon(event.type)} {event.type}
              </div>
              <div className="event-status" style={{ backgroundColor: getStatusColor(event.status) }}>
                {getStatusText(event.status)}
              </div>
            </div>

            <div className="event-content">
              <h3>{event.title}</h3>
              <p>{event.description}</p>

              <div className="event-meta">
                <div className="event-date">
                  <FiCalendar />
                  <span>{new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}</span>
                </div>
                <div className="event-location">
                  <FiMapPin />
                  <span>{event.location}</span>
                </div>
                <div className="event-organizer">
                  <FiUsers />
                  <span>By {event.organizer}</span>
                </div>
              </div>

              <div className="event-progress">
                <div className="participants-info">
                  <span className="participants-count">
                    <FiUsers /> {event.participants.toLocaleString()} / {event.maxParticipants.toLocaleString()}
                  </span>
                  <span className="days-left">
                    <FiClock /> {getDaysLeft(event.endDate)}
                  </span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${getParticipantProgress(event.participants, event.maxParticipants)}%` }}
                  />
                </div>
              </div>

              <div className="event-rewards">
                <h4>🎁 Rewards:</h4>
                <div className="rewards-list">
                  {event.rewards.map((reward, index) => (
                    <span key={index} className="reward-tag">{reward}</span>
                  ))}
                </div>
              </div>

              <div className="event-actions">
                <button
                  className="join-btn"
                  onClick={() => handleJoinEvent(event.id)}
                  disabled={event.participants >= event.maxParticipants}
                >
                  {event.participants >= event.maxParticipants ? 'Full' : 'Join Event'}
                </button>
                <button
                  className="share-btn"
                  onClick={() => handleShareEvent(event.id)}
                >
                  <FiShare2 /> Share
                </button>
                <button
                  className="details-btn"
                  onClick={() => setSelectedEvent(event)}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="no-events">
          <div className="no-events-icon">📅</div>
          <h3>No Events Found</h3>
          <p>Try adjusting your search or filters to find events.</p>
        </div>
      )}

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="event-modal-overlay">
          <div className="event-modal">
            <div className="modal-header">
              <h3>{selectedEvent.title}</h3>
              <button
                className="close-modal"
                onClick={() => setSelectedEvent(null)}
              >
                ×
              </button>
            </div>

            <div className="modal-content">
              <div className="modal-image">
                <img src={selectedEvent.image} alt={selectedEvent.title} />
              </div>

              <div className="modal-info">
                <div className="event-description">
                  <h4>About This Event</h4>
                  <p>{selectedEvent.description}</p>
                </div>

                <div className="event-details-grid">
                  <div className="detail-item">
                    <h5>📅 Date & Time</h5>
                    <p>{new Date(selectedEvent.startDate).toLocaleString()} - {new Date(selectedEvent.endDate).toLocaleString()}</p>
                  </div>
                  <div className="detail-item">
                    <h5>📍 Location</h5>
                    <p>{selectedEvent.location}</p>
                  </div>
                  <div className="detail-item">
                    <h5>👥 Participants</h5>
                    <p>{selectedEvent.participants.toLocaleString()} / {selectedEvent.maxParticipants.toLocaleString()} joined</p>
                  </div>
                  <div className="detail-item">
                    <h5>🎁 Rewards</h5>
                    <ul>
                      {selectedEvent.rewards.map((reward, index) => (
                        <li key={index}>{reward}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="modal-actions">
                  <button
                    className="modal-join-btn"
                    onClick={() => {
                      handleJoinEvent(selectedEvent.id);
                      setSelectedEvent(null);
                    }}
                    disabled={selectedEvent.participants >= selectedEvent.maxParticipants}
                  >
                    {selectedEvent.participants >= selectedEvent.maxParticipants ? 'Event Full' : 'Join Now'}
                  </button>
                  <button
                    className="modal-share-btn"
                    onClick={() => handleShareEvent(selectedEvent.id)}
                  >
                    <FiShare2 /> Share Event
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventSystem;
