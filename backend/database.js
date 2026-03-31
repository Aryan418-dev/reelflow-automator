import sqlite3 from 'sqlite3'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const dbPath = join(__dirname, 'database.db')
const db = new sqlite3.Database(dbPath)

export function initializeDatabase() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Target Profiles Table
      db.run(`
        CREATE TABLE IF NOT EXISTS target_profiles (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          url TEXT NOT NULL UNIQUE,
          username TEXT NOT NULL,
          added_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `)

      // Reels Queue Table
      db.run(`
        CREATE TABLE IF NOT EXISTS reels_queue (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          profile_id INTEGER NOT NULL,
          reel_url TEXT NOT NULL,
          thumbnail TEXT,
          caption TEXT,
          hashtags TEXT,
          status TEXT DEFAULT 'pending',
          scheduled_time DATETIME,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (profile_id) REFERENCES target_profiles(id) ON DELETE CASCADE
        )
      `)

      // Hashtag Packs Table
      db.run(`
        CREATE TABLE IF NOT EXISTS hashtag_packs (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          tags TEXT NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `)

      // Settings Table
      db.run(`
        CREATE TABLE IF NOT EXISTS settings (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          key TEXT UNIQUE NOT NULL,
          value TEXT NOT NULL
        )
      `, (err) => {
        if (err) reject(err)
        else resolve()
      })
    })
  })
}

export function runAsync(query, params = []) {
  return new Promise((resolve, reject) => {
    db.run(query, params, function (err) {
      if (err) reject(err)
      else resolve({ id: this.lastID, changes: this.changes })
    })
  })
}

export function getAsync(query, params = []) {
  return new Promise((resolve, reject) => {
    db.get(query, params, (err, row) => {
      if (err) reject(err)
      else resolve(row)
    })
  })
}

export function allAsync(query, params = []) {
  return new Promise((resolve, reject) => {
    db.all(query, params, (err, rows) => {
      if (err) reject(err)
      else resolve(rows || [])
    })
  })
}

export default db