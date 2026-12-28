# Stellar Orbit Agent

Read-only Stellar payment monitoring agent built for Stellar Hacks: Full Orbit.

## What it does
- Watches any public Stellar account on testnet or mainnet through Horizon.
- Summarizes balances when Horizon returns them, recent payments, incoming and outgoing totals, and net flow.
- Flags large payments and account creation events with transaction hashes for verification.
- Never asks for a secret key, never signs, and needs no wallet or funds.

## Run the web app
Open index.html in a browser, or serve this folder with any static server:

    npx serve .

Default public testnet demo account:
GDY2OKTWQNRJWOCLD2WPDJHKZCPZFMPHRKGOS2FEZGHXDJNGCAPDFTRH

Verified live testnet transaction seen during development:
682913bab75c488837265962017a81382d4e17afbe46f1ad7b71e15c5189d3e9
https://horizon-testnet.stellar.org/transactions/682913bab75c488837265962017a81382d4e17afbe46f1ad7b71e15c5189d3e9

This is a public demo watch account and transaction, not a claim of ownership.

## Run the CLI agent
Node.js 18 or newer, no dependencies.

    node agent.mjs --self-test
    node agent.mjs GDY2OKTWQNRJWOCLD2WPDJHKZCPZFMPHRKGOS2FEZGHXDJNGCAPDFTRH

Mainnet: HORIZON=https://horizon.stellar.org node agent.mjs YOUR_PUBLIC_ACCOUNT

## Safety
Public account IDs only. Do not paste secret keys into this tool.
