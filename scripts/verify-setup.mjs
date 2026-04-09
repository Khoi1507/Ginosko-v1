#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';

const cwd = process.cwd();
const envPath = path.join(cwd, '.env.local');

const required = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY'
];

const optional = ['OPENAI_API_KEY', 'OPENAI_MODEL'];

if (!fs.existsSync(envPath)) {
  console.error('Missing .env.local. Copy .env.example -> .env.local and fill it.');
  process.exit(1);
}

const envRaw = fs.readFileSync(envPath, 'utf8');
const values = Object.fromEntries(
  envRaw
    .split('\n')
    .filter((line) => line && !line.trim().startsWith('#') && line.includes('='))
    .map((line) => {
      const idx = line.indexOf('=');
      return [line.slice(0, idx).trim(), line.slice(idx + 1).trim()];
    })
);

const missing = required.filter((key) => !values[key]);

if (missing.length > 0) {
  console.error('Missing required environment values:');
  missing.forEach((m) => console.error(` - ${m}`));
  process.exit(1);
}

console.log('Required environment values are present.');
optional.forEach((key) => {
  if (!values[key]) {
    console.log(`Optional value not set: ${key}`);
  }
});
