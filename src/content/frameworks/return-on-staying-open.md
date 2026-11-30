---
number: "008"
course: 8
title: "Return on"
titleAccent: "Staying Open"
pairing: "insurance and credit economics, paired with security economics and AI-era cyber risk"
question: "What does ROI mean when cybersecurity becomes the price of staying in business?"
summary: "Classic ROI says to spend a modest share of expected losses on security. When one breach can end a bank and AI shrinks the time to respond, the better measure is the return on staying open."
dek: "Finance is full of choices that look backwards until you see the whole ledger. Cybersecurity at a bank is the next one: what happens when cutting a cost with no visible return starts to threaten the business itself?"
category: "Finance & Risk"
fields: ["Corporate finance", "Insurance economics", "Credit risk", "Cybersecurity", "Banking"]
author: "K Crespin"
readingTime: "7"
figure: "staying-open"
status: "published"

appliesTo:
  - name: "Bank CFOs and boards"
    how: "Budget security against the capital and franchise it protects, not against last year's average breach. Report a resilience-adjusted return alongside return on equity."
  - name: "Community banks and credit unions"
    how: "Treat the fixed cost of modern defense as a reason to share it, through service organizations, shared security operations and industry utilities, rather than as a reason to sell."
  - name: "Investors and analysts"
    how: "Ask how long a bank could keep its critical services running after a serious incident, and how much of the tail its insurance would actually pay."
  - name: "Regulators"
    how: "Measure time to recover and impact tolerances rather than controls checked, and help small institutions reach shared defenses before AI tools widen the gap."

lineage:
  - { year: "1738", field: "Mathematics", work: "Exposition of a New Theory on the Measurement of Risk", by: "Daniel Bernoulli", takes: "Avoiding ruin justifies paying more than the expected loss." }
  - { year: "1921", field: "Economics", work: "Risk, Uncertainty and Profit", by: "Frank Knight", takes: "Some risks can’t be priced from history; they are true uncertainty." }
  - { year: "1970", field: "Corporate finance", work: "The Social Responsibility of Business Is to Increase Its Profits", by: "Milton Friedman · New York Times Magazine", takes: "The shareholder logic that makes security look like a cost to cut." }
  - { year: "1981", field: "Credit economics", work: "Credit Rationing in Markets with Imperfect Information", by: "Joseph Stiglitz & Andrew Weiss", takes: "Raising the price of risk can create more of it." }
  - { year: "2002", field: "Security economics", work: "The Economics of Information Security Investment", by: "Lawrence Gordon & Martin Loeb", takes: "The classic ROI rule: spend at most about 37% of the expected loss." }
  - { year: "2009", field: "Development economics", work: "Observing Unobservables: a consumer credit field experiment", by: "Dean Karlan & Jonathan Zinman · Econometrica", takes: "In a field test, higher loan rates caused more default." }
  - { year: "2024", field: "Financial stability", work: "Cyber Risk: A Growing Concern for Macrofinancial Stability", by: "IMF · Global Financial Stability Report", takes: "Extreme cyber losses quadrupled since 2017; the tail now threatens solvency." }

threads:
  columns: ["Insurance", "Credit", "Security economics", "Return on Staying Open"]
  rows:
    - name: "What you're really buying"
      cells: ["Protection from ruin, not a positive return", "Repayment, which the price itself can undermine", "A lower chance of loss, with diminishing returns", "The right to keep operating tomorrow"]
    - name: "Why the math looks wrong"
      cells: ["The average policyholder gets back less than they pay", "Higher rates for riskier borrowers raise the default they price for", "Spending past about 37% of expected loss looks wasteful", "The cost of being open has no line item called 'return'"]
    - name: "Who carries the tail"
      cells: ["The insurer, until losses are correlated", "The lender, then the borrower's community", "The firm, then customers and the system", "Depositors, communities and the financial system, not just shareholders"]
    - name: "Failure mode"
      cells: ["Exclusions appear exactly where losses are largest", "A spiral of price, distress and default", "Optimizing the average and ignoring the ruin", "Cutting the cost that keeps the doors open"]
    - name: "Better measure"
      cells: ["Avoided ruin", "Repayment achieved", "Loss reduced per dollar, at the margin", "Survival probability and time to recover"]

