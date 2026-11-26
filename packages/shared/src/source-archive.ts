import { execFile } from "node:child_process";
import { promisify } from "node:util";

export async function readArchiveFile(archive: string, file: string): Promise<string> {
  const { stdout } = await promisify(execFile)("tar", ["-xzOf", archive, "--", `./${file}`], { timeout: 10_000, maxBuffer: 4 * 1024 * 1024, encoding: "utf8" });
  return stdout;
}
