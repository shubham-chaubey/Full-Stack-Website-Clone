const express = require('express');
const router = express.Router(); // ✅ This line defines 'router'

const  {Create,FindAll, Sigupall, signup} = require('../controller/form_controller'); // adjust path if needed
// const { default: Signup } = require('../../Frontend/src/pages/Signup');
// const { FindAll } = require('../controller/signup_controller');

router.post('/login', Create);
router.get('/get',FindAll);

router.post('/s',signup);
router.get('/sget',Sigupall);

module.exports = router;
