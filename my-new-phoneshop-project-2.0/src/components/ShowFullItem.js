import React, { Component } from 'react';
import PriceWindow from './PriceWindow';
import Descriptions from './Descriptions';
import Reviews from './Reviews';
import ShowReviews from './ShowReviews';
import ToBuy from './ToBuy';

export default class ShowFullItem extends Component {
  constructor(props) {
    super(props);
    this.state = {
      slideIndex: 0,
      showModal: true,
      tobuy: false
    };
  }

  toBuy = () => {
    this.setState(prev => ({ tobuy: !prev.tobuy }));
  };

  closeModal = () => {
    this.setState({ showModal: false }, () => {
      this.props.offShowItem();
    });
  };

  nextSlide = () => {
    const images = this.props.item.img || [];
    if (images.length === 0) return;

    this.setState(prev => ({
      slideIndex: (prev.slideIndex + 1) % images.length
    }));
  };

  previousSlide = () => {
    const images = this.props.item.img || [];
    if (images.length === 0) return;

    this.setState(prev => ({
      slideIndex:
        prev.slideIndex === 0 ? images.length - 1 : prev.slideIndex - 1
    }));
  };

  render() {
    const item = this.props.item;

    // 🔐 защита
    const images = item.img || [];
    const reviews = item.review || [];

    const { slideIndex, showModal } = this.state;

    return (
      <div className='modal-container'>
        <div className='modal-content'>
          <div className='info1'>
            {showModal && (
              <div className='container'>
                <a href='#header'>
                  <span className='close-btn' onClick={this.closeModal}>
                    &times;
                  </span>
                </a>

                <div className='info1'>
                  <h3>{item.name}</h3>

                  <div className='slider'>
                    {images.length > 0 ? (
                      images.map((img, index) => (
                        <div
                          className='item'
                          key={index}
                          style={{
                            display: index === slideIndex ? 'block' : 'none'
                          }}
                        >
                          <img
                            className='sfimg'
                            src={process.env.PUBLIC_URL + "/img/" + img}
                            alt="img"
                          />
                        </div>
                      ))
                    ) : (
                      <img
                        className='sfimg'
                        src={process.env.PUBLIC_URL + "/img/default.jpg"}
                        alt="default"
                      />
                    )}

                    <a className='sfprevious' onClick={this.previousSlide}>
                      &#10094;
                    </a>
                    <a className='sfnext' onClick={this.nextSlide}>
                      &#10095;
                    </a>
                  </div>
                </div>

                <PriceWindow
                  toBuy={this.toBuy}
                  item={item}
                  AddToCart={this.props.AddToCart}
                  AddToLikes={this.props.AddToLikes}
                />

                {this.state.tobuy && <ToBuy toBuy={this.toBuy} />}

                <Descriptions item={item} />

                <ShowReviews review={reviews} />

                <Reviews
                  id={item._id} // ✅ фикс
                  handleAddReview={this.props.handleAddReview}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}
