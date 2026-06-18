const express = require('express')
const productRoutes = require('./app/product/routes')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const app = express()

app.use(express.json())
const port = 3001

app.use('/products', productRoutes)

let users = [];

const ACCESS_SECRET = 'secret';

const REFRESH_SECRET = 'refresh';

app.post('/register', async (req, res) => {

    const {email, password} = req.body

    const hashed = await bcrypt.hash(password, 10)

    const user = {email, password: hashed}

    console.log(user.password)

    users.push(user);

    res.status(201).json({message: 'user created'})
})

app.post('/login', async (req,res) => {
    const {email, password} = req.body
    const user = users.find((user) => user.email === email)

    if (!user) {
        return res.status(401).json({message: 'Invalid credentials'})
    }

    const match = await bcrypt.compare(password, user.password)

    if (!match) {
        return res.status(401).json({message: 'Invalid credentials'})
    }

    const accessToken = createAccessToken(user)
    const refreshToken = createRefreshToken(user)

    res.status(200).json({accessToken, refreshToken})
})


const createAccessToken = (user) => {
    return jwt.sign({email: user.email}, ACCESS_SECRET, {expiresIn: '1h'})
}

const createRefreshToken = (user) => {
    return jwt.sign({email: user.email}, REFRESH_SECRET)
}


app.listen(port, () => {
    console.log(`Server Started on port ${port}`)
})