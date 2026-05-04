const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'სახელი სავალდებულოა'],
        unique: true,
    },
    slug: {
        type: String,
        unique: true,
    },
    description: {
        type: Number,
    }
}, {timestemps: true});

categorySchema.pre('save', async function (next) {
    try{
        this.slug = this.name.toLowerCase().trim().replaceAll(' ', '-');
 next();
}
    catch(error){
        next(error);
    }})

module.exports = mongoose.model('Category', categorySchema);
function connectDB() {}