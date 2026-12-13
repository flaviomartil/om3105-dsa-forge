# Software scope and third-party notices

[MIT](LICENSE) applies to the contributors’ original application, runner, development tools, tests and original program code in the reference implementations. No rights in external works, brands, learner submissions, lesson prose or third-party datasets are granted by that license. The project does not apply a separate open-content license to instructional prose. Ask before republishing it.

## Study materials

The current lessons, quiz items, exercise prompts, examples, fixtures, hints and reference implementations were rewritten for DSA Forge with AI assistance. Existing identifiers, parameter contracts and topic relationships preserve navigation and saved progress. External question names, numbers and URLs identify optional practice destinations. Read external statements on their host sites. No affiliation or endorsement is implied. See [LeetCode terms](https://leetcode.com/terms/) and [NeetCode](https://neetcode.io/). Older Git revisions predate this review and are outside this licensing assessment.

## Production distribution

- Keep the generated THIRD-PARTY-NOTICES.txt and bundled-licenses.md with the web build. The former includes the MIT grant, Vite package inventory, Apache 2.0 text for Firebase and DOMPurify, Monaco notices, Lucide and Feather terms, and the font licenses for JetBrains Mono and Urbanist. The build also uses MIT, BSD, ISC, 0BSD and MPL tools. Use the pinned versions in the lockfiles when auditing a release.
- The browser downloads [Pyodide 0.27.2](https://github.com/pyodide/pyodide/tree/0.27.2) on demand. Pyodide, CPython and optional packages retain their own licenses. Do not mirror these files without checking their notices and source requirements.
- Java runs on a separately configured server. This project does not publish a JDK, compiler archive or container image. The runner uses jose under MIT and installs Node, Debian packages, Python and OpenJDK in its local container. Keep component notices and meet applicable source obligations before distributing an image. Review [OpenJDK terms](https://openjdk.org/legal/gplv2+ce.html) for the exact build. The Classpath exception does not itself authorize dropping compiler notices or source obligations. Review Piston and installed runtimes separately if redistributing them.

## Optional browser Java for private local development

Built with [CheerpJ](https://cheerpj.com/) by Leaning Technologies. This optional integration uses the vendor CDN and requires an eligible use under [CheerpJ licensing](https://cheerpj.com/docs/licensing). Check the applicable terms before opting in. Do not host the runtime yourself or make the development server public.

1. Use a JDK 8 compiler you are authorized to use locally. Place its lib/tools.jar at scripts/cheerpj/tools.jar on your machine only.
2. With JDK 17 active, run `npm run build:loader` to create the local adapter from source.
3. Add `VITE_LOCAL_JAVA=true` to .env.local, restart Vite on localhost and select Browser only. The first Java run contacts the vendor CDN. Remove the flag to disable it.

Both local JARs are ignored. Vite disables public directory copying, the web build packages only selected static files, and Vercel no longer fetches a compiler. Remove any legacy public/tools.jar from your own deployment and review old public preview artifacts separately.
