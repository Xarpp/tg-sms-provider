# TG SMS Provider

Сервис для отправки SMS-кодов через [Telegram Gateway API](https://core.telegram.org/gateway) или [RedSMS](https://docs.redsms.ru). Автоматически выбирает метод отправки: сначала пытается через Telegram, при неудаче - через RedSMS.

## Документация провайдеров

- [Telegram Gateway API](https://core.telegram.org/gateway) - официальная документация Telegram Gateway
- [RedSMS API](https://docs.redsms.ru/http/) - официальная документация HTTP API RedSMS

## Установка и запуск

```bash
npm install
npm run build && npm run prod
```

## Настройка окружения

Создайте `.env` файл:

```bash
cp .env.example .env
```

### Переменные окружения

**Основные:**
- `NODE_ENV` - окружение (production/development)
- `HOST` - хост для запуска сервера
- `PORT` - порт для запуска сервера

**Логирование:**
- `LOG_DIR` - директория для файлов логов
- `LOG_LEVEL` - уровень логирования (error, warn, info, debug и т.д.)

**Безопасность:**
- `ALLOWED_API_KEYS` - API ключи для доступа к API (через запятую)
- `ALLOWED_ORIGINS` - разрешенные origins для CORS (через запятую)

**Rate Limiting:**
- `THROTTLE_TTL` - интервал в миллисекундах
- `THROTTLE_LIMIT` - максимум запросов за интервал

**Таймауты:**
- `HTTP_TIMEOUT` - таймаут HTTP запросов в миллисекундах

**Telegram Gateway:**
- `TELEGRAM_GATEWAY_TOKEN` - токен Telegram Gateway API
- `TELEGRAM_GATEWAY_URL` - URL Telegram Gateway API
- `TELEGRAM_GATEWAY_TTL` - время жизни кода в секундах

**RedSMS:**
- `REDSMS_LOGIN` - логин RedSMS
- `REDSMS_API_KEY` - API ключ RedSMS
- `REDSMS_FROM` - имя отправителя
- `REDSMS_URL` - URL RedSMS API

**Шаблон SMS:**
- `SMS_TEMPLATE` - шаблон сообщения, где `{code}` заменяется на код

## API

### Отправка кода
```
POST /messages/send?api_key={api_key}&to={phone}&code={code}
```

**Параметры:**
- `to` - номер телефона в формате E.164 (+79001234567)
- `code` - код из 4-8 цифр
- `api_key` - API-ключ, указанный в .env

**Ответ:**
```json
{
  "success": true,
  "method": "telegram",
  "message": "Code sent successfully."
}
```
```json
{
  "success": true,
  "method": "sms",
  "message": "Code sent successfully."
}
```
## Интеграция с Gizmo

### 1. Настройка шаблона сообщения

1. Откройте папку `Gizmo Server\templates` (по умолчанию `C:\Program Files\NETProjects\Gizmo Server\templates\`)
2. Переименуйте файл `RegisterByCodeWithMobile.example` в `RegisterByCodeWithMobile`
3. Измените содержимое файла через текстовый редактор на:
```
{0}
```

### 2. Настройка SMS-шлюза (Gizmo Manager)

**Клиент - Дополнительно:**
1. Символы кода подтверждения - **Цифры**

**Общие сведения - Веб:**
1. Включить SMS-шлюз - **Да**
2. Поставщик услуг - **Пользовательский**
3. Метод HTTP-запроса - **POST**
4. URL-адрес HTTP-запроса:
```
http://{IP}:{PORT}/messages/send?api_key={api_key}&to={TO}&code={MESSAGE}
```
**Где:**
- `IP` - хост сервера
- `PORT` - порт сервера
- `api_key` - API-ключ, указанный в .env

> **Примечание:** Поля `{TO}` и `{MESSAGE}` будут подставлены автоматически