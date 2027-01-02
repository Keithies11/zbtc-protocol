# ZBTC Protocol (experimental capped-supply claim token)

Experimental ERC-20 token on **Base Mainnet** with a public claim function, halving reward epochs and a 21M cap. Not proof-of-work and not deflationary (there is no burn).

## 📊 Live Smart Contract Details

- **Network:** Base Mainnet (Chain ID `8453`)
- **Contract Address:** [`0x034b2F529dc9B647DA2c7BCb016064e74e32d7C2`](https://basescan.org/address/0x034b2F529dc9B647DA2c7BCb016064e74e32d7C2)
- **Source verification:** BaseScan-verified `ProductionZBTCv2` (solc 0.8.20, optimizer off). Local `contracts/ProductionZBTCv2.sol` matches the verified executable source, including the on-chain token name `ZBTC Production v2`; re-check BaseScan before relying on any local edit.
- **Total Hard Cap:** `21,000,000 ZBTC`
- **Founder Allocation:** `1,000,000 ZBTC` (Minted to personal wallet `0x93DeEdc7e8A621C1165159bE94e957594796D15D`)
- **Mineable Pool:** `20,000,000 ZBTC` (Emitted via on-chain `mine()` calls)

---

## 🛠 Project Structure

- `contracts/ProductionZBTCv2.sol`: Production v2 smart contract with 200k-claim geometric halving epochs and an owner-adjustable per-address cooldown.
- `public/index.html`: Web dApp frontend for wallet connection (Rabby, MetaMask, Coinbase, Trust, OKX, and compatible injected EVM wallets) and live 1-click mining.
- `scripts/mine.js`: Interactive CLI miner.
- `scripts/autolooppMine.js`: Automated 24/7 background mining bot with cooldown sleeping logic.
- `scripts/deployMainnet.js`: Pre-flight gas simulation and deployment script.
- `public/_headers`: Security headers for Cloudflare Pages (the live host). See `CLOUDFLARE-PAGES.md`.
- `vercel.json`: Legacy Vercel configuration, kept only as a fallback until the Vercel project is deleted.

## 🔎 Transparency Dashboard

The mining button, live reward, cooldown and transaction status appear near the
top, immediately after wallet safety. Gas/value/farming warnings remain visible;
longer mining rules and emissions disclosures expand below the controls.
The ZYN member and admin miners use the same control-first layout and accessible
transaction status. Telegram `/miningpolicy` links to the live rules; it does not
sign or submit mining transactions.
Receipt success is checked before reporting confirmation. Only a matching
contract `Mined` event confirms a reward. Fee-speedups use the replacement
receipt/hash; cancelled or different replacement transactions do not confirm
mining. If RPC confirmation fails after broadcast, check the displayed hash on
BaseScan before submitting again; the outcome is unknown, not proven failure.

The miner page includes a read-only transparency panel that reads the deployed contract's supply cap, founder allocation, mineable reserve, mined amount, remaining reserve, reward parameters, cooldown, and current owner from Base Mainnet. The panel reports when reads fail and links to BaseScan so users can independently inspect contract state and transactions.

On-chain parameters and supply are not a security audit, a guarantee of source verification, a promise of market value, or evidence that ZBTC can be sold at a displayed price. Check pool liquidity and transaction impact separately before taking action.

## ⚠️ Known Operational Limitation

The ZBTC/USDC pool currently has very low liquidity (most recently observed TVL was approximately $16.40). The dashboard labels the spot price as indicative and warns that trades may have extreme price impact or may not execute at that price. Recheck live pool reserves before any transaction; no market value or exit liquidity is guaranteed.

### Mining emissions and proposed cooldowns

See [the emissions calculations and trade-offs](public/mining-emissions.md).
The proposed schedule is 10 minutes for epoch 0, then 30, 60, 120, 240 minutes,
doubling at each later halving. It is **not automatically enforced** by the
current deployment: each global cooldown change requires an owner transaction.
Multiple addresses can farm independently, so there is no fixed halving date.
The epoch-64 reward cutoff leaves a tiny remainder below the supply cap; exactly
21 million is never minted under the existing rules. No contract change is made.
Run `node scripts/mining-emissions.js` to reproduce the exact supply arithmetic
and idealized timelines for different numbers of active addresses.

Owner controls across the standalone, member and admin miners offer only
increases to 30, 60 or 120 minutes, with typed confirmation and owner/account/Base
checks before signing. They do not change live settings automatically or add
contract-enforced bounds. The deployed owner setter is still unbounded.
The token is not upgradeable; the current platform changes preserve its address,
balances and liquidity.

---

## 🚀 Execution Commands

```bash
# Run local smart contract unit tests
npm test

# Deploy to Base Sepolia (safe test network)
npm run deploy:v2

# Mainnet deployment creates a NEW token, not an upgrade. Do not run as an update.
# After separate migration/deployment approval, deployV2.js requires:
# CONFIRM_MAINNET_DEPLOY=YES
# CONFIRM_NEW_TOKEN=DEPLOY_NEW_TOKEN_NO_UPGRADE
# FOUNDER_WALLET_ADDRESS=<explicit approved address>

# Mine interactively via CLI
npm run mine

# Run automated background mining bot
node scripts/autolooppMine.js

# Launch local dApp server
node server.js
```

---

## 🌐 Phase 5 — Host Frontend on Cloudflare Pages

1. Push the repository to GitHub.
2. In Cloudflare, go to **Workers & Pages → Create → Pages → Import an existing Git repository**.
3. Framework preset: **None**. Build command: empty. Build output directory: `public`.
4. Click **Save and Deploy**; `public/_headers` supplies the security headers.
5. Attach the custom domain under **Custom domains** (live: `miner.zynintel.com`).

---

## ⚙️ Phase 6 — Host Server on Render

1. Push `ZYN-FRESH` to GitHub (ensure `.env` is ignored by `.gitignore`).
2. Sign in to [Render](https://render.com) and create a **Web Service**.
3. Connect your GitHub repository.
4. Start Command: `node server.js`
5. Add Environment Variables in Render dashboard settings.
6. Attach subdomain (`api.zynintel.com`).

---

## 📋 Phase 7 to 10 — Visibility, Community & Security

1. **Token Visibility:**
   - DexScreener & GeckoTerminal auto-detect once pool has trading volume.
   - Submit listing on DappRadar under DeFi / Token.
   - Submit to Base Ecosystem Directory.
2. **Community Setup:**
   - Twitter / X, Telegram, Discord channels for halving metrics & block rewards.
3. **BaseScan Token Profile:**
   - Open the active ZBTC contract `0x034b2F529dc9B647DA2c7BCb016064e74e32d7C2` on BaseScan.
   - Click "Update Token Info" to upload logo and website URL.
4. **Security Rules:**
   - Private key stays ONLY in `.env`.
   - Never commit `.env` to GitHub.
