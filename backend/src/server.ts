import "dotenv/config";
import { createApp } from "./app.js";
import { loadEnv } from "./config/env.js";

const env = loadEnv();
const app = createApp(env.frontendOrigin);

app.listen(env.port, () => {
  console.log(`PrivyAI backend listening on port ${env.port}`);
});
