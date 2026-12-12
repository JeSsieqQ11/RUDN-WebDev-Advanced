## Why

На доске нет способа удалить карточку — одна раз добавленная, она остаётся навсегда. Пользователь не может убрать ошибочно созданную или просто ненужную карточку.

## What Changes

- Добавить функцию `deleteCard(id)` в `client/src/api/cards.ts`, отправляющую DELETE на `/api/cards/:id`.
- Добавить кнопку «Удалить» в компонент `BoardCard`.
- Подключить `useMutation` для удаления по аналогии с `NewCardForm`: `mutationFn: deleteCard`, `onSuccess: invalidateQueries(["cards"])`.
- Блокировать кнопку удаления на время запроса (`disabled={isPending}`).
- Перед удалением показывать подтверждение через `window.confirm`.

## Capabilities

### New Capabilities
- `delete-card`: Возможность удаления карточки с доски через кнопку в компоненте BoardCard. Включает API-обёртку, подтверждение удаления, блокировку кнопки во время запроса и инвалидацию кэша после успешного удаления.

## Impact

- `client/src/api/cards.ts` — новая функция `deleteCard`
- `client/src/components/BoardCard/BoardCard.tsx` — кнопка удаления, пропс `id`, mutation
- `client/src/components/BoardColumn/BoardColumn.tsx` — передача `id` в BoardCard
- `client/src/types/card.ts` — без изменений (id уже есть)
