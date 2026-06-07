const express = require('express')
const cors = require('cors');
const db = require('./config/db')
const port = 8000
const form_routes = require('./Routes/form_routes')


const app = express();
app.use(cors ());
app.use(express.json());
app.use('/api', form_routes);

app.listen(port,()=> {
    console.log("server is running on port 8000")
})
db.authenticate ()
    {
    console.log("conncection successfull !!")


}