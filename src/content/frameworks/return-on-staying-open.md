---
number: "008"
course: 8
title: "Return on"
titleAccent: "Staying Open"
pairing: "insurance and credit economics, paired with security economics and AI-era cyber risk"
question: "What does ROI mean when cybersecurity stops being an investment and becomes the price of staying in business?"
summary: "A finance professional's look at cybersecurity spending at banks. Classic return-on-investment models say to spend a modest fraction of expected losses. But when a single breach can end a firm, and AI tools shrink the time defenders have, the right question shifts from return on the security dollar to the return on staying open."
dek: "Finance is full of choices that look backwards until you see the whole ledger: paying for insurance you expect to lose money on, pricing loans in ways that cause the defaults they fear. Cybersecurity at a bank is becoming the next one. What happens when the shareholder's best interest, cutting a cost with no visible return, starts to threaten the business itself?"
category: "Finance & Risk"
fields: ["Corporate finance", "Insurance economics", "Credit risk", "Cybersecurity", "Banking"]
author: "K Crespin"
readingTime: "12"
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
  - { year: "1738", field: "Mathematics", work: "Exposition of a New Theory on the Measurement of Risk", by: "Daniel Bernoulli" }
  - { year: "1921", field: "Economics", work: "Risk, Uncertainty and Profit", by: "Frank Knight" }
  - { year: "1970", field: "Corporate finance", work: "The Social Responsibility of Business Is to Increase Its Profits", by: "Milton Friedman · New York Times Magazine" }
  - { year: "1981", field: "Credit economics", work: "Credit Rationing in Markets with Imperfect Information", by: "Joseph Stiglitz & Andrew Weiss" }
  - { year: "2002", field: "Security economics", work: "The Economics of Information Security Investment", by: "Lawrence Gordon & Martin Loeb" }
  - { year: "2009", field: "Development economics", work: "Observing Unobservables: a consumer credit field experiment", by: "Dean Karlan & Jonathan Zinman · Econometrica" }
  - { year: "2024", field: "Financial stability", work: "Cyber Risk: A Growing Concern for Macrofinancial Stability", by: "IMF · Global Financial Stability Report" }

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
    - "Each field contributes one piece. Bernoulli showed why a rational household buys insurance that loses money on average: the pain of ruin outweighs the cost of the premium. Credit economists showed that a price set to cover a risk can create more of it. Gordon and Loeb gave security a disciplined budget rule, which works well when losses are modest and roughly predictable. The IMF and the 2024 outages show that, for banks, the losses that matter are neither."
    - "Put together, they say that cybersecurity at a bank now behaves less like an investment and more like capital: a cost of holding a license to operate, sized to survive bad years rather than to earn a return in average ones. Figure 1 shows the gap. A classic ROI model recommends one level of spending; counting the franchise a bank would lose recommends more; keeping the odds of ruin low over a decade, in an AI-accelerated threat world, recommends more still, and for small banks it may be out of reach alone."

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

### I · The ledger behind the paradox

## Three things finance does that look backwards

Anyone who works in finance learns to live with a few choices that look wrong at first glance.

**You buy insurance you expect to lose money on.** In 2024, U.S. personal auto insurers had a combined ratio of about 95: for every dollar of premium, roughly 95 cents went back out as claims and expenses, and the rest was underwriting profit. The average driver, by design, gets back less than they pay. It is still the right choice, and Daniel Bernoulli explained why in 1738: losing a little every year is far less painful than the one loss that wipes you out. You aren't buying a return. You're buying away ruin.

**Lenders charge more to the people least able to pay.** Risk-based pricing raises rates for borrowers with thin or damaged credit, to cover the extra chance of default. But the price itself changes the outcome. Joseph Stiglitz and Andrew Weiss showed in 1981 that raising rates can push out safer borrowers and make the rest riskier. Dean Karlan and Jonathan Zinman later tested it with a lender in South Africa by randomly varying the rates borrowers were offered and charged. Higher contract rates caused more defaults; they estimated that roughly a seventh to a fifth of default came from the burden of the rate itself. A lower rate, in some cases, would have collected more money.

