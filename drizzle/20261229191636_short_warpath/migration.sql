ALTER TABLE "users" ADD COLUMN "phone" varchar(20) DEFAULT 'null';--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_phone_key" UNIQUE("phone");