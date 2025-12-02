const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: "192.168.231.186",
    user:"root",
    port: 3306,
    password:"12345",
    database: "project1"
})

connection.connect(function(err){
    if(err){
      console.log('Error...', err.sqlMessage)
    }
    else{
        console.log("Connected...");
    }
})
module.exports = connection;