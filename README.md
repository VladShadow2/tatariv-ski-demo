# Прокат лиж у Татарові

Інформаційний сайт прокату: прайс, точки, маршрут і телефон. Бронювання на сайті немає. Заявки й залишки ніде не зберігаються.

Тексти, ціни й локації — у `src/config/site.ts`. Порожнє поле не показується. Ціна з’являється в прайсі лише коли `confirmed: true` і вказано `pricePerDay`. Інакше рядок каже «Уточнити ціну».

## Команди

```bash
npm install
npm run dev
npm run build
```

На GitHub Pages збірка отримує префікс `/${назва-репозиторію}/` зі змінної `GITHUB_REPOSITORY`. Локально базовий шлях `./`. Щоб перевірити префікс сторінок:

```bash
# PowerShell
$env:GITHUB_REPOSITORY = 'VladShadow2/tatariv-ski-demo'
npm run build
npm run preview -- --host 127.0.0.1 --port 4175
```

Сайт відкриється на `http://127.0.0.1:4175/tatariv-ski-demo/`.
