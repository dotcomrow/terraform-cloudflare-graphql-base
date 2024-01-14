import { sqliteTable } from "drizzle-orm/sqlite-core";
import { jsonb, timestamp, varchar } from "drizzle-orm/pg-core";

const table = sqliteTable("batch_args", {
  account_id: varchar("account_id").notNull().primaryKey(),
  instance_id: varchar("instance_id").notNull(),
  arguments: jsonb("arguments").notNull(),
  last_update_datetime: timestamp("last_update_datetime").notNull(),
});

export default table;