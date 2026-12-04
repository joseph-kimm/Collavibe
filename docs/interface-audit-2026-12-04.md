# Interface audit: typography, dropdowns and color

## Changes

- Keep Joseph's warm umber brand. Use shared color tokens for course diagrams, navigation, tree nodes, outlines, video players and neutral surfaces. Keep success, review and error colors distinct.
- Use the locally hosted Inter family for UI and option text. Keep code and paths in the shared monospace stack. Increase small course labels and general button text for readability.
- Apply one dropdown treatment across all eight page templates: 16px text, at least 44px height, clear arrow, visible focus, selected row, disabled and invalid states.
- Use a progressively enhanced browser-native select picker on supported desktop browsers. Native form elements, values and change handlers remain intact. Touch devices and unsupported browsers retain their system option chooser. Multi-select/listbox controls are excluded.
- Give workspace search its own row at narrow widths, with two-column filters on phones. The audit caught and fixed labels being squeezed into narrow strips.

## Verification

- `npm run check`: TypeScript and 210 tests across 32 files passed.
- Chrome: opened the actual workspace demo's Status menu, selected Planned with arrow/Enter keys and confirmed only the two planned features appeared. Cleared the filter and changed tree direction using the select. Escape dismissed the picker without changing selection.
- Computed UI fonts on the workspace, homepage, course lesson, forum, cohort sign-in, blog and examples were Inter with the same fallback stack. Six visible workspace selects all computed to 16px and 44px height.
- Browser color audit found course navigation numbers at 3.98:1 contrast, a selected course number at 3.20:1, course arrows at 2.86:1, and course muted labels just below 4.5:1. Replaced them with shared readable tokens. Rechecked sampled text: no remaining failures against 4.5:1 normal / 3:1 large text on the examined pages. This is a targeted DOM color check, not a full accessibility certification.
- Checked desktop and 390px-wide layouts visually. No page-level horizontal overflow in the inspected views. Course menu opens and the mobile forum sign-in remains on the same page. Narrow workspace dropdown rows no longer collapse or break labels into letters.
- Existing public content, authentication, backend data and session ownership are unchanged. Demo/local read-only views were used; no real team records were edited for UI testing.

## Browser coverage

Chrome was exercised directly. Safari/Firefox and real touch-device pickers were not device-tested in this pass; their native fallback remains in place. Platform-owned native picker fonts may follow OS conventions.

Implementation reference: [MDN, Customizable select elements](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select). Shared enhancement is in `public/controls.css`, loaded after each page's styles.