synthesis:
  heading: "Stop asking for a return on the lock."
  accent: "Price the right to stay open."
  body:
    - "Insurance teaches that avoiding ruin is worth more than its expected cost. Credit teaches that pricing a risk can create it. Gordon and Loeb give a sound budget rule for average losses. The IMF and the 2024 outages show that, for banks, the losses that matter are not average."
    - "So security at a bank works more like capital than investment: a cost of the license to operate, sized for bad years. Figure 1 shows the gap between what ROI recommends and what survival requires."
principles:
  - title: "Budget against the franchise, not the average breach"
    text: "Size security spending to the value at stake if the bank can't operate: capital, deposits and future earnings. Expected-loss models are a floor, not a ceiling."
    from: "Gordon–Loeb + Bernoulli"
  - title: "Insure the body, capitalize the tail"
    text: "Use insurance for frequent, moderate losses. For correlated, extreme ones, where exclusions and limits bite, hold resilience and capital instead."
    from: "Merck v. Ace + CrowdStrike 2024"
  - title: "Measure time to recover, not breaches avoided"
    text: "Set tolerances for how long each critical service can be down, and test against them. A bank that is breached and back in hours is healthier than one that is never tested."
    from: "IMF 2024 + operational resilience rules"
  - title: "Don't price risk into existence"
    text: "Cutting defenses to lift this year's return on equity raises the odds of the loss that ends the bank, the same way a punitive rate can trigger the default it was meant to cover."
    from: "Stiglitz–Weiss + Karlan–Zinman"
  - title: "Share what doesn't scale down"
    text: "Modern defense has a large fixed cost. Pool it through shared security operations, core providers and industry utilities, so a community bank's choice isn't between unaffordable security and selling."
    from: "CSBS cost data + FS-ISAC model"
  - title: "Report a resilience-adjusted return"
    text: "Alongside return on equity, disclose the security spend, the critical-service recovery times and the share of a severe scenario that insurance would cover. Let investors see the tail."
    from: "Framework synthesis"

questions:
  - "If the people who bear a bank's cyber tail are mostly depositors and the public, should part of the defense be funded the way deposit insurance is?"
  - "How should a board weigh a buyback against a security budget when the payoff from the second only shows up as something that didn't happen?"
  - "Can insurers keep offering meaningful cyber cover when AI tools make many attacks correlated at once, or does the tail move to governments?"
  - "Will rising fixed costs of defense quietly consolidate banking, and what would small towns lose if their community banks disappear?"
  - "The same AI tools that find vulnerabilities can help fix them. Who gets access first, and how do smaller institutions keep up?"

