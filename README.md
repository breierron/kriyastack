# Kriya Stack

**Intentional action, measured over time.**

Kriya Stack is a personal betterment platform and an experiment in agentic software engineering. It began with one practical problem: planning workouts, recording what actually happened, and learning from the difference. The longer-term idea is broader. The same foundation could eventually support other intentional areas of life such as nutrition, habits, goals, and meaningful time with family.

The name *Kriya* reflects the idea of intentional action. *Stack* reflects both the technology behind the application and the expectation that its capabilities can grow in layers over time.

## Why this project exists

Kriya Stack has two goals.

### 1. Build something personally useful

The first useful domain is fitness. The application should eventually be able to distinguish between **planned** and **completed** activity and support workout types such as:

- outdoor/GPS runs;
- treadmill runs;
- yoga;
- gym/strength workouts;
- home strength workouts.

Early activity ingestion can be deliberately simple, including manually exported Strava activity data. Automated integrations can be considered later when they provide enough value to justify the complexity.

This is not intended to become an enormous commercial fitness platform. The goal is a useful, extensible personal system that can grow only when a new capability earns its place.

### 2. Learn and demonstrate agentic engineering

The development process is part of the product experiment.

Rather than using AI only for autocomplete or one-off code generation, Kriya Stack is intended to explore what it looks like for a human engineering manager to direct specialized coding agents through requirements, architecture, implementation, review, pull requests, and incremental delivery.

The repository and its history should therefore be understandable to another engineer. Requirements, design decisions, agent responsibilities, pull requests, and implementation tradeoffs should be visible rather than hidden inside chat sessions.

## Product philosophy: skateboard to car

Kriya Stack should grow incrementally.

Do not build the imagined final platform first. Build the smallest useful version, learn from it, and add capability in stages: **skateboard -> scooter -> bicycle -> car**.

That means avoiding infrastructure, frameworks, services, integrations, and abstractions merely because a future version might need them.

A likely progression is:

1. Establish the repository, project standards, documentation, and agent workflow.
2. Represent planned activities and completed activities with a simple, understandable model.
3. Ingest real activity data, initially through simple/manual mechanisms where appropriate.
4. Add useful analysis around plans, completion, and goals.
5. Add service and user-interface layers as the product needs them.
6. Automate integrations and cloud processes when there is a demonstrated reason to do so.
7. Explore additional betterment domains without coupling the core design exclusively to fitness.

This sequence is directional, not a frozen architecture. Major technical decisions should be documented when they are actually needed.

## Engineering principles

Kriya Stack should be developed with a few consistent principles:

- **Keep it understandable.** Prefer straightforward architecture and plain language.
- **Keep costs low.** This is a personal/learning project, not a system designed for hypothetical Internet scale.
- **Deliver vertically and incrementally.** A small working capability is more valuable than a large unfinished architecture.
- **Separate intent from evidence.** Planned activity and observed/completed activity are different concepts.
- **Preserve the history of decisions.** Architecture and important tradeoffs should be visible in documentation and pull requests.
- **Automate only when useful.** A manual import that works today can be better than an API integration built before it is needed.
- **Protect secrets.** Credentials, API keys, tokens, and private keys never belong in the repository.
- **Human approval matters.** Agents may propose and implement changes, but a human remains responsible for accepting them.

## Agentic development model

Kriya Stack uses a Hindu-inspired naming theme for development-agent roles. These names are project metaphors, not claims about religious doctrine.

### Karma - Developer

Karma turns approved work into implementation.

Karma should:

- read the task and project documentation before coding;
- inspect the existing implementation rather than assuming a blank slate;
- make focused, reviewable changes;
- follow established architectural decisions;
- run appropriate tests and checks;
- document assumptions and limitations;
- produce work for review through a pull request when the environment supports it;
- never approve or merge its own work.

The repository-level definition lives at:

`/.github/agents/karma.agent.md`

### Dharma - Architect and Code Reviewer

Dharma represents architectural stewardship and technical review.

Dharma's intended responsibilities include:

- helping translate product intent into coherent technical direction;
- challenging unnecessary complexity;
- documenting significant architectural decisions;
- reviewing implementation against the agreed design;
- reviewing Karma's work with attention to maintainability, security, testing, and scope;
- identifying decisions that should return to the human owner rather than being silently made by an agent.

A dedicated Dharma agent definition can be introduced as the workflow matures.

### Ron - Human Owner

Ron is the product owner, engineering manager, and final decision maker for the project.

The agents are collaborators, not autonomous owners of Kriya Stack. Ron determines priorities, resolves product and architecture disagreements, reviews important tradeoffs, and retains final approval and merge authority.

## Development workflow

The intended development loop is:

1. **Define** - Ron establishes the problem, outcome, and priorities.
2. **Design** - architectural questions are resolved and documented, with Dharma acting as the architecture/review role when applicable.
3. **Assign** - a bounded piece of implementation work is given to Karma.
4. **Implement** - Karma reads the repository guidance, creates the change, and validates it.
5. **Review** - the resulting change is reviewed rather than automatically accepted.
6. **Revise** - Karma addresses valid review feedback and reruns appropriate checks.
7. **Approve and merge** - Ron retains final human authority.
8. **Learn** - the next increment is chosen based on what the working system teaches us.

The first agent-driven pull request should be intentionally small. The purpose is not simply to change files. It is to prove that the development loop itself works.

## Technology direction

Google Cloud Platform (GCP) is the preferred cloud environment for the project, with development and production concerns kept separate when that separation becomes useful.

Data-oriented technologies discussed for the project include object storage, Parquet, Apache Iceberg, and data-processing approaches such as Spark. These should be treated as **architectural candidates**, not mandatory dependencies simply because they were discussed early in the project.

The application may eventually include a service layer, a browser-based UI, scheduled/background processing for activity ingestion, and a cloud-hosted coaching experience. Each should be introduced only when the preceding version of the product gives us a concrete reason to add it.

Cloud deployment should follow the same incremental philosophy: automate deployment of reviewed/default-branch code when doing so provides useful repeatability without adding disproportionate cost or complexity.

## Current phase

The project is currently focused on **foundation and development workflow** rather than feature volume.

Immediate priorities are:

- establish the repository structure and documentation;
- establish repository instructions for AI-assisted development;
- install Karma as the implementation agent;
- define the first bounded development assignment;
- have Karma create the first implementation pull request;
- review that pull request as a real engineering artifact before expanding scope.

## What Kriya Stack is not yet

The project is intentionally early. Documentation may describe future directions, but that does not mean those capabilities have been implemented.

In particular, the presence of an idea in this README should not be interpreted as permission for an implementation agent to build it without an approved task.

## License and ownership

Kriya Stack is a personal project. Repository licensing and intellectual-property terms should be established explicitly before assuming that repository contents may be copied, redistributed, or reused.

Until a license is deliberately selected and added, do not infer an open-source license from the visibility of the repository.

---

Kriya Stack is as much about **how the software is built** as what the software ultimately does: intentional actions, small increments, visible decisions, and continuous improvement.
