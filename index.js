const { Paths } = require('./config/paths')
const { ServiceContainer } = require('./config/container')
const { AssetsSass } = require('./sass/assets-sass')
const { SiteSass } = require('./sass/site-sass')
const { SiteGrunt } = require('./grunt/site-grunt')
const { AssetsGrunt } = require('./grunt/assets-grunt')

module.exports = {
    ServiceContainer,
    Paths,
    AssetsSass,
    SiteSass,
    SiteGrunt,
    AssetsGrunt
}
