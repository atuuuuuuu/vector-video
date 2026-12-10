#!/usr/bin/env node
// Copies the vector-video template into a folder and installs it.
// Usage: node scaffold.mjs <target-dir> [--no-install]
// The target must not exist or must be empty. Then: cd <target-dir> && npx remotion studio src/index.ts
import { execSync } from 'node:child_process'
import { cpSync, existsSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const [target, flag] = process.argv.slice(2)
if (!target) {
  console.error('usage: node scaffold.mjs <target-dir> [--no-install]')
  process.exit(1)
}
const dest = resolve(target)
if (existsSync(dest) && readdirSync(dest).length > 0) {
  console.error(`${dest} is not empty; pick a new folder (for example <repo>/video).`)
  process.exit(1)
}
const template = join(dirname(fileURLToPath(import.meta.url)), '..', 'template')
cpSync(template, dest, { recursive: true, filter: (p) => !/node_modules|[\\/]out([\\/]|$)/.test(p) })
console.log(`template copied to ${dest}`)
if (flag !== '--no-install') {
  execSync('npm install --no-audit --no-fund', { cwd: dest, stdio: 'inherit' })
}
console.log(`next: cd ${target} && npx remotion compositions src/index.ts`)
