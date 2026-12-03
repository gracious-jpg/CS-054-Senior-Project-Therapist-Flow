# RFC: Frontend Framework Selection for TherapistFlow

Quinton Gonzales  
November 20, 2026

| Field | Value |
| --- | --- |
| Author | Quinton Gonzales |
| Updated | November 22, 2026 |
| Status | **Proposed** — React prototype in progress; formal team sign-off pending |
| Decision date | Pending verification and team review |
| Deciders | TherapistFlow development team |
| Superseded by | N/A |

## Problem and Context

TherapistFlow is a responsive **web application** intended to help therapists, clinicians, and their supervisors understand workload and recognize possible burnout. Users will be able to review a session schedule, complete daily check-ins, and adjust the importance of factors used to classify workload risk. Supervisors will be able to review the information that is appropriate for their role. The frontend must make the resulting classifications understandable while keeping scheduling and survey inputs easy to change.

The current target is a browser-based interface usable on desktop and mobile screens, **not** a separately installed Android or iOS application. The team's proposed architecture uses a React/Vite frontend communicating with a FastAPI backend. This distinction matters: React and Vue are direct candidates for the web interface, while React Native and Flutter would be alternatives for a different native-mobile delivery requirement. Browser-specific metrics would not establish performance for a native app [11].

The decision is which frontend approach should become the team's shared implementation standard before the session calendar, daily survey, clinician views, and workload calculations are connected. The initial RFC described this as an open choice [P1]. More recently, the team's Sprint Notes 3 reported a locally running React/Vite frontend prototype with session logging and a session list, but frontend/backend integration remains in progress [P2]. That report is useful evidence of progress, **not** a completed framework evaluation or a benchmark.

The choice is currently reversible: a small frontend prototype can still be replaced. It becomes expensive to reverse once API integration, shared components, tests, and state-management conventions depend on one framework. Doing nothing would save comparison time now, but it would leave developers to establish their own methods for navigation, state updates, and reusable controls. The practical stakes are rework and team learning time, rather than the licensing price of React or Vue.

## Options

### Option A: React with Vite

React uses reusable components and state managed through mechanisms such as Hooks. A calendar, daily check-in form, and workload-risk display could be developed as separate components, with shared data passed through a defined interface [1]. React also matches the team's currently reported prototype, so retaining it avoids an immediate rewrite [P2]. Its costs are learning JSX, component state, effect behavior, and supporting libraries for routing or other features. React is the right choice if developers can complete and integrate components within the agreed time limit and the resulting application remains testable.

### Option B: Vue with Vite

Vue offers single-file components that group a template, script, and styles. Its reactive `ref()` and `computed()` patterns update the interface when the underlying data changes [2][3]. A developer familiar with HTML may find the template approach easier to read than JSX. However, the team would still need to learn Vue-specific conventions, choose integrations, and rebuild the React prototype. Vue is the right choice if a short comparative task demonstrates noticeably faster development or clearer state handling, sufficient to justify switching.

### Option C: Svelte with Vite

Svelte is another credible web alternative. It supports components and reactive state, and Vite offers a Svelte project template [4][5]. The team could use its concise component syntax for forms and derived displays. However, adopting it now would introduce another unfamiliar set of conventions and require a new prototype. Svelte would be appropriate if React and Vue both create development friction and a focused Svelte experiment shows a worthwhile improvement. Its inclusion does not mean the team needs to build three full applications.

### Option D: Defer the decision

The team could continue building isolated pages or static mockups without standardizing a framework. That preserves flexibility if the product requirements or delivery platform change. The cost is duplicated UI behavior, integration work, and possible rewriting once components need shared state. Deferral makes sense only if major requirements remain unresolved; it is less suitable now that an initial React prototype exists and integration work is beginning [P2].

## Analysis

### Performance and reactivity

React and Vue can both update workload classifications after a clinician changes a sensitivity control, but they express the relationship differently. In React, a state update causes a component render; the team must decide where shared state lives and avoid unnecessary derived state [1]. Vue tracks reactive values read during rendering, and its `computed()` feature can represent values derived from clinician inputs [2]. Svelte likewise provides reactive components [4]. These differences affect how developers write and debug updates, not proof that one framework is faster for TherapistFlow.

For example, a sensitivity slider should cause the displayed risk classification to update from the same workload formula used elsewhere. The application should not maintain three inconsistent copies of the classification in a calendar, survey, and dashboard. The expensive work could come from calculating many records or unnecessary network requests rather than the component library itself. The draft's three artificial clinicians demonstrate basic functionality, but cannot show how a busy supervisor view behaves [P1]. A larger synthetic dataset and repeated interactions are therefore necessary before making a performance claim.

