"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.linkDir = void 0;
const node_fs_1 = require("node:fs");
/**
 * Link a directory. A junction needs no special permission on
 * Windows, where a symbolic link needs developer mode or an elevated
 * shell. The type is ignored on other platforms.
 */
const linkDir = (target, path) => (0, node_fs_1.symlinkSync)(target, path, 'junction');
exports.linkDir = linkDir;
//# sourceMappingURL=link-dir.js.map