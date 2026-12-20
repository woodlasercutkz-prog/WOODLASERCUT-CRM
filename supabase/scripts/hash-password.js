'use strict';

const crypto = require('node:crypto');

if (!process.stdin.isTTY || !process.stdout.isTTY) {
  process.stderr.write('Run this command in an interactive terminal so the password is not echoed.\n');
  process.exit(1);
}

process.stdout.write('Seller password (12+ characters): ');
process.stdin.setRawMode(true);
process.stdin.resume();

let password = '';
function finish() {
  process.stdin.setRawMode(false);
  process.stdin.pause();
}

process.stdin.on('data', chunk => {
  for (const character of chunk.toString('utf8')) {
    if (character === '\u0003') {
      finish();
      process.stdout.write('\nCancelled.\n');
      process.exit(1);
    }
    if (character === '\r' || character === '\n') {
      finish();
      if (password.length < 12 || password.length > 1024) {
        process.stdout.write('\nUse a password between 12 and 1024 characters.\n');
        process.exit(1);
      }
      const salt = crypto.randomBytes(16);
      const iterations = 210000;
      const hash = crypto.pbkdf2Sync(password, salt, iterations, 32, 'sha256');
      password = '';
      process.stdout.write(`\nSELLER_PASSWORD_HASH=pbkdf2-sha256$${iterations}$${salt.toString('hex')}$${hash.toString('hex')}\n`);
      process.exit(0);
    }
    if (character === '\u0008' || character === '\u007f') {
      password = password.slice(0, -1);
    } else if (character >= ' ') {
      password += character;
    }
  }
});
