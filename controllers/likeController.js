// import models
const Post = require("../models/postModel");
const Like = require("../models/likeModel");

// like a post
exports.likePost = async (req, res) => {
    try {
        const { post, user } = req.body;

        // create a like object
        const like = new Like({
            post,
            user,
        });

        // save like
        const savedLike = await like.save();

        // update the post collection based on this
        const updatedPost = await Post.findByIdAndUpdate(
            post,
            { $push: { likes: savedLike._id } },
            { new: true }
        ).populate("likes").exec();

        res.json({
            post: updatedPost,
        });
    } 
    catch (error) {
        return res.status(400).json({
            error: "Error while liking post",
        });
    }
};

// Unlike a post
exports.unlikePost = async (req, res) => {
    try {
        const { post, like } = req.body;

        const deletedLike = await Like.findByIdAndDelete(like);

        if (!deletedLike) {
            return res.status(404).json({
                message: "Like not found"
            });
        }

        const updatedPost = await Post.findByIdAndUpdate(
            post,
            { $pull: { likes: deletedLike._id } },
            { new: true }
        );

        res.json({
            post: updatedPost
        });
    } catch (error) {
        res.status(400).json({
            error: "Error while unliking post"
        });
    }
};


exports.dummyLink = (req,res) => {
    res.send("This is your dummy page");
}