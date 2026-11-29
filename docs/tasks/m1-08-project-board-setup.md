# M1-08 — GitHub Projects Board Setup

- Issue: [#9](https://github.com/dhruvkpujara/Knowledge-Quest/issues/9)
- Goal: create a visible kanban and roadmap view that links every work item to an Issue and implementation document.

## Recommended project fields
- Status: Backlog, Ready, In Progress, In Review, Staging QA, Done, Blocked.
- Priority: P0, P1, P2, P3.
- Phase: Milestone 1, Core Hub, Mathematics, Science, Reasoning, Coding, Progression, Economy, Customization, Release.
- Area: Core, Player, World, Portal, Learning, Economy, UI, QA, Deployment.
- Estimate: XS, S, M, L, XL.

## Recommended views
1. Board: group by Status; filter out Done when doing daily work.
2. Table: group by Phase, sort by Priority.
3. Roadmap: group by Phase and show target dates only when dates are agreed.

## Setup steps
1. Open the repository Projects tab.
2. Create a new Project named Knowledge Quest Development.
3. Add the fields listed above.
4. Create the Board, Table, and Roadmap views.
5. Add Issues #1 through #7 and this Issue #9.
6. Set the initial statuses based on docs/IMPLEMENTATION_ROADMAP.md.
7. Make the project visible to the collaborators who need it.
8. Add the Project URL to README.md and docs/IMPLEMENTATION_ROADMAP.md once created.

## Task traceability rule
Every project card must be a GitHub Issue. Every implementation Issue must link to one detail document under docs/tasks/. The roadmap table must link both. Do not create untracked cards with no acceptance criteria.

## Limitation
The available GitHub integration can manage repository files and Issues but does not expose a Projects V2 create/update operation. A repository owner must create the board in GitHub's Projects UI.
