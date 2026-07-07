---
name: Expo Router Link asChild crash on web
description: Why <Link asChild> can crash the web build of an Expo Router app with a CSSStyleDeclaration TypeError, and the fix.
---

Using `expo-router`'s `<Link asChild>` to wrap a plain `<Text>` (or similar) child on the web platform can throw:

```
TypeError: Failed to set an indexed property [0] on 'CSSStyleDeclaration': Indexed property setter is not supported.
```

This happens during `setInitialProperties` at render time (not on click), and since it's an uncaught render error it trips the app's top-level ErrorBoundary, showing a generic "Something went wrong" screen. It reproduces consistently and immediately on page load for the route containing the `Link`, even though other parts of the page render fine.

**Why:** `asChild` clones the child element and injects/merges web style props onto it. Something in that merge (with Reanimated/RN Web's style array handling in this Expo Router version) produces a malformed style object that the DOM's CSSStyleDeclaration setter rejects.

**How to apply:** Avoid `<Link asChild><Text style={...}>label</Text></Link>` on web. Instead, let `Link` render its own anchor and pass `style` directly to `Link`:

```tsx
<Link href="/(auth)/signup" replace style={[styles.footerLink, { color: colors.primary }]}>
  {" "}Sign Up
</Link>
```

This renders identically and avoids the crash entirely. If you must keep `asChild`, isolating it from array-style props, gap-based flex layouts, or nested scroll containers may work but is fragile — prefer dropping `asChild` for simple text/pressable links.
