---
title: "What Happens After an Integration Refusal?"
subtitle: "Repeated Attempts and Fix Verification in a Single Forge Deployment"
description: "A retrospective single-case study of repeated integration attempts and what a disappeared diagnostic does — and does not — prove about a verified fix."
abstract: >-
  An automated check rejected a change. If the next attempt ends differently, how can one establish whether the cause of the refusal has been eliminated? This paper traces the path of changes in a single internal Forge deployment in which the project's rules were applied to the development governance system itself. The ledger for 2–17 November 2026 records 399 integration attempts. All 162 refusals belong to 72 branch names. After the first refusal, 34 branches were integrated on the very next attempt, and another 35 after repeated refusals. In two cases, abandonment of the branch was recorded. In one case, the further outcome is unknown. The check that verifies whether blocking rules have executable examples is examined in detail. The 20 refusals carrying its code were followed by 9 integrations, 8 refusals without this code, and 3 refusals repeating it. If the absence of a repeated refusal with this code is taken as a sign of acceptance, 8 attempts would be wrongly counted as successful. The paper proposes a way to link the attempt, the applicable rule, the verified version, and the admission decision. The collected data make it possible to describe sequences of events, but they do not allow the contributions of the AI agent, the operator, and the system itself to the outcome to be separated.
order: 1
publicationDate: 2026-12-20
version: "0.9"
status: preprint
authors:
  - name: "Andrii Syrokomskyi"
    orcid: "https://orcid.org/0009-0007-1848-7717"
    affiliation: "Independent Researcher; founder of Warpgogol"
doi: "10.5281/zenodo.25458043"
conceptDoi: "10.5281/zenodo.25458042"
zenodoUrl: "https://zenodo.org/records/25458043"
pdfUrl: "https://zenodo.org/api/records/25458043/files/Forge_first_research_v0.9.pdf/content"
dataUrl: "https://zenodo.org/api/records/25458043/files/data.zip/content"
license: "CC-BY-4.0"
licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
keywords:
  - software engineering
  - AI agents
  - change integration
  - repeated attempts
  - repository rules
  - verifiability of fixes
  - Forge
softwareScope: "Historical internal Forge deployment observed 2–17 November 2026; public interface checks target @warpgogol/forge 9.6.3, not the later 10.x, 11.x, or 12.x lines."
studiedSoftware:
  name: "Forge"
  version: "9.6.3"
  url: "https://www.npmjs.com/package/@warpgogol/forge/v/9.6.3"
