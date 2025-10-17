#!/usr/bin/env node

/**
 * Script to run all tests: Unit, Integration, and E2E
 */

const { spawn } = require('child_process');
const path = require('path');

const runCommand = (command, args, options = {}) => {
    return new Promise((resolve, reject) => {
        console.log(`\n🚀 Running: ${command} ${args.join(' ')}`);

        const child = spawn(command, args, {
            stdio: 'inherit',
            shell: true,
            ...options
        });

        child.on('close', (code) => {
            if (code === 0) {
                console.log(`✅ ${command} completed successfully`);
                resolve();
            } else {
                console.log(`❌ ${command} failed with code ${code}`);
                reject(new Error(`Command failed: ${command}`));
            }
        });

        child.on('error', (error) => {
            console.error(`❌ Error running ${command}:`, error);
            reject(error);
        });
    });
};

const main = async () => {
    console.log('🧪 Starting comprehensive test suite...\n');

    try {
        // 1. Run unit and integration tests with Jest
        console.log('📋 Phase 1: Unit & Integration Tests');
        await runCommand('npm', ['test', '--', '--coverage', '--watchAll=false']);

        // 2. Build the application
        console.log('\n🏗️  Phase 2: Building Application');
        await runCommand('npm', ['run', 'build']);

        // 3. Start dev server in background for E2E tests
        console.log('\n🌐 Phase 3: Starting Development Server');
        const devServer = spawn('npm', ['run', 'dev'], {
            stdio: 'pipe',
            shell: true
        });

        // Wait for server to start
        await new Promise((resolve) => {
            devServer.stdout.on('data', (data) => {
                if (data.toString().includes('Local:')) {
                    console.log('✅ Development server started');
                    resolve();
                }
            });
        });

        // 4. Run Cypress E2E tests
        console.log('\n🎭 Phase 4: End-to-End Tests');
        await runCommand('npx', ['cypress', 'run', '--headless']);

        // 5. Run Cypress Component tests
        console.log('\n🧩 Phase 5: Component Tests');
        await runCommand('npx', ['cypress', 'run', '--component']);

        // Clean up
        devServer.kill();

        console.log('\n🎉 All tests completed successfully!');
        console.log('\n📊 Test Summary:');
        console.log('✅ Unit Tests: Passed');
        console.log('✅ Integration Tests: Passed');
        console.log('✅ E2E Tests: Passed');
        console.log('✅ Component Tests: Passed');
        console.log('✅ Build: Successful');

    } catch (error) {
        console.error('\n💥 Test suite failed:', error.message);
        process.exit(1);
    }
};

// Handle script arguments
const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
    console.log(`
🧪 Test Runner Script

Usage: node scripts/run-all-tests.js [options]

Options:
  --help, -h     Show this help message
  --unit-only    Run only unit tests
  --e2e-only     Run only E2E tests
  --no-build     Skip build step

Examples:
  node scripts/run-all-tests.js
  node scripts/run-all-tests.js --unit-only
  node scripts/run-all-tests.js --e2e-only
  `);
    process.exit(0);
}

if (args.includes('--unit-only')) {
    runCommand('npm', ['test', '--', '--coverage', '--watchAll=false'])
        .then(() => console.log('✅ Unit tests completed'))
        .catch(() => process.exit(1));
} else if (args.includes('--e2e-only')) {
    console.log('🎭 Running E2E tests only...');
    runCommand('npx', ['cypress', 'run'])
        .then(() => console.log('✅ E2E tests completed'))
        .catch(() => process.exit(1));
} else {
    main();
}