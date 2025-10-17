#!/usr/bin/env node

/**
 * Script to automatically update imports to use path aliases
 * Usage: node scripts/update-imports.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.join(__dirname, '..', 'src');

// Path alias mappings
const aliasMap = {

    'src/shared/components': '@/components',
    'src/shared/infrastructure/store': '@/store',
    'src/shared/utils': '@/utils',
    'src/shared': '@/shared',
    'src/features/articles': '@/articles',
    'src/features/categories': '@/categories',
    'src/features': '@/features',
    'src': '@',
};

function updateImportsInFile(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    let updatedContent = content;

    // Find all import statements
    const importRegex = /import\s+(?:(?:\{[^}]*\}|\*\s+as\s+\w+|\w+)\s+from\s+)?['"]([^'"]+)['"]/g;

    let match;
    while ((match = importRegex.exec(content)) !== null) {
        const importPath = match[1];

        // Skip if it's already using alias or is a node_modules import
        if (importPath.startsWith('@/') || !importPath.startsWith('.')) {
            continue;
        }

        // Resolve the relative path to absolute
        const absolutePath = path.resolve(path.dirname(filePath), importPath);
        const relativePath = path.relative(srcDir, absolutePath);

        // Find matching alias
        for (const [originalPath, alias] of Object.entries(aliasMap)) {
            if (relativePath.startsWith(originalPath.replace('src/', ''))) {
                const newImportPath = relativePath.replace(originalPath.replace('src/', ''), alias);
                updatedContent = updatedContent.replace(match[0], match[0].replace(importPath, newImportPath));
                console.log(`Updated: ${importPath} -> ${newImportPath} in ${filePath}`);
                break;
            }
        }
    }

    if (updatedContent !== content) {
        fs.writeFileSync(filePath, updatedContent);
    }
}

function processDirectory(dir) {
    const files = fs.readdirSync(dir);

    for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
            processDirectory(filePath);
        } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
            updateImportsInFile(filePath);
        }
    }
}

console.log('Starting import path alias update...');
processDirectory(srcDir);
console.log('Import path alias update completed!');