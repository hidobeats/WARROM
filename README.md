# WARROOM 2 · Decision Studio

A domain-aware protocol for AI assistants with an optional offline session builder. MIT. No runtime packages, telemetry or API keys.

## Getting started

Open the repository in your IDE and ask your assistant to read AGENTS.md. Try these briefs:

- “Review this synopsis. Keep the ending. Identify where viewers lose track of the protagonist’s motivation.”
- “Develop an AI influencer exploring urban sound. I have four hours per week. Start with a pilot.”
- “Find a simple demand test for my product. Stop before implementation.”

You can also run the following command from the repository root using Node.js 20+:

    node studio/bundle.mjs

Open WARROOM.html in a browser. Select a mode and domain and enter your brief and constraints. Choose **Build prompt**, send the prompt to your assistant, paste its JSON response into the form and choose **Validate and build report**. Download the Markdown report. The form does not call models or independently verify claims. Save the brief and report before closing the tab. Review private material before sharing the prompt.

## Modes and language

Discover explores alternatives. Evolve combines the best mechanisms. Challenge reviews existing work. Launch prepares a handoff or an experiment for a blocking assumption. Expanded exploration applies only to Discover and Evolve.

The six boards cover film and story, AI creators, products, music and visuals, systems and custom domains. Automatic selection uses the first 900 characters. Choose a lead domain manually for mixed briefs. Extend studio/core.mjs with a matching expression, team, method, research, output and criteria. Use equal weights or specify weights totaling 100.

The interface and new project deliverables default to English. The assistant can discuss work in Russian. Preserve source quotes and approved canon in their original language. Explicit requests for another output language take priority.

## Data and updates

Keep private material in projects/ or outside Git. See research.md for monthly reviews. Import JSON summaries under **Knowledge base**. Only records matching the selected domain enter the prompt. Older records are flagged for review. Saved briefs include your profile and imported summaries. Keep those files private.

Film sessions can export DIRECTOR_HANDOFF.json for manual transfer. The package includes source, locked decisions, proposed changes, open risks and nextTest. Compare it with the current Film Bible before applying any change. A pending packet never authorizes a canon edit.

## CLI and tests

    node studio/warroom.mjs studio/example.json
    node studio/warroom.mjs brief.json result.json
    cd studio && node --test test.mjs

The first command prints a portable prompt with a response schema. The second renders the report for the corresponding saved brief and model answer. Check that you use the same revision. Only review outputs you trust. See warroom_protocol.md for the assistant workflow. The seven original business personas, archived trial and accepted v1 artifacts remain available. The trial is historical, not a benchmark of verified outcomes.
