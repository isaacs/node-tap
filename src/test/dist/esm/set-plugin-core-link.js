/**
 * create a symlink from our @tapjs/core into the plugin dir's node_modules
 */
import { readlinkSync } from 'fs';
import { mkdirpSync } from 'mkdirp';
import { dirname, resolve } from 'path';
import { rimrafSync } from 'rimraf';
import { linkDir } from './link-dir.js';
const readLink = (pluginCore) => {
    try {
        return readlinkSync(pluginCore);
    }
    catch { }
};
export const setPluginCoreLink = (pluginDir, core) => {
    const pluginNM = resolve(pluginDir, 'node_modules');
    const pluginCore = resolve(pluginNM, '@tapjs/core');
    const target = readLink(pluginCore);
    if (target !== core) {
        rimrafSync(pluginCore);
        mkdirpSync(dirname(pluginCore));
        linkDir(core, pluginCore);
    }
};
//# sourceMappingURL=set-plugin-core-link.js.map