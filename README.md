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

## License

MIT. Questions and bug reports belong on this repository's issue tracker.
