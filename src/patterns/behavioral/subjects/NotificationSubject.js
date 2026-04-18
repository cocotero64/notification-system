class NotificationSubject {

    constructor() {
        this.observers = [];
    }

    addObserver(observer) {

        this.observers.push(observer);

    }

    notifyObservers(message) {

        this.observers.forEach(observer => {

            observer.update(message);

        });

    }

}

module.exports = NotificationSubject;