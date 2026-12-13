# Laboratory 001 validation

The Node suite passed 367 numerical comparisons plus assertions for invalid changes, material values and cube lock. It uses the same engine as the display. Tolerance for numerical comparisons is 1 part in 10 billion. Displayed numbers are rounded separately.

| Test | Result |
| --- | --- |
| Meter cube | 1 m³ |
| 2 × 3 × 4 m edges | 24 m³ |
| 100 kg in 10 m³ | 10 kg/m³ |
| 2,700 kg in 1 m³ | 2,700 kg/m³ |
| 1 m³ in liters | 1,000 L |
| 1 m³ in cubic centimeters | 1,000,000 cm³ |
| 2,700 kg/m³ in g/cm³ | 2.7 g/cm³ |
| Double every edge at fixed mass | 8 m³ and 337.5 kg/m³ |
| Double length at fixed mass | 1,350 kg/m³ |
| Double mass at fixed volume | 5,400 kg/m³ |
| Gold at fixed volume | 19,300 kg for 1 m³ |
| Double volume at fixed aluminum density | 5,400 kg and unchanged density |

Also checked all unit pairs within each category for numerical round trips, material selection in each mode, 10⁻⁸ and 10⁸ m cube edges, out-of-range and nonfinite inputs, negative and zero inputs, and all five curve functions. Round trips verify reversible arithmetic. They do not establish the correctness of each source constant.

## Browser checks

Ran all five guided trials in Chrome. Manually edited length, reloaded the saved sample, used cube lock, selected gold with fixed volume, checked practice XP after reload, changed marker count and volume, placed and flipped conversion factors by clicking, viewed water displacement and used the ages 5–7 explanation. Inspected desktop, 390 × 844 and 820 × 870 CSS pixel frames. Checked rotation by pointer drag and the equations tab in the narrow layout.

## Scope and limits

- No physical iPhone or iPad, Safari, multi-touch, screen-reader or child comprehension testing. Dragging conversion cards, export files, every graph interaction and every combination of settings were not exhaustively tested.
- Canvas draws projected 3D geometry in software. Transparent views and surface appearances are illustrative. Extreme zoom, very thin samples and end-on views can hide edges or overlap labels. Framing adjusts with size. The floor grid changes spacing, so use the ruler or common-scale Compare view for size comparisons.
- The main grid shows equal subdivisions, capped at 100 per axis. Fractional edges may yield rectangular cells. The construction lesson uses true meter cubes. X-ray dots sample equal regions. They are not atoms. Layer gaps are excluded from physical volume.
- Materials use representative densities under stated conditions. The tank models sealed rigid bodies in fresh water at static equilibrium. It omits drag, leakage, compressibility and capillary forces. Balance tilt only shows ordering. The microscopic illustration is conceptual.
- SI values are restricted to positive finite values from 10⁻³⁰ through 10³⁰ for every modeled quantity. This is a numerical guard, not a physical range of stable materials.
- Level changes affect explanations and selected problems. Some lessons share text across levels. The dictionary covers key words and symbols, not every technical word. Practice uses rules and review dates, with accuracy as the mastery indicator. Written explanations are saved for reflection. Only the accompanying choice is scored.
- Browser data stays on that origin and device. Reset lab preserves saved notebook entries and progress. The software does not ingest textbooks or generate new labs automatically.
