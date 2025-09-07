const express = require('express');
const foodController = require('../controllers/food.controller')
const authMiddleware = require('../middleware/auth.middleware')
const multer = require('multer')

const upload = multer({
    storage : multer.memoryStorage()
})

const router = express.Router();

router.post('/addfood', 
    authMiddleware.foodPartnerMiddleware, 
    upload.single('video'),
    foodController.addFood )

router.get('/', 
    authMiddleware.userMiddleware, 
    foodController.getFood)

router.post('/like',
     authMiddleware.userMiddleware,
      foodController.likeFood)

router.post('/save',
     authMiddleware.userMiddleware,
      foodController.saveFood)



module.exports = router;