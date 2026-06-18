const express = require('express')
const productRoutes = require('./app/product/routes')
const app = express()

app.use(express.json())
const port = 3001

app.use('/products',productRoutes)




app.listen(port, () => {console.log(`Server Started on port ${port}`)})