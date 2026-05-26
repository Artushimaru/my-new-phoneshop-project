import React from 'react';

const ItemList = ({ items, onShowItem }) => {
  return (<div>
    <div className='itemlist'>
      <ul className='list'>
        {items.map(item => (
          <li onClick={() => onShowItem(item)} key={item.id}>
            <h3>{item.name}{item.specs?.color ? `-${item.specs.color}` : ''}</h3>
            <hr className='line'></hr>   
          </li>
        ))}
      </ul>
    </div></div>
  );
};

export default ItemList;
