const { DataTypes, DATE } = require('sequelize');
const db = require('../config/db');

const form = db.define('form', {


     email: { type: DataTypes.STRING, allowNull: false },
     password: {type: DataTypes.STRING,allowNull:false}

   
});

module.exports = form;
form.sync({alter:'true'})
.then(()=> {console.log("table created !!")})