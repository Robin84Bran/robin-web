# Hong Kong IPO Research

Historical research · Separate forecasting companion. Record reviewed December 7, 2026.

[Website product record](https://iamrobin.ai/asymmetry/stonk-lab/ipo-research/) · [Stonk Lab](README.md)

## Financial problem

A stock's first-day return is not the applicant's return. Allocation probability, reserved cash and information available at the application deadline change the question.

## Product objective

Build a source-grounded historical study that separates offer facts, allocation outcomes and later market prices.

## High-level architecture

Public offering records and independent price sources feed reconciliation and point-in-time validation. Study reports distinguish stock outcomes from applicant outcomes; a separate forecasting companion has its own evidence window.

## Research methodology

Reconcile the eligible universe, retain source provenance, and restrict explanatory inputs to information available before the relevant deadline. Keep discovery and validation distinct. Test allocation arithmetic with synthetic fixtures without presenting fixtures as market evidence.

## Validation milestones

- Reconciled independent first-trading-day closes for 1,257 eligible listings in the historical study.
- Investigated price-adjustment artifacts rather than accepting spectacular historical returns at face value.
- Kept the longer-horizon study limited where missing and delisted histories remained unresolved.

## Verified aggregate evidence

- Listings with reconciled first-day closes: **1,257**.

## What we learned

The definition of a return can change the entire story. Source reconciliation and allocation-aware measurement come before a screening conclusion.

## Deployment status

Historical research pipeline implemented. A separate public IPO forecasting companion exists; it is not evidence that the historical study executes applications. Current live service health and current forecast performance are outside this review.

## Limitations

First-day coverage does not establish complete longer-horizon coverage. Historical allocation estimates and descriptive relationships do not establish a profitable application policy. No realized applicant profitability is claimed.

## Robin as product owner

Robin defined the retail-applicant question, required independent evidence and understandable decisions, and retained investment authority. AI-assisted engineering implemented collection, reconciliation, measurement and QA.

## Evidence scope

Reviewed historical coverage and methodology records. The existing public forecasting companion is presented separately at /asymmetry/hkipoblindbox/.

## Interpretation

Backtesting describes historical behavior under a model. Forward shadow observation records prospective hypothetical outcomes. Operational deployment means software was installed or ran; it does not prove current data health. No live investment execution or realized profitability is claimed by this product record.
