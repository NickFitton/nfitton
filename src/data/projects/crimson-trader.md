---
name: Crimson Trader
title: Planning a wagon run in Crimson Desert
summary: I built a Next.js and Leaflet map to compare in-game prices and work out which goods to carry on each leg of a wagon journey.
stack: TypeScript · Next.js · React · Leaflet
outcome: I can enter prices from the game and see where to buy and sell goods, how many to load and how much profit the trip could make.
---

## From a catalogue to a trade map

A list of prices only answers part of the question. A good deal is useful if I can reach the seller, fit the goods in the wagon and visit the buyer afterwards. I use Leaflet to put the traders and routes on the game map and React to keep the plan in sync with my inputs.

I assembled a catalogue of 59 packaged goods and 124 vendors from [Crimson Desert Gaming Tools](https://crimsondesert.gaming.tools/items/collectibles/packaged-trade-goods). The data includes stack sizes, inventories and the source for each vendor. I kept unknown stock quantities separate from zero so the planner only pre-fills orders where the catalogue confirms stock.

## Working with changing prices

The catalogue gives me a starting price in Camp Funds. I enter current quotes from the game, including what a trader will pay. The planner compares offers at connected locations and drops deals that would lose money or break even.

## Making a wagon slot count

Imagine I can fill my last slot with a shipment from the first stop to the third. I could also take one load to the second stop, sell it and use the same space again. Two smaller profits might beat the single long haul.

I modelled that choice as a minimum-cost flow problem. Each stop is a node. An empty slot can travel to the next stop at zero cost, or carry a stack straight to its buyer at a cost equal to the negative of its profit. Splitting orders into stacks accounts for different capacities and partially filled slots.

For a given path, the solver picks a combination of those batches within the wagon’s capacity. The interface groups them back into orders so I can read the result as a loading plan.
