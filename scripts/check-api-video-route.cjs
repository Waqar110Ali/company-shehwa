// Verify the actual Vercel bundle without starting Nest or connecting to MongoDB.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const Module = require('node:module');
const { RequestMethod } = require('@nestjs/common');
const { PATH_METADATA, METHOD_METADATA, GUARDS_METADATA, MODULE_METADATA } = require('@nestjs/common/constants');

process.env.CLIENT_URL = 'http://localhost:5173';
process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/offline-route-check';
process.env.JWT_SECRET = 'offline-route-check-secret-32-characters';
process.env.JWT_REFRESH_SECRET = 'offline-route-check-refresh-32-characters';

const bundlePath = resolve(__dirname, '../api/index.js');
const compiled = new Module(bundlePath, module);
compiled.filename = bundlePath;
compiled.paths = Module._nodeModulePaths(resolve(__dirname, '../api'));
compiled._compile(readFileSync(bundlePath, 'utf8') + `
module.exports.routeCheck = {
  AppModule, TutorialsModule, TutorialsAdminController, CloudinaryService,
  JwtAuthGuard, RolesGuard, Role, ROLES_KEY,
};`, bundlePath);
const { AppModule, TutorialsModule, TutorialsAdminController, CloudinaryService,
  JwtAuthGuard, RolesGuard, Role, ROLES_KEY } = compiled.exports.routeCheck;

assert.ok(Reflect.getMetadata(MODULE_METADATA.IMPORTS, AppModule).includes(TutorialsModule));
assert.ok(Reflect.getMetadata(MODULE_METADATA.CONTROLLERS, TutorialsModule).includes(TutorialsAdminController));
assert.equal(Reflect.getMetadata(PATH_METADATA, TutorialsAdminController), 'tutorials/admin');
const method = TutorialsAdminController.prototype.createVideoUploadSignature;
assert.equal(typeof method, 'function', 'Vercel bundle is missing the video signature endpoint');
assert.equal(Reflect.getMetadata(PATH_METADATA, method), 'upload-video/signature');
assert.equal(Reflect.getMetadata(METHOD_METADATA, method), RequestMethod.POST);
assert.deepEqual(Reflect.getMetadata(GUARDS_METADATA, TutorialsAdminController), [JwtAuthGuard, RolesGuard]);
assert.deepEqual(Reflect.getMetadata(ROLES_KEY, TutorialsAdminController), [Role.ADMIN]);

const cloudinary = require('cloudinary').v2;
const secret = 'offline-test-secret';
const service = new CloudinaryService({
  config: () => ({ cloud_name: 'offline-cloud', api_key: 'public-test-key', api_secret: secret }),
  utils: cloudinary.utils,
});
const controller = new TutorialsAdminController(null, null, null, service);
const { success, data } = controller.createVideoUploadSignature();
assert.equal(success, true);
assert.equal(data.cloudName, 'offline-cloud');
const { timestamp, folder, public_id, overwrite } = data;
assert.equal(data.signature, cloudinary.utils.api_sign_request({ timestamp, folder, public_id, overwrite }, secret));
assert.equal(data.api_secret, undefined);
console.log('Vercel bundle includes the admin-only POST video signature route and produces valid upload signatures.');
