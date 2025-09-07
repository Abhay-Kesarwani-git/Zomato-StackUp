const mongoose = require('mongoose');

const ConnectDB = function () {
    try {
        mongoose.connect(process.env.CONNECTION_STRING);
        console.log("DB Connected Successfully");
    } catch (error) {
        console.log(error);
    }
}

module.exports = ConnectDB;