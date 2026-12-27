# LearnSphere

Interactive LMS product demonstration. Frontend only: all data is sample data, saved in the browser.

## Run it

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev            # local development
npm run build          # static site in dist/
npm run build:single   # one self-contained file in dist-single/index.html
```

Demo login: `demo@learnsphere.com` / `LearnSphere123`

URLs use `#/...` (HashRouter), so any static host works without rewrite rules.

## Before showing it to clients

| What | Where |
| --- | --- |
| Courses, instructors, reviews | `src/data/courses.js` |
| Quizzes, assignments, paths, messages | `src/data/learning.js` |
| Starting progress and profile | `src/data/seed.js` |
| Landing copy, sample organisations and testimonials | `src/pages/public/Landing.jsx` |
| Colours and gradients | `src/theme/theme.js` |

The organisation names, testimonials and course reviews are invented and labelled as samples.
Replace them only with real ones you have permission to use.

Your company name and contact details are not in the site yet. Add them to the footer in
`src/layouts/PublicLayout.jsx`.

## Making the enquiry form real

`src/components/forms/EnquiryForm.jsx` only saves enquiries in the visitor's browser. To receive them,
replace the `setTimeout` in `submit` with a request to your backend or a form service, handle failures,
and then update the "demo submission" wording.

## Known limits

- Login is simulated and gives no security.
- The lesson video is one short silent placeholder shared by every lesson.
- PDF certificates use built-in PDF fonts, so names in non-Latin scripts will not render correctly.
