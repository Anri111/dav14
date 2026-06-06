

const express = require("express");
const router = express.Router();

const isAuth = require("../middleware/isAuth");

const {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost
} = require("../controllers/postController");

router.get("/", getPosts);
router.get("/:id", getPost);

router.post("/", isAuth, createPost);

router.put("/:id", isAuth, updatePost);

router.delete("/:id", isAuth, deletePost);

module.exports = router;