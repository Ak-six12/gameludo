/* Browser-only build of stompjs. The package entry point also loads Node's "net". */
declare module 'stompjs/lib/stomp.js' {
  export const Stomp: { over(socket: WebSocket): any };
}
