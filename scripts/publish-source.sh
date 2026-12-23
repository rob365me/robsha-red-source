#!/usr/bin/env bash
# Publishes the source of the live site to a separate public repository.
# The AGPL requires offering visitors the source of this modified version.
#
# Usage: scripts/publish-source.sh <public-repo-url> [git-ref]
# Only file contents are published, never this repository's history or commit messages.
set -euo pipefail

target=${1:?public repository URL is required}
ref=${2:-HEAD}
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

mkdir "$work/new"
git -c core.autocrlf=false archive "$ref" | tar -x -C "$work/new"

# Workflows would run in the public repository, so leave them out.
rm -rf "$work/new/.github/workflows"

# Private documents and agent instructions.
rm -rf "$work/new/rob-s-docs" "$work/new/CLAUDE.local.md"

# Also leave out any other Markdown file that upstream Sink does not have.
upstream=${UPSTREAM_URL:-https://github.com/miantiao-me/Sink.git}
git clone --quiet --bare --depth 1 --filter=blob:none "$upstream" "$work/upstream.git"
git -C "$work/upstream.git" ls-tree -r -z --name-only HEAD | tr '\0' '\n' > "$work/upstream-files"
if ! grep -qxF 'README.md' "$work/upstream-files"; then
  echo 'Not published. Could not read the file list of upstream Sink.' >&2
  exit 1
fi
(cd "$work/new" && find . \( -iname '*.md' -o -iname '*.markdown' \) -print) | while IFS= read -r file; do
  file=${file#./}
  if ! grep -qxF -- "$file" "$work/upstream-files"; then
    echo "Left out private note: $file"
    rm -- "$work/new/$file"
  fi
done

# Stop if a file that should stay private has been committed.
private=$(cd "$work/new" && find . \( -name '.env' -o -name '.env.*' -o -name '.dev.vars*' \
  -o -name '*.pem' -o -name '*.key' -o -name 'wrangler.deploy.jsonc' \) ! -name '.env.example' -print)
if [ -n "$private" ]; then
  printf 'Not published. These files must stay private:\n%s\n' "$private" >&2
  exit 1
fi

# Stop on common credential formats. Print file names only, never the values.
patterns='-----BEGIN [A-Z ]*PRIVATE KEY|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[0-9A-Z]{16}|xox[abpr]-[A-Za-z0-9-]{10,}|sk-[A-Za-z0-9_-]{32,}'
if (cd "$work/new" && grep -rIlE -e "$patterns" . >&2); then
  echo 'Not published. The files above may contain a credential.' >&2
  exit 1
fi

notice="> [!NOTE]
> This is the source code of [robsha.red](https://robsha.red), a modified version (2026) of [Sink](https://github.com/miantiao-me/sink), licensed under the [AGPL-3.0](LICENSE). It is published automatically, so changes made here are overwritten."
printf '%s\n\n%s\n' "$notice" "$(cat "$work/new/README.md")" > "$work/new/README.md.tmp"
mv "$work/new/README.md.tmp" "$work/new/README.md"

git clone --quiet "$target" "$work/public"
mv "$work/public/.git" "$work/new/.git"
cd "$work/new"
git config core.autocrlf false
git add --all --force
if git diff --cached --quiet; then
  echo 'The public copy is already up to date.'
  exit 0
fi
git -c user.name='robsha.red publisher' -c user.email='noreply@github.com' \
  commit --quiet -m "Publish source $(date -u +%Y-%m-%d)"
git push --quiet origin HEAD:refs/heads/main
echo 'Published.'
