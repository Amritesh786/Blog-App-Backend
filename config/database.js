const mongoose = require('mongoose');
require('dotenv').config();

const DBConnect = async () => {
    try{
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("Connection established successfully");
    }
    catch(error){
        console.error(error); //Actual system error like -> MongoDB down,Wrong URI,Network issue,Authentication fail
        console.error("Connection failed"); //Human-readable / custom message
        process.exit(1); //Node process ko turant band kar deta hai 1 means abnormal failure (Server start hi nahi hoga)
    }
};

module.exports = DBConnect;