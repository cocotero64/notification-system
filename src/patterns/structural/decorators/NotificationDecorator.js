class NotificationDecorator {

    constructor(notification) {

        this.notification = notification;

    }

    send(message) {

        return this.notification.send(message);

    }

}

module.exports = NotificationDecorator;