**Some policies eat themselves by retirement.** Universal life insurance pairs a death benefit with a cash value that earns interest, and deducts a monthly cost of insurance that rises with age. Many policies were sold when interest rates were high, with illustrations that assumed they would stay there. When rates fell, cash values stopped keeping up with the rising charges. From 2015, several insurers raised the cost of insurance on older blocks, in some cases by 38% to more than 100%; one increase alone affected about 25,000 policyholders, many over 70. The choice many faced was to pay far more or let the policy lapse, forfeiting years of premiums, just as they reached the age the policy was meant for.

The common thread: a price set for the average case quietly creates the bad case. Hold on to that, because cybersecurity at a bank is becoming the next example.

### II · The classic answer

## How finance learned to budget for security

For two decades, security spending had a respectable financial logic. In 2002, Lawrence Gordon and Martin Loeb modeled the problem the way a CFO would: expected loss equals the chance of a breach times its cost, and each dollar spent on defense lowers that chance by less than the dollar before. Their striking result was that, for broad classes of breach, the optimal investment never exceeds about 37% (one over *e*) of the expected loss. Spend beyond that, and the model says you are paying more than you save.

That logic fits the averages. IBM's 2025 study put the average cost of a breach in the financial industry at about $5.56 million, a quarter above the global average. Financial firms spend, on average, about 12% of their IT budgets and roughly 0.7% of revenue on security, according to a 2025 benchmark of financial-services security chiefs. For a bank earning billions, an average breach is a rounding error.

The stock market seems to agree. Studies of share prices after disclosed breaches find a dip that bottoms out within weeks and recovers to pre-breach levels in one to two months on average, though breached companies tend to lag the market over longer periods. If the shareholder sees little lasting penalty, the ROI case for spending more is weak, and the case for returning that money as dividends or buybacks looks strong. That is the shareholder-value logic Milton Friedman made famous in 1970, applied faithfully.

### III · The tail

## When the average stops mattering

The trouble is that averages are not what end banks.

In 2024 the International Monetary Fund devoted a chapter of its *Global Financial Stability Report* to cyber risk. Nearly a fifth of all reported cyber incidents hit financial firms. Most direct losses were small, around half a million dollars. But the size of extreme losses had more than quadrupled since 2017, to about $2.5 billion, and indirect losses, from reputational damage to emergency upgrades, ran substantially higher. The IMF warned that such losses could cause funding problems or even threaten solvency, and found that even contained attacks on smaller U.S. banks were followed by modest, persistent deposit outflows.

Three events show what the tail looks like:

- **July 2024, the CrowdStrike outage.** A faulty security update, not an attacker, knocked out Windows machines worldwide. Parametrix estimated it cost Fortune 500 companies about $5.4 billion, with banking among the hardest-hit sectors at around $1.15 billion. Insurance was expected to cover only 10% to 20% of the losses.
- **2017, NotPetya and Merck.** Malware linked to the Russia–Ukraine conflict cost the drugmaker an estimated $1.4 billion. Its insurers invoked a war exclusion. Merck won in the lower courts and settled on the eve of a state supreme court hearing, and insurers have since tightened cyber-war language. The largest losses are exactly where cover is least certain.
- **June 2024, Patelco Credit Union.** A ransomware attack shut down essential systems at a $9 billion California credit union for about two weeks. Members couldn't bank online, ATM withdrawals were limited, and the personal data of hundreds of thousands of people was exposed. A financial institution that can't open isn't a financial institution.

These are not average breaches. They are correlated, hard to insure and, for a smaller institution, potentially existential. The Gordon–Loeb rule is built on the expected loss; the loss that matters for a bank is the one that ends it.

### IV · The new world

## AI shortens the clock

