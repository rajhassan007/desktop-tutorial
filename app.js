const form = document.querySelector('#composer');
const prompt = document.querySelector('#prompt');
const messages = document.querySelector('#messages');
const suggestions = document.querySelector('#suggestions');

const replies = [
  'That sounds interesting. Here is a simple way to get started: define the outcome, break it into three small steps, and choose the first step you can finish in ten minutes.',
  'Absolutely. I can help you think it through, organize the details, or turn the idea into an actionable plan.',
  'Here is a concise approach: start with what matters most, remove one source of friction, and set a small next action for today.'
];

function addMessage(text, role) {
  const row = document.createElement('div');
  row.className = `message ${role}`;
  row.innerHTML = role === 'assistant'
    ? `<span class="mini-avatar">✦</span><div class="bubble">${text}</div>`
    : `<div class="bubble">${text}</div>`;
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
}

function send(text) {
  const clean = text.trim();
  if (!clean) return;
  document.querySelector('.welcome')?.remove();
  suggestions?.remove();
  addMessage(clean, 'user');
  prompt.value = '';
  setTimeout(() => addMessage(replies[Math.floor(Math.random() * replies.length)], 'assistant'), 450);
}

form.addEventListener('submit', (event) => { event.preventDefault(); send(prompt.value); });
prompt.addEventListener('keydown', (event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); send(prompt.value); } });
document.querySelectorAll('[data-prompt]').forEach((button) => button.addEventListener('click', () => send(button.dataset.prompt)));
document.querySelector('#newChat').addEventListener('click', () => window.location.reload());
