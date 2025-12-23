const Product = require('../model/product')
const Category = require('../model/category')
const fs = require('fs')
const path = require('path');



class ApiController {

    async listProduct(req, res) {
        try {
            const product = await Product.find()
            return res.status(200).json({
                status: true,
                message: "Data fetch Successfully",
                total: product.length,
                data: product
            })

        } catch (error) {
            console.log(error)

        }
    }
}

module.exports = new ApiController()