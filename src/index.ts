import express from 'express';
import * as trpcExpress from '@trpc/server/adapters/express';
import { appRouter } from './server/index.js';
import { createContext } from './server/context.js';
import { createOpenApiExpressMiddleware, generateOpenApiDocument } from 'trpc-to-openapi';
import fs  from 'fs/promises';

const app = express();
const PORT = process.env.PORT || 3000;



const openapiDocument = generateOpenApiDocument(appRouter, {
    baseUrl: 'http://localhost:3000/api',
    title: 'My TODO Server',
    version: '1.0.0',
});

fs.writeFile('./openapi-specification.json', JSON.stringify(openapiDocument))


app.get('/', (req, res) => {
    res.json({ message: 'Hello, World!' });
})


app.use('/api', createOpenApiExpressMiddleware({
    router: appRouter,
    createContext,
}))

app.use(
    '/trpc',
    trpcExpress.createExpressMiddleware({
        router: appRouter,
        createContext,
    }),
);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});