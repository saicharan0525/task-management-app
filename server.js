const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname)));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB Connected Successfully"))
.catch(err => console.log("❌ MongoDB Error:", err));

// Task Schema
const taskSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    description:{
        type:String,
        required:true
    },

    status:{
        type:String,
        default:"Pending"
    },

    createdAt:{
        type:Date,
        default:Date.now
    }

});

const Task = mongoose.model("Task",taskSchema);

// Home Route
app.get("/",(req,res)=>{

    res.sendFile(path.join(__dirname,"index.html"));

});

// Get All Tasks
app.get("/tasks",async(req,res)=>{

    try{

        const tasks=await Task.find().sort({createdAt:-1});

        res.json(tasks);

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});

// Add Task
app.post("/tasks",async(req,res)=>{

    try{

        const task=new Task({

            title:req.body.title,
            description:req.body.description

        });

        await task.save();

        res.json(task);

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});

// Update Task
app.put("/tasks/:id",async(req,res)=>{

    try{

        const task=await Task.findById(req.params.id);

        if(!task){

            return res.status(404).json({
                message:"Task not found"
            });

        }

        task.status="Completed";

        await task.save();

        res.json(task);

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});

// Delete Task
app.delete("/tasks/:id",async(req,res)=>{

    try{

        await Task.findByIdAndDelete(req.params.id);

        res.json({
            message:"Task Deleted Successfully"
        });

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});

const PORT=process.env.PORT || 3000;

app.listen(PORT,()=>{

    console.log(`🚀 Server Running at http://localhost:${PORT}`);

});