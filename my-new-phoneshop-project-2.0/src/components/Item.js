import React, { Component } from 'react';
import { FaCartPlus, FaHeart, FaMinus } from "react-icons/fa";

export default class Item extends Component {
  render() {
    const item = this.props.item;

    // 🔐 Безопасные данные
    const reviews = item.review || [];
    const img = item.img?.[0] || "default.jpg";
    const specs = item.specs || {};

    const memory = specs.memory || [];
    const color = specs.color || "";

    // ⭐ рейтинг
    let totalRating = 0;
    if (reviews.length > 0) {
      totalRating =
        reviews.reduce((acc, review) => acc + (review.rating || 0), 0) /
        reviews.length;
    }

    return (
      item.type === "phone" ? (
        <div className='item'>
          <a href='#header' onClick={() => this.props.onShowItem(item)}>
            
            {item.promo >= 1 && <div className='promos'>- {item.promo}%</div>}

            <img alt="img" src={"./img/" + img} />

            <h2>
              {item.name}{" "}
              {memory[0] || ""}/{memory[1] || ""} {color}
            </h2>

            <b>
              {item.price}$ 
              {item.promo >= 1 && (
                <span className='promo'>
                  {item.price + item.promo * (item.price / 100)}$
                </span>
              )}
            </b>

            <div className='rating'>
              <strong>★</strong> {totalRating.toFixed(1)}
            </div>

          </a>

          {this.props.isAdmin && (
            <div className='minus' onClick={() => this.props.deleteItem(item._id)}>
              <FaMinus />
            </div>
          )}

          <div className='addtocart' onClick={() => this.props.AddToCart(item)}>
            <FaCartPlus />
          </div>

          <div className='addtolike' onClick={() => this.props.AddToLikes(item)}>
            <FaHeart />
          </div>
        </div>
      ) : (
        <div className='item'>
          <a href='#header' onClick={() => this.props.onShowItem(item)}>
            
            {item.promo >= 1 && <div className='promos'>- {item.promo}%</div>}

            <img alt="img" src={"./img/" + img} />

            <h2>{item.name}</h2>

            <b>
              {item.price}$ 
              {item.promo >= 1 && (
                <span className='promo'>
                  {item.price + item.promo * (item.price / 100)}$
                </span>
              )}
            </b>

            <div className='rating'>
              <strong>★</strong> {totalRating.toFixed(1)}
            </div>

          </a>

          {this.props.isAdmin && (
            <div className='minus' onClick={() => this.props.deleteItem(item._id)}>
              <FaMinus />
            </div>
          )}

          <div className='addtocart' onClick={() => this.props.AddToCart(item)}>
            <FaCartPlus />
          </div>

          <div className='addtolike' onClick={() => this.props.AddToLikes(item)}>
            <FaHeart />
          </div>
        </div>
      )
    );
  }
}
