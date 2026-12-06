# Architecture

- The portfolio is a React + Vite single-page editorial experience; `src/experience/` owns presentation and `src/data/portfolio.ts` remains the single source of truth for professional content so redesigns never require rewriting facts.
- The hero's digital signature uses React Three Fiber with lightweight geometry and reduced-motion behavior; keep decorative 3D lazy-loaded and outside the content reading path.
- The portfolio assistant runs through Lovable Cloud and the AI Gateway; browser code never handles model credentials and all answers must be grounded in the verified portfolio context.
