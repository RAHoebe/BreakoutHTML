# Starfall leaderboard

The browser is a public client. Never put a database password, API secret or deployment token in the HTML or this repository. The public endpoint accepts scores from the game origin. It checks inputs and rate-limits submissions, but does not verify game replays or ownership of nicknames.

## Local development

Run these commands from this directory with Node.js installed:

```sh
npx wrangler@4.177.0 d1 execute breakout-starfall --local --file schema.sql
npx wrangler@4.177.0 dev --local --port 8797
```

Local data is separate from production. The API serves `GET /scores` and accepts JSON `POST /scores` with `name`, `score` and `level`. For a local browser test, use a temporary copy with a localhost game origin in the Worker and a local scores URL in the game. Do not deploy the temporary URLs.

## Production

1. Sign in with `npx wrangler@4.177.0 login` and confirm the intended account.
2. For a new installation only, run `npx wrangler@4.177.0 d1 create breakout-starfall`. Copy wrangler.jsonc to wrangler.local.jsonc and set `database_id` in the local copy. Check that the rate limiter namespace is unused in the account.
3. Run `npx wrangler@4.177.0 d1 execute breakout-starfall --config wrangler.local.jsonc --remote --file schema.sql`.
4. Run `npx wrangler@4.177.0 deploy --config wrangler.local.jsonc` and check the returned HTTPS URL with the path `/scores`.
5. Set `scoresURL` in index.html to that full URL including `/scores`. Publish the HTML via GitHub Pages. An empty URL keeps scores local.
6. Confirm the live game reads the board. Public submissions are opt-in. The board keeps the best result per case-insensitive nickname, retains 100 entries and displays the top 10. Players can use a nickname instead of a real name.

To moderate an entry, use a parameterized delete on the D1 table by its lowercase `player` key. No administration endpoint is public.
