const express = require("express");
const app = express();

const port = 8000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

const tasks = [];

app.get("/", (req, res) => {
    res.render("dashboard", { tasks });
});

app.get("/add", (req, res) => {
    res.render("add-task");
});

app.post("/add-task", (req, res) => {
    const taskId = parseInt(req.body.id);

    const task = {
        id: taskId,
        title: req.body.title,
        description: req.body.description,
        priority: req.body.priority,
        status: req.body.status
    };

    tasks.push(task);
    res.redirect("/");
});

app.get("/delete/:id", (req, res) => {
    const taskId = parseInt(req.params.id);

    const index = tasks.findIndex(t => t.id === taskId);
    if (index !== -1) {
        tasks.splice(index, 1);
    }

    res.redirect("/");
});

app.get("/edit/:id", (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);

    res.render("edit-task", { task });
});

app.post("/update", (req, res) => {
    const taskId = parseInt(req.body.id);
    const task = tasks.find(t => t.id === taskId);

    if (task) {
        task.title = req.body.title;
        task.description = req.body.description;
        task.priority = req.body.priority;
        task.status = req.body.status;
    }

    res.redirect("/");
});

app.listen(port, (err) => {
    if(err){
        console.log(err);
    }
    else{
        console.log(`Server running on port:${port}`);
        console.log("http://localhost:8000");
    }
});