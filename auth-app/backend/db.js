const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

// Database file path
const dbFile = path.join(__dirname, 'database.sqlite');

// Initialize database connection
async function init() {
  const db = await open({
    filename: dbFile,
    driver: sqlite3.Database
  });

  // Create "users" table if it doesn't exist
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT
    );
  `);

  return db;
}

// Open connection once and reuse
const dbPromise = init();

// Export helper functions for queries
module.exports = {
  run: async (sql, params = []) => {
    const db = await dbPromise;
    return db.run(sql, params);
  },
  get: async (sql, params = []) => {
    const db = await dbPromise;
    return db.get(sql, params);
  },
  all: async (sql, params = []) => {
    const db = await dbPromise;
    return db.all(sql, params);
  }
};
