CREATE TABLE weddings (
 id TEXT PRIMARY KEY,
 visitor TEXT,
 fingerprint TEXT NOT NULL,
 created INTEGER NOT NULL,
 contact TEXT NOT NULL,
 plan TEXT NOT NULL,
 revision INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE INDEX visitor_search ON weddings(visitor,created);
--> statement-breakpoint
CREATE INDEX recent_requests ON weddings(fingerprint,created);
--> statement-breakpoint
CREATE TABLE team (
 email TEXT PRIMARY KEY,
 role TEXT NOT NULL,
 name TEXT NOT NULL
);
