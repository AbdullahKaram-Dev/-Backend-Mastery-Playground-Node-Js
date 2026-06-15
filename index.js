const express = require('express')
const app = express()
app.use(express.json())
const port = 3001


app.get('/', (req, res) => {
    console.log('app working on port ' + port);
    res.status(200).json({message: 'Hello World'});
})


app.listen(port, () => {
    console.log(`Listening on port ${port}`)
})