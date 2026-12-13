# Contributing to DSA Forge

DSA Forge helps learners build interview-ready data structures and algorithms skills in Python and Java. We welcome original lessons, reliable tests, accessibility improvements and fixes to the learning experience.

## Get started

1. Find an open issue or describe a new improvement. Check for duplicates and discuss scope before substantial changes.
2. Fork the repository, clone your fork and create a focused branch.
3. Install Node.js 24, plus Python 3.12 and JDK 17 for judge work. Run `npm ci`, then `npm test`. For interactive use only, follow the [Firebase setup](README.md#running-it-locally). Never commit credentials or use production learner data.
4. Start with `npm run dev`. See the main README for the runner and browser execution options.
5. Make a small, coherent change; include evidence of how you tested it. Run `npm run typecheck`, `npm run verify:map` and, for problem or judge changes, `npm run verify:problems`. The last command needs Python and Java installed. Run `npm run build`. For runner changes, also run `node --check runner/server.js` and `docker build -t dsa-forge-runner:dev runner`.
6. Submit a PR from your fork describing the learner benefit, approach, tests and limitations. Link the issue if relevant.

## Choosing a change

- For a judge bug, begin with a minimal original input and expected result in `scripts/core.test.ts`. Follow it through `src/lib/harness.ts` and `src/lib/judge.ts`.
- For a lesson, check both course variants under `src/data/lessons` and the unlock logic in `src/lib/flow.ts`. Include a walkthrough from a new learner's perspective.
- For UI changes, report keyboard navigation, mobile layout and the browser you tested. Use made-up sample data in screenshots.

Read [the license review](THIRD_PARTY.md) before submitting material. Until the project adopts a license, discuss reuse terms with the maintainer first.

## Content standards

Use original explanations, examples and test cases. Link to external problems rather than reproducing protected statements, solutions or tests. Check constraints, edge cases, time and space complexity, and parity between languages where applicable. Do not hand-edit generated expected outputs; follow the reference-solution workflow in the README.

## Review and safety

Changes must solve a real problem and be understandable to their author. Disclose substantial AI assistance and verify generated material. Reviewers may request changes or close duplicates, generated spam or contributions without a clear benefit. Never run security experiments on production infrastructure. Report vulnerabilities privately using the repository's security reporting channel if enabled; otherwise request a private channel without publishing exploit details.

Be respectful. Participation is voluntary, with no requirement to star, fork or submit a PR. Maintainers decide whether a change is appropriate based on quality, scope and tests, not contribution counts.
