export async function request(path, method = 'GET', body) {
  const res = await fetch('/api/' + path, {
    method, headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  let data;
  try { data = await res.json(); } catch { throw new Error('Проверь подключение к API'); }
  if (!res.ok) throw Object.assign(new Error(data.message || 'Ошибка API'), { status: res.status });
  return data;
}
