const mongoose = require('mongoose');

const foodPartnerSchema = new mongoose.Schema({
    fullname : {
        type : String,
        required : true
    },
    buisnessName : {
        type : String
    },
    email : {
        type : String,
        require : true,
        unique : true
    },
    password : {
        type : String
    }
})

const foodPartnerModel = mongoose.model("foodPartner", foodPartnerSchema);

module.exports = foodPartnerModel;