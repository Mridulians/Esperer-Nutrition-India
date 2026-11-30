# Current Indian website assets

- `brand/logo.png`: supplied Esperer Nutrition logo.
- `brand/nutra-iq.png` and `brand/eioms.png`: supplied logos extracted from the wireframe.
- `images/family-bright.png`: illustrative AI-generated family meal photograph.
- `images/consultation-bright.png`: illustrative AI-generated nutrition consultation photograph.
- `images/research-bright.png`: illustrative AI-generated collaborative laboratory photograph.

`brand/esperer-group.png` is the official logo downloaded from https://www.espererworld.com/assets/logo_with_black_text-BGp4y_v7.png. Flags in `public/flags/` came from FlagCDN (`https://flagcdn.com/w80/{in,us,au,ae}.png`).

The homepage refinement adds 18 distinct illustrative photographs. All 21 photo placements now use unique local WebP files, including the three existing hero images. PNG originals are retained as source assets; production uses WebP. Generated photographs do not depict actual EN patients or staff.

Image assignments live in `src/content/images.js` and `src/content/sectionPhotos.js`. Generation prompts and provenance are recorded in `docs/IMAGE-PROMPTS.md`. All new photographs were generated using the built-in image tool. Website-switch links are temporary Esperer World URLs in `src/content/websiteLinks.js`.
