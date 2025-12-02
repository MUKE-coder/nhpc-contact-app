import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
const app = new Hono();

app.get("/", (c) => {
  return c.text("Welcome to the API");
});
app.use("/*", cors());
app.post("/contacts", async (c) => {
  const data = await c.req.json();
  console.log(data);
  return c.json({
    message: "Data Received",
    data,
  });
});

serve(
  {
    fetch: app.fetch,
    port: 8787,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
