const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    post: { //kis post pe comment kiya h
        type: mongoose.Schema.Types.ObjectId, //jab hum kisi dusre object ko refer krna chahte h to ek acchi practise hoti h ki uski id ko refer kre
        ref: "Post" //kis model ko refer krna chahte h -> Post Model
    },
    user: { //Kis user ne comment kiya h
        type: String,
        required:true
    },
    body: { //kya comment kiya h
        type: String,
        required:true
    }
})

module.exports = mongoose.model("Comment",commentSchema);