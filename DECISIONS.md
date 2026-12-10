# Decisions

Why the code is the way it is. Newest first.

## 2026-12-10: form inputs have a `name`

The backend does not need it: this is an SPA and our code builds the request body. We add `name` so the browser can autofill the fields. An `id` would also work, but an `id` must be unique on the page, so `name` fits better.
