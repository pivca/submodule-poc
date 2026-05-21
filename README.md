# submodule-poc

Small React feature used to prove that the parent Vite app hot reloads code that lives in a git submodule.

The parent app mounts this repository at:

```text
mtg-collection-search/mtgcs-fe-app/src/features/submodule-poc
```

Run the parent app with `npm run dev`, open `/submodule-poc`, then edit `src/SubmodulePocPanel.tsx` in this repository. Vite should apply the change without restarting the dev server.
