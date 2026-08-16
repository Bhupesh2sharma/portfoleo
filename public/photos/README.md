# Photos

Drop your images here, then point to them from `src/data/site.ts`.
Until a path is set, the site shows a labeled placeholder box.

| Photo             | File                                   | Set in `site.ts`                 |
| ----------------- | -------------------------------------- | -------------------------------- |
| Hero portrait     | `public/photos/portrait.jpg`           | `site.photos.portrait`           |
| About section     | `public/photos/about.jpg`              | `about.image`                    |
| Project screenshot| `public/photos/projects/<name>.jpg`    | the project's `image` field      |

Photos render in grayscale and reveal their color on hover, to match the
black & white theme. Any web format works (`.jpg`, `.png`, `.webp`).
