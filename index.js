const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override');

app.use(express.urlencoded({extended: true}));
app.use(methodOverride('_method'));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

let posts = [
    {
        id: uuidv4(),
        username: "saloni",
        content: "coding is my first priority."
    },
    {
        id: uuidv4(),
        username: "sherlok",
        content: "hard work is important to achieve success."
    },
    {
        id: uuidv4(),
        username: "apnacollege",
        content: "i love teaching coding."
    },
    {
        id: uuidv4(),
        username: "rishi",
        content: "i got my first internship."
    },
]

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
})

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
})

app.post("/posts", (req, res) => {
    let { username, content} = req.body;
    let id = uuidv4();
    posts.push({ id, username, content });
    res.redirect("/posts");
})

app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((P) => id === P.id); 
    console.log(post);
    res.render("show.ejs", { id, post });
})

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    console.log(newContent);
    let post = posts.find((P) => id === P.id); 
    post.content = newContent;
    res.redirect("/posts");
})

app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((P) => id === P.id); 
    res.render("edit.ejs", { id, post });
})

app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((P) => id !== P.id); 
    res.redirect("/posts");
    
})

app.listen(port, () => {
    console.log("app is listening on port");
})