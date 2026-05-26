import React, { Component } from 'react';

export default class ToBuy extends Component {
  render() {
    return (
      <div className='buywindow'>
        <svg onClick={this.props.toBuy} className='exit' xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
          <path fill="#000" d="M9.414 8l4.293-4.293a1 1 0 0 0-1.414-1.414L8 6.586 3.707 2.293a1 1 0 0 0-1.414 1.414L6.586 8l-4.293 4.293a1 1 0 0 0 1.414 1.414L8 9.414l4.293 4.293a1 1 0 0 0 1.414-1.414L9.414 8z" />
        </svg>
        <h3>Заполните данные</h3>
        <div className='buyinputs'>
            <input className='buyinput' placeholder='ФИО' />
            <input className='buyinput' placeholder='ИИН' />
            <input className='buyinput'
            type="tel"
            id="phoneNumber"
            name="phoneNumber"
            placeholder="Введите номер телефона"
            />
            <input className='buyinput' placeholder='Эл. Почта' />
        </div>


        <form>
          <label>Express доставка за $4.99<input className='radio' type='radio' name='delivery' /></label><br/>
          <label>Доставка автокурьером(бесплатно)<input className='radio' type='radio' name='delivery' /></label><br/>
          <label>Самовызов в любой филиал<input className='radio' type='radio' name='delivery' /></label><br/>
        </form>
        <button className='BuyButton'>Продолжить</button>
        
      </div>
    )
  }
}
