const express = require('express');
const app = express();
const userRouter = require('./routes/users');
const errorHandlerMiddleware = require("./errorHandlerMiddleware");
const path = require("path");

// Add User Router
app.use('/users', userRouter);

app.use(express.json());
app.use(express.static("public"));

/*
- Create new html file name home.html 
- add <h1> tag with message "Welcome to ExpressJs Tutorial"
- Return home.html page to client
*/
app.get('/home', (req,res) => {
    //res.send('This is home router');
    res.sendFile(path.join(__dirname, "./public/home.html"));
});

/*
Add error handling middleware to handle below error
- Return 500 page with message "Server Error"
*/
app.use((err,req,res,next) => {
  res.send('This is error router');
});

app.use(errorHandlerMiddleware);

app.listen(process.env.port || 8081);

console.log('Web Server is listening at port '+ (process.env.port || 8081));