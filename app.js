require ("dotenv").config(); //config
const express = require ("express");  //express
const app = express();
const cors = require ("cors");
const connectDB = require ("./Config/database");
const profileRoutes = require ("./Routes/profileRoutes");

app.use (express.json()) //middlewaresss
app.use (cors())  // Cors Access Origin 
connectDB(); //Connect Database

//API
app.use ("/api/profiles", profileRoutes);

app.get ("/test", (req,res) => {
    return res.status(200).json ({status: "Good", Message: "Api is running Live"})
})


const PORT = process.env.PORT || 2000

app.listen (PORT , ()=> {
    console.log (`Server is running live on ${PORT}`)
});
