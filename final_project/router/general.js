const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
 //Write your code here
 //return res.status(300).json({message: "Yet to be implemented"});
 const username = req.body.username;
 const password = req.body.password;

// Check if both username and password are provided
if (username && password) {
    let userswithsamename = users.filter((user) => user.username === username);

    // Return true if any user with the same username is found, otherwise false
    if (userswithsamename.length > 0) {
        return res.status(404).json({message: "User already exists!"});
    } 
    else {
        // Add the new user to the users array
        users.push({"username": username, "password": password});
        return res.status(200).json({message: "User successfully registered. Now you can login"});
    }
}
// Return error if username or password is missing
return res.status(404).json({message: "Unable to register user."});

});


// Get the book list available in the shop
public_users.get('/',function (req, res) {
//Write your code here
 return res.status(300).json(JSON.stringify({books},null,4));
});


// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
 //Write your code here
 res.send(books[req.params.isbn]);
});

 // Get book details based on author
public_users.get('/author/:author',function (req, res) {
 //Write your code here
 const keys = Object.keys(books)
 let token = keys.filter( key => books[key].author === req.params.author);
 res.send(token.map(key => books[key]));
});


// Get all books based on title
public_users.get('/title/:title',function (req, res) {
 //Write your code here
 const keys = Object.keys(books)
 let token = keys.filter( key => books[key].title === req.params.title);
 res.send(token.map(key => books[key]));
});


//  Get book review
public_users.get('/review/:isbn',function (req, res) {
 //Write your code here
 //if(books[req.params.isbn].reviews)
 res.send(books[req.params.isbn].reviews);
});


module.exports.general = public_users;
