
import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  pgEnum,
  index,
} from "drizzle-orm/pg-core";

export const contactEmailStatus = pgEnum("contact_email_status", [
  "pending",
  "sent",
  "failed",
]);

export const contactMessages = pgTable(
  "contact_messages",
  {
    id: serial("id").primaryKey(),

    name: varchar("name", { length: 100 }).notNull(),

    email: varchar("email", { length: 254 }).notNull(),

    subject: varchar("subject", { length: 150 }).notNull(),

    message: text("message").notNull(),

    emailStatus: contactEmailStatus("email_status")
      .default("pending")
      .notNull(),

    createdAt: timestamp("created_at", {
      withTimezone: true,
      mode: "date",
    })
      .defaultNow()
      .notNull(),

    emailSentAt: timestamp("email_sent_at", {
      withTimezone: true,
      mode: "date",
    }),
  },
  (table) => [
    index("contact_messages_created_at_idx").on(table.createdAt),
  ],
);

