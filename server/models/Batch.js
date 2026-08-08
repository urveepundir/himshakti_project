const mongoose=require("mongoose");

const batchSchema=new mongoose.Schema({

    batchNumber:{
        type:String,
        required:true
    },

    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product"
    },

    quantity:Number,

    manufacturingDate:Date,

    expiryDate:Date

},{timestamps:true});

module.exports=mongoose.model("Batch",batchSchema);