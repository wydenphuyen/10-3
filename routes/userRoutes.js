const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/enable', userController.enableUser); // Yêu cầu 2
router.post('/disable', userController.disableUser); // Yêu cầu 3

router.post('/', userController.createUser);
router.get('/', userController.getAllUsers); // Đã có query theo username
router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.softDeleteUser);

module.exports = router;