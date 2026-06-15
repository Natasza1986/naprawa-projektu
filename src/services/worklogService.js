import WorkEntry from '../models/WorkEntry.js';

export const getOpen = (username) => WorkEntry.findOne({ username, status: 'open' });

export const listOpen = () => WorkEntry.find({ status: 'open' }).sort({ startTime: -1 });

export const create = (data) => WorkEntry.create({
    ...data,
    startTime: new Date(),
    status: 'open'
});

export const close = async (username) => {
    const entry = await getOpen(username);

    if (!entry) {
        return null;
    }

    entry.endTime = new Date();
    entry.status = 'closed';

    return entry.save();
};

export const list = (username) => WorkEntry.find({ username }).sort({ startTime: -1 });
