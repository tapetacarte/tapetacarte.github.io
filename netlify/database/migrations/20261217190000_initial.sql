CREATE TABLE IF NOT EXISTS drafts (
 id TEXT PRIMARY KEY, ip TEXT NOT NULL, created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS drafts_ip ON drafts(ip,created);
CREATE TABLE IF NOT EXISTS orders (
 id TEXT PRIMARY KEY, token TEXT UNIQUE NOT NULL, owner_token TEXT UNIQUE NOT NULL, kind TEXT NOT NULL,
 capture TEXT NOT NULL, files TEXT NOT NULL, total INTEGER NOT NULL, created INTEGER NOT NULL,
 expires INTEGER NOT NULL, day TEXT, time TEXT, status TEXT NOT NULL DEFAULT 'pending',
 stripe_id TEXT UNIQUE, checkout_url TEXT, mailed INTEGER NOT NULL DEFAULT 0
);
CREATE UNIQUE INDEX IF NOT EXISTS slot_unique ON orders(day,time) WHERE day IS NOT NULL AND status <> 'expired';
CREATE INDEX IF NOT EXISTS orders_status ON orders(status,expires);
