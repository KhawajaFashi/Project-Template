import z from "zod";


export const todoModel = z.object(
    {
        id: z.string().describe("The unique identifier for the todo item"),
        title: z.string().describe("The title of the todo item"),
        description: z.string().optional().nullable().describe("A detailed description of the todo item"),
        completed: z.boolean().optional().describe("Indicates whether the todo item is completed"),
    }
)

export type Todo = z.infer<typeof todoModel>;

export const getAllTodosResponse = z.object(
    {
        todos: z.array(todoModel).describe("An array of all todo items")
    }
);