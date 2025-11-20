import path from "path";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";

import * as schema from "./schema";

const sqlitePath = path.join(process.cwd(), "db", "sqlite.db");

const sqlite = new Database(sqlitePath);

export const db = drizzle(sqlite, { schema });

export type DbClient = typeof db;
