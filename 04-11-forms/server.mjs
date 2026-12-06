import { createServer } from 'node:http';

const accounts = new Map([['student@example.com', { name: 'Студент' }]]);
const topics = ['Компоненты', 'Состояние', 'Маршруты', 'Формы', 'Запросы', 'Контекст', 'Эффекты', 'Кэш', 'Списки', 'События', 'Типы', 'Сборка'];
let posts = topics.map((title, i) => ({ id: i + 1, title, body: 'Конспект занятия по теме «' + title + '».' }));
let nextId = posts.length + 1;

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const reply = (status, data) => {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data));
  };
  async function body() {
    let text = '';
    for await (const chunk of req) text += chunk;
    return JSON.parse(text);
  }
  try {
    if (url.pathname === '/api/register' && req.method === 'POST') {
      const profile = await body();
      const email = String(profile.email || '').trim().toLowerCase();
      if (!email.includes('@')) return reply(400, { message: 'Проверь email' });
      if (accounts.has(email)) return reply(409, { message: 'Уже используется' });
      accounts.set(email, { name: profile.name, age: profile.age, role: profile.role, bio: profile.bio });
      return reply(201, { email });
    }
    if (url.pathname === '/api/posts' && req.method === 'GET') {
      const page = Math.max(1, Number(url.searchParams.get('page')) || 1);
      return reply(200, { items: posts.slice((page - 1) * 5, page * 5), total: posts.length });
    }
    if (url.pathname === '/api/posts' && req.method === 'POST') {
      const data = await body();
      const title = String(data.title || '').trim();
      if (!title) return reply(400, { message: 'Введите заголовок' });
      const post = { id: nextId++, title, body: String(data.body || '') };
      posts.unshift(post);
      return reply(201, post);
    }
    const match = url.pathname.match(/^\/api\/posts\/(\d+)$/);
    const post = match && posts.find(p => p.id === Number(match[1]));
    if (post && req.method === 'GET') return reply(200, post);
    if (post && req.method === 'DELETE') {
      posts = posts.filter(p => p.id !== post.id);
      return reply(200, {});
    }
    reply(404, { message: 'Запись не найдена' });
  } catch { reply(400, { message: 'Некорректный запрос' }); }
}).listen(3011, '127.0.0.1', () => console.log('Учебный API: http://127.0.0.1:3011'));
