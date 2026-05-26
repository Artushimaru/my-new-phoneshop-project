import React, { Component } from 'react';

export default class Infocarusel extends Component {
  constructor(props) {
    super(props);
    this.state = {
      slideIndex: 0,
    };
  }

  componentDidMount() {
    this.slideInterval = setInterval(this.nextSlide, 5000);
  }

  componentWillUnmount() {
    clearInterval(this.slideInterval);
  }

  nextSlide = () => {
    const images = this.props.caruselimg || [];

    if (images.length === 0) return; // 🔐 защита

    this.setState(prev => ({
      slideIndex: (prev.slideIndex + 1) % images.length
    }));
  };

  previousSlide = () => {
    const images = this.props.caruselimg || [];

    if (images.length === 0) return;

    this.setState(prev => ({
      slideIndex:
        prev.slideIndex === 0
          ? images.length - 1
          : prev.slideIndex - 1
    }));
  };

  render() {
    const images = this.props.caruselimg || [];
    const { slideIndex } = this.state;

    if (images.length === 0) {
      return <div>Нет изображений</div>;
    }

    return (
      <div id='news' className='modal-container'>
        <div className="slider">
          {images.map((image, index) => (
            <div
              className="item"
              key={index}
              style={{ display: index === slideIndex ? 'block' : 'none' }}
            >
              <img src={"./img/" + image} alt={`Slide ${index + 1}`} />
            </div>
          ))}

          <button className="previous" onClick={this.previousSlide}>
            🠔
          </button>

          <button className="next" onClick={this.nextSlide}>
            🠖
          </button>
        </div>
      </div>
    );
  }
}
