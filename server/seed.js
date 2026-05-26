const mongoose = require('mongoose');
const fs = require('fs');

mongoose.connect('mongodb://localhost:27017/myapp')
    .then(() => {
        console.log('Connected to MongoDB');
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

const data = fs.readFileSync('data.txt', 'utf8');
eval(data.replace('items : ', 'var items = '));
console.log('Loaded items:', items.length);

const transformedItems = items.map(item => {
    if (item.type === 'phone') {
        return {
            name: item.name,
            type: item.type,
            price: item.price,
            promo: item.promo,
            description: item.description,
            img: item.img,
            review: item.review,
            specs: {
                color: item.color,
                memory: item.memory,
                camera: item.camera,
                display: item.display,
                processor: item.processor,
                battery: item.battery,
                OS: item.OS
            }
        };
    } else {
        // for headphones
        return {
            name: item.name,
            type: item.type,
            price: item.price,
            promo: item.promo,
            description: item.description,
            img: item.img,
            review: item.review,
            specs: {
                color: '',
                memory: [],
                camera: [],
                display: [],
                processor: '',
                battery: item.battery,
                OS: ''
            }
        };
    }
});

Products.insertMany(transformedItems)
    .then(() => {
        console.log('Data inserted');
        mongoose.connection.close();
    })
    .catch(error => {
        console.error('Error inserting data:', error);
        mongoose.connection.close();
    });