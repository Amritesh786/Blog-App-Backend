const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    body: {
        type: String,
        required: true
    },
    likes: [{ //Likes aur comments ka ek array hoga coz 1 se jyada likes aur comments ho skte h kisi bhi post pe
        type: mongoose.Schema.Types.ObjectId,
        ref: "Like"
    }],
    comments: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment"
    }]
})

module.exports = mongoose.model("Post",postSchema);

//Agar kisi ek model ke andar dusra model use ho rha to hum id use kr rhe refer krne k liye