const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();




public_users.post("/register", (req,res) => {
 //Write your code here
 return res.status(300).json({message: "Yet to be implemented"});
});


// Get the book list available in the shop
public_users.get('/',function (req, res) {
 //Write your code here
 //return res.status(300).json({message: "Yet to be implemented"});
 return res.status(300).json(JSON.stringify({books},null,4));
});


// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
 //Write your code here
 //return res.status(300).json({message: "Yet to be implemented"});
 res.send(books[req.params.isbn]);
});

 // Get book details based on author
public_users.get('/author/:author',function (req, res) {
 //Write your code here
 //return res.status(300).json({message: "Yet to be implemented"});
 const keys = Object.keys(books)
 let filtered = [];
 //filter(key => scores[key] >= 50);
 Object.entries(keys).forEach(([isbn, book]) => {
    if(book.author === (req.params.author)){
        filtered.push(isbn);
    }
  });
  let token = 
 res.send(token);
});


// Get all books based on title
public_users.get('/title/:title',function (req, res) {
 //Write your code here
 return res.status(300).json({message: "Yet to be implemented"});
});


//  Get book review
public_users.get('/review/:isbn',function (req, res) {
 //Write your code here
 return res.status(300).json({message: "Yet to be implemented"});
});


module.exports.general = public_users;
