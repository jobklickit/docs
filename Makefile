.PHONY: help dev build
help:
	@echo "make dev     Astro dev server, http://localhost:4321/docs/"
	@echo "make build   build to dist/ (deploy/ does this and copies it to the server)"

dev:
	bun install --frozen-lockfile
	bun run dev
build:
	bun install --frozen-lockfile
	bun run build
