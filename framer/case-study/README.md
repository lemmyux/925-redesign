# Case study main page in Framer

Copies of the code used on `/case-study` (branch "Case study" in the 925 Studios Framer project). Framer holds the version in use.

`CaseHero` is the title, `CaseGrid` the six designed projects (two columns; text and pictures typed in Framer) and `CaseMore` the counter with "Load more". The other projects come from the CMS collection "Projects": `CaseCard` is repeated for each, and `withCaseList` (CaseList.tsx) shows six more per click and leaves out the ones already in the grid (matched by slug). `CaseParts` holds what they share.

## Detail pages

`StudyHero`, `StudyAbout`, `StudyFeature` (one per feature), `StudyFaq` and `StudyRelated` build `/case-study/:slug` from the fields of the CMS collection "Projects"; `StudyParts` holds what they share. `arentha.json`, `scope.json`, `vitashield.json`, `soin.json`, `clona.json`, `mara.json`, `ayurveda.json`, `offa.json` and `tenset.json` are copies of what is filled in for each project. `older-projects.json` holds the headings, tags and alt texts added to the nine older projects; their body text and pictures were copied unchanged from the old CMS fields. A project without a "Case study title" keeps its old page.

List fields hold one item per line, with parts separated by `|`. Words between `*asterisks*` are italic, between `**double asterisks**` italic and red. In "Features" the third part is the picture layout: `full` takes one picture, `pair` takes two; a fourth part is an optional label shown instead of "Feature 01". A project can have up to nine features with four pictures each; unused ones stay hidden. In "About the project" a first line starting with `# ` replaces the heading.
