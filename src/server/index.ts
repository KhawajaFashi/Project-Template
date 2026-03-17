import { todoRouter } from "./routes/todo/todo.routes.js";
import { router } from "./trpc.js";


export const appRouter = router({
    todos: todoRouter
});

export type AppRouter = typeof appRouter;