In April 2026, Anthropic announced Claude Mythos Preview, a model it said could find and exploit previously unknown vulnerabilities in every major operating system and web browser, and restricted access to a small group of partners through Project Glasswing. On April 7, Treasury Secretary Scott Bessent and Federal Reserve Chair Jerome Powell convened the chief executives of the largest U.S. banks to discuss the risks. Regulators in the U.K., the EU and Canada followed. Canada's banking supervisor warned that such models significantly compress the time available to fix flaws.

Banks testing the model reported that it was especially good at chaining together several low-risk weaknesses into one high-risk one, and at finding flaws in aging systems that no longer receive vendor patches. JPMorgan Chase's Jamie Dimon said that AI had made the problem harder. His bank already spends about $15 billion a year on technology and employs some 62,000 technologists; as one of its executives put it at Davos, it has more engineers than Google or Amazon because it has to.

The same tools work for defenders, and that is part of the point: the race is now about speed. A threat that once took months to develop can appear in days. That raises the odds of a serious breach and, more importantly, the share of breaches that turn ruinous. Run those two changes through Figure 1 and the classic ROI answer barely moves, while the spending needed to keep a bank safely open rises sharply.

*Disclosure: this framework was researched and drafted with the help of Claude, an AI model made by Anthropic, the company that developed Mythos Preview.*

### V · The turn

## When the shareholder's interest turns on itself

Here is the paradox in its plainest form. A diversified shareholder holds many banks. If one fails, it is a small loss in a large portfolio, and limited liability caps it at the equity. To that shareholder, the risk-neutral move is to keep security spending near the ROI optimum and return the rest. But the bank itself cannot diversify its own failure. Neither can its depositors, its borrowers, its employees or the town it serves. Like the household buying car insurance, the institution should be risk averse even when its owners are not.

That gap widens as security becomes a fixed cost of existing. Regulator data show that compliance costs behave like fixed overhead and weigh hardest on small banks: in banks under $250 million in assets, overhead ran to about 2.7% of assets in 2025, and community bankers have ranked cybersecurity as their top internal risk for years. When the price of staying open rises faster than the bank's revenue, the shareholder's best option may be to sell to a larger bank that can spread the cost. Shareholder value is maximized by the bank ceasing to exist on its own. That is rational for the owners, and a quiet loss for the communities that depend on local lenders.

Now the opening paradoxes come back around. Cutting security to protect this year's return on equity raises the odds of the loss that ends the bank, just as a punitive rate raises the default it was priced to cover. And a security budget pared to look efficient in good years can, like a universal life policy, run dry exactly when it is needed.

### VI · A different measure

## Return on staying open

If ROI is the wrong frame, what is the right one? We propose treating cybersecurity at a bank the way regulators already treat capital: not as an investment expected to earn a return, but as the cost of holding a license to operate, sized to survive a bad year. In practice that means four changes.

**Measure survival, not savings.** Report the probability of a ruinous incident over a planning horizon and the time each critical service can be down, then fund defenses to meet those targets. Europe's Digital Operational Resilience Act and the U.K.'s operational resilience rules already push in this direction.

**Split the tail from the body.** Insurance works for frequent, moderate losses. For correlated, extreme ones, where exclusions apply and insured losses cover a small fraction, hold resilience and capital instead.

**Share what doesn't scale down.** Industry groups such as FS-ISAC, shared security operations centers and core-provider security can give a community bank defenses it could never build alone. Figure 1 shows why that matters: for the smallest bank in an AI-accelerated world, the survival target may be out of reach on its own budget.

**Show the tail to investors.** A resilience-adjusted return would sit next to return on equity: security spend, recovery times and how much of a severe scenario insurance would pay. If the market can see the tail, it can price it, and the shareholder's interest and the bank's survival point the same way again.

*This is a framework for thinking, not financial, legal or security advice. The model in Figure 1 is illustrative; its parameters are assumptions, not estimates for any real institution.*
