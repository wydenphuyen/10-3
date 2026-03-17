const Role = require('../models/Role');

exports.createRole = async (req, res) => {
    try {
        const newRole = await Role.create(req.body);
        res.status(201).json(newRole);
    } catch (error) { res.status(400).json({ error: error.message }); }
};

exports.getAllRoles = async (req, res) => {
    try {
        const roles = await Role.find({ isDeleted: false });
        res.status(200).json(roles);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getRoleById = async (req, res) => {
    try {
        const role = await Role.findOne({ _id: req.params.id, isDeleted: false });
        if (!role) return res.status(404).json({ message: "Role không tồn tại" });
        res.status(200).json(role);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateRole = async (req, res) => {
    try {
        const updatedRole = await Role.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false }, 
            req.body, 
            { new: true }
        );
        res.status(200).json(updatedRole);
    } catch (error) { res.status(400).json({ error: error.message }); }
};

exports.softDeleteRole = async (req, res) => {
    try {
        await Role.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.status(200).json({ message: "Đã xoá mềm Role thành công" });
    } catch (error) { res.status(500).json({ error: error.message }); }
};