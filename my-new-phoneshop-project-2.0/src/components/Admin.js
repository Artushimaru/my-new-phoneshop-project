import React, { Component } from 'react';

class Admin extends Component {
    constructor(props) {
        super(props);
        this.state = {
            newitem: {
                name: "",
                type: "",
                price: 0,
                promo: 0,
                description: "",
                img: ["", "", "", ""],
                review: [],
                specs: {
                    color: "",
                    memory: ["", ""],
                    camera: ["", ""],
                    display: ["", "", 0, 0.0],
                    processor: "",
                    battery: 0,
                    OS: ""
                }
            }
        };
    }

    handleNameChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, name: e.target.value } });
    };

    handleTypeChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, type: e.target.value } });
    };

    handleColorChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, specs: { ...this.state.newitem.specs, color: e.target.value } } });
    };

    handleMemoryChange1 = (e) => {
        const newValue = e.target.value;
        this.setState(prevState => ({
            newitem: { ...prevState.newitem, specs: { ...prevState.newitem.specs, memory: [newValue, prevState.newitem.specs.memory[1]] } }
        }));
    };

    handleMemoryChange2 = (e) => {
        const newValue = e.target.value;
        this.setState(prevState => ({
            newitem: { ...prevState.newitem, specs: { ...prevState.newitem.specs, memory: [prevState.newitem.specs.memory[0], newValue] } }
        }));
    };

    handleCameraChange1 = (e) => {
        const newValue = e.target.value;
        this.setState(prevState => ({
            newitem: { ...prevState.newitem, specs: { ...prevState.newitem.specs, camera: [newValue, prevState.newitem.specs.camera[1]] } }
        }));
    };

    handleCameraChange2 = (e) => {
        const newValue = e.target.value;
        this.setState(prevState => ({
            newitem: { ...prevState.newitem, specs: { ...prevState.newitem.specs, camera: [prevState.newitem.specs.camera[0], newValue] } }
        }));
    };

    handleDisplayChange1 = (e) => {
        this.setState({ newitem: { ...this.state.newitem, specs: { ...this.state.newitem.specs, display: [e.target.value, this.state.newitem.specs.display[1], this.state.newitem.specs.display[2], this.state.newitem.specs.display[3]] } } });
    };

    handleDisplayChange2 = (e) => {
        this.setState({ newitem: { ...this.state.newitem, specs: { ...this.state.newitem.specs, display: [this.state.newitem.specs.display[0], e.target.value, this.state.newitem.specs.display[2], this.state.newitem.specs.display[3]] } } });
    };

    handleDisplayChange3 = (e) => {
        this.setState({ newitem: { ...this.state.newitem, specs: { ...this.state.newitem.specs, display: [this.state.newitem.specs.display[0], this.state.newitem.specs.display[1], e.target.value, this.state.newitem.specs.display[3]] } } });
    };

    handleDisplayChange4 = (e) => {
        this.setState({ newitem: { ...this.state.newitem, specs: { ...this.state.newitem.specs, display: [this.state.newitem.specs.display[0], this.state.newitem.specs.display[1], this.state.newitem.specs.display[2], e.target.value] } } });
    };

    handleProcessorChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, specs: { ...this.state.newitem.specs, processor: e.target.value } } });
    };

    handleBatteryChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, specs: { ...this.state.newitem.specs, battery: e.target.value } } });
    };

    handleOSChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, specs: { ...this.state.newitem.specs, OS: e.target.value } } });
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

    handleDescriptionChange = (e) => {
        this.setState({ newitem: { ...this.state.newitem, description: e.target.value } });
    };
    handleSrcChange = (e) => {
        this.setState({newitem: { ...this.state.newitem, src: e.target.value}})
    };

    handleAddItem = () => {
        fetch('http://localhost:5000/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(this.state.newitem)
        })
        .then(res => res.json())
        .then(product => {
            this.props.addItem(product);
            this.setState({
                newitem: {
                    name: "",
                    type: "",
                    price: 0,
                    promo: 0,
                    description: "",
                    img: ["", "", "", ""],
                    review: [],
                    specs: {
                        color: "",
                        memory: ["", ""],
                        camera: ["", ""],
                        display: ["", "", 0, 0.0],
                        processor: "",
                        battery: 0,
                        OS: ""
                    }
                }
            });
        })
        .catch(error => console.error('Error adding item:', error));
    };

    render() {
        const { newitem } = this.state;

        return (
        <div>
            {this.props.isAdmin && (
                <div className='qsq'>
                <input placeholder='name' name='name' value={newitem.name} onChange={this.handleNameChange} />
                <input placeholder='type' name='type' value={newitem.type} onChange={this.handleTypeChange} />
                <input placeholder='color' name='color' value={newitem.specs.color} onChange={this.handleColorChange} />
                <input placeholder='RAM' name='memory0' value={newitem.specs.memory[0]} onChange={this.handleMemoryChange1} />
                <input placeholder='memory' name='memory1' value={newitem.specs.memory[1]} onChange={this.handleMemoryChange2} />
                <input placeholder='frontcamera' name='camera0' value={newitem.specs.camera[0]} onChange={this.handleCameraChange1} />
                <input placeholder='backcamera' name='camera1' value={newitem.specs.camera[1]} onChange={this.handleCameraChange2} />
                <select name="display" value={newitem.specs.display[0]} onChange={this.handleDisplayChange1}>
                    <option value="" disabled>Display</option>
                    <option value="OLED">OLED</option>
                    <option value="AMOLED">AMOLED</option>
                    <option value="SUPERAMOLED">SUPERAMOLED</option>
                    <option value="IPS">IPS</option>
                </select>
                <input placeholder='displaypixel' name='display1' value={newitem.specs.display[1]} onChange={this.handleDisplayChange2} />
                <input placeholder='displayhz' name='display2' value={newitem.specs.display[2]} onChange={this.handleDisplayChange3} />
                <input placeholder='displaydiogonal' name='display3' value={newitem.specs.display[3]} onChange={this.handleDisplayChange4} />
                <input placeholder='processor' name='processor' value={newitem.specs.processor} onChange={this.handleProcessorChange} />
                <input placeholder='battery' name='battery' value={newitem.specs.battery} onChange={this.handleBatteryChange} />
                <select name="OS" value={newitem.specs.OS} onChange={this.handleOSChange}>
                    <option value="" disabled>OS</option>
                    <option value="IOS">IOS</option>
                    <option value="Android">Android</option>
                    </select>
                <input placeholder='price' name='price' value={newitem.price} onChange={this.handlePriceChange} />
                <input placeholder='promo' name='promo' value={newitem.promo} onChange={this.handlePromoChange} />
                {newitem.img.map((img, index) => (
                    <input key={index} placeholder={`img ${index + 1}`} name={`img${index + 1}`} value={img} onChange={(e) => this.handleImgChange(index, e)} />
                ))}
                <textarea placeholder='description' name='description' value={newitem.description} onChange={this.handleDescriptionChange} />
                <button onClick={this.handleAddItem}>Add</button>
            </div>
            )}
        </div>
            
        );
    }
}

export default Admin;
