import fs from "fs";
import path from "path";



export function createProjectPaths(projectId :string) {

  const baseDir = path.join(process.cwd(), "temp");
  const projectDir = path.join(baseDir, projectId.toString());

  return {
    baseDir,
    projectDir,

    createBaseDir: () => {
      if (!fs.existsSync(baseDir)) {
        fs.mkdirSync(baseDir, { recursive: true });
      }
    },
    createProjectDir: () => {
      if (!fs.existsSync(projectDir)) {
        fs.mkdirSync(projectDir, { recursive: true });
      }
    },
  };
}