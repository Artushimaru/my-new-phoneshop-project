const express = require('express');

const cors = require('cors');

const mongoose = require('mongoose');

const app = express();
app.use(express.json());
app.use(cors());


mongoose.connect('mongodb://localhost:27017/myapp')
    .then(() =>{
        console.log('Connected to MongoDB');
        app.listen(5000, () => {
            console.log('Server is running on port 5000');
        });
    });


const Products = mongoose.model('Products', {
    name: String,
    type: String,
    price: Number,
    promo: Number,
    description: String,
    img: [String],
    review: Array,

    specs: {
        color: String,
        memory: [String],
        camera: [String],
        display: [mongoose.Schema.Types.Mixed],
        processor: String,
        battery: Number,
        OS: String
    }
});

app.get('/products', async (req, res) => {
    try{
        const products = await Products.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/products/:id', async (req, res) => {
    try{
        const product = await Products.findByIdAndDelete(req.params.id);
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/products', async (req, res) => {
    try{
        const product = new Products(req.body);
        await product.save();
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });

    }
});
