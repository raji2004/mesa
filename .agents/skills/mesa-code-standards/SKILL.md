---
name: mesa-code-standards
description: Mesa code standard for writing and reviewing code in the Mesa Expo app. Use whenever writing, editing or reviewing screens, components, hooks, API calls, forms, schemas, options or types, or when asked to review, rate or fix changes against the standard.
---

Source of truth: `docs/CODE_STANDARDS.md`. Visual rules: `docs/DESIGN_GUIDE.md`. Read the document when a rule is unclear.

## Where code lives

`app/` screens · `api/<domain>/<feature>-api.ts` requests · `lib/api/` plumbing · `hooks/use-<feature>.ts` · `lib/schemas/` · `lib/options/` · `types/<feature>-types.ts` · `components/<domain>/PascalCase.tsx` · `components/ui/` primitives · `theme/tokens.js`

## Checklist

1. API functions make one `request()` and return `ApiResult`. Only `lib/api/client.ts` (and `media.ts` for Cloudinary) uses axios; components use TanStack Query hooks.
2. No intermediary layers. The backend filters and paginates.
3. Show the real error. No error maps or generic fallbacks.
4. One state object per form (`useFormFields`). Restorable screen state uses nuqs `useQueryState` with `lib/search-params.ts`.
5. A zod schema per form, checked with `useValidator`; validate, guard `isPending`, submit.
6. One dialog or bottom sheet per file.
7. Option lists in `lib/options/` as `xxxOptions`.
8. Say it once. Search before writing; extract what two files share.
9. Use existing components: `Button` variants for buttons, `Text` `eyebrow`/`eyebrowLg` for small uppercase labels, `QueryState` for loading, error and empty, `TopBar` for back headers. `Text` and `Symbol` only; no hex colors outside brand marks and photo overlays.
10. One component per file, about 200 lines, no dead code (unused `components/ui/` primitives are fine), comments say why.
11. `FlatList` for long or unbounded data.
12. Writes go through `useApiMutation`.
13. Named types and props in `types/`.
14. Screens use `SafeAreaView`; forms use `KeyboardAvoider`.
15. Client is untrusted: no `userId`/role sent, tokens in SecureStore, no secrets in `EXPO_PUBLIC_*`.
16. No `shadow-*`/`scale-*` classes toggled after mount; use `lib/shadows.ts`.

Contract: the server's OpenAPI `/docs`; `snake_case` types; cursor lists through `useApiList`; errors `{ error: { code, message } }`. Only `/chats` is mocked (V2).

## Writing

Apply the checklist while writing.

## Reviewing

1. List changed and untracked files (read-only git; never commit or push unless asked).
2. Check each file against the checklist and the design guide. Hunt `fetch` or axios outside the client, `api/` imports in components, per-field `useState` in forms, inline option lists, hex colors, exported types outside `types/`.
3. Report `file:line`, rule number and fix.
4. When asked to fix, fix every hit and review again. Run `bun run lint` and `bun run typecheck`.

## When corrected

Add the rule to `docs/CODE_STANDARDS.md` and mirror it here.
