const express = require('express');

const TimestampDecorator =
require('./src/patterns/structural/decorators/TimestampDecorator');

const NotificationFactory =
require('./src/patterns/creational/NotificationFactory');

const NotificationSubject =
require('./src/patterns/behavioral/subjects/NotificationSubject');

const HistoryObserver =
require('./src/patterns/behavioral/observers/HistoryObserver');

const LoggerObserver =
require('./src/patterns/behavioral/observers/LoggerObserver');

const app = express();

app.use(express.json());

app.use(express.static('public'));

const subject = new NotificationSubject();

const historyObserver = new HistoryObserver();
const loggerObserver = new LoggerObserver();

subject.addObserver(historyObserver);
subject.addObserver(loggerObserver);

app.get('/', (req, res) => {
    res.send('Notification System Running');
});

app.get('/send/:type/:message', (req, res) => {

    const { type, message } = req.params;

    try {

        let notification =
            NotificationFactory.createNotification(type);

            notification =
                new TimestampDecorator(notification);

        const result =
            notification.send(message);

        subject.notifyObservers(result);

        res.send(result);

    } catch (error) {

        res.send(error.message);

    }

});

const PORT = 3000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});