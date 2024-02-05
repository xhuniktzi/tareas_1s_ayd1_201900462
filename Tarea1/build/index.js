"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const PORT = 3000;
app.use(express_1.default.json());
app.get('/', (req, res) => {
    res.send('Hola mundo con TypeScript y Express!');
});
app.get('/holamundo', (req, res) => {
    console.log('Petición GET a /holamundo');
    res.send('Hola mundo!');
});
app.get('/nombre', (req, res) => {
    console.log('Petición GET a /nombre');
    res.send(`Xhunik Nikol Miguel Mutzutz`);
});
app.get('/carnet', (req, res) => {
    console.log('Petición GET a /carnet');
    res.send(`201900462`);
});
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
