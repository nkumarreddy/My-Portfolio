export async function readChatStream(response: Response, onDelta: (text: string) => void) {
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || 'Unable to answer. Please try again.');
  }
  if (!response.body) throw new Error('The answer stream is unavailable.');
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  try {
    while (true) {
      const {value, done} = await reader.read();
      buffer += done ? decoder.decode() : decoder.decode(value, {stream: true});
      let newline;
      while ((newline = buffer.indexOf('\n')) !== -1) {
        const line = buffer.slice(0, newline).trim();
        buffer = buffer.slice(newline + 1);
        if (!line) continue;
        const event = JSON.parse(line);
        if (event.error) throw new Error(event.error);
        if (typeof event.delta === 'string') onDelta(event.delta);
        if (event.done === true) return;
      }
      if (done) throw new Error('The reply was interrupted. Please retry your question.');
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
