const mongoose=require("mongoose");

const inventorySchema=new mongoose.Schema({

    rawMaterial:{
        type:String,
        required:true
    },

    quantity:Number,

    unit:String,

    supplier:String,

    reorderLevel:Number

},{timestamps:true});

module.exports=mongoose.model("Inventory",inventorySchema);