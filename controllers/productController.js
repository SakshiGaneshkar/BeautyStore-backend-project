const Product = require('../models/product')

exports.addProduct = async (req, res) => {
  try {
    const { name, price, category, brand, stock } = req.body
    const product = new Product({ name, price, category, brand, stock })
    await product.save()
    res.json({ status: true, message: "Product added successfully", data: product })
  } catch (err) {
    console.error(err)
    res.status(500).json({ status: false, message: "Failed to add product" })
  }
}

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find()
    res.json(products)
  } catch (err) {
    console.error(err)
    res.status(500).json({ status: false, message: "Failed to fetch products" })
  }
}

exports.updateProduct = async (req, res) => {
  try {
    const { name, price, category, brand, stock } = req.body
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, price, category, brand, stock },
      { new: true }
    )
    res.json({ status: true, message: "Product updated", data: product })
  } catch (err) {
    console.error(err)
    res.status(500).json({ status: false, message: "Failed to update product" })
  }
}

exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id)
    res.json({ status: true, message: "Product deleted successfully" })
  } catch (err) {
    console.error(err)
    res.status(500).json({ status: false, message: "Failed to delete product" })
  }
}
