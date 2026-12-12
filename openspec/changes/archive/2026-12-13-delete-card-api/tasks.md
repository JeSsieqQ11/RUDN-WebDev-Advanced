## 1. DELETE-роут для удаления карточки

- [ ] 1.1 Добавить роут app.delete("/cards/:id") в server/index.ts — находит карточку по id через findIndex, удаляет splice, возвращает 204 при успехе и 404 JSON при отсутствии карточки. Проверка: `curl -X DELETE http://localhost:3001/cards/1` → 204, `curl -X DELETE http://localhost:3001/cards/999` → 404 JSON.

## 2. Catch-all 404 с JSON вместо HTML

- [ ] 2.1 Добавить мидлвар `app.use((req, res) => res.status(404).json({ error: "Not found" }))` после всех роутов в server/index.ts. Проверка: `curl http://localhost:3001/unknown` → 404 JSON (не HTML).

## 3. Error handler 500 с JSON

- [ ] 3.1 Добавить error handler `app.use((err, req, res, next) => res.status(500).json({ error: "Internal error" }))` в конец server/index.ts. Проверка: вызвать роут, который бросает исключение, убедиться что ответ 500 JSON.

## 4. Интеграционная проверка

- [ ] 4.1 Запустить сервер (`cd server && npm run dev`), запустить клиент (`cd client && npm run dev`), открыть доску, нажать кнопку удаления карточки — карточка исчезает. Проверка: F12 → Network → DELETE /api/cards/... → статус 204, карточка исчезла с доски.
