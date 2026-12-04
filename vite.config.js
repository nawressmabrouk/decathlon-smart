import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { handleAiRequest } from './api/_aiLogic.js';

function localAiMiddlewarePlugin(env) {
  return {
    name: 'decathlon-smart-local-ai',
    configureServer(server) {
      if (env.GROQ_API_KEY && !process.env.GROQ_API_KEY) {
        process.env.GROQ_API_KEY = env.GROQ_API_KEY;
      }
      if (env.GROQ_MODEL && !process.env.GROQ_MODEL) {
        process.env.GROQ_MODEL = env.GROQ_MODEL;
      }

      server.middlewares.use('/api/ai', (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }
        let body = '';
        req.on('data', (chunk) => {
          body += chunk.toString();
        });
        req.on('end', async () => {
          try {
            const payload = JSON.parse(body || '{}');
            const result = await handleAiRequest(payload);
            res.statusCode = result.status;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result.body));
          } catch (err) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: err.message }));
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), localAiMiddlewarePlugin(env)],
  };
});
