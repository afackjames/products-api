const Products = require('../models/product');
const router = require('express').Router();
const {customAlphabet} = require('nanoid');

// Access all products
router.get('/', async (req, res) => {
    try {
        const products = await Products.find({});
        if(!products || products.length === 0){
            return res.status(404).json({Message:'No products available'});
        }else{
            res.status(200).json({
                Message:'Available Products:',
                 products
                });
        }             
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// add a new product
router.post('/add', async (req, res) => {
    try {
        
        const alphabet = 'ABCDEFGHIJKLMNPQRSTUVWXYZ023456789';
        const generateReference = customAlphabet(alphabet, 15);
        const reference = generateReference();
        const { name, category, price } = req.body;

        const new_product = await new Products({name, category, price, reference});
        await new_product.save();
        res.status(201).json({
            Message:'New Product Added', 
            new_product
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//access a product using reference/product _id
router.get("/:reference", async(req, res)=>{
    try {
        const reference = req.params.reference;
        const product = await Products.findOne({reference});
        if(!product){
            res.status(404).json({Message:'Product Not Found!'});
        }
        res.status(200).json({Message:'Product available', product})
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//update a product
router.put('/update/:reference', async(req, res)=>{
    try {
        const reference = req.params.reference;
        const updater = req.body;
        const update = await Products.findOneAndUpdate({reference}, updater, {new:true});
        if(!update){
            return res.status(404).json({Message:'Product Not Found!'});
        }else{
            res.status(200).json({Message:'Product Updated', update});
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;