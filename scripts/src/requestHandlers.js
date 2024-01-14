import { drizzle } from "drizzle-orm/d1";
import { eq, and } from "drizzle-orm";
import table from "./tableDef.js";

export async function handleGet(env, account_id, instance_id) {
  const db = drizzle(env.batch_args_database);

  if (instance_id == undefined) {
    var res = await db
      .select()
      .from(table)
      .where(eq(table.account_id, account_id))
      .run();
    return res.results;
  } else {
    var res = await db
      .select()
      .from(table)
      .where(
        and(
          eq(table.account_id, account_id),
          eq(table.instance_id, instance_id)
        )
      )
      .run();
    return res.results[0];
  }
}

export async function handlePut(env, account_id, instance_id, args) {
  var ret = await handleGet(env, account_id, instance_id);
  if (instance_id == undefined) {
    return { message: "Instance ID not provided." };
  }
  if (ret.length == 0) {
    return { message: "Configuration not found or token invalid." };
  } else {
    const db = drizzle(env.batch_args_database);
    await db
      .update(table)
      .set({
        arguments: args,
        last_update_datetime: new Date(),
      })
      .where(
        and(
          eq(table.account_id, account_id),
          eq(table.instance_id, instance_id)
        )
      )
      .run();
    return handleGet(env, account_id, instance_id);
  }
}

export async function handlePost(env, account_id, instance_id, args) {
  var ret = await handleGet(env, account_id, instance_id);
  if (instance_id == undefined) {
    return { message: "Instance ID not provided." };
  }
  if (ret && ret["account_id"]) {
    return { message: "Configuration already exists." };
  } else {
    const db = drizzle(env.batch_args_database);
    await db
      .insert(table)
      .values({
        account_id: account_id,
        instance_id: instance_id,
        arguments: args,
        last_update_datetime: new Date(),
      })
      .run();
    return handleGet(env, account_id, instance_id);
  }
}

export async function handleDelete(env, account_id, instance_id) {
  if (instance_id == undefined) {
    return { message: "Instance ID not provided." };
  }
  var ret = await handleGet(env, account_id, instance_id);
  if (ret.length == 0) {
    return { message: "Configuration not found." };
  }
  const db = drizzle(env.batch_args_database);
  await db
    .delete(table)
    .where(
      and(eq(table.account_id, account_id), eq(table.instance_id, instance_id))
    )
    .run();
  return { message: "Configuration deleted." };
}
