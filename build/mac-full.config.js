// electron-builder config of the macOS (Apple silicon) full edition: an unpacked 千绘莉.app with the bundled
// Chieri GPT-SoVITS model (voice/, same as full.config.js). Not signed with a Developer ID: `npm run dist:mac`
// signs it ad hoc afterwards, which Apple silicon needs before it will run a modified Electron bundle.
const full = require('./full.config.js');

module.exports = {
  ...full,
  mac: {
    target: [{ target: 'dir', arch: ['arm64'] }],
    identity: null,
    icon: 'build/icon.png',
    category: 'public.app-category.entertainment',
  },
};
