# Mesa code standards

Short rules that keep the code small, flat and easy to read. Adapted from the RefreeG web standard for React Native, with a separate HTTP backend instead of server actions and Prisma.

Visual rules live in [DESIGN_GUIDE.md](./DESIGN_GUIDE.md). This page covers structure and code.

## Where code lives

| Layer        | Location                              | Job                                                                    |
| ------------ | ------------------------------------- | ---------------------------------------------------------------------- |
| Screens      | `app/`                                | expo-router routes. Compose components, call hooks, navigate.          |
| API calls    | `api/<domain>/<feature>-api.ts`       | One request each, returning `ApiResult<T>`. Nothing else.              |
| API plumbing | `lib/api/`                            | `request()` (axios), token storage, photo uploads.                     |
| Hooks        | `hooks/use-<feature>.ts`              | React Query wiring and any post-processing of a result.                |
| Schemas      | `lib/schemas/<feature>.schema.ts`     | One zod schema per form.                                               |
| Options      | `lib/options/<feature>.options.ts`    | Label and value lists.                                                 |
| Types        | `types/<feature>-types.ts`            | Shared types and component props.                                      |
| Components   | `components/<domain>/<Component>.tsx` | Thin. Render, call hooks, hold local UI state.                         |
| Primitives   | `components/ui/`                      | React Native Reusables (shadcn) building blocks, lowercase file names. |
| Theme        | `theme/tokens.js`                     | Every color and radius.                                                |

Component files are `PascalCase.tsx`. Route, hook, lib and api files stay lowercase. `components/ui/` keeps its shadcn names and may keep prop types beside the primitive.

## 1. API functions only make the request

One function, one call to `request()`, returns `{ success, data }` or `{ success, error }`. No formatting, toasts, navigation or caching. That belongs in the hook.

```ts
// api/market/market-api.ts
export function addItem(label: string) {
  return request<MarketItem[]>('/market/items', { method: 'POST', body: { label } });
}

// hooks/use-market.ts
export const useAddItem = (onDone?: () => void) =>
  useApiMutation(addItem, { invalidates: ['market-items'], onDone });
```

`lib/api/client.ts` owns API traffic: it attaches the token, refreshes it and reads errors with zod. Components never call `api/` directly; they use a hook.

Server data lives in TanStack Query. Do not copy it into `useState`.

## 2. No intermediary layers

Make the plain call. Search, filtering and pagination are the backend's job: pass query parameters, do not fetch everything and filter in the app. No mappers that only rename fields, no single-use helpers.

## 3. Show the real error, no error maps

Show `error` from the hook as it is. No `*_ERRORS` maps, per-status wording or generic fallback strings. If a message is unfit to show, fix it in the backend.

## 4. One state object per form

Related fields share one object through `useFormFields`, which gives `setFormFields(key, value)`. Flags that are not form data (tab, open, step) stay separate `useState` calls.

### URL state

State that a link should be able to restore (search text, selected tab, step, week) uses `useQueryState` from nuqs with a parser from `lib/search-params.ts`, not `useState`. `lib/nuqs-adapter.ts` maps it onto expo-router params.

## 5. Validate with a zod schema

Each form has a schema in `lib/schemas/`, checked with `useValidator({ store: form, schema })`. Show `errors.<field>` under the input. Do not repeat limits the backend owns; show what it returns. Submit order: validate, guard against double submit with `isPending`, submit.

## 6. One dialog per file

Each dialog or bottom sheet gets its own file named for its job. Screens only import it and control whether it is open.

## 7. Option lists go in options files

`{ label, value }` lists live in `lib/options/<feature>.options.ts`, named `xxxOptions`, typed `as const satisfies readonly Option[]`. Components accept `readonly` arrays.

## 8. Say it once

An expression or branch used twice in a file becomes a variable or a small helper. Before writing a component, hook or schema, search for an existing one. The same logic in two files becomes one shared piece, and every copy switches to it in the same change.

