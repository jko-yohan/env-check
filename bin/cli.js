#!/usr/bin/env node
const { parseEnvFile, compare, checkSecrets } = require('../src/index');
const path = require('path');

const args = process.argv.slice(2);
const envFile = args[0] || '.env';
const exampleFile = args[1] || '.env.example';
const cwd = process.cwd();

console.log('\n  env-check\n');

const actual = parseEnvFile(path.join(cwd, envFile));
const example = parseEnvFile(path.join(cwd, exampleFile));

if (!actual) { console.log(`  ✗ ${envFile} not found`); process.exit(1); }

if (example) {
    const { missing, extra, empty } = compare(example, actual);
    if (missing.length) { console.log('  ✗ Missing variables:'); missing.forEach(k => console.log(`    - ${k}`)); }
    if (empty.length) { console.log('  ⚠ Empty variables (have defaults in example):'); empty.forEach(k => console.log(`    - ${k}`)); }
    if (extra.length) { console.log('  ℹ Extra variables (not in example):'); extra.forEach(k => console.log(`    - ${k}`)); }
    if (!missing.length && !empty.length) console.log('  ✓ All required variables present');
} else {
    console.log(`  ℹ ${exampleFile} not found, skipping comparison`);
}

const secrets = checkSecrets(actual);
if (secrets.length) {
    console.log('\n  ⚠ Potential secrets with hardcoded values:');
    secrets.forEach(k => console.log(`    - ${k}`));
    console.log('    Consider using environment variable references');
}

const count = Object.keys(actual).length;
console.log(`\n  Total: ${count} variables in ${envFile}\n`);
