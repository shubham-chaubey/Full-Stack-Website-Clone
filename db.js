const { Sequelize } = require("sequelize");
// const mysql2 = require(mysql2)
const db = new  Sequelize('trip','root','',
    {host:'localhost',
    dialect:'mysql'
    }
);
module.exports = db
