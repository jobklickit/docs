---
title: API
description: Mit eigenen Skripten auf deine Bewerbungen zugreifen.
---

Die REST-API liefert deine Stellen und dein Bewerberprofil, nur deine eigenen.

- Basis-URL: `https://app.jobklick.it/api/v1/`
- Header: `Authorization: Bearer <Token>` (auch `Token <Token>` geht)
- Den Token erstellst du in der App unter Einstellungen → Erweiterung und Zugänge.

```sh
curl -H "Authorization: Bearer $JOBKLICK_TOKEN" https://app.jobklick.it/api/v1/jobs
```

Eine Stelle speichern:

```sh
curl -X POST -H "Authorization: Bearer $JOBKLICK_TOKEN" -H "Content-Type: application/json" \
  -d '{"mode": "link", "url": "https://example.com/jobs/123"}' \
  https://app.jobklick.it/api/v1/jobs
```

Alle Endpunkte stehen in der [API-Referenz](/docs/api/). Für Programme und KI-Agenten gibt es dieselbe Beschreibung
maschinenlesbar: [openapi.json](https://app.jobklick.it/openapi.json), [api.md](https://app.jobklick.it/docs/api.md)
und [auth.md](https://app.jobklick.it/auth.md).
