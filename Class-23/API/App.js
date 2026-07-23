require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')
const cors = require('cors')
    

const app = express();
app.use(cors())
connectDB();

app.use(express.json());

app.use('/api/auth', require('./routes/authRoute'))

// middleware - validation (security concerns) - code between the code



app.listen(process.env.PORT, ()=>{
    console.log(`server running on port ${process.env.PORT}`);
    
})

