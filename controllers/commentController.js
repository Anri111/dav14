

const Comment = require("../models/Comment");

exports.createComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      text: req.body.text,
      post: req.body.post
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find()
      .populate("post");

    res.json(comments);
  } catch (error) {
    res.status(500).json(error);
  }
};