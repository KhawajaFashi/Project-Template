import z from "zod";
import { publicProcedure, router } from "../../trpc.js";
import { getAllTodosResponse, todoModel, type Todo } from "./model.js";


const todos: Todo[] = [
    {
        id: "1",
        title: "Sample Todo",
        description: "This is a sample todo item",
        completed: false
    }
]

export const todoRouter = router({

    createTodo: publicProcedure
        .meta({
            openapi: {
                method: "POST",
                path: "/create-todos",
                tags: ["Todos"],
                summary: "Create a new todo item",
                description: "Creates a new todo item with the provided title and description",
            }
        })
        .input(
            z.object({
                title: z.string().min(1, "Title is required")
            })
        )
        .output(z.object({ todo: todoModel }))
        .mutation((req) => {
            const { input, ctx } = req;
            const newTodo = { ...input, id: Date.now().toString(), completed: false };
            todos.push(newTodo);
            return { todo: newTodo };
        }),
    

    getAllTodos: publicProcedure
        .meta({
            openapi: {
                method: "GET",
                path: "/todos",
                tags: ["Todos"],
                summary: "Get all todo items",
                description: "Retrieves a list of all todo items",
            }
        })
        .input(z.undefined())
        .output(getAllTodosResponse)
        .query(() => {
            return { todos };
        })
})