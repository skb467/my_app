const Product = require('../model/product')
const Category = require('../model/category')
const fs = require('fs')
const path = require('path');



class AdminController {

    async home(req, res) {
        try {
            const category = await Category.find()
            const product = await Product.find()
            res.render('index', {
                title: "Home",
                category,
                product

            })
        } catch (error) {
            console.log(error)
        }
    }

    async addCategory(req, res) {
        try {
            res.render('addCategory', {
                title: 'Add Category Page'
            })

        } catch (error) {
            console.log(error);

        }
    }

    async createCategory(req, res) {
        try {
            const { name } = req.body
            const categoty = new Category({ name })
            const data = await categoty.save()
            res.redirect('/admin/categories')

        } catch (error) {
            console.log(error)
        }
    }

    async listCategory(req, res) {
        try {
            const category = await Category.find()
            res.render('categoryList', {
                title: 'Category List Page',
                data: category
            })

        } catch (error) {
            console.log(error)

        }
    }

    async editCategory(req, res) {
        try {
            const id = req.params.id
            const category = await Category.findById(id)
            if (category) {
                return res.render('editCategory', {
                    title: 'Edit Category',
                    data: category
                })
            }
        } catch (err) {
            console.log(err)
        }
    }

    async updateCategory(req, res) {
        try {
            const id = req.params.id
            const category = await Category.findOne({ _id: id })
            const { name } = req.body
            const categoryData = { name }
            const data = await Category.findByIdAndUpdate(id, categoryData)
            res.redirect('/admin/categories')

        } catch (error) {
            console.log(error)

        }
    }

    async deleteCategory(req, res) {
        try {
            const id = req.params.id;
            const category = await Category.findById(id);
            await Category.findByIdAndDelete(id);
            res.redirect('/admin/categories');
        } catch (error) {
            console.error('Delete error:', error);
        }
    }

    async addProduct(req, res) {
        const category = await Category.find()
        try {
            res.render('addProduct', {
                title: 'Add Product Page',
                category
            })

        } catch (error) {
            console.log(error);

        }
    }

    async createProduct(req, res) {
        try {
            const { name, category, description } = req.body
            const product = new Product({
                name, category, description
            })
            if (req.file) {
                product.image = req.file.path
            }
            const data = await product.save()
            res.redirect('/admin/products')

        } catch (error) {
            console.log(error)
        }
    }

    async listProduct(req, res) {
        try {
            const product = await Product.find()
            res.render('productList', {
                title: 'Product List Page',
                data: product
            })

        } catch (error) {
            console.log(error)

        }
    }

    async editProduct(req, res) {
        const category = await Category.find()
        try {
            const id = req.params.id
            const product = await Product.findById(id)
            if (product) {
                return res.render('editProduct', {
                    title: 'Edit Product',
                    data: product,
                    category
                })
            }
        } catch (err) {
            console.log(err)
        }
    }

    async updateProduct(req, res) {
        try {
            const id = req.params.id
            const product = await Product.findOne({ _id: id })
            const { name, category, description } = req.body
            const productData = {
                name, category, description
            }
            if (req.file) {
                fs.unlinkSync(product.image)
                productData.image = req.file.path
            }
            const data = await Product.findByIdAndUpdate(id, productData)
            res.redirect('/admin/products')
        } catch (error) {
            console.log(error)

        }
    }

    async deleteProduct(req, res) {
        try {
            const id = req.params.id;
            const product = await Product.findById(id);
            if (product?.image) {
                fs.unlinkSync(product.image)
            }
            await Product.findByIdAndDelete(id);
            res.redirect('/admin/products');
        } catch (error) {
            console.error('Delete error:', error);
        }
    }


}

module.exports = new AdminController()