const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
    post: { //kis post pe like kar rhe 
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post"
    },
    user: { //Kounsa user like kar raha
        type: String,
        required: true
    }
})

module.exports = mongoose.model("Like",likeSchema);