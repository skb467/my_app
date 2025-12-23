const express= require('express');
const ApiController = require('../controller/ApiController');

const route=express.Router()

route.get('/api/products', ApiController.listProduct)

module.exports = route