#!/usr/bin/env bun
// Usage: bun password <newPassword>
// Hashes the given password (SHA-256, matching src/components/AuthApp.jsx)
// and writes it to config.passwordHash in package.json.

import { createHash } from 'node:crypto';

const password = process.argv[2];
if (!password) {
  console.error('Usage: bun password <newPassword>');
  process.exit(1);
}

const pkgPath = new URL('../package.json', import.meta.url);
const pkg = await Bun.file(pkgPath).json();

pkg.config.passwordHash = createHash('sha256').update(password).digest('hex');

await Bun.write(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

console.log(`Updated config.passwordHash to ${pkg.config.passwordHash}`);
