/**
 * Link a directory. A junction needs no special permission on
 * Windows, where a symbolic link needs developer mode or an elevated
 * shell. The type is ignored on other platforms.
 */
export declare const linkDir: (target: string, path: string) => void;
//# sourceMappingURL=link-dir.d.ts.map