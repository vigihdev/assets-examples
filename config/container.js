// config/container.js

class ServiceContainer {
    boot(basePath = process.cwd()) {
        // Set base path dari environment
        process.env.BASE_PATH_ASSETS_EXAMPLES = basePath;
        this.loadEnvironmentConfig();
        return this;
    }

    loadEnvironmentConfig() {
    }
}

module.exports.ServiceContainer = ServiceContainer