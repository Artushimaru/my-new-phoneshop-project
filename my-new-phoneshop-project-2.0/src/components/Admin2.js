import React, { Component } from 'react';

class Admin2 extends Component {
    constructor(props) {
        super(props);
        this.state = {
            newitem: {
                id: 40,
                name: "",
                type: 'head phone',
                activeNoise: [],
                sizes: '',
                dinamic: [],
                battery: 0,
                price: 0,
                promo: 0,
                review: [],
                img: ["", "", ""],
                src: false,
                description: ""
            }
        };
    }

    handleNameChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, name: e.target.value } });
    };

    handleActiveNoise1 = (e) => {
        const newValue = e.target.value;
        this.setState(prevState => ({
            newitem: { ...prevState.newitem, activeNoise: [newValue, prevState.newitem.activeNoise[0]] }
        }));
    };

    handleActiveNoise2 = (e) => {
        const newValue = e.target.value;
        this.setState(prevState => ({
            newitem: { ...prevState.newitem, activeNoise: [prevState.newitem.activeNoise[1], newValue] }
        }));
    };
    handleActiveNoise3 = (e) => {
        const newValue = e.target.value;
        this.setState(prevState => ({
            newitem: { ...prevState.newitem, activeNoise: [prevState.newitem.activeNoise[2], newValue] }
        }));
    };

    handleSizesChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, sizes: e.target.value } });
    };

    handleDinamic = (e) => {
        const newValue = e.target.value;
        this.setState(prevState => ({
            newitem: { ...prevState.newitem, dinamic: [newValue, prevState.newitem.dinamic[0]] }
        }));
    };

    handleBatteryChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, battery: e.target.value } });
    };

    handlePriceChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, price: e.target.value } });
    };

    handlePromoChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, promo: e.target.value } });
    };

    handleImgChange = (index, e) => {
        const newImg = [...this.state.newitem.img];
        newImg[index] = e.target.value;
        this.setState({ newitem: { ...this.state.newitem, img: newImg } });
    };

    handleSrcChange = (e) => {
        this.setState({newitem: { ...this.state.newitem, src: e.target.value}})
    };

    handleDescriptionChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, description: e.target.value } });
    };
    handleAddItem = () => {
        const newItem = { ...this.state.newitem, id: Date.now() };
        this.props.addItem(newItem);
        this.setState({
            newitem: {
                id: 40,
                name: "",
                type: 'head phone',
                activeNoise: [],
                sizes: '',
                dinamic: [],
                battery: 0,
                price: 0,
                promo: 0,
                review: [],
                img: ["", "", ""],
                src: false,
                description: ""
            }
        });
    };

    render() {
        const { newitem } = this.state;

        return (
        <div>
            {this.props.isAdmin && (
                <div className='qsq'>
                <input placeholder='name' name='name' value={newitem.name} onChange={this.handleNameChange} />
                <input placeholder='ACN Yes or No' name='activeNoise0' value={newitem.activeNoise[0]} onChange={this.handleActiveNoise1} type="checkbox" id="switch" class="checkbox" />
                <input placeholder='ACN work' name='activeNoise1' value={newitem.activeNoise[1]} onChange={this.handleActiveNoise2} />
                <input placeholder='ACN no work' name='activeNoise2' value={newitem.activeNoise[2]} onChange={this.handleActiveNoise3} />
                <input placeholder='sizes' name='sizes' value={newitem.sizes} onChange={this.handleSizesChange} />
                <input placeholder='dinamic' name='dinamic' value={newitem.dinamic[0]} onChange={this.handleDinamic} />
                <input placeholder='battery' name='battery' value={newitem.battery} onChange={this.handleBatteryChange} />
                <input placeholder='price' name='price' value={newitem.price} onChange={this.handlePriceChange} />
                <input placeholder='promo' name='promo' value={newitem.promo} onChange={this.handlePromoChange} />
                {newitem.img.map((img, index) => (
                    <input key={index} placeholder={`img ${index + 1}`} name={`img${index + 1}`} value={img} onChange={(e) => this.handleImgChange(index, e)} />
                ))}
                <input placeholder='src' name='src' value={newitem.src} onChange={this.handleSrcChange} type="checkbox" id="switch" class="checkbox" />
                <textarea placeholder='description' name='description' value={newitem.description} onChange={this.handleDescriptionChange} />

                <button onClick={this.handleAddItem}>Add</button>
            </div>
            )}
        </div>
            
        );
    }
}

export default Admin2;
