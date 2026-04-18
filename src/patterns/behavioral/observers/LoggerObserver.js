const Observer = require('./Observer');

class LoggerObserver extends Observer {

    update(message) {

        console.log("Logger received:", message);

    }

}

module.exports = LoggerObserver;