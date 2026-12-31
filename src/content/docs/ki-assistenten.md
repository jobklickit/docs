---
title: KI-Assistenten verbinden
description: Claude, ChatGPT oder Le Chat mit deinen Bewerbungen verbinden (MCP).
---

Über MCP kann ein KI-Assistent deine Stellen suchen und lesen, neue speichern, den Status ändern und Notizen anlegen.

## Token erstellen

In der App unter **Einstellungen → Erweiterung und Zugänge** einen Token anlegen, z. B. mit dem Namen „Claude“.
Nimm einen eigenen Token pro Assistent, dann kannst du jeden einzeln löschen. Der Token wird nur einmal angezeigt.

## Claude.ai und ChatGPT

Direkt nach dem Erstellen zeigt die App eine **MCP-Adresse mit Token**. Trag sie als eigenen Connector ein, mit
Authentifizierung „Keine“. Die Adresse enthält den Token: nicht weitergeben.

## Claude Desktop, Claude Code, Le Chat und eigene Programme

- Adresse: `https://app.jobklick.it/mcp`
- Header: `Authorization: Bearer <Token>`

Bei Le Chat wählst du als Authentifizierung „API-Key“.
