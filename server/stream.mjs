// Decode provider SSE incrementally, including UTF-8 and events split across packets.
export async function* providerTokens(body) {
  if (!body) throw new Error('Missing stream');
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  try {
    while (true) {
      const {value, done} = await reader.read();
      buffer += done ? decoder.decode() : decoder.decode(value, {stream:true});
      let newline;
      while ((newline = buffer.indexOf('\n')) !== -1) {
        const line = buffer.slice(0, newline).trim();
        buffer = buffer.slice(newline + 1);
        if (!line.startsWith('data:')) continue;
        const raw = line.slice(5).trim();
        if (raw === '[DONE]') return;
        if (!raw) continue;
        const event = JSON.parse(raw);
        if (event.error) throw new Error('Provider stream failed');
        const choice = event.choices?.[0];
        if (typeof choice?.delta?.content === 'string') yield choice.delta.content;
        if (choice?.finish_reason) return;
      }
      if (done) throw new Error('Incomplete provider stream');
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