### Complexity and learning curve

React's JSX and Hooks offer a consistent way to build interactive views, but unfamiliar developers can struggle with state ownership and the rules around Hooks. Vue's templates make markup resemble familiar HTML, while its Composition API and reactivity still require dedicated learning [1][2][3]. Svelte offers another programming model, which may be approachable but must also be learned. Without a framework, the team would write more of the update and event-management logic itself.

The main project-specific evidence is that React has already been used in a running local prototype, not that every team member can work independently with it [P2]. Previous analysis called learning time the central risk but did not measure it [P1]. The revised verification plan directly measures individual setup and component development time. A comparison based only on library feature lists would miss the effect of developer familiarity, merge conflicts, and debugging effort.

### Maintainability

React permits reusable function components and explicit data flow. Vue's single-file components place templates and related logic together [1][3]. Both can help separate the session calendar, check-in form, clinician list, and risk badge. Neither prevents duplicated calculations, oversized components, or inconsistent naming. Svelte also supports component boundaries, but a switch would mean agreeing on another set of conventions [4].

The team should keep the workload formula in one tested function or backend contract, rather than embedding slightly different calculations in multiple interface components. Components should receive well-defined inputs and report user changes through predictable events or callbacks. A small shared convention for component names, folder organization, and API error states will have more immediate value than a speculative claim that one framework is always easier to maintain.

### Security

TherapistFlow may eventually handle clinician surveys and sensitive workplace information. React's ordinary rendering and Vue's templates help avoid some injection errors, but rendering untrusted HTML introduces risk in either approach [6][7]. More importantly, the browser must not be treated as the authority for whether a supervisor can see a clinician's data. The FastAPI backend must enforce authorization regardless of which frontend sends a request.

Framework choice therefore does not replace security design. During the prototype, only synthetic clinician records should appear in test data, logs, screenshots, or AI prompts. A reviewer should check API authorization and unsafe HTML rendering before any real data is introduced. None of the options justifies relaxing these requirements.

### Development cost

React and Vue use MIT licenses, so licensing fees are not the meaningful difference for this decision [8][9]. The costs that matter are time spent learning, implementation, debugging, reviewing pull requests, and potentially rewriting work. Retaining React preserves the current prototype but may require more learning for developers unfamiliar with JSX. Switching to Vue might simplify some template work, but the team would spend time recreating the prototype and revising conventions. Svelte would add similar migration costs. Doing nothing saves setup time now while shifting integration work to later.

The team does not yet have recorded hours or comparable builds that establish a lower development cost for Vue or React. Rather than treating that uncertainty as the conclusion, the team can measure it: log focused hours per component, defects found during review, and integration problems. On the present evidence, React has a modest advantage because work already exists in that stack; the advantage could disappear if the team-fit test fails [P2].

## Recommendation and Verification Plan

I recommend **React with Vite**, conditionally. The existing prototype reduces immediate rewriting, and React can support the components and state updates TherapistFlow requires. However, the recommendation should become accepted only after the team demonstrates functional correctness, reasonable performance, and a manageable learning curve. The following dates and thresholds are proposed decision gates, not results already achieved.

**Checkpoint and ownership.** By **December 4, 2026**, the developers assigned frontend work should complete the checks below and record findings in a repository issue or pull request. The team should discuss the evidence at its next review and record the accepted or rejected decision. If the date changes, the issue should document the new checkpoint rather than silently leaving the decision open.

1. **Functional test.** Use synthetic fixtures for at least three clinicians, including low-, medium-, and high-risk cases. Confirm that two views render, navigation works, the session list reflects its fixture, and changing a workload weight updates the risk classification to a separately calculated expected value. Add automated tests for threshold boundaries and repeated adjustments so an apparently responsive interface cannot hide an incorrect formula.
2. **Integration test.** Connect a frontend view to a FastAPI test endpoint or mock with the agreed response shape. Verify the success, empty, and error states. The test fails if records are missing, stale classifications remain after an update, an unhandled exception occurs, or the interface exposes data inconsistent with the assigned role. A clean console alone is not sufficient evidence.
3. **Larger-workload test.** Generate **100 synthetic clinician records, with 25 sessions each**, and exercise filtering, view navigation, and five consecutive sensitivity changes. On a documented test machine and browser, run each scripted interaction ten times. Set a provisional project target of **300 ms or less** for the visible classification update after input, and investigate repeated failures. Google Core Web Vitals (LCP at most 2.5 s, INP at most 200 ms, CLS at most 0.1) provide additional web-interface guidance [10], but a few local runs must not be reported as population-level Web Vitals results.
4. **Team-fit test.** Each developer assigned frontend work should independently implement and merge one small React component using the shared conventions. Record focused setup, coding, and debugging hours. The provisional goal is **six hours or less per developer**; waiting for a reviewer is recorded separately. If more than one-third of participating developers exceed the goal, or recurring state/merge problems block integration, React requires reconsideration. The team may adjust the threshold before testing, but not after seeing results merely to declare success.

