const productModel = require ("../model/product");

exports.getProduct = async(req , res) => {
    try{
        const product = await productModel.find();
        res.json(product)
    }
    catch (error) {
        console.error(error);
        res.status(500).json({error : 'server error'})
    }
}

exports.postProduct = async (req, res) => {
    try{
        const {name, description, price, image} = req.body;
        const product = new productModel({name, description, price, image});
        await product.save();
        res.status(201).json(product);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({error : 'server error'})
    }
}

exports.deleteProduct = async (req, res) => {
        const productId = req.params.id;
        const deleted = await productModel.findByIdAndDelete(productId);
        if(!deleted) {
            return res.status(404).json({error : 'Product not found!'})
        }
        res.status(204).json({message : 'Product deleted successfully!'})
}

exports.updateProduct = async (req, res) => {
    try{
        const id = req.params.id;
        const {name, description, price, image} = req.body;
        const updated = await productModel.findByIdAndUpdate(id, {name, description, price, image}, {new : true});
        if(!updated) {
            return res.status(404).json({error : 'Product not found!'})
        }
        res.json(updated);
    }
    catch (error) {
        console.error("Error in posting!");
        res.status(500).json({error : 'server error'})
    }
}