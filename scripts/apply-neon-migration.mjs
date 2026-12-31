import { readFile } from 'node:fs/promises';
import pg from 'pg';

const migrationFiles = process.argv.slice(2);
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is required');
}
if (!migrationFiles.length) {
  throw new Error('Pass at least one SQL migration file');
}

const pool = new pg.Pool({
  connectionString,
  ssl: { rejectUnauthorized: true },
  max: 1,
});

try {
  for (const migrationFile of migrationFiles) {
    const sql = await readFile(migrationFile, 'utf8');
    await pool.query(sql);
    console.log(`Applied migration: ${migrationFile}`);
  }
} catch (error) {
  // A quota outage can prevent connection before any migration begins.
  // Only the homepage release supports deferred migration and read-only mode.
  if (process.env.ALLOW_READ_ONLY_DEPLOY !== '1' || error.code !== '53000' ||
      !/exceeded the quota/i.test(error.message)) throw error;
  console.warn('::warning::Neon quota exhausted. Deploying read-only homepage until the database recovers.');
} finally {
  await pool.end();
}
