# Website

Hugo site in `dinis-blog`, with its own layouts and no theme.
Every push to `main` publishes it to GitHub Pages at https://canastro.xyz.

## Setup

1. Install [Hugo](https://gohugo.io/installation/) 0.165 or later (on Fedora: `sudo dnf install hugo`).
2. Install [Task](https://taskfile.dev/installation/).

Run the commands below from `Website/dinis-blog`.

## Write a post

1. `task new POST=my-post-name` creates `content/posts/my-post-name/index.md`.
2. Write it in Markdown. Put images in the same folder and use `![Description](image.png "Caption")`.
3. `task run` previews it at http://localhost:1313, drafts included.
4. Remove `draft: true` and push to `main`.

The folder name and date set the URL: `/2026/01/31/my-post-name/`.

## Edit the homepage

| To change | Edit |
|---|---|
| Donut or ASCII art | `donut: true` or `false` in `content/_index.md` |
| Donut speed, shading | Top of `assets/js/donut.js` |
| ASCII art (`#` is drawn brighter than the rest) | `assets/ascii.txt` |
| Neofetch lines and bio | `content/_index.md` |
| Prompt name, number of posts, menu, social links | `hugo.toml` |
| CV | Replace `static/dinis-canastro-cv.pdf` |
| Fonts, widths | Top of `assets/css/main.css` |

## Edit the themes

Tokyo Night is the default. Visitors unlock the others, which are saved in their browser and listed at `/themes/`.

| Theme | Unlocked by | Settings |
|---|---|---|
| Green | Clicking the white rabbit, which hides in a random empty line of the neofetch pane | Top of `assets/js/matrix.js` |
| Amber CRT | The Konami code on any page: ↑ ↑ ↓ ↓ ← → ← → B A, or swipes and two taps | `assets/js/themes.js` |
| OutRun | Clicking the donut, then again within 250 ms (300 on touchscreens) of the lights going out | Top of `assets/js/lights.js` |

Names, hints and unlock texts are in `content/themes/_index.md`, colours at the top of `assets/css/main.css`.
To lock everything again while testing, run `localStorage.clear()` in the browser console.

## Projects

Projects come from `content/portfolio` and posts from `content/posts`, newest first.
To link a post to a project, add the project's folder name to the post's `categories`.
