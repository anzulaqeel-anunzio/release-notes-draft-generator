# Release Notes Draft Generator

Automate your release process! This GitHub Action drafts release notes based on merged Pull Requests since the last release, categorized by label (e.g., Feature, Bug, Maintenance).

## Features

-   **Automated Drafts**: Creates a new release draft with change log.
-   **Categorization**: Groups PRs by labels (`enhancement`, `bug`, etc.).
-   **Contributor Mentions**: Gives credit to authors.

## Usage

Create a workflow file (e.g., `.github/workflows/draft-release.yml`):

```yaml
name: Draft Release
on:
  push:
    tags:
      - 'v*'

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
        with:
          fetch-depth: 0
      - name: Release Notes Generator
        uses: ./
        with:
          token: ${{ secrets.GITHUB_TOKEN }}
          version: ${{ github.ref_name }}
```

## Inputs

| Input | Description | Default |
| :--- | :--- | :--- |
| `token` | GITHUB_TOKEN | `${{ github.token }}` |
| `version` | Version tag name | `${{ github.ref_name }}` |

## Contact

Developed for Anunzio International by Anzul Aqeel.
Contact +971545822608 or +971585515742.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


---
### 🔗 Part of the "Ultimate Utility Toolkit"
This tool is part of the **[Anunzio International Utility Toolkit](https://github.com/anzulaqeel-anunzio/ultimate-utility-toolkit)**.
Check out the full collection of **180+ developer tools, scripts, and templates** in the master repository.

Developed for Anunzio International by Anzul Aqeel.
