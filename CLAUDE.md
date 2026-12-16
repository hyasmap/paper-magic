# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository state

This is not a code project yet. It has no source code, build system, tests, README, git history or lint config. It holds sample data for expense/receipt processing experiments (the directory name is `paper-magic`). There are no build, lint or test commands. If code is added, update this file with the real commands.

## Data layout (`src/`)

- `src/csv/YYYY-MM-expense.csv` has 12 monthly files for 2024 (`2024-01` to `2024-12`), each with about 45 rows.
  - Header: `date,description,category,amount_jpy`.
  - The files start with a UTF-8 BOM, so use `utf-8-sig` when parsing or the first column name will be corrupted.
  - Descriptions and categories are in Japanese, for example `通信/公共料金`, `SaaS/ソフトウェア`, `クラウド/インフラ`, `交通/レジャー`. Merchant names look fictional (e.g. `NEXUS AI Pro`, `SKYCOMPUTE CLOUD`).
  - Amounts are integer JPY.
- `src/receipts/receipt_NN_<type>.jpg` has 10 receipt images (cafe, conveni, taxi, book, hotel, denki, drug, izakaya, gas, super). They are likely inputs for OCR or vision extraction, and a natural thing to reconcile against the CSV expense data.

Treat these files as sample inputs. Don't modify them in place; write derived output elsewhere.
