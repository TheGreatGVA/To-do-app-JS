var express = require('express');
var bodyParser = require("body-parser");
const functions = require('./functions');
var cors = require('cors');

var app = express();
const port = 3001;
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT','PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// GET ALL
app.get("/tasks", async function(req, res) {
    const allTasks = await functions.gettasks();
    res.send(allTasks);
});

// POST
app.post("/tasks", async function(req, res) {
    const description = req.body.description;
    await functions.addTask(description);
    res.send({"message": "Success"});
});

// PATCH
app.patch("/tasks/:id", async function (req, res) {
  try {
    const id = Number(req.params.id);
    const { completed } = req.body;

    if (typeof completed === "undefined") {
      return res.status(400).json({ error: "completed is required" });
    }

    await functions.updateTaskStatus(id, completed);

    const allTasks = await functions.gettasks();
    res.status(200).json(allTasks);
  } catch (err) {
    console.error("Error in PATCH /tasks/:id ->", err);
    res.status(500).json({ error: "Failed to update task status" });
  }
});



// DELETE
app.delete("/tasks/:id", async function(req, res) {
    const id = req.params.id;
    await functions.deleteTask(id);
    res.send({"message": "Deleted"});
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/tasks`);
    console.log('server started');
});