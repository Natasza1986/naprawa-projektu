import { findUser, verify } from '../services/userService.js';

export const loginPage = (req, res) => {
    if (req.session.user) {
        return res.redirect('/');
    }

    res.render('login', {
        pageTitle: 'Logowanie',
        error: null
    });
};

export const login = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).render('login', {
                pageTitle: 'Logowanie',
                error: 'Podaj login i hasło.'
            });
        }

        const user = await findUser(username);
        const passwordOk = user ? await verify(user, password) : false;

        if (!user || !passwordOk) {
            return res.status(401).render('login', {
                pageTitle: 'Logowanie',
                error: 'Nieprawidłowy login lub hasło.'
            });
        }

        req.session.user = {
            username: user.username,
            displayName: user.displayName,
            role: user.role
        };

        return res.redirect('/');
    } catch (error) {
        next(error);
    }
};

export const logout = (req, res, next) => {
    req.session.destroy((error) => {
        if (error) {
            return next(error);
        }

        res.redirect('/auth/login');
    });
};
