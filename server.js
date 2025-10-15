const express = require('express')
const session = require('express-session')

const app = express()
const PORT = 3000

app.use(express.json())

app.use(session({
    secret: 'miclave',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}))

// ✅ AQUÍ van las rutas, no arriba

app.get('/inicio', (req, res) => {
    if (req.session.usuario) {
        res.send(`Bienvenido ${req.session.usuario} al panel`)
    } else {
        res.status(401).send('No tienes sesión activa')
    }
})

app.post('/login', (req, res) => {
    const { usuario, password } = req.body
    if (usuario === 'admin' && password === '1234') {
        req.session.usuario = usuario
        res.send('Inicio de sesión correcto')
    } else {
        res.status(401).send('Credenciales incorrectas')
    }
})

app.get('/cerrar', (req, res) => {
    req.session.destroy(err => {
        if (err) return res.status(500).send('Error al cerrar sesión')
        res.send('Sesión cerrada correctamente')
    })
})

app.listen(PORT, () => console.log('Servidor escuchando en el puerto 3000'))
