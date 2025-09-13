const mongoose = require("mongoose");



const leadSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        match: /.+\@.+\..+/ 
    },

    phone:{
        type:String,
        required:true,
        match: /^[0-9]{10}$/
    },
    message:{
        type:String,
    },

} , {timestamps:true});

module.exports = mongoose.model("Lead",leadSchema);