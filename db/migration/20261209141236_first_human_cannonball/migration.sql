CREATE TABLE "daily_live_survey" (
	"id" serial PRIMARY KEY,
	"count" bigint DEFAULT 0,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "daily_visitor" (
	"id" serial PRIMARY KEY,
	"count" bigint DEFAULT 0,
	"day_start" timestamp NOT NULL UNIQUE
);
