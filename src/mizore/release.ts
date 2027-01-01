import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import copy from './copy.json';

export const base = '/Mizore-Player/';
const version = '4.7.5';
export const download = base + `MizorePlayer-Setup-${version}-x64.exe`;
const installer = readFileSync('public' + download);
export const checksum = createHash('sha256').update(installer).digest('hex');
export const variables = { 版本: version, 大小: (installer.length / 1024 ** 2).toFixed(1) };

export type Field = keyof typeof copy;
export function text(key: Field) {
  return copy[key].replaceAll('{版本}', variables.版本).replaceAll('{大小}', variables.大小);
}
