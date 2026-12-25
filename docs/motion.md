# Motion: what should move, and how

Movement explains something: where a thing came from, what your click did, or what changed. If you can't say which, leave it still.

## Decide first

- Tell the product's story in the order it happens. If a message goes in, is read and comes out sorted, let people see those three steps.
- Give the one important action the most movement. Give everything else a small, quick answer.
- An answer to a click starts at once and takes 240ms or less for each step.
- A drawing that appears once, such as a chart, may take up to 750ms. Nothing waits for it.
- Never fade in every section on scroll. It is the clearest sign of a generated page. The words are there from the start.
- Do not stack slow staggered entrances, scramble or decode headlines for show, or play synthetic clicks on every control. If sound is not the product, stay silent.
- No bounce, no parallax, and nothing that loops for decoration.

Use the tokens: `--splash-duration-fast` (120ms), `--splash-duration-standard` (180ms), `--splash-duration-slow` (240ms), `--splash-ease-out` for things arriving and `--splash-ease-in-out` for things travelling. In JavaScript, use `motionTokens`.

## Recipes

### The highlight slides to what you chose

Put it behind every row, or it covers the names it passes. The list makes the layer, not the row.

```tsx
<ul style={{ position: "relative", isolation: "isolate" }}>
  {items.map((item) => (
    <li key={item.id}>
      <button style={{ position: "relative" }} aria-current={item.id === open || undefined} onClick={() => setOpen(item.id)}>
        {item.id === open && <motion.span layoutId="highlight" className={styles.highlight} />} {/* absolute, inset 0, z-index -1 */}
        {item.name}
      </button>
    </li>
  ))}
</ul>
```

### Content comes from the direction you moved

```tsx
<motion.article key={open} initial={moved ? { opacity: 0, y: moved * 16 } : false} animate={{ opacity: 1, y: 0 }} />
```

`moved` is 1 when the new item is further down the list, -1 when it is further up, and 0 until someone clicks. Nothing moves on the first load.

### A line or a chart draws itself once

Animate `clip-path`, not the path. It works at any size.

```css
.drawing {
  clip-path: inset(0);
  transition: clip-path 720ms var(--splash-ease-in-out);
}
.drawing[data-seen="waiting"] {
  clip-path: inset(0 100% 0 0);
}
@media (prefers-reduced-motion: reduce) {
  .drawing { transition: none; }
}
```

Set `data-seen="waiting"` only if the drawing is below the screen when the page loads and reduced motion is off. Change it to `"seen"` with an IntersectionObserver. If the script fails, the drawing is simply there.

### A line runs back before the next one runs out

Give each line its own element and switch an attribute on it. Use a transition, not a keyframe animation, so a quick second click turns it round from where it is.

### Stacked bands trade places

To compare one band in a stacked chart, move it to the bottom and turn the others grey. `motion.path` can animate `d` when both shapes have the same number of points.

### A number rolls

New digits come from below when the value rises and from above when it falls. Clear the old number in 80ms, or the two blur together.

### A row leaves before its space collapses

Fade the row out, then shrink its height in one step at most 240ms. Under reduced motion, remove it in one frame with no fade.

```css
.row[data-leaving] {
  opacity: 0;
  transition: opacity var(--splash-duration-standard) var(--splash-ease-out);
}
.row[data-leaving] .shell {
  block-size: 0;
  overflow: hidden;
  transition: block-size var(--splash-duration-slow) var(--splash-ease-in-out);
}
@media (prefers-reduced-motion: reduce) {
  .row[data-leaving],
  .row[data-leaving] .shell {
    transition: none;
  }
}
```

### A wrong code shakes once

On `aria-invalid`, nudge horizontal for under 200ms, once. Disable the keyframes under reduced motion.

### Concentric corners

When a rounded panel wraps a rounded inset, outer radius = inner radius + padding. Keep `corner-shape: var(--splash-corner)` on both.

### A row opens in place on a phone

Close the last row in the same moment, then scroll by however far the tapped row moved. It stays under the thumb.

```tsx
const before = row.getBoundingClientRect().top;
flushSync(() => setOpen(id));
scrollBy({ top: row.getBoundingClientRect().top - before, behavior: "instant" });
```

## Mistakes that are easy to miss

- Changing a dialog's `key` as it closes removes it at once, so it never animates out. Change the key when it opens.
- In CSS modules, `@keyframes` belong to their own file. Using a name from another file does nothing, and says nothing.
- `clip-path`, `opacity` and `transform` make a new layer, so a drawing can end up on top of its neighbour.
- `scroll-behavior: smooth` also slows down scrolling you do in code. Pass `behavior: "instant"` there.

## Reduced motion

Wrap the app in `<MotionConfig reducedMotion="user">` and set CSS durations and delays to 0. Each drawing is finished from the start. Nothing people need to know may depend on seeing it move.

## Check it

Call `film_click` for each important click, on desktop and phone, and once without a click to see the page open. Look at the middle frames. Is anything covered, cut off, doubled or jumping?
