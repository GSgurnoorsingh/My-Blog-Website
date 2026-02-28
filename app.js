import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));

let posts = [];

// Home Page
app.get("/", (req, res) => {
  res.render("home", { posts: posts });
});

// Compose Page
app.get("/compose", (req, res) => {
  res.render("compose");
});

// Create Post
app.post("/compose", (req, res) => {
  const newpost = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content,
  };

  posts.push(newpost);

  res.redirect(`/posts/${newpost.id}`);
});

// View Single Post
app.get("/posts/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const foundPost = posts.find((post) => post.id === postId);

  if (!foundPost) {
    return res.send("Post not found");
  }

  res.render("post", { post: foundPost });
});

app.get("/posts/:id/edit",(req,res)=>{
  const postId=parseInt(req.params.id);
  const foundPost=posts.find((post)=>post.id==postId);
  
  if(!foundPost){
    return res.send("Post not found");
  }
  res.render("edit",{post:foundPost});
});

app.post("/posts/:id/edit",(req,res)=>{
  const postId = parseInt(req.params.id);
  const foundPost = posts.find(post => post.id === postId);

  if (!foundPost) {
    return res.send("Post not found");
  }

  foundPost.title = req.body.title;
  foundPost.content = req.body.content;

  res.redirect(`/posts/${postId}`);
});

app.get("/posts",(req,res)=>{
  res.render("all-posts",{posts:posts});
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});