import React, { useState } from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

const Filter = ({ onFilterChange }) => {
  const [priceRange, setPriceRange] = useState([100, 2000]);
  const [selectedRAM, setSelectedRAM] = useState("all");
  const [selectedMemory, setSelectedMemory] = useState("all");
  const [selectedOS, setSelectedOS] = useState('all');
  const [selectedDisplay, setSelectedDisplay] = useState("all");
  const [selectedDiagonal, setSelectedDiagonal] = useState("all");
  const [selectedBattery, setSelectedBattery] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const handlePriceChange = (value) => {
    setPriceRange(value);
  };
  
  const handleRAMChange = (event) => {
    setSelectedRAM(event.target.value);
  };
  
  const handleMemoryChange = (event) => {
    setSelectedMemory(event.target.value);
  };

  const handleOSChange = (event) =>{
    setSelectedOS(event.target.value);
  }
  


  const handleDisplayChange = (event) => {
    setSelectedDisplay(event.target.value);
  };
  
  const handleDiagonalChange = (event) => {
    setSelectedDiagonal(event.target.value);
  };

  const handleBatteryChange = (event) =>{
    setSelectedBattery(event.target.value);
  }
  const handleTypeChange = (event) =>{
    setSelectedType(event.target.value);
  }
  return (
    <div className='filters'> 
      <div className='selects'>
        <select name="RAM" defaultValue="" onChange={handleRAMChange}>
          <option value="" disabled>Оперативная память</option>
          <option value="all">всё</option>
          <option value="6">6GB</option>
          <option value="8">8GB</option>
          <option value="12">12GB</option>
        </select>
        <select name="Memory" defaultValue="" onChange={handleMemoryChange}>
          <option value="" disabled>Встроенная память</option>
          <option value="all">всё</option>
          <option value="128">128GB</option>
          <option value="256">256GB</option>
          <option value="512">512GB</option>
          <option value="1024">1024GB</option>
        </select>
        <select name="OS" defaultValue="" onChange={handleOSChange}>
          <option value="" disabled>тип OS</option>
          <option value="all">всё</option>
          <option value="Android">Android</option>
          <option value="IOS">IOS</option>
        </select>
        <select name="Display" defaultValue="" onChange={handleDisplayChange}>
          <option value="" disabled>Экран</option>
          <option value="all">всё</option>
          <option value="OLED">OLED</option>
          <option value="AMOLED">AMOLED</option>
          <option value="SUPERAMOLED">SUPERAMOLED</option>
          <option value="IPS">IPS</option>
        </select>
        <select name="Diagonal" defaultValue="" onChange={handleDiagonalChange}>
          <option value="" disabled>Диагональ</option>
          <option value="all">всё</option>
          <option value="<6.0">до 6.0</option>
          <option value="<7.0>">до 7.0</option>
          <option value=">7.0">больше 7.0</option>
        </select>
        <select name="Battery" defaultValue="" onChange={handleBatteryChange}>
          <option value="" disabled>Батарея</option>
          <option value="all">всё</option>
          <option value="<3000">до 3000</option>
          <option value="<4500">до 4500</option>
          <option value=">4500">больше 4500</option>
        </select>
        <select name='type' defaultValue="" onChange={handleTypeChange}>
          <option value="" disabled>Тип техники</option>
          <option value='all'>всё</option>
          <option value='phone'>Смартфоны</option>
          <option value='head phone'>Наушники</option>
        </select>
      </div>

      <Slider 
        range
        min={100}
        max={2000}
        value={priceRange}
        onChange={handlePriceChange}
        trackStyle={{ backgroundColor: '#5822d2' }}
        handleStyle={[
          { backgroundColor: '#5822d2', borderColor: '#5822d2' },
          { backgroundColor: '#5822d2', borderColor: '#5822d2' }
        ]}
      />


      <div>
        Цена: {priceRange[0]} - {priceRange[1]}
      </div>
      <button className='searchbutton' onClick={() => onFilterChange({ priceRange, selectedRAM, selectedMemory, selectedOS, selectedDisplay, selectedDiagonal, selectedBattery, selectedType })}>Применить</button>
    </div>
  );
};

export default Filter;
