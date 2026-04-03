# Movie (React + TypeScript + Vite)

This project uses Material UI, React Router, Context API, and json-server for JSON-file-backed CRUD operations. And is meant to be the final assignment for the react course at ITI.

## Run the project

1. Start the API server in one terminal:

```bash
npm run server
```

2. Start the Vite frontend in another terminal:

```bash
npm run dev
```

## Available scripts

- `npm run dev` - Start Vite dev server
- `npm run server` - Start json-server at `http://localhost:3001`
- `npm run build` - Type-check and build production bundle
- `npm run lint` - Run ESLint

## API

The JSON database is in `db.json` and exposes:

- `GET /movies`
- `POST /movies`
- `PUT /movies/:id`
- `DELETE /movies/:id`
