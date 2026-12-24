import { join } from 'path'
import { DatabaseSync } from 'node:sqlite'
import { app } from 'electron'

export const db = new DatabaseSync(join(app.getAppPath(), 'database', 'chudo-obuv.db'))
db.exec('PRAGMA foreign_keys = ON')
