import { symlinkSync } from 'node:fs'

/**
 * Link a directory. A junction needs no special permission on
 * Windows, where a symbolic link needs developer mode or an elevated
 * shell. The type is ignored on other platforms.
 */
export const linkDir = (target: string, path: string) =>
  symlinkSync(target, path, 'junction')
