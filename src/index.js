const fs = require('fs');
const path = require('path');

function parseEnvFile(filePath) {
    if (!fs.existsSync(filePath)) return null;
    const content = fs.readFileSync(filePath, 'utf8');
    const vars = {};
    content.split('\n').forEach(line => {
        line = line.trim();
        if (!line || line.startsWith('#')) return;
        const match = line.match(/^([^=]+)=(.*)$/);
        if (match) vars[match[1].trim()] = match[2].trim();
    });
    return vars;
}

function compare(example, actual) {
    const missing = [];
    const extra = [];
    const empty = [];

    for (const key of Object.keys(example)) {
        if (!(key in actual)) missing.push(key);
        else if (!actual[key] && example[key]) empty.push(key);
    }
    for (const key of Object.keys(actual)) {
        if (!(key in example)) extra.push(key);
    }
    return { missing, extra, empty };
}

function checkSecrets(vars) {
    const sensitive = ['PASSWORD', 'SECRET', 'KEY', 'TOKEN', 'API_KEY', 'PRIVATE'];
    const warnings = [];
    for (const [key, value] of Object.entries(vars)) {
        if (sensitive.some(s => key.toUpperCase().includes(s)) && value && !value.startsWith('${')) {
            warnings.push(key);
        }
    }
    return warnings;
}

module.exports = { parseEnvFile, compare, checkSecrets };
