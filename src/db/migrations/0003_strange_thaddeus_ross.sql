ALTER TABLE "refresh_tokens" ALTER COLUMN "expires_at" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "refresh_tokens" DROP COLUMN "body";