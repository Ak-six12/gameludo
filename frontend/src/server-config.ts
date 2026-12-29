/*
 * Address of the game server.
 *
 * By default the browser talks to port 8080 on the same host that served the
 * page, so the game also works from other devices on the same network.
 * Set SERVER_URL (for example 'https://api.example.com') when the server is
 * hosted somewhere else.
 */
const SERVER_URL = '';

export const API_URL =
  SERVER_URL || `${location.protocol}//${location.hostname}:8080`;

export const WS_URL = `${API_URL.replace(/^http/, 'ws')}/ws`;
