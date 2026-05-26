import React, { Component } from 'react';

export default class ShowReviews extends Component {
  render() {

    const reviews = this.props.review || [];

    function renderStars(rating) {
      const stars = [];
      const safeRating = rating || 0;

      for (let i = 0; i < safeRating; i++) {
        stars.push(<span key={i}>★</span>);
      }
      return stars;
    }

    return (        
      <div className='review-window'>            
        <h3>Отзывы:</h3>

        {reviews.length === 0 ? (
          <p>Пока нет отзывов</p>
        ) : (
          <div>
            {reviews.map((review, index) => (
              <div
                key={review._id || index} // ✅ фикс
                className="review-item"
              >
                <p className='p'>
                  <strong>Автор:</strong> {review.name || 'Аноним'}
                </p>

                <p className='p'>
                  <strong>Оценка:</strong> {renderStars(review.rating)}
                </p>

                <p className='p'>
                  <strong>Текст:</strong> {review.text}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    );
  }
}
