# Contributing

Thank you for helping make this site more accurate.

## Good first contributions

- **A correction**: a wrong claim, an outdated tool version, a broken example. Open an issue or a pull request and include a source.
- **A news suggestion**: open an issue with the link and one sentence on why it matters to QA.
- **A tool for the radar**: open an issue with the tool, the ring you'd put it in and why.

## Pull requests

1. Fork the repository and create a branch.
2. Make the change. New guides and test types start as `status: draft`.
3. Run `npm run check`. It must pass.
4. Open the pull request and say what changed and why.

The owner reviews every change before it is merged. Content is published only after that review.

## Style

- Plain, specific English. Short sentences, concrete examples.
- Code examples in TypeScript where possible, and runnable: either in a lab or in `snippets/`, where they are type-checked.
- Name the requirement in test names, so a failing test says which rule broke.

By contributing you agree that code is licensed MIT and written content CC BY 4.0, as described in the [README](README.md#license).
