class config {
    constructor(env) {
        this.props = env.CONFIG ? env.CONFIG : {};
    }

    has(prop) {
        return this.props[prop] !== undefined;
    }

    get(prop) {
        return this.props[prop];
    }
}

export default config;