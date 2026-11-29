const express = require('express');
const { checkSlug, signup, createSignupOrder, verifyAndCreate } = require('../controllers/signupController');

const router = express.Router();

router.get('/check-slug', checkSlug);
router.post('/create-order', createSignupOrder);
router.post('/verify-and-create', verifyAndCreate);
router.post('/', signup);

module.exports = router;
