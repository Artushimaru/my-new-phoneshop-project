import React, { Component } from 'react'
import Item from './Item'

export default class Items extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentPage: 0,
      itemsPerPage: 12,
    };
  }

  handleNextPage = () => {
    this.setState(prevState => ({
      currentPage: prevState.currentPage + 1
    }));
  };

  handlePrevPage = () => {
    this.setState(prevState => ({
      currentPage: prevState.currentPage - 1
    }));
  };

  render() {
    const { items } = this.props;
    const { currentPage, itemsPerPage } = this.state;

    const startIndex = currentPage * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const itemsToShow = items.slice(startIndex, endIndex);

    return (
      <main>
        {itemsToShow.map(el =>(
            <Item deleteItem={this.props.deleteItem} isAdmin={this.props.isAdmin} onShowItem={this.props.onShowItem} AddToCart={this.props.AddToCart} AddToLikes={this.props.AddToLikes} key={el.id} item={el}/>
        ))}
        <div className='btnsys'><a href='#header'>
          <button className='btnsysp' onClick={this.handlePrevPage} disabled={currentPage === 0}>🠔</button>
          <button className='btnsysn' onClick={this.handleNextPage} disabled={endIndex >= items.length}>🠖</button></a>
        </div>
        
      </main>
    )
  }
}
