import React, { Component } from 'react';

export default class SliderItem extends Component {
  render() {
    const { item, onShowItem } = this.props;

    // protection
    const img = item.img?.[0] || 'no-image.jpg';
    const promo = item.promo || 0;
    const specs = item.specs || {};
    const memory = specs.memory || [];
    const color = specs.color || '';

    return (
      <div className='slideritem'>
        <a href='#header' onClick={() => onShowItem(item)}>
          
          {promo >= 1 && (
            <div className='promos'>- {promo}%</div>
          )}

          <img
            alt="Product image"
            src={item.src ? "./img/" + img : img}
          />

          {item.type === 'phone' ? (
            <h2>
              {item.name}
              {memory.length > 0 && `${memory[0]}/${memory[1]}`}
              {color && `${color}`}
            </h2>
          ) : (
            <h2>{item.name}</h2>
          )}

        </a>
      </div>
    );
  }
}
