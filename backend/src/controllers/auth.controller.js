const userModel = require('../models/user.model')
const foodPartnerModel = require('../models/foodPartner.model')
const bycrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function registerUser(req,res) {
    const {fullName, email , password} = req.body;
    const isUserAlreadyExist = await userModel.findOne({email});
    if(isUserAlreadyExist){
        return res.status(400).json({"message" : "User Already Exist"});
    }
    const hasedPassword = await bycrypt.hash(password,10);

    const user = await userModel.create({
        fullname : fullName,
        email : email,
        password : hasedPassword
    })

    const token = jwt.sign({
        id : user._id
    }, process.env.JWT_SECRET)

    res.cookie("token", token);
    res.status(201).json({"message": "User Created Successfully" , user : {
        id : user._id,
        fullName : user.fullname,
        email : user.email
    }})
}

async function loginUser(req,res) {
    const {email , password} = req.body;
    const user = await userModel.findOne({email});
    if(!user){
        return res.status(404).json({"message" : "Invalid Email or Password"});
    }
    const isPasswordValid = await bycrypt.compare(password, user.password);
    if(!isPasswordValid){
       return res.status(404).json({"message" : "Invalid Email or Password"});
    }
    
    const token = jwt.sign({
        id : user._id
    }, process.env.JWT_SECRET)

    res.cookie("token", token);

    return res.status(200).json({"message" : "User Logged In"})
    
}

async function logoutUser(req,res) {
    res.clearCookie("token");
    res.status(200).json({"message" : "User Logged Out successfully"})
    
}

async function registerFoodPartner(req,res) {
    const {fullName, buisnessName, email , password} = req.body;
    const isUserAlreadyExist = await foodPartnerModel.findOne({email});
    if(isUserAlreadyExist){
        return res.status(400).json({"message" : "User Already Exist"});
    }
    const hasedPassword = await bycrypt.hash(password,10);

    const user = await foodPartnerModel.create({
        fullname : fullName,
        buisnessName : buisnessName,
        email : email,
        password : hasedPassword
    })

    const token = jwt.sign({
        id : user._id
    }, process.env.JWT_SECRET)

    res.cookie("token", token);
    res.status(201).json({"message": "User Created Successfully" , user : {
        id : user._id,
        fullName : user.fullname,
        buisnessName : user.buisnessName,
        email : user.email
    }})
}

async function loginFoodpartner(req,res) {
    const {email , password} = req.body;
    const user = await foodPartnerModel.findOne({email});
    if(!user){
        return res.status(404).json({"message" : "Invalid Email or Password"});
    }
    const isPasswordValid = await bycrypt.compare(password, user.password);
    if(!isPasswordValid){
       return res.status(404).json({"message" : "Invalid Email or Password"});
    }
    
    const token = jwt.sign({
        id : user._id
    }, process.env.JWT_SECRET)

    res.cookie("token", token);

    return res.status(200).json({"message" : "User Logged In"})
    
}

async function logoutFoodPartner(req,res) {
    res.clearCookie("token");
    res.status(200).json({"message" : "User Logged Out successfully"})
    
}


module.exports = {registerUser , loginUser , logoutUser, registerFoodPartner , loginFoodpartner, logoutFoodPartner};