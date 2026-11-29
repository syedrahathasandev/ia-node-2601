import todo from "../models/Todo.js";
import mongoose from "mongoose";
import { asyncHandler } from "../middlewares/asyncHandler.js";

// Create todo

export const createTodo = asyncHandler(async (req, res) => {

        const newTodo = await todo.create({
            todo: req.body.todo
        })
        return res.status(201).json({
            message: "Todo Created Successfully",
            data: newTodo
        });
})

// Update todo

export const updateTodo = asyncHandler(async (req, res) => {
        const updateTodo = await todo.findByIdAndUpdate(
            req.params.id,
            {
                todo: req.body.todo
            },
            {
                new: true
            }
        );

        if (!updateTodo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        return res.status(200).json({
            message: "Todo Update Successfully",
            data: updateTodo,
        });

})


//Get todo

export const getTodo = asyncHandler(async (req, res) => {

        const { search, sort, page = 1, limit = 20 } = req.query;
        let query = {};

        if (search) {
            query.todo = {
                $regex: search,
                $options: "i"
            };
        }

        let sortOption = {};
        if (sort === "asc") {
            sortOption.createdAt = 1;
        } else {
            sortOption.createdAt = -1;
        }

        const skip = (page - 1) * limit;

        const todos = await todo.find(query)
            .sort(sortOption)
            .skip(skip)
            .limit(parseInt(limit));

        const totalTodos = await todo.countDocuments(query);

        return res.status(200).json({
            success: true,
            message: "todo loaded successfully",
            total: totalTodos,
            page: Number(page),
            limit: Number(limit),
            data: todos,
        });
})

//Delete todo

export const deleteTodo = asyncHandler(async (req, res) => {
    
        const deleteTodo = await todo.findByIdAndDelete(req.params.id);
        if (!deleteTodo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        return res.status(200).json({
            message: "Todo Delete Successfully",
            data: deleteTodo,
        });
})

//Get Todo by ID  - get API

export const getTodoById = asyncHandler(async (req, res) => {

        const { id } = req.params;

        //Validate ID based on mongoose
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Todo ID",
            });
        }

        const todo = await Todo.findById(id);

        //If todo not found
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        //If todo found
        return res.status(200).json({
            success: true,
            message: "Todo fetched successfully",
            data: todo,
        })
})


//Upadte Todo by ID- PUT API

export const updateTodoPut = asyncHandler(async (req, res) => {

        const { id } = req.params;
        const { title, description } = req.body;

        //Validate ID based on mongoose
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Todo ID",
            });
        }

        //valid input
        if (title || title.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "Title is required",
            });
        }

        //udpate todo
        const todo = await Todo.findByIdAndUpdate(
            id,
            { title, description },
            { new: true, runValidators: true } // to return the update document
        );

})

//TOGGLE TODO by ID- PATCH API

export const toggleTodo = asyncHandler(async (req, res) => {

        const { id } = req.params;

          //Validate ID based on mongoose
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Todo ID",
            });
        }

        //Get current todo 

        const todo = await Todo.findById(id);

        //If todo not found
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found",
            });
        }

        //Flip the isCompleted field
        todo.isCompleted = !todo.isCompleted;

        await todo.save();

          return res.status(200).json({
            success: true,
            message: "Todo toggled successfully",
            data: todo,
        });

 
})


// // Delete toido by id- delete api


export const deletetodo = async (req , res) => {
    try{

    }catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        })
    }
};