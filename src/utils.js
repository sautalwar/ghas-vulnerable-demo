const _ = require('lodash');

// SECURITY ISSUE: Generic API key hardcoded
const api_key = 'AIzaSyDEMO-api-key-for-testing-purposes-only';

// SECURITY ISSUE: innerHTML usage (XSS vector)
function renderUserProfile(element, userData) {
  element.innerHTML = '<div class="profile">' +
    '<h2>' + userData.name + '</h2>' +
    '<p>' + userData.bio + '</p>' +
    '</div>';
}

// SECURITY ISSUE: innerHTML with user content
function displayNotification(container, message) {
  container.innerHTML = '<div class="alert">' + message + '</div>';
}

// SECURITY ISSUE: eval for JSON parsing
function parseConfig(configString) {
  return eval('(' + configString + ')');
}

// SECURITY ISSUE: Insecure random token generation
function generateToken() {
  return Math.random().toString(36).substring(2);
}

// SECURITY ISSUE: Prototype pollution via lodash merge
function mergeDefaults(userConfig) {
  return _.merge({}, { role: 'user', active: true }, userConfig);
}

module.exports = { renderUserProfile, displayNotification, parseConfig, generateToken, mergeDefaults, api_key };
