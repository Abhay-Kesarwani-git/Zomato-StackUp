const foodPartnerModel = require('../models/foodPartner.model');
const user = require('../models/user.model')
const jwt = require('jsonwebtoken');


async function foodPartnerMiddleware(req,res,next) {
    const token = req.cookies.token;
    if(!token){
       return res.status(401).json({"message" : "Unauthorised Access"});
    }
    
    try {
        const decoded = jwt.verify(token , process.env.JWT_SECRET);
        const foodPartner = await foodPartnerModel.findById(decoded.id);
        req.foodPartner = foodPartner;
        next();
    } catch (error) {
        return res.status(401).json({"message" : "Unauthorised Access Invalid Token"});
    }
}

async function userMiddleware(req,res,next) {
    const token = req.cookies.token;
    if(!token){
       return res.status(401).json({"message" : "Unauthorised Access"});
    }
    try {
        const decoded = jwt.verify(token , process.env.JWT_SECRET);
        const customer = await user.findById(decoded.id);
        req.user = customer;
        next();
    } catch (error) {
        return res.status(401).json({"message" : "Unauthorised Access Invalid Token"});
    }
    
}
module.exports = {
    foodPartnerMiddleware,
    userMiddleware
}