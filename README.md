# Clinical Chem Master

A clinical chemistry course for pathology residents, fellows and laboratory professionals. Follow a specimen from collection through reporting, interpret panels in context and practice explaining the next laboratory step. [Open the course](https://clinical-chem-master.vercel.app/)

## Study the course

1. Start with Foundations. Each of the ten modules pairs a bench decision with source material and a two-question checkpoint. The curriculum shows which checkpoints you have passed in this tab.
2. Read three Levey–Jennings control charts and explain which patterns require investigation. Practice the calculations in Quality Management and Core Chemistry Panels. Enter a result, compare it with the worked interpretation and repeat with a different set of values.
3. Work through seven fictional cases. Each case adds information after your first decision, asks what to do next and explains each answer.
4. Take the 20-question assessment, review the explanation and source for each answer, then retry the questions you missed. The assessment samples all ten modules.

Lessons cover specimen handling, instrumentation, quality management, interferences, core panels, endocrine testing, special chemistry, toxicology and therapeutic drug monitoring, automation, and clinical consultation.

## Evidence and scope

Modules link to the guidance supporting their content. Cases and assessment explanations link to the sources used to resolve the decisions. The course identifies illustrative local limits and assay-dependent procedures where they affect interpretation. When revising a recommendation, check the issuing organization for updates and revise related lessons, cases and answer rationales together.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run the checks and preview the production build with the following commands.

```sh
npm run lint
npm test
npm run build
npm run test:build
npm run preview
```

The app uses React, TypeScript, Vite, Tailwind CSS and Zustand. Vercel serves the built assets and routes lesson URLs to the app. A service worker caches the curriculum after the first successful online load. External references require a connection.

Checkpoint passes and assessment responses use session storage. The theme preference uses local storage. Learners can use the exercises without an account or entering patient information.

Copyright © 2024 Clinical Chem Master. All rights reserved.
