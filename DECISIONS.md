# Decisions

Why the code is the way it is. Newest first.

## 2026-12-12: formatting is done by Prettier, not by ESLint

The course puts style rules (quotes, semicolons, indent) in the ESLint config, but ESLint deprecated its own formatting rules in v8.53 and recommends a formatter: the rules cost too much to keep up with new syntax and everyone's style options. So ESLint only finds errors here, and one `.prettierrc` at the repo root formats every project. It repeats two Prettier defaults so they are visible: `semi: true`, because without it Prettier still adds a `;` at the start of some lines, and `singleQuote: false`, because JSX attributes use double quotes anyway.

## 2026-12-11: blogs are sorted with `toSorted` while rendering

`blogs` is React state and `sort` changes the array in place, so we do not call `sort` on it. `toSorted` sorts a copy and gives the same result as `[...blogs].sort(fn)`. We sort while rendering and not in state, so the list stays in order after every like and every new blog.

## 2026-12-10: form inputs have a `name`

The backend does not need it: this is an SPA and our code builds the request body. We add `name` so the browser can autofill the fields. An `id` would also work, but an `id` must be unique on the page, so `name` fits better.
