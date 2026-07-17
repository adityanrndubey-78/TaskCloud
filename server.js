const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('public')); 


const dbLink = "mongodb://adityanrndubey_db_user:2owTKIPNWqmji2d7@ac-uai2hk9-shard-00-00.rywridb.mongodb.net:27017,ac-uai2hk9-shard-00-01.rywridb.mongodb.net:27017,ac-uai2hk9-shard-00-02.rywridb.mongodb.net:27017/?ssl=true&replicaSet=atlas-sxml5k-shard-0&authSource=admin&appName=Cluster0";

mongoose.connect(dbLink)
  .then(() => console.log('✅ MongoDB Connected Successfully!'))
  .catch(err => console.log('❌ Database error:', err));

const TaskSchema = new mongoose.Schema({
  text: String,
  completed: Boolean
});
const Task = mongoose.model('Task', TaskSchema);

app.post('/tasks', async (req, res) => {
  try {
    const newTask = new Task({ text: req.body.text, completed: false });
    await newTask.save();
    res.json(newTask);
  } catch (error) {
    res.status(500).json({ error: 'Error saving task' });
  }
});

app.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching tasks' });
  }
});

app.listen(3000, () => {
  console.log('🚀 Server running at http://localhost:3000');
});