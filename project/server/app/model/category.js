const mongoose = require("mongoose")

const Schema = mongoose.Schema

const CategorySchema = new Schema({
    name: { 
        type: String,
        required: true
    }
}, {
    timestamps: true,
    versionKey: false
});

const CategoryModel = mongoose.model("category", CategorySchema)

module.exports = CategoryModel
