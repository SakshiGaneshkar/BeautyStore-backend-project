const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')

const connectDB = require('./utils/connection')
const userRoute = require('./routes/userRoute')
const productRoute = require('./routes/productRoute')

const app = express()

app.use(cors())
app.use(bodyParser.json())

app.use('/api', userRoute)            
app.use('/api/products', productRoute)  

connectDB()

const PORT = 2105
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
