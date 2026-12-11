# 42069

Official registry of the dual sacred number. Tap toward 42,069, run a timed trial, and post a score.

Homepage: https://42069.grok.me

## Install

You need Node.js 20 or newer.

```bash
npm install
```

## Usage

Start the app at http://localhost:8080:

```bash
npm run dev
```

Check types:

```bash
npm run typecheck
```

Build for production:

```bash
npm run build
```

The build applies SQL migrations when `DATABASE_URL` is set. Without that variable, the build skips migrations and the app uses a local database.

## Sign-in

Federated sign-in is served by this app at `/api/auth/*`. The identity provider should allow these callback URLs (replace the origin with this app's public origin):

- `https://<this-app-origin>/api/auth/oauth2/callback/grok-google`
- `https://<this-app-origin>/api/auth/oauth2/callback/grok-x`

Local development uses `http://localhost:8080` as that origin. Preview hosts use `https://<preview-host>/api/auth/oauth2/callback/grok-google` and `https://<preview-host>/api/auth/oauth2/callback/grok-x`.

The auth library's native callback is `/api/auth/callback/<provider>`. This app still registers and accepts `/api/auth/oauth2/callback/<provider>`, so existing provider settings keep working.

## License

MIT. Questions and bug reports belong on this repository's issue tracker.
