import React, { useState } from 'react';
import { useReview } from '../context/ReviewContext';
import { useAuth } from '../context/AuthContext';
import { FiStar, FiThumbsUp, FiEdit2, FiTrash2, FiCamera, FiX } from 'react-icons/fi';
import './ReviewSystem.css';

const ReviewSystem = ({ restaurantId }) => {
  const { 
    reviews, 
    getReviewsByRestaurant, 
    getAverageRating, 
    getTotalReviews, 
    addReview, 
    updateReview, 
    deleteReview, 
    markHelpful, 
    hasUserReviewed, 
    getUserReview, 
    getRatingDistribution 
  } = useReview();
  
  const { isLoggedIn, user } = useAuth();
  const [showAddReview, setShowAddReview] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [formData, setFormData] = useState({
    rating: 5,
    comment: '',
    photos: []
  });
  const [previewPhotos, setPreviewPhotos] = useState([]);

  const restaurantReviews = getReviewsByRestaurant(restaurantId);
  const averageRating = getAverageRating(restaurantId);
  const totalReviews = getTotalReviews(restaurantId);
  const ratingDistribution = getRatingDistribution(restaurantId);
  const userHasReviewed = isLoggedIn && hasUserReviewed(restaurantId, user?.email);
  const userReview = getUserReview(restaurantId);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isLoggedIn) {
      alert('Please login to write a review');
      return;
    }

    const reviewData = {
      restaurantId,
      userId: user.email,
      userName: user.name || user.email,
      rating: formData.rating,
      comment: formData.comment,
      photos: previewPhotos
    };

    if (editingReview) {
      updateReview(editingReview.id, reviewData);
      setEditingReview(null);
    } else {
      addReview(reviewData);
    }

    setFormData({ rating: 5, comment: '', photos: [] });
    setPreviewPhotos([]);
    setShowAddReview(false);
  };

  const handleEdit = () => {
    if (userReview) {
      setFormData({
        rating: userReview.rating,
        comment: userReview.comment,
        photos: userReview.photos || []
      });
      setPreviewPhotos(userReview.photos || []);
      setEditingReview(userReview);
      setShowAddReview(true);
    }
  };

  const handleDelete = () => {
    if (userReview && window.confirm('Are you sure you want to delete your review?')) {
      deleteReview(userReview.id);
    }
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    const newPhotos = files.slice(0, 3); // Max 3 photos
    
    newPhotos.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewPhotos(prev => [...prev, e.target.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (index) => {
    setPreviewPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const renderStars = (rating, interactive = false, onChange = null) => {
    return (
      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <FiStar
            key={star}
            className={`star ${star <= rating ? 'filled' : ''} ${interactive ? 'interactive' : ''}`}
            onClick={() => interactive && onChange(star)}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="review-system">
      <div className="review-summary">
        <div className="rating-overview">
          <div className="average-rating">
            <span className="rating-number">{averageRating}</span>
            {renderStars(Math.round(averageRating))}
            <span className="total-reviews">({totalReviews} reviews)</span>
          </div>
          
          <div className="rating-distribution">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="rating-bar">
                <span className="rating-label">{rating}★</span>
                <div className="bar-container">
                  <div 
                    className="bar-fill" 
                    style={{ width: `${totalReviews > 0 ? (ratingDistribution[rating] / totalReviews) * 100 : 0}%` }}
                  />
                </div>
                <span className="rating-count">{ratingDistribution[rating]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="review-actions">
          {isLoggedIn && (
            <>
              {!userHasReviewed ? (
                <button 
                  className="add-review-btn"
                  onClick={() => setShowAddReview(true)}
                >
                  Write a Review
                </button>
              ) : (
                <div className="user-review-actions">
                  <button className="edit-review-btn" onClick={handleEdit}>
                    <FiEdit2 /> Edit
                  </button>
                  <button className="delete-review-btn" onClick={handleDelete}>
                    <FiTrash2 /> Delete
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {(showAddReview || editingReview) && (
        <div className="review-modal-overlay">
          <div className="review-modal">
            <div className="modal-header">
              <h3>{editingReview ? 'Edit Review' : 'Write a Review'}</h3>
              <button 
                className="close-modal"
                onClick={() => {
                  setShowAddReview(false);
                  setEditingReview(null);
                  setFormData({ rating: 5, comment: '', photos: [] });
                  setPreviewPhotos([]);
                }}
              >
                <FiX />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="review-form">
              <div className="form-group">
                <label>Rating</label>
                {renderStars(formData.rating, true, (rating) => 
                  setFormData(prev => ({ ...prev, rating }))
                )}
              </div>

              <div className="form-group">
                <label>Your Review</label>
                <textarea
                  value={formData.comment}
                  onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
                  placeholder="Share your experience with this restaurant..."
                  required
                  rows={4}
                />
              </div>

              <div className="form-group">
                <label>Add Photos (Max 3)</label>
                <div className="photo-upload">
                  <input
                    type="file"
                    id="photos"
                    multiple
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    style={{ display: 'none' }}
                  />
                  <label htmlFor="photos" className="photo-upload-btn">
                    <FiCamera /> Add Photos
                  </label>
                  
                  <div className="photo-preview">
                    {previewPhotos.map((photo, index) => (
                      <div key={index} className="preview-item">
                        <img src={photo} alt={`Preview ${index + 1}`} />
                        <button 
                          type="button"
                          className="remove-photo"
                          onClick={() => removePhoto(index)}
                        >
                          <FiX />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-review-btn">
                  {editingReview ? 'Update Review' : 'Submit Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="reviews-list">
        {restaurantReviews.length === 0 ? (
          <div className="no-reviews">
            <p>No reviews yet. Be the first to review!</p>
          </div>
        ) : (
          restaurantReviews.map((review) => (
            <div key={review.id} className="review-item">
              <div className="review-header">
                <div className="reviewer-info">
                  <span className="reviewer-name">{review.userName}</span>
                  {renderStars(review.rating)}
                </div>
                <span className="review-date">
                  {new Date(review.date).toLocaleDateString()}
                </span>
              </div>

              <p className="review-comment">{review.comment}</p>

              {review.photos && review.photos.length > 0 && (
                <div className="review-photos">
                  {review.photos.map((photo, index) => (
                    <img 
                      key={index} 
                      src={photo} 
                      alt={`Review photo ${index + 1}`}
                      className="review-photo"
                    />
                  ))}
                </div>
              )}

              <div className="review-footer">
                <button 
                  className="helpful-btn"
                  onClick={() => markHelpful(review.id)}
                >
                  <FiThumbsUp /> Helpful ({review.helpful})
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewSystem;
