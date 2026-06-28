Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    const path = url.pathname;
    
    const file = Bun.file('.' + path);
    return new Response(file);
  },
});

console.log('🚀 Server running at http://localhost:3000');
console.log('📄 Open mediapipe-swap.html in your browser');
