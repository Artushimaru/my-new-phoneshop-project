import React, { Component } from 'react';
import SliderItem from './SliderItem';

export default class Items extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentPage: 0,
      itemsPerPage: 4,
    };
  }

  handleNextPage = () => {
    this.setState(prev => ({
      currentPage: prev.currentPage + 1
    }));
  };

  handlePrevPage = () => {
    this.setState(prev => ({
      currentPage: prev.currentPage - 1
    }));
  };

  render() {
    const { items } = this.props;
    const { currentPage, itemsPerPage } = this.state;

    // 🔐 защита
    const safeItems = items || [];

    const startIndex = currentPage * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    const itemsToShow = safeItems.slice(startIndex, endIndex);

    return (
      <div className='slidermain'>
        {itemsToShow.map(el => (
          <SliderItem
            key={el._id || el.id} // ✅ фикс
            item={el}
            onShowItem={this.props.onShowItem}
          />
        ))}

        <div className='slbtnsys'>
          <button
            className='slbtnsysp'
            onClick={this.handlePrevPage}
            disabled={currentPage === 0}
          >
            🠔
          </button>

          <button
            className='slbtnsysn'
            onClick={this.handleNextPage}
            disabled={endIndex >= safeItems.length}
          >
            🠖
          </button>
        </div>
      </div>
    );
  }
}
