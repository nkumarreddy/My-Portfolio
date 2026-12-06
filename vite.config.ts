import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
// @ts-expect-error The server-only handler is a native JavaScript module.
import { createChatHandler } from './server/chat.mjs';
export default defineConfig(({mode})=>{
  const handler=createChatHandler({env:loadEnv(mode,'.','')});
  return {plugins:[react(),{
    name:'portfolio-chat-api',
    configureServer(server){server.middlewares.use('/api/chat',handler);},
    configurePreviewServer(server){server.middlewares.use('/api/chat',handler);},
  }]};
});
