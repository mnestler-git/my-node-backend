// my-node-backend – kleine API, die in Demo 4 nur über einen Private Endpoint erreichbar ist.

import express from "express";
import os from "node:os";

const app = express();
const port = process.env.PORT || 3001;
const site = process.env.WEBSITE_SITE_NAME || "local-backend";
const instance = (process.env.WEBSITE_INSTANCE_ID || os.hostname()).slice(0, 8);

app.get("/api/data", (req, res) => {
  console.log(JSON.stringify({ time: new Date().toISOString(), msg: "data requested", from: req.ip }));
  res.json({
    message: "Hello from the private backend",
    servedBy: site,
    instance,
    time: new Date().toISOString(),
  });
});

app.get("/health", (req, res) => res.json({ status: "ok", instance }));

app.listen(port, () => console.log(`my-node-backend listening on ${port}`));
