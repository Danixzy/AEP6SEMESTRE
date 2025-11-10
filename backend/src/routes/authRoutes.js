const express = require('express');

const { register, login } = require('../controllers/authController');
const { registerValidation, loginValidation } = require('../validators/authValidators');
const validationMiddleware = require('../middleware/validationMiddleware');

const router = express.Router();

router.post('/register', registerValidation, validationMiddleware, register);
router.post('/login', loginValidation, validationMiddleware, login);

module.exports = router;
