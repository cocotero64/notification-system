const NotificationDecorator =
require('./NotificationDecorator');

class TimestampDecorator
extends NotificationDecorator {

    send(message) {

        const result =
        this.notification.send(message);

        const timestamp =
        new Date().toLocaleTimeString();

        return `${result} [Timestamp: ${timestamp}]`;

    }

}

module.exports = TimestampDecorator;