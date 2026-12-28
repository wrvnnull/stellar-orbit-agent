# Stellar Orbit Agent

Read-only Stellar payment monitoring agent built for Stellar Hacks: Full Orbit.

## What it does
- Watches any public Stellar account on testnet or mainnet through Horizon.
- Summarizes balances, recent payments, incoming and outgoing totals, and net flow.
- Flags large payments and account creation events with transaction hashes for verification.
- Never asks for a secret key, never signs, and needs no wallet or funds.

## Run the web app
Open index.html in a browser, or serve this folder with any static server:

    npx serve .

The default demo watches this public testnet account:
GDY20KTWQNRJWOCLD2WPDJHKZCPZFMPHRKGOS2FEZGHXDJNGCAPDFTRH

Verified live testnet transaction seen by the agent during development:
682913bab75c488837265962017a81382d4e17afbe46f1ad7b71e15c5189d3e9
Horizon: https://horizon-testnet.stellar.org/transactions/682913bab75c488837265962017a81382d4e17afbe46f1ad7b71e15c5189d3e9

This is a public demo watch account and transaction, not a claim of ownership.

## Run the CLI agent
Requires Node.js 18 or newer. No dependencies.

    node agent.mjs --self-test
    node agent.mjs GDY20KTWQNRJWOCLD2WPDJHKZCPZFMPHRKGOS2FEZGHXDJNGCAPDFTRH

For mainnet:

    HORIZON=https://horizon.stellar.org node agent.mjs YOUR_PUBLIC_ACCOUNT

## Safety
Public account IDs only. Do not paste secret keys into this tool.