sources:
  - "Bernoulli, Daniel. \"Exposition of a New Theory on the Measurement of Risk.\" 1738; English translation in *Econometrica* 22, 1954."
  - "Knight, Frank H. *Risk, Uncertainty and Profit.* Houghton Mifflin, 1921."
  - "Friedman, Milton. \"The Social Responsibility of Business Is to Increase Its Profits.\" *New York Times Magazine*, September 13, 1970."
  - "Stiglitz, Joseph E., and Andrew Weiss. \"Credit Rationing in Markets with Imperfect Information.\" *American Economic Review* 71, 1981."
  - "Karlan, Dean, and Jonathan Zinman. \"Observing Unobservables: Identifying Information Asymmetries with a Consumer Credit Field Experiment.\" *Econometrica* 77, 2009."
  - "Gordon, Lawrence A., and Martin P. Loeb. \"The Economics of Information Security Investment.\" *ACM Transactions on Information and System Security* 5, 2002; Gordon, Loeb and Zhou, \"Investing in Cybersecurity: Insights from the Gordon-Loeb Model,\" *Journal of Information Security*, 2016; University of Maryland Smith School, 2026 update on AI-driven threats."
  - "International Monetary Fund. *Global Financial Stability Report*, April 2024, Chapter 3, \"Cyber Risk: A Growing Concern for Macrofinancial Stability\"; IMF Note 2026/005, \"Artificial Intelligence and Cybersecurity in the Financial Sector.\""
  - "IBM. *Cost of a Data Breach Report 2025*, including the financial industry results."
  - "IANS Research and Artico Search. *Security Budget Benchmark Report*, financial services results, 2025."
  - "Parametrix, CyberCube and Guy Carpenter estimates of losses from the July 2024 CrowdStrike outage, as reported by Reuters, *Fortune*, Bloomberg and Insurance Journal."
  - "Merck & Co. v. Ace American Insurance Co., New Jersey Superior Court, Appellate Division, 2023; settlement reported January 2024 by SecurityWeek, Law360 and Cybersecurity Dive."
  - "California Department of Financial Protection and Innovation, consent order with Patelco Credit Union, 2025; CBS News and The Record coverage of the June–July 2024 outage."
  - "Conference of State Bank Supervisors, *Annual Survey of Community Banks* (2024, 2025) and Working Paper 25-01 on compliance costs; Federal Reserve Bank of Kansas City, Community Banking Bulletin, 2025."
  - "Comparitech, \"How Data Breaches Affect Stock Market Share Prices,\" 2017–2021 editions."
  - "Insurance Information Institute and S&P Global Market Intelligence on 2024 personal auto combined ratios."
  - "Orrick, WilmerHale and Alston & Bird client alerts on universal life cost-of-insurance increases and litigation, 2016–2018."
  - "JPMorgan Chase: Jamie Dimon's letters to shareholders; remarks by Mary Callahan Erdoes at the World Economic Forum, January 2024."
  - "Reuters, S&P Global Market Intelligence, GARP, American Banker and Sullivan & Cromwell on bank regulators and Claude Mythos Preview, April–July 2026; Office of the Superintendent of Financial Institutions (Canada) guidance as reported by Reuters."
---

### I · The paradoxes

## Three things finance does that look backwards

**You buy insurance you expect to lose money on.** In 2024, U.S. personal auto insurers paid out about 95 cents in claims and expenses for every premium dollar. The average driver gets back less than they pay, and buying is still right. Daniel Bernoulli explained why in 1738: a small, certain loss hurts far less than the one loss that ruins you. You aren't buying a return. You're buying away ruin.

**Lenders charge more to those least able to pay.** Risk-based pricing raises rates to cover the chance of default, but the price changes the outcome. Stiglitz and Weiss showed in 1981 that higher rates can drive out safer borrowers. Karlan and Zinman later tested it in South Africa by randomizing loan rates: higher rates caused more defaults, roughly a seventh to a fifth of the total. A lower rate would sometimes have collected more.

**Some policies eat themselves by retirement.** Universal life insurance deducts a cost of insurance that rises with age from a cash value that earns interest. Many policies were sold when rates were high. When rates fell, the cash stopped keeping up, and from 2015 several insurers raised charges on older policies by 38% to more than 100%. One increase alone hit about 25,000 policyholders, many over 70, who had to pay far more or let years of premiums lapse.

The thread: a price set for the average case quietly creates the bad case. Cybersecurity at a bank is becoming the next example.

### II · The classic answer

## How finance learned to budget for security

In 2002, Lawrence Gordon and Martin Loeb modeled security the way a CFO would: expected loss is the chance of a breach times its cost, and each dollar of defense buys less than the last. Their result: the optimal spend rarely exceeds about 37% of the expected loss.

