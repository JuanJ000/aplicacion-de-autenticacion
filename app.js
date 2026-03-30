// Importación de módulos necesarios
const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');

// Crear aplicación Express
const app = express();
const PORT = 3000;

// Middleware para leer JSON
app.use(bodyParser.json());

// Archivo que simula la base de datos
const USERS_FILE = './users.json';

// Función para leer usuarios desde archivo
function getUsers() {
    if (!fs.existsSync(USERS_FILE)) {
        return [];
    }
    const data = fs.readFileSync(USERS_FILE);
    return JSON.parse(data);
}

// Función para guardar usuarios
function saveUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// ==========================
// 📌 Registro de usuario
// ==========================
app.post('/register', (req, res) => {
    const { username, password } = req.body;

    // Validación básica
    if (!username || !password) {
        return res.status(400).json({ message: 'Datos incompletos' });
    }

    const users = getUsers();

    // Verificar si el usuario ya existe
    const userExists = users.find(u => u.username === username);

    if (userExists) {
        return res.status(400).json({ message: 'El usuario ya existe' });
    }

    // Crear nuevo usuario
    users.push({ username, password });

    // Guardar usuarios
    saveUsers(users);

    res.json({ message: 'Usuario registrado correctamente' });
});

// ==========================
// 📌 Inicio de sesión
// ==========================
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Validación básica
    if (!username || !password) {
        return res.status(400).json({ message: 'Datos incompletos' });
    }

    const users = getUsers();

    // Buscar usuario
    const user = users.find(
        u => u.username === username && u.password === password
    );

    if (user) {
        // Autenticación correcta
        return res.json({ message: 'Autenticación satisfactoria' });
    } else {
        // Error en autenticación
        return res.status(401).json({ message: 'Error en la autenticación' });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});