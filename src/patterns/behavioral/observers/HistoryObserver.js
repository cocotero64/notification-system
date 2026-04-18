const Observer = require('./Observer');

class HistoryObserver extends Observer {

    constructor() {
        super();
        this.history = [];
    }

    update(message) {

        this.history.push(message);

        console.log("History updated:", message);

    }

}

module.exports = HistoryObserver;