The averages agree. IBM put the average breach in finance at about $5.56 million in 2025. Financial firms spend roughly 12% of IT budgets, about 0.7% of revenue, on security. For a large bank, an average breach is a rounding error, and share prices usually recover within one to two months. If shareholders barely notice, the ROI case for more spending is weak and the case for buybacks strong. That is Milton Friedman's 1970 shareholder logic, applied faithfully.

### III · The tail

## When the average stops mattering

Averages don't end banks. In 2024 the IMF found that nearly a fifth of cyber incidents hit financial firms. Most losses were small, around half a million dollars, but extreme losses had more than quadrupled since 2017 to about $2.5 billion, enough to threaten solvency.

- **CrowdStrike, July 2024.** A faulty update, not an attacker, cost Fortune 500 companies about $5.4 billion, banks about $1.15 billion. Insurance was expected to cover 10% to 20%.
- **NotPetya and Merck, 2017.** About $1.4 billion in losses. Insurers invoked a war exclusion; Merck won in lower courts and settled. The largest losses are where cover is least certain.
- **Patelco Credit Union, June 2024.** Ransomware shut a $9 billion credit union for about two weeks and exposed members' data. A bank that can't open isn't a bank.

These losses are correlated, hard to insure and potentially fatal. The Gordon–Loeb rule budgets for the expected loss. The loss that matters is the one that ends the firm.

### IV · The new world

## AI shortens the clock

In April 2026, Anthropic announced Claude Mythos Preview, a model it said could find and exploit unknown flaws in every major operating system and browser, and limited access to a few partners. On April 7, Treasury Secretary Scott Bessent and Fed Chair Jerome Powell met the largest banks' CEOs about the risk. Regulators in the U.K., the EU and Canada followed; Canada's supervisor warned that such tools compress the time to fix flaws.

Banks testing it found it adept at chaining minor weaknesses into major ones, especially in aging systems. JPMorgan, which spends about $15 billion a year on technology and employs some 62,000 technologists, says AI has made the problem harder. The same tools help defenders, so the race is now about speed. Faster threats raise the odds of a breach and, more importantly, the share that turn ruinous. In Figure 1, the ROI answer barely moves while the cost of staying safely open rises sharply.

*Disclosure: this framework was researched and drafted with Claude, made by Anthropic, the company behind Mythos Preview.*

### V · The turn

## When the shareholder's interest turns on itself

A diversified shareholder can shrug off one bank's failure; limited liability caps the loss. The bank cannot diversify its own failure, and neither can its depositors, borrowers or town. Like the household buying car insurance, the bank should be risk averse even when its owners are not.

The gap widens as security becomes a fixed cost of existing. Compliance costs behave like fixed overhead and weigh hardest on small banks: overhead at banks under $250 million in assets ran about 2.7% of assets in 2025. When the price of staying open outruns revenue, the shareholder's best move may be to sell. Rational for owners; a quiet loss for towns that depend on local lenders.

The opening paradoxes return. Cutting security to lift this year's return raises the odds of the loss that ends the bank, as a punitive rate raises the default it prices. A budget trimmed to look efficient can, like a universal life policy, run dry exactly when needed.

### VI · A different measure

## Return on staying open

Treat security at a bank like capital: not an investment expected to earn a return, but the cost of a license to operate, sized to survive a bad year.

- **Measure survival, not savings.** Set targets for the odds of a ruinous incident and how long each critical service can be down. Europe's DORA and the U.K.'s resilience rules already point this way.
- **Split the tail from the body.** Insure frequent, moderate losses. Hold resilience and capital for the correlated extremes insurance won't cover.
- **Share what doesn't scale down.** FS-ISAC, shared security operations and core-provider defenses give small banks what they can't build alone. In Figure 1, a community bank can't reach the survival target on its own.
- **Show the tail to investors.** Report a resilience-adjusted return beside return on equity: spend, recovery times and how much of a severe scenario insurance would pay. When markets can see the tail, owners' and banks' interests realign.

*A framework for thinking, not financial, legal or security advice. Figure 1 is illustrative; its parameters are assumptions.*
