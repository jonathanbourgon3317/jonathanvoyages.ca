'use strict';
// Disney Site Builder sends frameHeight via postMessage.
// Only the configured Disney origin and the actual iframe may resize it.
window.addEventListener('message', function (event) {
  const frame = document.getElementById('disney-official-frame');
  if (!frame || event.origin !== new URL(frame.src).origin || event.source !== frame.contentWindow) return;
  const data = event.data;
  if (!data || typeof data !== 'object' || !Object.prototype.hasOwnProperty.call(data, 'frameHeight')) return;
  const raw = data.frameHeight;
  if (typeof raw !== 'number' && (typeof raw !== 'string' || !/^\d+(\.\d+)?$/.test(raw))) return;
  const height = Number(raw);
  if (!Number.isFinite(height) || height < 100 || height > 100000) return;
  frame.setAttribute('height', String(Math.ceil(height + 30)));
});
