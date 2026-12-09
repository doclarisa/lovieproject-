# How to write a blog post

There are three blogs, one folder each:

| Folder | Blog | Address |
|---|---|---|
| `content/travel` | Travel in English | `/travel/<file-name>` |
| `content/travel-ru` | Travel in Russian | `/ru/travel/<file-name>` |
| `content/stories` | Life Stories | `/stories/<file-name>` |

To publish, add a Markdown file (`.md`) to a folder. The file name becomes the address, so use
lowercase Latin letters and dashes, for example `lisbon-morning.md`. Russian posts use Latin file names too.

## The top of each file

```markdown
---
title: A slow morning in Lisbon
date: 2026-10-14
excerpt: One or two sentences shown on the cards and in Google.
country: Portugal          # travel: groups the content list by country
city: Lisbon               # travel: shown in the content list and as a tag
themes: [Food, Solo travel] # any topics; Life Stories groups its content list by theme
cover: https://...jpg      # optional photo; without it a colored cover is used
translation: lissabon-utro # optional: file name of the same trip in the other language
---

The story itself, in Markdown.
```

- **Content lists build themselves.** Every country, city and theme becomes a tag page and appears
  in the content list on the blog's main page. Spell a tag the same way every time.
- **Language switch.** Set `translation` on either post (or both) and the two posts link to each other
  and tell Google they are language versions of each other.
- **Life Stories call to action.** Each story ends with the default call to action from
  `src/data/blog.js`. A story can use its own:

  ```yaml
  cta:
    text: Want help starting your own late-life business?
    label: Book a call
    url: https://example.com/book
  ```

- `draft: true` hides a post. `sample: true` posts show on previews only, never on the live site.

## Photos

- `cover:` sets the photo on the cards and at the top of the post.
- Inside the story, a single photo or a set of photos placed side by side:

  ```html
  <figure class="photo"><img src="https://..." alt="" /></figure>

  <div class="photo-grid"><img src="https://..." alt="" /><img src="https://..." alt="" /></div>
  ```

- The travel posts imported from the old blog keep their photos on Google's photo servers
  (`blogger.googleusercontent.com`). Readers never visit the old blog. One post had photos
  stored inside its text, and those are now files in `public/blog-images/`.
