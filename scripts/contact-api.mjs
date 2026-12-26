import { loadEnv } from "vite";
import { handleContact } from "../api/contact.js";

// Vite serves static files but doesn't run Vercel functions. Adapt only this
// endpoint and keep all mail settings inside the local server process.
function install({ config, middlewares }) {
  const env = loadEnv(config.mode, config.envDir, ["RESEND_API_KEY", "EMAIL_FROM", "EMAIL_TO"]);

  middlewares.use(async (req, res, next) => {
    if (req.url?.split("?")[0] !== "/api/contact") return next();
    const response = {
      status(code) { res.statusCode = code; return this; },
      json(data) {
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify(data));
      },
    };

    let body;
    if (req.method === "POST") {
      if (req.headers["content-type"]?.split(";")[0] !== "application/json") {
        return response.status(415).json({ error: "Expected a JSON request." });
      }
      try {
        req.setEncoding("utf8");
        let raw = "";
        for await (const chunk of req) {
          raw += chunk;
          if (raw.length > 32768) {
            return response.status(413).json({ error: "Request is too large." });
          }
        }
        body = JSON.parse(raw);
      } catch {
        return response.status(400).json({ error: "Invalid JSON request." });
      }
    }
    return handleContact({ method: req.method, body }, response, env);
  });
}

export function contactApi() {
  return {
    name: "local-contact-api",
    apply: "serve",
    configureServer: install,
    configurePreviewServer: install,
  };
}
