# RestOS public home

Six full-page directions for the food discovery page mounted at `/` and `/food`.

## Page content and references

- Source definition: `design-reference/source/food-discovery-fullpage-variants.mjs`
- User supplied current page screenshot: RestOS home in dark theme, with search, blog feature, food filters, cuisine chips, sorting, and food results.
- Live labels and copy are taken from `FoodHomeLayout`, `FoodBlogCtaSection`, `FoodGrid`, and `FoodSidebar`.
- Food and blog images are existing local copies in `design-reference/assets/food` and `design-reference/assets/blog`.
- Icons are SVGs from `design-reference/assets/icons`, plus one inline SVG chevron.
- Reference frame: 1440 × 1160 pixels, desktop.
- Status: open for selection.

## Contact sheet and variants

- [Contact sheet HTML](contact-sheet.html)
- [Variation 1: Balanced discovery](v1.html)
- [Variation 2: Open market](v2.html)
- [Variation 3: Journal to table](v3.html)
- [Variation 4: Featured menu](v4.html)
- [Variation 5: Quiet catalogue](v5.html)
- [Variation 6: Food first gallery](v6.html)

All six are full-page alternatives. They retain the RestOS wordmark, navigation, search, featured blog story, filters, sorting, cuisine categories, food results, and footer. Each variant repositions those page sections as a complete composition.

The sort control is shown as a custom RestOS control in every page. Variation 1 also shows the open menu with the existing choices: Newest, Price: Low to High, Price: High to Low, Top rated, and Fastest prep. It uses a softly elevated surface with a pink selected state and no native browser menu styling.

The five food items use available local photos and labels shown in the supplied screenshot and design source. A sixth item visible in the screenshot had no matching image in the available local asset set, so it is omitted rather than represented with an unrelated image.

## Design notes

- Keep the existing pink primary color, dark theme, Geist/Inter typography, and neutral charcoal canvas.
- Use the existing icon SVGs and local photography. Do not introduce placeholder cards or unrelated imagery.
- Keep buttons, cards, tabs, and chips free of persistent borders. Use surface tone, spacing, and restrained shadows for grouping.
- Preserve live data and filter behavior when a design is implemented. These HTML references are visual alternatives only and do not change app code.

## Review

Source validation confirms six uniquely named page variants, existing local image/icon assets, and no placeholder copy, em dashes, or arrow glyphs. Final rendered visual review and PNG contact sheet await attachment of the RestOS tab to Playwriter in the user's existing Chrome.
