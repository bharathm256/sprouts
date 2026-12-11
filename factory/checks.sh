#!/usr/bin/env bash
# The repo's checks. Exit 0 only when the branch is fit to review.
#
# The gate runs this script from the main checkout with the job's worktree as
# the working directory, so the path below is the worktree's own tests.
# macOS only: run-tests.sh uses the system's JavaScript engine (osascript).
set -euo pipefail

bash ./tests/run-tests.sh
