# BriefMeter
Pay-as-you-go AI market briefs settled with Fiber micropayments. Buy credits via a Fiber invoice, spend one credit per XAUUSD brief, every payment leaves a receipt.
Run: `node server.mjs` → http://localhost:8787 (demo-payer mode; set FNN_RPC to wire a real FNN testnet node backend).
Real vs mocked: invoice/ledger/receipt flow and UI are functional; market data is sample data and the brief is rules-generated; demo payer simulates the second Fiber node until CKBoost registration + testnet channel funding complete.
