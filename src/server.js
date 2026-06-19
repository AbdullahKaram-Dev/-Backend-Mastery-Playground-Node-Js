const express = require('express')
const productRoutes = require('./app/product/routes')
const authRoutes = require('./app/auth/routes')
const app = express()

app.use(express.json())
const port = 3001

app.use('/products', productRoutes)
app.use('/auth', authRoutes)


app.listen(port, () => {
    console.log(`Server Started on port ${port}`)
})