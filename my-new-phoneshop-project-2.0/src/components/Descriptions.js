import React, { Component } from 'react'

export default class Descriptions extends Component {
  render() {
    const item = this.props.item;
    const specs = item.specs || {};
    
    return (
      <div className='description'><div className='descriptioncontent'>
        <h2>Общие характеристики: </h2>
        {item.type === 'phone' ? <div>
        <div className='info-row'>
          <h3 className='h3'><span>Цвет:</span></h3>
          <h4 className='h4'>{specs.color || 'Не указано'}</h4>
        </div>
        <div className='info-row'>
          <h3 className='h3'><span>Процессор:</span></h3>
          <h4 className='h4'>{specs.processor || 'Не указано'}</h4>
        </div>
        <div className='info-row'>
          <h3 className='h3'><span>Объем батареи:</span></h3>
          <h4 className='h4'>{specs.battery || 'Не указано'} М.а.ч.</h4>
        </div>
        <div className='info-row'>
          <h3 className='h3'><span>Объем встроенной памяти на:</span></h3>
          <h4 className='h4'>{specs.memory?.[1] || 'Не указано'}ГБ</h4>
        </div>
        <div className='info-row'>
          <h3 className='h3'>Объем оперативной памяти на:</h3>
          <h4 className='h4'>{specs.memory?.[0] || 'Не указано'}ГБ</h4>
        </div>
      
      <div className='info-row'>
        <h3 className='h3'><span>Количество мегапикселей передней камеры:</span></h3>
        <h4 className='h4'>{specs.camera?.[0] || 'Не указано'}</h4>
      </div>
      <div className='info-row'>
        <h3 className='h3'><span>Количество мегапикселей задней камеры:</span></h3>
        <h4 className='h4'>{specs.camera?.[1] || 'Не указано'}</h4>
      </div>
      <div className='info-row'>
        <h3 className='h3'><span>{specs.display?.[0] || 'Не указано'} матрица на {specs.display?.[1] || 'Не указано'} писелей с частотой обновления в {specs.display?.[2] || 'Не указано'} герц.</span></h3>
      </div>
      <div className='info-row'>
        <h3 className='h3'><span>Подробная информация:</span></h3>
      </div>
      <div className='info-row'>
        <p>{item.description || 'Описание отсутствует'}</p>
      </div>
        </div>: 
        <div>
          <div className='info-row'>
          <h3 className='h3'><span>Размеры амбюшур:</span></h3>
          <h4 className='h4'>{specs.sizes || 'Не указано'}</h4>
        </div>
        <div className='info-row'>
          <h3 className='h3'><span>Система активного шумадовленя:</span></h3>
          <h4 className='h4'>{specs.activeNoise?.[0] ? 'Да':' Нет'}</h4>
        </div>
        <div className='info-row'>
          <h3 className='h3'><span>Объем батареи:</span></h3>
          <h4 className='h4'>{specs.battery || 'Не указано'} М.а.ч.</h4>
        </div>
        <div className='info-row'>
          <h3 className='h3'><span>Время работы:</span></h3>
          <h4 className='h4'>{specs.activeNoise?.[2] || 'Не указано'}</h4>
        </div>{specs.activeNoise && 
          <div className='info-row'>
            <h3 className='h3'>Время работы с активным шума подавлением:</h3>
            <h4 className='h4'>{specs.activeNoise?.[1] || 'Не указано'}</h4>
          </div>
        }
        
      
      <div className='info-row'>
        <h3 className='h3'><span>Мощность динамиков:</span></h3>
        <h4 className='h4'>{specs.dinamic?.[0] || 'Не указано'}</h4>
      </div>
      <div className='info-row'>
        <h3 className='h3'><span>Подробная информация:</span></h3>
      </div>
      <div className='info-row'>
        <p>{item.description || 'Описание отсутствует'}</p>
      </div>  
        </div>}
        
    </div></div>
    
    )
  }
}
