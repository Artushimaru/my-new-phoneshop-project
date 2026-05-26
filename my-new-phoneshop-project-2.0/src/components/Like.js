import React, { Component } from 'react'
import { FaTrash} from "react-icons/fa";
export default class Like extends Component {
  render() {    
    return (
      <div className='item'>
            <img alt="Описание изображения" src={"./img/" + this.props.item.img[0]}></img>
            <h2>{this.props.item.name} {this.props.item.color}</h2>
            <FaTrash className='del-like' onClick={() => this.props.DelLikes(this.props.item.id)}/>
            <b>{this.props.item.price}$</b>
            <hr className='line'></hr>                 
      </div>      
    )
  }
}
