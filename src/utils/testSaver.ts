import fs from 'fs';
import path from 'path';

export function saveTests(tests: any[], url: string) {
  const fileName = url
    .replace(/https?:\/\//, '')
    .replace(/[\/:?=&]/g, '_') + '_tests.json';

  const dir = path.join(process.cwd(), 'reports', 'tests');

  fs.mkdirSync(dir, { recursive: true });

  const filePath = path.join(dir, fileName);

  fs.writeFileSync(
    filePath,
    JSON.stringify(tests, null, 2)
  );

  console.log(`🧪 Tests saved at: ${filePath}`);
}