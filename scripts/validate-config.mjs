#!/usr/bin/env node

/**
 * Configuration Validator
 *
 * Performs basic validation on the WDIO configuration file to catch
 * common mistakes before running the full test suite.
 *
 * Usage:
 *   node scripts/validate-config.mjs
 *   node scripts/validate-config.mjs --config ./config/wdio.ci.conf.ts
 */

import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(new URL('.', import.meta.url).pathname, '..')

// Parse --config argument
const configArg = process.argv.find((arg, i) =>
    process.argv[i - 1] === '--config'
)
const configFile = configArg || path.join(ROOT, 'config', 'wdio.conf.ts')

function log(msg) {
    console.log(`[validate] ${msg}`)
}

function warn(msg) {
    console.warn(`[validate] WARN: ${msg}`)
}

function fail(msg) {
    console.error(`[validate] FAIL: ${msg}`)
    process.exitCode = 1
}

let hasErrors = false

// -------------------------------------------------------
// 1. Check file exists
// -------------------------------------------------------
if (!existsSync(configFile)) {
    fail(`Config file not found: ${configFile}`)
    process.exit(1)
}
log(`Validating: ${configFile}`)

// -------------------------------------------------------
// 2. Read and perform basic checks
// -------------------------------------------------------
const content = readFileSync(configFile, 'utf-8')

// Check for required fields
const requiredFields = ['specs', 'capabilities', 'framework']
for (const field of requiredFields) {
    if (!content.includes(field)) {
        fail(`Missing required field: "${field}"`)
        hasErrors = true
    }
}

// Check framework is a known value
const frameworkMatch = content.match(/framework:\s*['"](\w+)['"]/)
if (frameworkMatch) {
    const framework = frameworkMatch[1]
    const supportedFrameworks = ['mocha', 'jasmine', 'cucumber']
    if (!supportedFrameworks.includes(framework)) {
        warn(`Unknown framework "${framework}". Supported: ${supportedFrameworks.join(', ')}`)
    } else {
        log(`Framework: ${framework}`)
    }
}

// Check logLevel is valid
const logLevelMatch = content.match(/logLevel:\s*['"](\w+)['"]/)
if (logLevelMatch) {
    const level = logLevelMatch[1]
    const validLevels = ['trace', 'debug', 'info', 'warn', 'error', 'silent']
    if (!validLevels.includes(level)) {
        warn(`Unknown logLevel "${level}". Valid: ${validLevels.join(', ')}`)
    } else {
        log(`Log level: ${level}`)
    }
}

// Check for common browser capabilities
if (content.includes('browserName')) {
    log('Browser capabilities found.')
} else {
    warn('No browserName found in capabilities. Tests may not start correctly.')
}

// -------------------------------------------------------
// 3. Summary
// -------------------------------------------------------
if (!hasErrors) {
    log('Configuration looks valid.')
} else {
    log('Configuration has issues. See errors above.')
}
