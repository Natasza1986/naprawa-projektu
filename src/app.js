import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import session from 'express-session';
import path from "path";
import { fileURLToPath } from 'url';
import expressEjsLayouts from 'express-ejs-layouts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import connectDB from './config/db.js';
import {seedUsers} from './services/userService.js';

import authRoutes from './routes/authRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import worklogRoutes from './routes/worklogRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressEjsLayouts);
app.set('layout', 'layouts/main');

app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

app.use((req, res, next) => {
    res.locals.appName = process.env.APP_NAME || 'Worklog App';
    res.locals.currentUser = req.session.user || null;
    res.locals.currentRole = req.session.user ? req.session.user.role : null;
    res.locals.currentDisplayName = req.session.user ? req.session.user.displayName : null;
    next();
});


app.use('/auth', authRoutes);
app.use('/', dashboardRoutes);
app.use('/worklogs', worklogRoutes);
app.use('/admin', adminRoutes);

app.use((req, res) => {
    res.status(404).render('not-found', { pageTitle: '404' });
});

app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).send('Wystąpił błąd aplikacji. Sprawdź konsolę.');
});

await connectDB();
await seedUsers();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});