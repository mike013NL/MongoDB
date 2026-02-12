const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const mongoDBPath = path.join(__dirname, 'mongodb-win32-x86_64-windows-7.0.6', 'bin', 'mongod.exe');
const dataPath = path.join(__dirname, 'data');

// Ensure data directory exists
if (!fs.existsSync(dataPath)) {
  fs.mkdirSync(dataPath, { recursive: true });
}

console.log('\n');
console.log('╔════════════════════════════════════════════════════════╗');
console.log('║         MONGODB SERVER STARTUP                          ║');
console.log('╚════════════════════════════════════════════════════════╝');
console.log('');
console.log('📁 Configuration:');
console.log('   Data Path:       ' + dataPath);
console.log('   MongoDB Binary:  ' + mongoDBPath);
console.log('   Port:            27017');
console.log('');

// Check if mongod.exe exists
if (!fs.existsSync(mongoDBPath)) {
  console.error('❌ Error: mongod.exe not found at:');
  console.error('   ' + mongoDBPath);
  console.error('');
  console.error('Make sure MongoDB ZIP has been extracted properly.');
  process.exit(1);
}

// Start MongoDB
console.log('▶️  Starting MongoDB daemon...\n');
const mongod = spawn(mongoDBPath, [
  `--dbpath=${dataPath}`,
  '--port=27017'
]);

let mongoStarted = false;

mongod.stdout.on('data', (data) => {
  const output = data.toString();
  process.stdout.write(output);
  
  if ((output.includes('waiting for connections') || output.includes('listening on socket')) && !mongoStarted) {
    mongoStarted = true;
    console.log('\n');
    console.log('╔════════════════════════════════════════════════════════╗');
    console.log('║         ✅ MONGODB IS RUNNING                          ║');
    console.log('╚════════════════════════════════════════════════════════╝');
    console.log('');
    console.log('✅ MongoDB successfully started on localhost:27017');
    console.log('');
    console.log('🚀 Next Steps:');
    console.log('   1. Open new terminal: node setupDatabase.js');
    console.log('      (Creates Recepten database)');
    console.log('');
    console.log('   2. Open new terminal: .\start-mongo-express.bat');
    console.log('      (Opens admin interface at http://127.0.0.1:8081/)');
    console.log('');
    console.log('   3. Connect your app to: mongodb://localhost:27017');
    console.log('');
    console.log('📊 Database Location: ' + dataPath);
    console.log('');
    console.log('Press Ctrl+C to stop MongoDB');
    console.log('');
  }
});

mongod.stderr.on('data', (data) => {
  process.stderr.write('📛 ' + data.toString());
});

mongod.on('close', (code) => {
  console.log('\n');
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║         MONGODB STOPPED                                ║');
  console.log('╚════════════════════════════════════════════════════════╝');
  console.log('');
  console.log('⛔ MongoDB daemon stopped (exit code: ' + code + ')');
});

process.on('SIGINT', () => {
  console.log('\n\n');
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║         SHUTTING DOWN MONGODB                          ║');
  console.log('╚════════════════════════════════════════════════════════╝');
  console.log('');
  console.log('🛑 Stopping MongoDB gracefully...');
  mongod.kill();
  setTimeout(() => {
    process.exit(0);
  }, 2000);
});
