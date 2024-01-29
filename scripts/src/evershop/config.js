class config {
    constructor() {
        this.props = {};
    }

    has(prop) {
        return this.props[prop] !== undefined;
    }

    get(prop) {
        return this.props[prop];
    }

    set(prop, value) {
        this.props[prop] = value;
    }
}

export default new config();