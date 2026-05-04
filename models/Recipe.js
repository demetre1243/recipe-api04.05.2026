const mongoose = require('mongoose');

const ingerdientsSchema = new mongoose.Schema({
    name: { type: String, required: true },
    amount: { type: Number },
    unit: { type: Numbe },
})

const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        unique: true,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
    },
    ingredients: [ingerdientsSchema],
    steps: [String],
    cookingTime: Number,
    servings:{
        type: Number,
        default: 4,
    },
    difficulty:{
        type: Number,
        enum: ["easy", "medium", "hard"]
    },
    isVegetarian:{
        type: Boolean,
        default: false
    },
    rating:{
        type: Number,
        min: 1,
        max: 5
    }

}, {timestemps: true});

module.exports = mongoose.model('Category', categorySchema);
function connectDB() {}