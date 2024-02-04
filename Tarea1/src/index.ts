import express, { Request, Response } from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('Hola mundo con TypeScript y Express!');
});

app.get('/holamundo', (req: Request, res: Response) => {
    console.log('Petición GET a /holamundo');
    res.send('Hola mundo!');
});

app.get('/nombre', (req: Request, res: Response) => {
    console.log('Petición GET a /nombre');
    res.send(`Xhunik Nikol Miguel Mutzutz`);
});

app.get('/carnet', (req: Request, res: Response) => {
    console.log('Petición GET a /carnet');
    res.send(`201900462`);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
