const Category = require("./models/Category");

const createCategory = async () => {
    try {
        const category = await Category.create(req.body);
        res.status(201).send(category);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
};

const getAllCategories = async () => {
    try{
        const allUsers = await User.find();
        res.status(200).send(allUsers);
    }catch (error) {
        res.status(400).json({message: error.message});
    }

};

const getCategoryById = async (id) => {
    try {
        const category = await Category.findById(id);

        if (!category) {
            throw new Error('კატეგორია ვერ მოიძებნა');
        }

        return category;
    } catch (error) {
        res.status(400).json({message: error.message});
    }
};