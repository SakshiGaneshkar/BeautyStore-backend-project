const express = require('express')
const router = express.Router()
const productController = require('../controllers/productController')
const { authenticate } = require('../controllers/middleware')


router.post('/add-item', authenticate, productController.addProduct)
router.get('/get-items', authenticate, productController.getProducts)
router.put('/update-item/:id', authenticate, productController.updateProduct)

router.delete('/delete-item/:id', authenticate, productController.deleteProduct)

module.exports = router
