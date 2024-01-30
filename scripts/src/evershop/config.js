class config {
    constructor(env) {
        this.props = env.CONFIG ? env.CONFIG : {};
    }

    async has(prop) {
        return (await this.props.list()).keys.find((entry) => {
            return entry.name === prop;
        }) !== undefined;
    }

    async get(prop) {
        return await this.props.get(prop);
    }
}

export default config;