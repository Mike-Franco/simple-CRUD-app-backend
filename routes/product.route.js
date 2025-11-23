const express = require("express");
const Product = require("../models/product.model.js");
const router = express.Router();
const productController = require('../controllers/product.controller.js');
const {getProducts, getProduct, createProduct, updateProduct, deleteProduct} = require('../controllers/product.controller.js')
// async onwards is called a controller function
// router.get('/', async(req,res) => {
//     try {
//         const products = await Product.find({});
//         res.status(200).json(products);
//     } catch(error){
//         res.status(500).json({message: error.message});
//     }
// });
router.get('/', getProducts);

router.get("/:id", getProduct);

router.post("/", createProduct);

// update a product
router.put("/:id", updateProduct);

//delete a prodcut
router.delete("/:id", deleteProduct);
module.exports = router