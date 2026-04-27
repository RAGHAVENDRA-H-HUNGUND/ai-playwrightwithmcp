import fs from 'fs';

export function saveFile(path: string, content: string) {
  fs.writeFileSync(path, content);
}