# us-carpentry-layout-math

Zero-dependency JavaScript reference formulas for US residential carpentry, stair stringers, decking, guard balusters, roof rafters, concrete footings, and tile layout.

Built and maintained by **[ChalkLine Grid](https://chalklinegrid.com/)** — free interactive 2D construction blueprints with 1/16" tape marks and printable jobsite cut sheets.

> **Disclaimer**: Reference geometry only. Always verify local adopted building codes (AHJ), manufacturer span/yield tables, and site measurements before cutting lumber or pouring concrete.

## Included Formulas & Interactive 2D Blueprints

| Function | Standard / Rule | Interactive 2D Tool |
| :--- | :--- | :--- |
| `calcStairStringer` | IRC R311.7.5 rise/run screening & bottom tread thickness deduction | [Stair Stringer Calculator](https://chalklinegrid.com/stair-stringer-calculator/) |
| `calcZeroRipDeckDepth` | Actual milled widths (`5/4×6 = 5.5"`) & zero-rip deck field depth | [Deck Board Spacing Calculator](https://chalklinegrid.com/deck-board-spacing-calculator/) |
| `calcBalusterSpacing` | IRC R312.1.3 4-inch sphere rule (`3-7/8"` target buffer) | [Baluster Spacing Calculator](https://chalklinegrid.com/baluster-spacing-calculator/) |
| `calcCommonRafter` | Horizontal run, slope factor & birdsmouth HAP (`3.5"` seat) | [Roof Rafter Length Calculator](https://chalklinegrid.com/roof-rafter-length-calculator/) |
| `calcSonotubeBags` | Round concrete pier volume & pooled vs. per-pier bag count | [Sonotube Footing Calculator](https://chalklinegrid.com/deck-footing-sonotube-concrete-calculator/) |
| `checkTileRowEdges` | Perimeter cut width & sliver detection (`min(2", 0.35 × width)`) | [2D Tile Layout Calculator](https://chalklinegrid.com/tile-layout-calculator/) |

## Real-World Example: Why Pooling Sonotube Piers Saves Concrete Bags

For **three 12" × 42" round piers** using 80 lb concrete mix at `0.60 ft³` per bag (0% waste):
- Single pier: `2.749 ft³` → rounding up per pier buys `5 × 3 = 15 bags`.
- Pooled total: `8.247 ft³` → dividing total volume by `0.60 ft³` buys **`14 bags`** (`1` bag saved before waste allowance).

## Run Tests

```bash
npm test
```

## Documentation & License

- Reference Page: https://ryze103197.github.io/us-carpentry-layout-math/
- Full Interactive Tools: https://chalklinegrid.com/
- License: MIT
