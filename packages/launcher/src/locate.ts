// Finds the `glot` binary: GLOT_BIN first, then each directory on PATH.
import { accessSync, constants } from "node:fs";
import { delimiter, join } from "node:path";

export interface LocateEnv {
  GLOT_BIN?: string;
  PATH?: string;
}

const isExecutable = (file: string): boolean => {
  try {
    accessSync(file, constants.X_OK);
    return true;
  } catch {
    return false;
  }
};

/** Returns the path of `glot`, or null. `exists` is injectable for tests. */
export function locateGlot(
  env: LocateEnv,
  platform: string = process.platform,
  exists: (file: string) => boolean = isExecutable,
): string | null {
  if (env.GLOT_BIN) return exists(env.GLOT_BIN) ? env.GLOT_BIN : null;
  const names = platform === "win32" ? ["glot.exe", "glot.cmd"] : ["glot"];
  for (const dir of (env.PATH ?? "").split(platform === "win32" ? ";" : delimiter)) {
    if (!dir) continue;
    for (const name of names) {
      const file = join(dir, name);
      if (exists(file)) return file;
    }
  }
  return null;
}
