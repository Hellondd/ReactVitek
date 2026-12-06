# Два клиента и одна сессия

ASP.NET Core обслуживает React по адресу `/react/`, Angular по адресу `/angular/` и общий API по адресу `/api/`. После успешного входа сервер устанавливает cookie `SharedAuth` с путём `/`. Оба клиента получают имя пользователя через `GET /api/session`.

## Запуск в PowerShell

Нужны .NET SDK 10 и Node.js с npm. Выполни из корня репозитория:

```powershell
dotnet publish 19-10-hybrid/HybridApp.Server.csproj -o 19-10-hybrid/bin/published
cd 19-10-hybrid/bin/published
$env:DEMO_PASSWORD = Read-Host 'Задай пароль для учебного входа'
dotnet HybridApp.Server.dll --urls http://localhost:5185
```

Открой [React](http://localhost:5185/react/), введи логин `student` и заданный пароль. Перейди по ссылке «Открыть Angular». Там появится то же имя. Выйди через Angular и вернись в React, чтобы проверить завершение сессии.

## Режим разработки

Из корня репозитория выполни `npm ci`. В первом терминале задай `DEMO_PASSWORD` и запусти `dotnet run --project 19-10-hybrid --urls http://localhost:5185`. Во втором выполни `npm run dev -w hybrid-react`, в третьем — `npm run dev -w hybrid-angular`. Пользуйся именем хоста `localhost` в обоих клиентах. Прокси обоих серверов разработки направляют запросы к API на порт 5185.
