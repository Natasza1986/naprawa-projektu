import * as worklogService from '../services/worklogService.js';

const dashboard = async (req, res, next) => {
    try {
        const openEntries = await worklogService.listOpen();

        res.render('dashboard', {
            pageTitle: 'Dashboard',
            openEntries
        });
    } catch (error) {
        next(error);
    }
};

export default dashboard;
