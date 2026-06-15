import User from '../models/User.js';
import * as worklogService from '../services/worklogService.js';

const admin = async (req, res, next) => {
    try {
        const users = await User.find().sort({ username: 1 });
        const openEntries = await worklogService.listOpen();

        res.render('admin', {
            pageTitle: 'Admin',
            users,
            openEntries
        });
    } catch (error) {
        next(error);
    }
};

export default admin;
