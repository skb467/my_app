const express= require('express');
const AdminController = require('../controller/AdminController');
const productImageUploads = require('../helper/productImage');


const route=express.Router()

route.get('/', AdminController.home)

route.get('/admin/categories/addcategory', AdminController.addCategory)
route.post('/admin/categories/create', AdminController.createCategory)
route.get('/admin/categories', AdminController.listCategory)
route.get('/admin/categories/editcategory/:id', AdminController.editCategory)
route.post('/admin/categories/updatecategory/:id', AdminController.updateCategory)
route.get('/admin/categories/deletecategory/:id', AdminController.deleteCategory)

route.get('/admin/products/addproduct', AdminController.addProduct)
route.post('/admin/products/create', productImageUploads.single('image'), AdminController.createProduct)
route.get('/admin/products', AdminController.listProduct)
route.get('/admin/products/editproduct/:id', AdminController.editProduct)
route.post('/admin/products/updateproduct/:id', productImageUploads.single('image'), AdminController.updateProduct)
route.get('/admin/products/deleteproduct/:id', AdminController.deleteProduct)


module.exports = route