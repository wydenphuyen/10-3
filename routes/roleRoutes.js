const express = require('express');
const router = express.Router();
const roleController = require('../controllers/roleController');
const userController = require('../controllers/userController');

router.post('/', roleController.createRole);
router.get('/', roleController.getAllRoles);
router.get('/:id', roleController.getRoleById);
router.put('/:id', roleController.updateRole);
router.delete('/:id', roleController.softDeleteRole);

router.get('/:id/users', userController.getUsersByRoleId); // Yêu cầu 4

module.exports = router;