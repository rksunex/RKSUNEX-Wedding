# 0000_studio.sql

Hosted D1 schema. Laravel ke liye migration alag hai.

[Sab files](README.md) · [Source code](../../studio/drizzle/0000_studio.sql)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/drizzle/0000_studio.sql#L1) | <code>CREATE TABLE weddings (</code> | Har lead ek row hai. |
| [2](../../studio/drizzle/0000_studio.sql#L2) | <code>id TEXT PRIMARY KEY,</code> | Reference unique hai. |
| [3](../../studio/drizzle/0000_studio.sql#L3) | <code>visitor TEXT,</code> | Signed-in user ID. Guest ka value null hai. |
| [4](../../studio/drizzle/0000_studio.sql#L4) | <code>fingerprint TEXT NOT NULL,</code> | Rate limit ke liye date-based digest. |
| [5](../../studio/drizzle/0000_studio.sql#L5) | <code>created INTEGER NOT NULL,</code> | Milliseconds mein creation time. |
| [6](../../studio/drizzle/0000_studio.sql#L6) | <code>contact TEXT NOT NULL,</code> | Contact JSON text. |
| [7](../../studio/drizzle/0000_studio.sql#L7) | <code>plan TEXT NOT NULL,</code> | Plan JSON text. |
| [8](../../studio/drizzle/0000_studio.sql#L8) | <code>revision INTEGER NOT NULL DEFAULT 0</code> | Concurrency version zero se start. |
| [9](../../studio/drizzle/0000_studio.sql#L9) | <code>);</code> | Table definition complete. |
| [10](../../studio/drizzle/0000_studio.sql#L10) | <code>--&gt; statement-breakpoint</code> | Migration statement boundary. |
| [11](../../studio/drizzle/0000_studio.sql#L11) | <code>CREATE INDEX visitor_search ON weddings(visitor,created);</code> | Client ki latest entries jaldi milengi. |
| [12](../../studio/drizzle/0000_studio.sql#L12) | <code>--&gt; statement-breakpoint</code> | Statement boundary. |
| [13](../../studio/drizzle/0000_studio.sql#L13) | <code>CREATE INDEX recent_requests ON weddings(fingerprint,created);</code> | Spam limit ke time-window count ko fast rakho. |
| [14](../../studio/drizzle/0000_studio.sql#L14) | <code>--&gt; statement-breakpoint</code> | Statement boundary. |
| [15](../../studio/drizzle/0000_studio.sql#L15) | <code>CREATE TABLE team (</code> | Planner list banao. |
| [16](../../studio/drizzle/0000_studio.sql#L16) | <code>email TEXT PRIMARY KEY,</code> | Email duplicate nahi ho sakti. |
| [17](../../studio/drizzle/0000_studio.sql#L17) | <code>role TEXT NOT NULL,</code> | Staff role ka naam. |
| [18](../../studio/drizzle/0000_studio.sql#L18) | <code>name TEXT NOT NULL</code> | Display label. |
| [19](../../studio/drizzle/0000_studio.sql#L19) | <code>);</code> | Team table complete. |
