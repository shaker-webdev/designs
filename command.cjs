// File to covert all file names to camelCase

const fs = require('fs');
const path = require('path');

// Check if string is in PascalCase
function isPascalCase(str) {
    // Remove file extension first
    const nameWithoutExt = str.split('.')[0];
    // Check if string starts with uppercase and contains no spaces/special chars
    return /^[A-Z][a-zA-Z0-9]*$/.test(nameWithoutExt);
}

// Convert PascalCase to camelCase
function toCamelCase(str) {
    // Preserve the file extension
    const parts = str.split('.');
    const name = parts[0];
    const ext = parts.length > 1 ? '.' + parts.slice(1).join('.') : '';

    // Convert only the filename part to camelCase
    const camelCase = name.charAt(0).toLowerCase() + name.slice(1);
    return camelCase + ext;
}

// Check if a file/folder should be ignored
function shouldIgnore(name) {
    const ignoreList = [
        'node_modules',
        '.git',
        'package.json',
        'package-lock.json',
        '.env',
        'build',
        'dist',
    ];
    return ignoreList.includes(name);
}

// Process a single file or directory
function processPath(currentPath) {
    const stats = fs.statSync(currentPath);
    const dirname = path.dirname(currentPath);
    const basename = path.basename(currentPath);

    // Skip if file/folder should be ignored
    if (shouldIgnore(basename)) {
        return;
    }

    // Only process if the name is in PascalCase
    if (isPascalCase(basename)) {
        const camelCaseName = toCamelCase(basename);
        const newPath = path.join(dirname, camelCaseName);

        fs.renameSync(currentPath, newPath);
        console.log(`Renamed: ${basename} → ${camelCaseName}`);

        // Update currentPath for directory processing
        currentPath = newPath;
    }

    // If it's a directory, process its contents
    if (stats.isDirectory()) {
        const contents = fs.readdirSync(currentPath);
        contents.forEach((item) => {
            processPath(path.join(currentPath, item));
        });
    }
}

// Start the process from the current directory
try {
    console.log('Starting rename process for PascalCase files...');
    processPath(process.cwd());
    console.log('File rename process completed successfully!');
} catch (error) {
    console.error('An error occurred:', error);
}
