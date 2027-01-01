---
name: add-ci-check
description: Add a job to GitHub Actions or GitLab CI that scans dependencies and fails the build at a chosen severity. Use when the user wants a CI check for vulnerable packages, npm audit in CI, pull requests that fail on high or critical vulnerabilities, or a dependency gate. Not for other CI jobs or for fixing a failing build. Needs no PatchTrail account or API key.
---

# Add a CI check

Adds one job that scans the repository's lockfiles and fails at the severity the user picks. It needs no account and no key. Do not ask for one and do not add a secret.

## 1. Look before writing

- Find the CI system: `.github/workflows/` or `.gitlab-ci.yml`. If there are both or neither, ask which one to use.
- Search the CI files for `patchtrail`. If a check is already there, change it and do not add a second one.
- Make sure a lockfile is committed. Without one the job fails with "No package sources found".
- Note the default branch, and how the existing jobs pin versions. Follow that style.

## 2. Agree on the severity

Ask which findings should fail the build: `critical`, `high`, `medium` or `low`. Each one includes everything above it. Suggest `high` if the user has no preference.

A severity gate only sees findings that have a score. Advisories without one pass at every level, and that includes packages known to be malicious (`MAL-` IDs). Tell the user. On GitLab they can choose `--fail-on findings` instead, which fails on any finding. The GitHub Action does not support that value.

If the CLI is installed, run the same check now so the user knows whether the first build will be red:

```sh
patchtrail scan --recursive . --download-databases --fail-on high
```

If it fails on existing findings, offer two ways forward: fix them first with `scan-project`, or start at `critical` and tighten later.

## 3. GitHub Actions

Create `.github/workflows/dependency-check.yml`, with the repository's default branch in place of `main`:

```yaml
name: Dependency check
on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  dependencies:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: patchtrail-io/action@v0
        with:
          mode: scan
          fail-on: high
```

- Keep `mode: scan`. `fail-on` has no effect in the other modes, and those need an API key.
- Set `fail-on` to `critical`, `high`, `medium` or `low`. The default, `never`, only reports.
- For one folder of a monorepo, add `working-directory: apps/web`.
- If the repository pins actions to commits, look up the commit of the current release and keep the tag in a comment:

  ```sh
  git ls-remote --tags https://github.com/patchtrail-io/action
  ```

## 4. GitLab CI

Add this job to `.gitlab-ci.yml`. If the file defines `stages`, put the job in an existing one, such as `test`:

```yaml
dependency-check:
  image:
    name: ghcr.io/patchtrail-io/cli:v0.1.22
    entrypoint: [""]
  variables:
    HOME: /tmp
  script:
    - patchtrail scan --recursive . --download-databases --fail-on high
```

Give the job the same triggers as the jobs already there:

- The file has no merge request pipelines: leave `rules` out, or copy the rules the other jobs use. A merge request rule here would start a second pipeline, and the merge request would no longer wait for the old jobs.
- The file already runs merge request pipelines, through `workflow:rules` or the `rules` of other jobs: add

  ```yaml
    rules:
      - if: $CI_PIPELINE_SOURCE == "merge_request_event"
      - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
  ```

The image includes the scanner. It runs as a user without a home folder, so `HOME` points at a writable one. Check the [CLI releases](https://github.com/patchtrail-io/patchtrail-cli/releases) for a newer version. The runner needs access to `ghcr.io` and to the public advisory databases.

## 5. Show it, then write it

Show the user the whole file or the exact change and wait for a yes. After writing it, check that the YAML parses. Do not commit or push unless asked.

Then tell the user:

- The job fails the build. Blocking a merge takes a repository setting that only they can change. On GitHub, make the job a required status check. On GitLab, turn on **Settings > Merge requests > Pipelines must succeed**.
- With a severity gate, findings without a score do not fail the build, known malicious packages included. They are still in the job log.
- The result is in the job log. The check does not comment on pull requests.
- A new advisory can turn an unchanged branch red. That is expected.
