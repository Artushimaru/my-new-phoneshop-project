import React, { Component } from 'react';

export default class Reviews extends Component {
  constructor(props) {
    super(props);
    this.state = {
      rating: 0,
      reviewText: '',
      author: ''
    };
  }

  handleRatingChange = (value) => {
    this.setState({ rating: value });
  };

  handleReviewTextChange = (e) => {
    this.setState({ reviewText: e.target.value });
  };

  handleAuthorChange = (e) => {
    this.setState({ author: e.target.value });
  };

 handleSubmit = () => {
  const { rating, reviewText, author } = this.state;

  if (reviewText.trim() === '') {
    alert('Введите текст отзыва');
    return;
  }

  if (rating === 0) {
    alert('Поставьте оценку');
    return;
  }

  const itemId = this.props._id || this.props.id;

  this.props.handleAddReview(itemId, {
    name: author || 'Аноним',
    rating: rating,
    text: reviewText
  });

  this.setState({ rating: 0, reviewText: '', author: '' });
};


  render() {
    const { rating, reviewText, author } = this.state;

    return (
      <div className='review'>
        <div className="desc-rating-area">
        <div className="rating-area">
  {[...Array(5)].map((_, index) => {
    const value = index + 1;
    return (
      <React.Fragment key={value}>
        <input
          type="radio"
          id={`star-${value}`}
          name="rating"
          value={value}
          checked={rating === value}
          onChange={() => this.handleRatingChange(value)}
        />        
        <label htmlFor={`star-${value}`} title={`Оценка ${value }`}></label>
      </React.Fragment>
    );
  })}
</div>

        </div>
        <textarea
          value={reviewText}
          onChange={this.handleReviewTextChange}
          placeholder="Введите ваш отзыв"
        ></textarea>
        <input 
          value={author}
          onChange={this.handleAuthorChange}
          placeholder="Введите ваше имя"></input>
        <button  onClick={this.handleSubmit}>Go</button>
      </div>
    );
  }
}