The team should review failures instead of automatically switching for a single defect. If a material failure cannot be corrected during the next iteration, build the **same small component and risk-update interaction in Vue** using identical fixtures, record time and defects, and compare the results. A Svelte spike is a secondary option if both approaches prove unsuitable. A native-mobile requirement would reopen the platform decision separately. The acceptance evidence, not an assumed framework ranking, should determine whether React is retained.

## Constraints

**Licensing.** React and Vue are MIT licensed [8][9]. The team must also inspect the licenses of routing, charting, calendar, and other dependencies before adopting them. Preserving the required notices is a condition of the recommendation, not an automatic result of choosing React.

**Data use and confidentiality.** Synthetic session and survey data are required for this evaluation. The draft states that real client data cannot be used without authorization and safeguards and that confidential partner information must not be supplied to external AI tools without permission [P1]. As a result, all verification fixtures, screenshots, and examples must be fabricated. Frontend framework convenience cannot override those boundaries.

**Intellectual property.** The OSU Capstone Handbook discusses how upstream licenses and any applicable project agreements affect ownership and use [12]. The team should confirm the relevant partner agreement before sharing code externally. A frontend framework does not itself settle ownership of the team's original code; the practical checks are dependency licenses and any project-specific IP restrictions.

## Delegation and Validation

In lieu of Project Partner discretion, ChatGPT was used to sharpen, review and revise the argument in response to peer and instructor feedback. The framework options, current project situation, and review comments came from project materials and the author, not from AI-generated benchmarks. This revision also uses official framework documentation as evidence [1]–[12]. AI was not asked to approve the architecture or invent results from the repository.

The most important validation point is where a wrong result would be costly: workload classification logic, supervisor access, or a framework migration after integration. Source claims should be checked against the linked documentation; the author should review the actual component and API code rather than trusting a description; and the team should run and preserve the proposed tests before accepting the choice. The reported local prototype is not evidence that these checks have passed [P2]. As of this revision, no measured team-fit, larger-workload, or comparative Vue result is claimed.

The final decision belongs to the development team. If AI-generated wording does not match what the team has built, the RFC and its references should be corrected before submission or approval. Keeping that human review boundary is especially important for sensitive data handling and for deciding when an expensive migration is justified.

## Decision

**Status: Proposed.** Adopt React with Vite as the working frontend direction, subject to the verification gates above. The team has begun React prototype work, but that implementation alone does not establish formal acceptance [P2]. After reviewing the results, the team should update the status, decision date, participating deciders, and any conditions or reason for rejection. Until then, Vue remains the first alternative, Svelte an additional credible alternative, and deferral a limited option only if requirements materially change.

## References

All online sources below were accessed **November 22, 2026, approximately 10:30–10:35 p.m. PST.** Project materials are listed separately because they are not public webpages.

- [1] React. *State: A Component's Memory.* https://react.dev/learn/state-a-components-memory
- [2] Vue.js. *Reactivity Fundamentals.* https://vuejs.org/guide/essentials/reactivity-fundamentals.html
- [3] Vue.js. *Single-File Components.* https://vuejs.org/guide/scaling-up/sfc
- [4] Svelte. *Overview.* https://svelte.dev/docs/svelte/overview
- [5] Vite. *Getting Started.* https://vite.dev/guide/
- [6] React. *Common Components (dangerouslySetInnerHTML security guidance).* https://react.dev/reference/react-dom/components/common
- [7] Vue.js. *Security.* https://vuejs.org/guide/best-practices/security.html
- [8] React. *LICENSE (MIT).* https://github.com/react/react/blob/main/LICENSE
- [9] Vue.js. *LICENSE (MIT).* https://github.com/vuejs/core/blob/main/packages/vue/LICENSE
- [10] Google / web.dev. *Web Vitals.* https://web.dev/articles/vitals
- [11] React Native. *Core Components and Native Components.* https://reactnative.dev/docs/intro-react-native-components
- [12] OSU CS Capstone Handbook. *IP, NDA, and Licensing.* https://capstone.alexulbrich.com/introduction/ip-nda-and-licensing/
- [P1] Gonzales, Quinton. *RFC: Frontend Framework Selection for TherapistFlow*, original draft, October 25, 2026 (course submission).
- [P2] TherapistFlow team. *Sprint Notes 3*, frontend contribution entry, November 2026 (team-reported prototype progress; integration not yet complete).
