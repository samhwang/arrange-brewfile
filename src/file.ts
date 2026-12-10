import fs from 'node:fs';

export function parseFile(inputPath: string) {
  const content = fs.readFileSync(inputPath, { encoding: 'utf-8' }).trim();
  return content.split('\n');
}

export function printToFile(outputPath: string, content: string) {
  return fs.writeFileSync(outputPath, content, { encoding: 'utf-8' });
}
