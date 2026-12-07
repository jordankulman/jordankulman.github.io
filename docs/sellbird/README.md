# Sellbird promotion kit

This folder turns the open-source [Sellbird](https://github.com/ethanplusai/sellbird) outreach platform into a ready-to-run campaign for the Digital Templates Store services.

Sellbird (AGPL-3.0, Python 3.11+) finds businesses, reads their public site for buying signals, finds a decision maker, verifies an email, writes a short personal first email, and only sends after you approve it. It does not need a model API key: it runs on a Claude Pro/Max plan (Claude Code) or a ChatGPT plan with Codex.

## What is in this kit

| File | Purpose |
|---|---|
| `sellbird.local.yaml` | Trained config for our product, ICP, offers and compliance. Drop into Sellbird's home folder. |
| `email_rules.md` | Custom writer rules (our shape, our offer, our link). Drop into `skills/email_rules.md`. |
| `prospects.md` | Who to target, search queries, qualification and exclusion rules. |

## Setup (owner runs this on their own machine)

```bash
git clone https://github.com/ethanplusai/sellbird.git
cd sellbird
python3.13 -m venv .venv && source .venv/bin/activate && pip install -e .
cp .env.example .env && $EDITOR .env
sellbird train https://digital-templates-store.sitey.my
sellbird signals --confirm
sellbird discover
sellbird dashboard   # prints a private link to http://127.0.0.1:5555
sellbird run
```

Then copy our files in before `sellbird train` (or after, overwriting the generated file):

```bash
# from this repo
cp docs/sellbird/sellbird.local.yaml  <sellbird-home>/sellbird.local.yaml
cp docs/sellbird/email_rules.md       <sellbird-home>/skills/email_rules.md
```

Sellbird's home folder:

- macOS: `~/Library/Application Support/sellbird`
- Windows: `%APPDATA%\sellbird`
- Linux: `~/.local/share/sellbird` (or `$XDG_DATA_HOME/sellbird`)

## Required before sending

1. **Postal address** in `compliance.postal_address` (CAN-SPAM / GDPR-friendly). Sellbird warns until it is set.
2. **A sending mailbox** on a separate, warmed domain (Google Workspace recommended). Warm it up first; Sellbird reads the inbox rate.
3. **Verify the ICP** with `sellbird signals --confirm` so it does not chase the wrong businesses.
4. **Approve every email yourself** in the Outbox. `require_approval: true` is set.

## Compliance rules this kit assumes

- Only contact businesses whose **public business contact** is published for inquiries (site footer, contact page, directory listing). No scraped personal addresses.
- No purchased lists.
- Honour every opt-out immediately; `do_not_contact` blocks domains and addresses at send time.
- No invented proof, ratings, customer counts or earnings. Every claim about the recipient must come from their own public site.
- Keep volume low (20/day max here) and stop on any bounce spike (`max_bounce_rate`).

## Honest limits

- This kit was authored from public site content. I did **not** run Sellbird or send any email from this environment (no Python 3.11 + Claude CLI + mailbox here, and sending is the owner's decision).
- Cold outreach carries legal and deliverability risk. The owner is responsible for the postal address, consent basis and local law.
- The `€29/month` care plan is still an experiment; do not claim demand for it.
