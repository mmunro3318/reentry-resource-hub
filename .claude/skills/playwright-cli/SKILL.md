---
name: playwright-cli
description: Use Playwright Agent CLI to open a browser, visually verify your work, check for crashes, and confirm features behave correctly. Use whenever the user asks or a task expects you to confirm the feature in the UI or you need to manipulate the browser.
argument-hint: <url-or-action>
---

# Playwright CLI — Visual Check

Use the `playwright-cli` agent CLI (`@playwright/cli`) to open the app in a real browser and verify your work looks right, doesn't crash, and behaves as expected.

## Input

`$ARGUMENTS` — a URL, page path, or brief description of what to check. Defaults to `http://localhost:3000` if empty.

## Core Commands

```bash
# Session
playwright-cli open <url>              # Open browser at URL
playwright-cli open --headed <url>     # Headed (visible) mode
playwright-cli close                   # Close current page
playwright-cli close-all               # Close all sessions

# Navigate
playwright-cli goto <url>
playwright-cli reload
playwright-cli go-back

# Interact
playwright-cli click <ref>            # Click element by ref
playwright-cli fill <ref> "text"      # Fill input field
playwright-cli type "text"            # Type into focused element
playwright-cli select <ref> "value"   # Select dropdown option
playwright-cli press Enter             # Press a key
playwright-cli hover <ref>

# Inspect
playwright-cli snapshot                # Page structure as YAML (token-efficient)
playwright-cli screenshot              # Capture screenshot
playwright-cli screenshot --filename=check.png
playwright-cli console                 # Show console messages (errors, warnings)
playwright-cli network                 # Show network requests
playwright-cli eval "document.title"   # Run JS on page

# Tabs
playwright-cli tab-list
playwright-cli tab-new <url>
playwright-cli tab-select <index>
```

## Example Workflow — Quick Visual Check

This is the typical flow after finishing a feature or fix:

1. **Open the page**

   ```bash
   playwright-cli open --headed http://localhost:3000
   ```

2. **Capture a snapshot** to understand page structure

   ```bash
   playwright-cli snapshot
   ```

3. **Check for console errors**

   ```bash
   playwright-cli console error
   ```

4. **Take a screenshot** to visually confirm layout

   ```bash
   playwright-cli screenshot --filename=visual-check.png
   ```

5. **Interact with the feature** (click buttons, fill forms, etc.)

   ```bash
   playwright-cli click "Submit"
   playwright-cli fill "Search" "housing assistance"
   ```

6. **Verify the result** — snapshot or screenshot after interaction

   ```bash
   playwright-cli snapshot
   playwright-cli console error
   ```

7. **Clean up**
   ```bash
   playwright-cli close-all
   ```

## Tips

- `snapshot` returns a YAML representation of the page — much cheaper than a full screenshot when you just need structure.
- Always check `console error` after page load to catch runtime crashes.
- Use `network` to verify API calls fired correctly.
- Refs in commands (like `click <ref>`) come from `snapshot` output — run snapshot first, then use the refs it gives you.

## Gotchas

- **Verify the port first.** Next.js auto-increments if the default port is occupied (e.g., 3000→3003). Check with `netstat -an | grep LISTENING` or the dev server output before opening a URL — wrong port causes all commands to hang/timeout.
- **Next.js dev overlay blocks clicks.** The `<nextjs-portal>` overlay can intercept pointer events on elements near viewport edges (especially bottom). Workaround: use `eval "document.querySelector('selector').click()"` instead of `click <ref>`.
- **Run commands sequentially.** Chaining with `&&` after `open` is unreliable — the open may background. Run each command as a separate `npx playwright-cli` invocation.
