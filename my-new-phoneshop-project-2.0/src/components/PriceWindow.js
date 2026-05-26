import React, { Component } from 'react';
import { FaCartPlus, FaHeart } from 'react-icons/fa';

export default class PriceWindow extends Component {
  state = {
    credit: 24,
    divide: 12,
    percent: 1.2
  };

  to24 = () => {
    this.setState({ credit: 24, divide: 12, percent: 1.2 });
  };

  to18 = () => {
    this.setState({ credit: 18, divide: 12, percent: 1.1 });
  };

  to12 = () => {
    this.setState({ credit: 12, divide: 12, percent: 1 }); // ✅ фикс
  };

  to6 = () => {
    this.setState({ credit: 6, divide: 6, percent: 1 }); // ✅ фикс
  };

  render() {
    const { item, AddToCart, AddToLikes } = this.props;
    const { credit, divide, percent } = this.state;

    // 🔐 защита
    const price = item.price || 0;
    const promo = item.promo || 0;

    return (
      <div className='pricewindow'>
        <h3>Товар: {item.name}</h3>

        <div className='texts'>
          <h5>В кредит: </h5>
          <h4>${(price * percent / credit).toFixed(2)} x {credit} Month</h4>

          <br /><br />

          <h5>В рассрочку: </h5>
          <h4>${(price / divide).toFixed(2)} x {divide} Month</h4>
        </div>

        <button className='tobtn' onClick={this.to6}>6</button>
        <button className='tobtn' onClick={this.to12}>12</button>
        <button className='tobtn' onClick={this.to18}>18</button>
        <button className='tobtn' onClick={this.to24}>24</button>

        <b>
          {price}$ 
          {promo > 0 && (
            <span className='promo'>
              {price + promo * (price / 100)}$
            </span>
          )}
        </b>

        <div className='ptexts'>
          <p><strong>Экспресс доставка:</strong> доставка за 3 часа.</p>
          <p><strong>Самовывоз:</strong> сегодня.</p>
          <p><strong>Доставка курьером:</strong> до завтра.</p>
        </div>

        <button className='tobuy' onClick={this.props.toBuy}>
          Buy now
        </button>

        <div className='addtocart' onClick={() => AddToCart(item)}>
          <FaCartPlus />
        </div>

        <div className='addtolike' onClick={() => AddToLikes(item)}>
          <FaHeart />
        </div>
      </div>
    );
  }
}
