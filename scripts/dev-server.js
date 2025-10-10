#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting development server with auto-reload...');

// Build initial version
console.log('📦 Building initial site...');
const initialBuild = spawn('yarn', ['build'], { 
    stdio: 'inherit', 
    shell: true,
    cwd: process.cwd()
});

initialBuild.on('close', (code) => {
    if (code === 0) {
        console.log('✅ Initial build completed');
        
        // Start file watcher
        console.log('👀 Starting file watcher...');
        const watcher = spawn('nodemon', ['-c', 'nodemon.json'], {
            stdio: 'inherit',
            shell: true,
            cwd: process.cwd()
        });

        // Start HTTP server
        console.log('🌐 Starting HTTP server on port 3000...');
        const server = spawn('http-server', ['dist', '-p', '3000', '-o', '--cors'], {
            stdio: 'inherit',
            shell: true,
            cwd: process.cwd()
        });

        // Handle process termination
        process.on('SIGINT', () => {
            console.log('\n🛑 Shutting down development server...');
            watcher.kill('SIGINT');
            server.kill('SIGINT');
            process.exit(0);
        });

        process.on('SIGTERM', () => {
            watcher.kill('SIGTERM');
            server.kill('SIGTERM');
            process.exit(0);
        });

    } else {
        console.error('❌ Initial build failed');
        process.exit(1);
    }
});