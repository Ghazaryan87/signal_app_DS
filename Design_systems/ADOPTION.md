# YourCompass Signal Design System — Adoption Guide

**Spec:** `YourCompass Foundations (standalone).html` + `YourCompass Components (standalone).html`  
**Package:** `../packages/signal-design-system`  
**Redesigns:** `../redesign/` — **all UI work happens here; originals stay intact**

## Policy

- **No in-place visual changes** to production app folders.
- **Shell type is preserved per product** until explicitly migrated in a redesign:
  - Sidebar products → sidebar in redesign.
  - Top-nav products → top nav in redesign.
- Redesigns are new trees under `redesign/<project>/`, wired to the same backends/APIs.

## Applications

| Product | Original UI | Shell (keep for now) | Redesign folder |
|---------|-------------|----------------------|-----------------|
| Alert Fatigue (prod) | `alert-fatigue/packages/web` | Sidebar | `redesign/alert-fatigue/` |
| Alert Fatigue (YC) | `alert-fatigue-yourcompass` | Top nav | `redesign/alert-fatigue-yourcompass/` |
| Azure Pulse | `azure-pulse/apps/web` | Sidebar | `redesign/azure-pulse/` |
| Observability Health Scanner | `yc-observability-health-scanner/frontend` | Sidebar + top bar | `redesign/yc-observability-health-scanner/` |
| AI Readiness Scanner | `Desktop/New Folder/packages/ui` | Top nav | `redesign/ai-readiness-scanner/` |

## Package usage (redesign apps only)

```json
"@yourcompass/signal-design-system": "file:../../packages/signal-design-system"
```

```css
@import '@yourcompass/signal-design-system/styles';
```

```ts
import { bootSignalTheme, resolveSignalFluentTheme } from '@yourcompass/signal-design-system';
```

## Rollout phases (in `redesign/` only)

1. **Foundation** — tokens, Fluent theme, `sig-*` (package ready)
2. **Per-app shell** — match original shell type; apply Signal chrome
3. **Icons** — Fluent icons where redesign replaces Lucide
4. **Shared components** — ScoreGauge, SeverityBadge, NotificationCenter, DataGrid
5. **Cutover** — swap deploy artifact when redesign is approved; originals archived read-only

## Hard rules (from Foundations spec)

- Min width 1024px
- Accessibility AA, focus rings, no color-only signals
- Print/PDF-safe light tokens
- `.sig-poweredby` in footer and exports
- `.sig-skeleton` loading states
