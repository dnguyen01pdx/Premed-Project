CREATE TABLE IF NOT EXISTS "email_signups" (
	"id" text PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"school_slug" text NOT NULL,
	"cycle_year" text NOT NULL,
	"submitter_hash" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "email_signups_email_school_cycle_idx" ON "email_signups" USING btree ("email","school_slug","cycle_year");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "email_signups_school_idx" ON "email_signups" USING btree ("school_slug");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "email_signups_hash_idx" ON "email_signups" USING btree ("submitter_hash");
