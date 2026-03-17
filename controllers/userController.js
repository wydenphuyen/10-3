const User = require('../models/User');

exports.createUser = async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        res.status(201).json(newUser);
    } catch (error) { res.status(400).json({ error: error.message }); }
};

exports.getAllUsers = async (req, res) => {
    try {
        let query = { isDeleted: false };
        if (req.query.username) {
            query.username = { $regex: req.query.username, $options: 'i' }; 
        }
        const users = await User.find(query).populate('role');
        res.status(200).json(users);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getUserById = async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.params.id, isDeleted: false }).populate('role');
        if (!user) return res.status(404).json({ message: "User không tồn tại" });
        res.status(200).json(user);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateUser = async (req, res) => {
    try {
        const updatedUser = await User.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false }, 
            req.body, 
            { new: true }
        );
        res.status(200).json(updatedUser);
    } catch (error) { res.status(400).json({ error: error.message }); }
};

exports.softDeleteUser = async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.status(200).json({ message: "Đã xoá mềm User thành công" });
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.enableUser = async (req, res) => {
    const { email, username } = req.body;
    try {
        const user = await User.findOneAndUpdate(
            { email, username, isDeleted: false },
            { status: true },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: "Email hoặc username không đúng" });
        res.status(200).json({ message: "Đã enable User", user });
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.disableUser = async (req, res) => {
    const { email, username } = req.body;
    try {
        const user = await User.findOneAndUpdate(
            { email, username, isDeleted: false },
            { status: false },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: "Email hoặc username không đúng" });
        res.status(200).json({ message: "Đã disable User", user });
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getUsersByRoleId = async (req, res) => {
    try {
        const users = await User.find({ role: req.params.id, isDeleted: false }).populate('role');
        res.status(200).json(users);
    } catch (error) { res.status(500).json({ error: error.message }); }
};