import * as worklogService from '../services/worklogService.js';

export const page = async (req, res, next) => {
    try {
        const openEntry = await worklogService.getOpen(req.session.user.username);

        res.render('worklog', {
            pageTitle: 'Worklog',
            openEntry,
            error: null
        });
    } catch (error) {
        next(error);
    }
};

export const start = async (req, res, next) => {
    try {
        const { description } = req.body;
        const openEntry = await worklogService.getOpen(req.session.user.username);

        if (openEntry) {
            return res.status(400).render('worklog', {
                pageTitle: 'Worklog',
                openEntry,
                error: 'Masz już aktywny task. Najpierw go zakończ.'
            });
        }

        await worklogService.create({
            username: req.session.user.username,
            displayName: req.session.user.displayName,
            description: description || 'Bez opisu'
        });

        res.redirect('/worklogs');
    } catch (error) {
        next(error);
    }
};

export const end = async (req, res, next) => {
    try {
        await worklogService.close(req.session.user.username);
        res.redirect('/worklogs/history');
    } catch (error) {
        next(error);
    }
};

export const history = async (req, res, next) => {
    try {
        const entries = await worklogService.list(req.session.user.username);

        res.render('history', {
            pageTitle: 'Historia',
            entries
        });
    } catch (error) {
        next(error);
    }
};