bibtex: |-
  @misc{syrokomskyi2026integrationrefusals,
    author = {Syrokomskyi, Andrii},
    title = {What Happens After an Integration Refusal? Repeated Attempts and Fix Verification in a Single Forge Deployment},
    year = {2026},
    howpublished = {Zenodo preprint},
    doi = {10.5281/zenodo.25458043},
    url = {https://doi.org/10.5281/zenodo.25458043},
    note = {Version 0.9}
  }
---

## Abstract

An automated check rejected a change. If the next attempt ends differently, how can one establish whether the cause of the refusal has been eliminated? This paper traces the path of changes in a single internal Forge deployment in which the project's rules were applied to the development governance system itself. The ledger for 2–17 November 2026 records 399 integration attempts. All 162 refusals belong to 72 branch names. After the first refusal, 34 branches were integrated on the very next attempt, and another 35 after repeated refusals. In two cases, abandonment of the branch was recorded. In one case, the further outcome is unknown. The check that verifies whether blocking rules have executable examples is examined in detail. The 20 refusals carrying its code were followed by 9 integrations, 8 refusals without this code, and 3 refusals repeating it. If the absence of a repeated refusal with this code is taken as a sign of acceptance, 8 attempts would be wrongly counted as successful. The paper proposes a way to link the attempt, the applicable rule, the verified version, and the admission decision. The collected data make it possible to describe sequences of events, but they do not allow the contributions of the AI agent, the operator, and the system itself to the outcome to be separated.

**Keywords:** software engineering, AI agents, change integration, repeated attempts, repository rules, verifiability of fixes.

## 1. Why Forge Appeared

Forge is a system that stores engineering decisions next to the code and checks the conditions for accepting changes. It was created for projects in which different AI agents and people may carry out a single task in turn. If a requirement stays in the conversation with the first executor, the next one sees the changed files but may not know why that particular solution was chosen or how to verify the result. For this reason, Forge came to record rules and completion criteria in the repository. Some of these rules can be checked automatically. The goal was that the next participant could accept the work regardless of the choice of agent, model, or development environment.

A practical consequence of this approach emerged during the development of Forge itself. The project introduced a rule for authors of blocking checks: if a new rule can stop an integration, it must have an example on which its operation can be tested. Soon this control rejected changes in the governance system itself. For some of the declared rules, the existing interface offered no suitable examples.

Is it enough to know that the branch was integrated later? Perhaps the developer added an example. Perhaps they removed the rule from the active list. Finally, on the next run the check might not have applied to the changed files. In all three cases, the integration record may look the same. The conclusions about the state of the project would differ.

**The aim of the study** is to establish what part of the path from a refusal to a verified fix can be reconstructed from surviving materials. The paper poses three questions.

1. **RQ1.** What happens to a branch after its first recorded refusal, and how much do repeated attempts change the picture?
2. **RQ2.** What does the disappearance of a specific diagnostic code on the next attempt mean? Can one establish which check allowed the integration?
3. **RQ3.** What information is needed to link a known problem, an available solution, and confirmation of the fix when work is handed to another executor?

The paper combines three levels of analysis: a single attempt, the history of a branch, and the fate of a specific requirement. For each transition, it shows what information is lost when the result is reduced to a single status.

## 2. The System and Prior Research

### 2.1. Where the Study Took Place

The public package [@warpgogol/forge](https://www.npmjs.com/package/@warpgogol/forge/v/9.6.3) provided a command-line interface and tools for describing a project. During the study period, rules and commands were tied to a project through `forge.yaml`, instructions for the executor were stored in `AGENTS.md`, and proposals and accepted architectural decisions had separate records. Version 9.6.3 is recorded in the [public-interface checks](#artifact).

The study of refusals concerns a broader system. In the internal repository, work was done in separate Git worktrees. When a change was to be moved to the main branch, the system checked the state of the worktree and the applicable rules. The ledger received a local integration event (`integrate`) or a refusal event (`integrate-refusal`). Publication to the remote repository was accounted for separately. Integration by itself does not mean a product release.

The internal environment also had a registry of engineering friction and a rule-catalog check. Conclusions about these mechanisms refer to the historical deployment. They must not be ascribed to every installation of the npm package or carried over to later Forge architecture.

### 2.2. What Observing the Next Attempt Adds

Studies of continuous integration have shown that the final build status can conceal the outcomes of individual jobs [1]. Durieux et al. studied restarted builds on unchanged code [2]. In the present case, the code, the base revision, the set of rules, and the conditions of their applicability could all change between attempts. Different outcomes of two attempts therefore do not permit a diagnosis of test flakiness.

SWE-CC examines compliance with repository rules during an agent's work and in the final change [3]. Gloaguen et al. investigate the influence of instruction files on how agents carry out tasks [4]. Forge adds a question about the rules themselves: what happens when the mechanism that evaluates changes becomes the subject of the next change?

The PROV-DM provenance model distinguishes entities, activities, and agents [5]. This distinction is useful here as well. A report can establish the fact that a check was run. To confirm a fix, the run must be linked to the requirement and to a specific state of the project. To attribute the fix to an agent, evidence of who performed the action is needed as well.

## 3. Materials and Method

The work is a retrospective descriptive single-case study [6]. The author took part in creating the system. The analysis included all available ledger attempts within the window. Two episodes for detailed reconstruction were chosen purposively. In one, the check affected the governance system itself. In the other, different propagation paths of an instruction were preserved. The sequence analysis and the sensitivity checks were performed after the data had been examined. The study was not preregistered.

**Table 1. Sources and limits of observation in 2026.** [Summary data](#artifact)

| Source                        | Observed dates, UTC             | Records | What can be established                                                                 |
| ----------------------------- | ------------------------------- | ------: | --------------------------------------------------------------------------------------- |
| Operations ledger             | 2–17 November                   |     741 | Branch opening, attempts, local integration, other operations                           |
| Check reports                 | 8–17 November for dated records |     268 | 194 specify the integration phase and start time. Another 74 have no time in the export |
| Command-run records           | 11–17 November                  |     438 | Presence of individual runs within a short window                                       |
| Engineering friction registry | 29 October – 17 November        |     300 | Record statuses and links to possible changes                                           |

The summary table contains 1,747 rows in total. A single action may leave traces in several sources. Log rotation limits the observation. Only the operations ledger was used to calculate the number of attempts.

**Grouping.** Events of two kinds, `integrate` and `integrate-refusal`, are ordered by ledger time within each exact branch name. The next attempt is understood as the nearest of these two events on the same branch. Intermediate events of opening and discontinuing work are also taken into account, but they are not counted as attempts. For branches with refusals, it was verified that each name has exactly one preceding opening. A branch name is not an identifier of a task, a person, or a model.

**Two ways of counting.** To assess the load on the process, all attempts are counted. To describe the further fate of the work, the first recorded refusal for each name is taken. If no integration follows it, an explicit `discard` event is recorded separately. In the absence of both events, the outcome remains unknown. Intervals are measured only between timestamps of the same ledger.

**Diagnostics.** Each refusal is assigned one priority category according to the order in which text patterns are recognized. Separately, the presence of the code `WT-GATE-08` anywhere in the message is checked. This makes it possible to account for simultaneous violations. For each mention, the next attempt is examined. The calculation was repeated for the first mention on each branch and after excluding the branch with the largest number of refusals.

**Limits of verification.** The source Git revisions and the operational logs are closed. The analysis used tables and command outputs obtained inside the project. Recomputation from these tables makes it possible to verify the arithmetic and the grouping. There was no independent external verification of the primary data. Details are given in the [analysis protocol](#artifact).

## 4. Results

### 4.1. What Follows the First Refusal

Among the 399 attempts, the ledger contains 237 integrations and 162 refusals. **40.6% is the share of refusals among attempts, repeated calls included.**

The attempts involve 238 distinct branch names. At least one refusal is recorded for 72 of them. This group accounts for 231 attempts. The remaining branches show 168 integrations with no preceding refusal in the available window. One of these names was used for three openings.

**Table 2. Observed outcomes after the first refusal.** [Distribution by number of attempts](#artifact)

| Path within the window                    | Branch names | Refusals | Integrations |
| ----------------------------------------- | -----------: | -------: | -----------: |
| Integration on the next attempt           |           34 |       34 |           34 |
| Integration after two or more refusals    |           35 |      125 |           35 |
| `discard` recorded after the refusal      |            2 |        2 |            0 |
| Further outcome unknown after the refusal |            1 |        1 |            0 |
| **Total**                                 |       **72** |  **162** |       **69** |

After the first refusal, 34 branches passed the next attempt, and 35 received another refusal. Counting only final integrations hides the near-even split between these two paths. Of the 162 refusals, 90 were repeats within the same branch.

The share of integrations on the next attempt depends on the question asked. If one first refusal is taken per branch, 69 branches have a next attempt, and it succeeds in 34 cases. If all refusals are taken, there is a next attempt in 159 cases, and it succeeds in 69. The second calculation gives more weight to long sequences. For a report on a team's work, it matters to state which of the two counting methods was chosen.

One branch has 18 refusals. After it is excluded, 34 branches with repeated refusals remain, accounting for 107 of 144 refusals. Repeated attempts thus substantially affect the count even beyond the single longest case.

**Time to an integration record.** For the 69 branches with a subsequent integration, the median interval from the first observed refusal was about 12 minutes 27 seconds. For 52 of the 69, the interval was under one hour. If only names with the project's accepted session prefix are retained, a subsequent integration is observed for 66 of the 69 branches with a refusal. The [intervals](#artifact) and the [sensitivity check](#artifact) are given separately.

These intervals include any waiting and accompanying work. The three branches with no observed integration are not included in the median calculation. The median therefore cannot be interpreted as the time an agent took to fix the problem.

### 4.2. Which Causes Are Stated in Refusal Messages

Most often, the classifier recognized a message about changes in the primary worktree that had not yet been committed. This result changes the order of practical diagnosis. Before analyzing the quality of the written code, one should check the state of the worktree and the availability of the integration operation.

**Table 3. Labels of refusal messages.** [All 19 categories](#artifact) and [labeling rules](#artifact)

| Priority label                               | Refusals |
| -------------------------------------------- | -------: |
| Uncommitted changes in the primary worktree  |       32 |
| Conflict when rebasing onto a new Git base   |       14 |
| Rule-catalog check `WT-GATE-08`              |       14 |
| Another check, `WT-GATE-05`                  |       13 |
| Another operation holds the integration lock |       12 |
| Other recognized labels                      |       55 |
| The classifier assigned no substantive label |       22 |
| **Total**                                    |  **162** |

The category characterizes the diagnostic text. If a message contains several errors, selecting the first recognized label may hide the second. This effect is especially noticeable in the next episode.

### 4.3. When a Check Controls Its Own Rules

The internal Forge environment ran a check called `probe-ratchet`. A new blocking rule required a suitable probe example, or fixture. Previously known exceptions were tracked in a separate list. When the catalog changed, both new rules without examples and obsolete entries in that list were checked.

In episode F-0288, the initial description gave the impression that integrations had stopped completely. Of the ten surviving reports, two directly indicate a failure of this check. In three it was skipped because of its scope, and in two it explicitly passed. In the remaining three, the individual outcome of the check is not established. In the same window, the ledger records a successful integration. This rules out the complete-stoppage account.

The first of the two reports records 38 violations. In the fix, seven declarations for which the interface in use had no suitable examples were removed from the catalog. Probe examples were added for other rules. The next refusal considered, with 35 violations, occurred on a branch with an old base. It shows that a fix on the main branch does not immediately change the conditions in a previously opened worktree. [Reconstruction of F-0288 and alternative explanations](#artifact)

In the wider ledger window, 15–17 November, the code `WT-GATE-08` appears in 20 refusals on 14 branches. In 14 messages it is printed first among the recognized errors; in six, other checks occupy the first positions. The number of branches and the number of first positions coincide here by chance. One mention preceded the record of the fix's integration, and 19 followed it. Only for the first of these 19 cases is there a basis for speaking of an old base. The denominator of all runs in which the rule was applicable is unknown.

### 4.4. The Disappearance of an Error and the Next Attempt

Of the 20 refusals with the code `WT-GATE-08`, nine were followed by an integration. Eight were followed by a new refusal without this code. In three cases the code reappeared.

![Three ways of counting the next attempt. For all 20 mentions the results are 9 integrations, 8 refusals without the code, and 3 with it. For the first mention on each branch and for the sample without the longest branch, the results are 8, 5, and 1.](/images/research/next-attempt.svg)

_Figure 1. The next attempt on the branch with the same name. The lower rows give identical numbers under different selection rules. [Source table](#artifact)._

When only the first mention on each branch is selected, 8 of 14 next attempts ended in integration. In five more cases there was a refusal without the code in question, and in one, a repeated refusal with this code. The branch with 18 refusals contains six mentions and two of the three immediate repeats of the code. After it is excluded, one such repeat remains. Observations within one branch are dependent.

**Practical conclusion.** If the absence of a new refusal with this code is counted as success, the result is 17 cases out of 20. If the criterion is integration on the next attempt, the result is 9 out of 20. The eight discrepancies are specific cases in which the first metric would have declared success too early for handing the change over. Neither metric establishes whether the original requirement was rechecked.

### 4.5. Can a Check Be Linked to the Admission Decision?

In 190 of the 399 ledger attempts, an explicit reference to a report is recorded, including 55 of the 162 refusals. A separate table preserves 194 integration-phase reports, 47 of which have a nonzero exit code. The number of references, the number of reports found, and the number of unambiguously established pairs are different quantities.

For the 14 branches with the code in question, 42 integration-phase reports were found. Each branch has exactly one report with a zero exit code. At first glance, it is easy to link it to the single recorded integration. However, for 13 of the 14 names, the start time of that report is later than the time of the `integrate` event. For one name the order is reversed. [Summary of times](#artifact)

Different explanations are possible. The ledger may have assigned the operation its start time. The report may have belonged to a different run. The two sources may have used different rules for recording time. Matching by branch name does not allow one to choose between these explanations. In particular, such an order of timestamps does not prove that the change was accepted before the check.

For verifiable acceptance, a common attempt identifier and a direct link to its report should be preserved. At the level of an individual rule, an explicit answer is needed: whether the check was applicable, whether it was run, and on which version it ended.

### 4.6. What Survives a Handover

**Recovery recipe.** In episode F-0289, a message about a request to the operator was matched with two Git revisions of the same session. The recovery instruction was present both in the base commit at opening and in the integrated commit. A separate registry record appeared on the main branch at the upper boundary of the presumed request window. The history of tool calls was not preserved. It is impossible to establish whether the agent tried to find the instruction and whether it applied it. [Reconstruction of F-0289](#artifact)

**Record linkage.** Of the 283 registry records in the fixed snapshot, 206 directly matched a session-metrics identifier. In 60, the same field held a branch name; in 11, an identifier with no match; in six, another value. These 77 records without a direct link cannot be regarded as 77 lost sessions. [Comparison of snapshots](#artifact)

**Fix status.** In a systematic sample of 24 records with the status `addressed` ("measures taken"), a path to a test or fixture was found among the changed files in four cases. In 13 cases a candidate fix was found, but no result of the test-path check was recorded. In two cases, a recurrence flag took priority in labeling. For five, the procedure did not establish a link to a fix.

In a supplementary sample of 15 chains, a link to a possible integrated change was found in 13 cases. In ten chains, paths of tests, validators, or probe examples were touched. Even an exact path match does not establish that a test was run on the fixed version and checked the relevant condition. [Selection method and audit results](#artifact)

## 5. How to Apply the Result in Another Project

Consider a change that is supposed to eliminate a configuration error. The first run rejects it because a check is missing. The second reaches a Git conflict. The third completes the integration. If the first code has disappeared, the developer still needs to know whether the check was added, whether the rule changed, or whether the checked file fell outside the rule's scope. This is an illustration of a procedure, with no claim about the course of any specific closed session.

**Table 4. What to preserve at the moment of decision**

| The next engineer's question             | What to record                                                                                     | What to do if there is a gap                           |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Is this a continuation of the same work? | Identifiers of the task, the attempt, and the previous attempt                                     | Leave the link unconfirmed                             |
| What was refused?                        | The original requirement, the rule version, the state of the code and of the base                  | Reconstruct the verifiable state                       |
| What changed after the refusal?          | A change to the code, the rule, the example, or the scope                                          | Treat a change in the requirement separately           |
| Was the rule actually checked again?     | For each rule, record the execution, the result, the reason for any skip, and a link to the report | Do not count a skip as a pass                          |
| Which state was accepted?                | Link the verified snapshot to the version actually integrated                                      | Repeat the check if there is a substantial discrepancy |

To adopt this approach, it is enough to start with a single blocking check. Take several already closed refusals. Hide the final label and give the next engineer the requirement, the verified snapshot, and the report. Ask them to establish what became of the original requirement. If the answer has to be guessed from the disappearance of an error, a specific gap in the record has been found. The [checklist, record schema, and completed example](#artifact) make it possible to conduct such a review without running an agent.

## 6. Limitations and Testable Assumptions

**A single object of study.** The author created Forge and took part in interpreting the data. Examining all available attempts reduces arbitrariness of selection at this level. The author does not rule out bias in the choice of the two detailed episodes, the observation window, and the labeling methods.

**Incomplete observations.** Log rotation may have hidden early attempts. Work may have continued on another branch or beyond the window. The decision to abandon a branch may have been justified. The checks and logging themselves may have influenced participants' behavior. The effect of data recording was not measured separately.

**Authorship of actions.** The available records do not allow the actions of a model, an automated tool, and a human to be reliably separated. Not all refusals or subsequent fixes can be attributed to agents. A successful integration may have been accompanied by a simplification of the task or a change to the rule.

**Transferability.** There is no control deployment and no independent replication. The paper does not assess the advantages of Forge over other ways of organizing development. Recomputation from the open tables does not certify the completeness of the closed ledger.

A follow-up study could compare two forms of handover. One contains the final status and the error message; the other additionally links the attempt to the verified version and the original requirement. Independent reviewers could judge, from one of the two forms, whether the violation has been eliminated. The reference standard is set separately from the full history. It is useful to count three outcomes: false acceptance, false rejection, and abstention. The last measure is needed so that excessive caution does not look like an improvement in accuracy.

## 7. Conclusion

For 69 of the 72 branch names with a refusal, an integration is recorded later. In 35 of these 69 cases, the ledger recorded multiple refusals. The number of refusals characterizes the integration process. To assess whether work was completed, the fate of the tasks themselves must be traced.

**What became of the requirement because of which a change was once rejected?** Eight times, a refusal with the code of the rule-catalog check was followed by a refusal without this code on the same branch. Even the later appearance of an integration record did not make it possible to confirm, from the ledger alone, that the original rule had been satisfied. For engineering discipline to persist when the agent changes, a project needs a verifiable link between the requirement, the change, and the admission decision.

## Availability of Materials and Disclosure of Interests

The paper is accompanied by the [aggregated data and their dictionary](#artifact), the [reproduction procedure](#artifact), the [source map](#artifact), and the [analysis of measurement errors](#artifact). The source repositories, ledgers, and personal and client information are closed. The package makes it possible to repeat the calculations from the published aggregates. Re-extraction of events requires access to closed sources.

The author is the creator and developer of Forge. Software agents with access to the project were used in preparing the exports. ChatGPT 6.3 Astra Extra High was used for analyzing tables, checking calculations, selecting literature, and preparing code and text.

## References

1. Gallaba, K., Macho, C., Pinzger, M., McIntosh, S. (2018). [Noise and Heterogeneity in Historical Build Data: An Empirical Study of Travis CI](https://rebels.cs.uwaterloo.ca/confpaper/2018/09/02/noise-and-heterogeneity-in-historical-build-data.html). ASE, 87–97.
2. Durieux, T., Le Goues, C., Hilton, M., Abreu, R. (2020). [Empirical Study of Restarted and Flaky Builds on Travis CI](https://arxiv.org/abs/2003.11772). arXiv:2003.11772, version 2, 2021.
3. Truong, H. D., Goh, R., Le-Cong, T., Huo, Y. (2026). [Correct Code, Broken Contributions? SWE-CC: Benchmarking Repository Policy Compliance for Coding Agents](https://arxiv.org/abs/2610.06193). Preprint, arXiv:2610.06193.
4. Gloaguen, T., Mündler-Sasahara, N., Müller, M. N., Raychev, V., Vechev, M. (2026). [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?](https://arxiv.org/abs/2602.11988). Preprint, arXiv:2602.11988.
5. Moreau, L., Missier, P. (Eds.). (2013). [PROV-DM: The PROV Data Model](https://www.w3.org/TR/prov-dm/). W3C Recommendation, 30 April.
6. Runeson, P., Höst, M. (2009). [Guidelines for conducting and reporting case study research in software engineering](https://doi.org/10.1007/s10664-008-9102-8). Empirical Software Engineering, 14, 131–164.
