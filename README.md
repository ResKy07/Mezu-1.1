# MEZU Company Website

Starter website for MEZU, built with Next.js App Router, TypeScript, and CSS variables for Dark / Light themes.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages

- `/` — Home
- `/about` — About MEZU
- `/services` — Services
- `/projects` — Portfolio grid
- `/documentation` — Project progress journal / milestone documentation
- `/contact` — Contact information

## Add your own assets

All image areas are deliberately placeholders. Put your images in `public/images/` and replace the placeholder blocks in the relevant page components with an `<Image />` or CSS background.

Suggested filenames:

- `hero.jpg` — homepage hero
- `studio.jpg` — about page
- `featured-project.jpg` — featured work
- `project-01.jpg` through `project-06.jpg` — portfolio cards
- `documentation-01.jpg` etc. — progress photos

## Update project documentation

Edit the `projects` array in `src/app/documentation/page.tsx`. Each item has:

- `name`, `place`, `status`, `progress`, `stage`, `date`, `desc`
- Add a photo field when you are ready to render actual progress images.

The current documentation cards and progress percentages are sample placeholders only. Replace them with verified MEZU project information before publishing.

## Brand details to verify

The starter uses the public profile details visible in the supplied Instagram screenshot: MEZU / @mezuu2207, architecture, interior, furniture, contractor, Depok, West Java, and service coverage across Indonesia. Review all wording and replace sample company story / project information before launch.
