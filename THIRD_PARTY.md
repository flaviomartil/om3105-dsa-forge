# Distribution review

There is no project-wide license grant yet. **MIT is recommended for original software** for simple reuse in classrooms, forks and self-hosted deployments. Confirm ownership and author consent before adding the [MIT text](https://opensource.org/license/mit). Decide separately how original lessons and examples can be reused. Exclude third-party works from any grant.

## npm packages

The web lockfile includes MIT (React, Monaco), Apache-2.0 (Firebase), BSD-3-Clause, ISC, 0BSD, OFL-1.1, MPL-2.0 (Lightning CSS tooling) and a dual Apache-2.0/MPL-2.0 choice (DOMPurify). The runner locks jose under MIT. Lockfiles include build tools and platform variants that may never ship.

Before publishing a bundle, collect the exact license, attribution and applicable NOTICE files for shipped versions, including Monaco's third-party notices, both sections of Lucide's license and the OFL texts for Urbanist and JetBrains Mono. IBM Plex Sans and Serif are also installed. Recheck when adding fonts. Preserve applicable source and notice obligations if distributing modified MPL files. This summary does not replace upstream notices.

## Runtimes and content

- Browser Java uses [CheerpJ by Leaning Technologies](https://cheerpj.com/docs/licensing) via the hosted 4.3 loader. Confirm the applicable terms and credit requirements for your deployment. Obtain permission before mirroring the runtime. The repository's small loader JAR has source in `scripts/cheerpj` and can be rebuilt with `npm run build:loader`.
- Vercel explicitly fetches Temurin 8 `tools.jar` into the public tree. Ignoring the JAR in Git does not prevent redistribution. Before shipping, pin the build, verify its checksum, retain license and third-party notices, and provide the matching corresponding source under the [OpenJDK terms](https://openjdk.org/legal/gplv2+ce.html). Check the Classpath exception per file. Omit this download from distributions until cleared.
- [Pyodide](https://github.com/pyodide/pyodide/tree/0.27.2) loads from jsDelivr. Check Python and bundled package terms before self-hosting. Inventory Debian, Node, OpenJDK, Python and optional Piston images and runtime packages separately before distributing images.
- Review the problem bank, test inputs, summaries, hints and reference solutions for independent authorship. Keep external links, document provenance and replace or obtain permission for material of uncertain origin. Review [LeetCode's terms](https://leetcode.com/terms/) before publication. No affiliation is implied.
