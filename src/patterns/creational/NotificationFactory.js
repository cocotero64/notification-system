const EmailNotification = require('../../models/EmailNotification');
const SMSNotification = require('../../models/SMSNotification');
const PushNotification = require('../../models/PushNotification');

class NotificationFactory {

    static createNotification(type) {

        if (type === 'email') {
            return new EmailNotification();
        }

        if (type === 'sms') {
            return new SMSNotification();
        }

        if (type === 'push') {
            return new PushNotification();
        }

        throw new Error('Invalid notification type');
    }

}

module.exports = NotificationFactory;