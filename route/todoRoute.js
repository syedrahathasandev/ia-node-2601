import e from "express";
import { createTodo, getTodo, updateTodo , deleteTodo , getTodoById , updateTodoPut , toggleTodo} from "../controller/todoController.js";

const Router = e.Router();

Router.post("/todos/create", createTodo);

Router.get('/todos/get', getTodo);

Router.put('/todos/put/:id', updateTodo);

Router.delete('/todos/delete/:id', deleteTodo);

Router.get('/todos/:id', getTodoById);


Router.get('/todos/:id', updateTodoPut);


Router.get('/todos/:id', toggleTodo);

export default Router