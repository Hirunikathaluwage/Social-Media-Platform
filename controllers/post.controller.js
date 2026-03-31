// temporary in-memory posts
let posts = [
  {
    id: 1,
    title: "First Post",
    content: "This is my first post",
    author: "admin",
  },
];

export const getAllPosts = (req, res) => {
  res.status(200).json(posts);
};

export const getPostById = (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.status(200).json(post);
};

export const createPost = (req, res) => {
  console.log("BODY:", req.body);

  const { title, content } = req.body || {};

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required",
    });
  }

  const newPost = {
    id: posts.length > 0 ? posts[posts.length - 1].id + 1 : 1,
    title,
    content,
    author: req.user.username,
  };

  posts.push(newPost);

  res.status(201).json({
    message: "Post created successfully",
    post: newPost,
  });
};

export const updatePost = (req, res) => {
  const postId = parseInt(req.params.id);
  const { title, content } = req.body;

  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  if (post.author !== req.user.username) {
    return res
      .status(403)
      .json({ message: "You can only update your own posts" });
  }

  post.title = title || post.title;
  post.content = content || post.content;

  res.status(200).json({
    message: "Post updated successfully",
    post,
  });
};

export const deletePost = (req, res) => {
  const postId = parseInt(req.params.id);

  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  if (post.author !== req.user.username) {
    return res
      .status(403)
      .json({ message: "You can only delete your own posts" });
  }

  posts = posts.filter((p) => p.id !== postId);

  res.status(200).json({ message: "Post deleted successfully" });
};
