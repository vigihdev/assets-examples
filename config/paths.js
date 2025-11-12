const path = require("path");
const { env } = require('node:process')

const BASEPATH = env?.BASE_PATH_ASSETS_EXAMPLES;

module.exports.Paths = {
    Basepath: BASEPATH,
    assets: path.join(BASEPATH, 'assets'),
    siteAssets: path.join(BASEPATH, 'examples', 'site', 'assets'),
}
