#!/usr/bin/env node

/**
 * Project Setup Script
 *
 * Validates the environment and installs dependencies needed
 * for the WDIO testrunner. Run this after cloning the repository:
 *
 *   node scripts/setup.mjs
 */

import { execSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(new URL('.', import.meta.url).pathname, '..')

function log(msg) {
    console.log(`[setup] ${msg}`)
}

function error(msg) {
    console.error(`[setup] ERROR: ${msg}`)
    process.exit(1)
}

// -------------------------------------------------------
// 1. Check Node.js version
// -------------------------------------------------------
const [major] = process.versions.node.split('.').map(Number)
if (major < 18) {
    error(`Node.js 18+ is required (found v${process.version}).`)
}
log(`Node.js ${process.version} detected.`)

// -------------------------------------------------------
// 2. Install dependencies
// -------------------------------------------------------
log('Installing dependencies...')
try {
    execSync('npm install', { cwd: ROOT, stdio: 'inherit' })
} catch {
    error('Failed to install dependencies. Check npm output above.')
}

// -------------------------------------------------------
// 3. Verify configuration file
// -------------------------------------------------------
const configPath = path.join(ROOT, 'config', 'wdio.conf.ts')
if (!existsSync(configPath)) {
    error(`Configuration file not found at ${configPath}`)
}
log('Configuration file found.')

// -------------------------------------------------------
// 4. Summary
// -------------------------------------------------------
log('')
log('Setup complete! Run tests with:')
log('  npm test')
log('')
log('Or run a specific spec:')
log('  npm run test:spec -- test/specs/homepage.spec.ts')
