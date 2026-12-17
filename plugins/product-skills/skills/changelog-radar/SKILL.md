---
name: changelog-radar
description: Prepare the changelog radar, the Slack table of what shipped in the last 7 days with its flag, roadmap, changelog, FAQ and help center status. Use when asked for the changelog radar, or for what shipped that still needs communication.
---

# Changelog radar

The radar starts from the code and the feature flags. The changelog digests (`changelog-digest`, `changelog-digest-monthly`) start from the changelog entries already written.

The full instructions and the scripts live in the `dashdoc` repository, so there is one version to maintain. This skill only finds them.

1. Find the local checkout of `dashdoc/dashdoc`. If there is none, say that the radar needs one, and stop.
2. Run `git fetch origin dev` there.
3. Read `.agents/skills/changelog-radar/SKILL.md` from an up-to-date `dev`. If the checkout is on another branch, use a worktree of `origin/dev`: do not switch the person's branch.
4. Follow that file from start to finish, and run its commands from the root of that checkout.

It needs `gcloud` access to the `dashdoc-dev` project, for ConfigCat and the Dashbot token, and the Notion and Slack connectors. If one is missing, name it and stop: never guess a status.

Send each edition to the requester's DM first. Post in `#changelog-radar` only after a person approved it.
