class Observer {

    update(message) {
        throw new Error('Update method must be implemented');
    }

}

module.exports = Observer;