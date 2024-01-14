import { drizzle } from "drizzle-orm/d1";
import { eq } from "drizzle-orm";
import {
  handleGet,
  handlePost,
  handlePut,
  handleDelete,
} from "./requestHandlers.js";
import table from "./tableDef.js";

export async function handleRequest(request, env, context) {
  var origin = request.headers.get("Origin") || request.headers.get("origin");

  if (request.method === "OPTIONS") {
    const cors_domains = await env.CORS_DOMAINS.split(",");
    var originAllowed = false;
    for (var d in cors_domains) {
      var regex = new RegExp(cors_domains[d]);
      if (regex.test(origin)) {
        originAllowed = true;
      }
    }
    if (!originAllowed) {
      return new Response(
        JSON.stringify({ message: "CORS Not supported -> " + origin }),
        {
          status: 403,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }
    return new Response("", {
      status: 204,
      headers: {
        "Access-Control-Allow-Credentials": "true",
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "POST, GET, OPTIONS, DELETE, PUT",
        "Access-Control-Allow-Headers": "Authorization, Content-Type, Identity",
        Connection: request.headers.get("Connection"),
      },
    });
  }

  var authHeader = "";
  if (
    request.headers.get("Authorization") != undefined ||
    request.headers.get("authorization") != undefined
  ) {
    if (
      request.headers.get("Authorization") != undefined &&
      request.headers.get("Authorization").startsWith("Bearer ")
    ) {
      authHeader = request.headers.get("Authorization").split(" ")[1];
    } else if (
      request.headers.get("authorization") != undefined &&
      request.headers.get("authorization").startsWith("Bearer ")
    ) {
      authHeader = request.headers.get("authorization").split(" ")[1];
    }
  } else {
    return new Response(
      JSON.stringify({ message: "Authorization header not found" }),
      {
        status: 403,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  const googleProfileUrl =
    "https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=" + authHeader;

  var response = await fetch(googleProfileUrl, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  var accountResponse = JSON.parse(await response.text());
  if (accountResponse == undefined || accountResponse["id"] == undefined) {
    return new Response(
      JSON.stringify({ message: "Account not found or token invalid." }),
      {
        status: 403,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  const db = drizzle(env.batch_args_database);
  try {
    await db
      .select()
      .from(table)
      .where(eq(table.account_id, accountResponse["id"]));
  } catch (error) {
    await env.batch_args_database
      .prepare(
        `CREATE TABLE batch_args (
      account_id varchar(64) NOT NULL,
      instance_id varchar(64) NOT NULL,
      arguments jsonb,
      last_update_datetime timestamp)`
      )
      .run();
  }

  var responseObject = {};
  const url = new URL(request.url);
  var instance_id = undefined;
  if (url.pathname.length > 1) {
    instance_id = url.pathname.substring(1, url.pathname.length);
  }
  switch (request.method) {
    case "GET":
      responseObject = await handleGet(env, accountResponse["id"], instance_id);
      break;
    case "PUT":
      var bodyObj = await request.json();
      responseObject = await handlePut(env, accountResponse["id"], instance_id, bodyObj);
      break;
    case "POST":
      var bodyObj = await request.json();
      responseObject = await handlePost(env, accountResponse["id"], instance_id, bodyObj);
      break;
    case "DELETE":
      responseObject = await handleDelete(env, accountResponse["id"], instance_id);
      break;
  }

  var responseHeaders = {
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS, DELETE, PUT",
    "Access-Control-Allow-Headers": "Authorization, Content-Type, Identity",
    Connection: request.headers.get("Connection"),
    "Content-Type": "application/json",
  };

  return new Response(JSON.stringify(responseObject), {
    status: 200,
    headers: responseHeaders,
  });
}
