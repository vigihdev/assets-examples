'use strict';
// Gruntfile.js
const { env } = require('node:process')
const path = require('node:path');

const HOME = env['HOME'];
const BASEPATH = path.join(HOME, 'Wordpress', 'thrubus', 'wp-home-page');
const PROCESS_BASEPATH = path.join(HOME, 'VigihDev', 'NpmPackage', 'assets-examples');

// reigister service
/** @type {typeof import('./config/container')} */
const ServiceContainer = require(`${PROCESS_BASEPATH}/config/container`).ServiceContainer;
(new ServiceContainer()).boot(BASEPATH);

/** @type {typeof import('./index')} */
const { AssetsGrunt, SiteGrunt } = require(`${PROCESS_BASEPATH}/index`);

/** @param {import("grunt")} grunt */
module.exports = function (grunt) {

    grunt.loadNpmTasks('grunt-contrib-sass');
    grunt.loadNpmTasks('grunt-contrib-concat');
    grunt.loadNpmTasks('grunt-contrib-copy');
    grunt.loadNpmTasks('grunt-contrib-watch');
    grunt.loadNpmTasks('grunt-concat-css');
    grunt.loadNpmTasks('grunt-shell');

    AssetsGrunt(grunt);
    SiteGrunt(grunt);

    grunt.registerTask(`test`, 'Test Grunt', async () => {
        grunt.log.writeln(__dirname)
        grunt.log.writeln(`BASEPATH : ${BASEPATH}`)
        grunt.log.writeln(`PROCESS_BASEPATH : ${PROCESS_BASEPATH}`)
    })

};
