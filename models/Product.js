const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name:{ 
         type: String,
         required:true
  },
  price:{
         type: Number,
         required:true
  },
  image:{
         type: String,
         required:true
  },
  quantity:{
         type: String,
         required:true
  },
  description: {
         type:String,
         required:true
  },
  category: { 
         type: String,
         required: true,
    enum: [
      "Fruits & Vegetables",
      "Meat & Fish",
      "Snacks & Biscuits",
      "Oil & Dairy",
      "Household & Cleaning",
      "Beverages",
      "Packaged Foods"
    ]
  }
},
{
  timestamps:true
}
);

const Product = mongoose.model("Product", productSchema);
module.exports = Product;