## 9. Use what exists

Check `components/ui/` and `components/layout/` first: `Text`, `Button`, `Input`, `TextField`, `Symbol`, `EmptyState`, `FieldError`, `KeyboardAvoider`, `TopBar`, `BrandHeader`, `IconButton`.

- Buttons are `Button` with a variant (`default`, `container`, `action`, `accent`, `outline`, `inverse`, `ghost`); `className` only adjusts layout and spacing. `Pressable` is for rows, cards, chips, tiles and text links.
- Small uppercase labels are `<Text variant="eyebrow">` (10px) or `eyebrowLg` (12px).
- Loading, error and empty states are `QueryState`. Back-and-title headers are `TopBar` with a `variant`.
- Text goes through `Text`, never React Native's `Text`.
- Icons go through `Symbol` (Material Symbols, the design's set).
- Colors come from `theme/tokens.js`: class names, or `useThemeColors()` for style props. No hex values in components. The exceptions are brand marks and translucent overlays on photos.

## 10. Small and flat

One component per file, about 200 lines at most. Early returns over nesting. No dead code or commented-out blocks; the `components/ui/` kit may hold primitives no screen uses yet. Plain names. Comments say why, not what.

## 11. Lists

Long or unbounded data uses `FlatList` with a stable `keyExtractor` and `ListEmptyComponent`. `ScrollView` with `map` is only for short, fixed sets.

## 12. Submits run through a mutation

Writes go through `useApiMutation`. It exposes `submit`, `isPending` and `error`, and runs `onDone` only on success. No hand-rolled `isSubmitting` state.

## 13. Types live in `types/`

Every named `type` or `interface`, including component props, goes in `types/<feature>-types.ts` and is imported with `import type`. Exceptions: `z.infer` types stay beside their schema, a one-off inline annotation on one small parameter may stay inline, and `components/ui/`.

## 14. Screens own safe areas and navigation

Screens wrap in `SafeAreaView` from `react-native-safe-area-context`. Forms use `KeyboardAvoider`. Tab bar styles live in `BottomNav`.

## 15. The client is untrusted

The backend authenticates and authorizes every request.

- Never send a `userId` or role to say who the caller is; the backend reads it from the token.
- Tokens live in `expo-secure-store`, never in AsyncStorage or logs.
- Everything in `EXPO_PUBLIC_*` ships inside the app. No secrets there.
- Client validation is for the person's convenience, not for safety.

## 16. NativeWind pitfall

Adding a `shadow-*` or `scale-*` class to a view that is already mounted crashes NativeWind ("Couldn't find a LinkingContext context"). For shadows that switch on and off use `lib/shadows.ts`.

## Backend contract

The API is Mesa's REST API; its OpenAPI spec at `<server>/docs` is the source of truth. Set `EXPO_PUBLIC_API_URL` to the base URL including `/api/v1`.

- Success returns the body itself (or 204). Errors return `{ "error": { "code", "message", "fields" } }`. `request()` turns both into `ApiResult`: show `error`, branch on `code`.
- Field names are `snake_case` and types in `types/` mirror them. Do not rename.
- Lists are cursor paged (`{ items, next_cursor }`); read them with `useApiList`.
- Signed-in requests send `Authorization: Bearer <access_token>`. A refresh token works once, so the client runs a single refresh at a time.
- Photos go straight to Cloudinary with a signature from `POST /media/sign` (`lib/api/media.ts`, the one other place that uses axios). The API only receives URLs.

Messaging is deferred to V2: `/chats` is served by `lib/api/mock-server.ts` and its tab is hidden.

## Before finishing

Run `bun run lint` and `bun run typecheck`, and check the screens you changed on a simulator.

## Recording corrections

When review corrects a pattern, add it here and mirror it in `.agents/skills/mesa-code-standards/SKILL.md`. When there are tests, update the ones a change breaks in the same change.
