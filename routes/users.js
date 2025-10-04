const express = require('express');
const routerUser = express.Router();
const path = require("path");
const fs = require("fs");

routerUser.use(express.json());

/*
- Return all details from user.json file to client as JSON format
*/
routerUser.get('/profile', (req,res) => {
    //res.send('This is profile router');
    const filepath = path.join(__dirname, "../user.json");
    fs.readFile(filepath, "utf-8", (err, data) => {
        const user = JSON.parse(data);
        res.json(user);
    });
});

/*
- Modify /login router to accept username and password as JSON body parameter
- Read data from user.json file
- If username and  passsword is valid then send resonse as below 
    {
        status: true,
        message: "User Is valid"
    }
- If username is invalid then send response as below 
    {
        status: false,
        message: "User Name is invalid"
    }
- If passsword is invalid then send response as below 
    {
        status: false,
        message: "Password is invalid"
    }
*/
routerUser.post('/login', (req,res) => {
    //res.send('This is login router');
    const { username, password } = req.body;
    const filepath = path.join(__dirname, "../user.json");
    fs.readFile(filepath, "utf-8", (err, data) => {
        const user = JSON.parse(data);

        if(username === user.username && password === user.password) {
            return res.json({
                status: true,
                message: "User is valid"
            });
        }
        if(username !== user.username) {
            return res.json({
                status: false,
                message: "User Name is invalid"
            });
        }
        if(password !== user.password) {
            return res.json({
                status: false,
                message: "Password is invalid"
            });
        }
    });
});

/*
- Modify /logout route to accept username as parameter and display message
    in HTML format like <b>${username} successfully logout.<b>
*/
routerUser.get('/logout/:username', (req,res) => {
    //res.send('This is logout router');
    const { username } = req.params;
    res.send(`<b>${username} successfully logout.<b>`)
});

module.exports = routerUser;