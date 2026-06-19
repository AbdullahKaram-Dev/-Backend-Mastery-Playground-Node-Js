const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


let users = [];

const ACCESS_SECRET = 'secret';

const REFRESH_SECRET = 'refresh';


exports.register = async (req, res) => {

    const {email, password} = req.body

    const hashed = await bcrypt.hash(password, 10)

    const user = {email, password: hashed}

    users.push(user);

    res.status(201).json({message: 'user created'})
}

exports.login = async (req, res) => {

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
}


exports.me = async (req, res) => {

    const token = req.header('authorization').split(' ')[1]
    if (!token) {
        return res.status(401).json({message: 'Invalid token'})
    }

    try {
        const user = jwt.verify(token, ACCESS_SECRET)
        res.status(200).json({user})
    } catch (err) {
        return res.status(401).json({message: 'Invalid token'})
    }
}

exports.refresh = async (req, res) => {
    const token = req.body.token


    if (!token) {
        return res.status(401).json({message: 'Invalid token'})
    }

    try {
        const user = jwt.verify(token, REFRESH_SECRET)
        const accessToken = createAccessToken(user)
        const refreshToken = createRefreshToken(user)
        res.status(200).json({accessToken, refreshToken})
    } catch (err) {
        return res.status(401).json({message: 'Invalid token'})
    }
}

const createAccessToken = (user) => {
    return jwt.sign({email: user.email}, ACCESS_SECRET, {expiresIn: '1h'})
}

const createRefreshToken = (user) => {
    return jwt.sign({email: user.email}, REFRESH_SECRET, {expiresIn: '24h'})
}