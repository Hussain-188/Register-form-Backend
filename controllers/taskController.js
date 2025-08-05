const Task = require('../models/Task');
const User = require('../models/User');

exports.assignTask = async (req, res) => {
    const { title, description, userId } = req.body;
    try {
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const task = await Task.create({ title, description, assignedTo: userId });
        res.status(201).json({ message: 'Task assigned', task });
    } catch {
        res.status(400).json({ message: 'Task assignment failed' });
    }
};

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ assignedTo: req.user._id });
        res.json({ tasks });
    } catch {
        res.status(500).json({ message: 'Failed to fetch tasks' });
    }
};
