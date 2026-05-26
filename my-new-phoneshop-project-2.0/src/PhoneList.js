import React, { Component } from 'react';
import axios from 'axios';

class PhoneList extends Component {
  constructor(props) {
    super(props);
    this.state = {
        items: []
    };
  }

  componentDidMount() {
    axios.get('/items') // Эндпоинт, с которого вы получаете данные
      .then(response => {
        this.setState({ items: response.data });
      })
      .catch(error => {
        console.error('Ошибка получения данных: ' + error);
      });
  }

  render() {
    return (
      <div>
        <h2>Список смартфонов</h2>
        <ul>
          {this.state.items.map(items => (
            <li key={items.id}>
              {items.name} - {items.price}$
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default PhoneList;
