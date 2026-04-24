const Post = require('../models/postModel');
const Comment = require('../models/commentModel');

exports.createComment = async (req,res) => {
    try {
        const {post, user, body} = req.body; //req ki body se data nikalo
        const comment = new Comment({ //Yahan hum create ki jagah save use krenge uske liye humare paas object hona chahiye Comment ka pehle se 
            post, user, body
        })
        const savedComment = await comment.save(); //naye comment ko db m save kr diya 

        //Ab post find kro ID se jispe comment kiya h aur fir naye comment ko comments vale array m daal do
        const updatedPost = await Post.findByIdAndUpdate(post, {$push: {comments: savedComment._id}}, {new : true}) //new:true means updated document return kro and {comments: savedComment._id} means comment vale array k andar nayi id ko insert kr diya 
                            .populate("comments") //populate the comment array with comment documents (actual comments aayenge agar populate ni kroge to sif ids aayengi)
                            .exec();
        res.json({
            post:updatedPost
        })
    }
    catch(error){
        return res.status(500).json({
            error: "Error while creating comment"
        })
    }
}

//push operator entry ko update krne k liye use krte h aur pull operator entry ko delete krne ke liye use krte h