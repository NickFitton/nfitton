---
name: Crimson Trader
title: Planning a wagon run in Crimson Desert
summary: I built a trading map for Crimson Desert that compares prices, traces roads and works out what to carry on each leg of a wagon journey.
overview: Crimson Trader helps me plan a profitable wagon trip in Crimson Desert. I choose where to start and how long I have to play. The planner suggests a route, what to buy at each stop and where to sell it.
tech: Python scripts turn map tiles and trader inventories into a road network and a goods catalogue. A Next.js app uses React and SVG to draw routes over the map. It sends prices and wagon settings to a TypeScript Web Worker so I can keep exploring while the planner compares runs.
diagram:
  groups:
    - title: Map and catalogue
      flows:
        - from: "MapGenie"
          source: "Zoom 16 road tiles"
          action: "Python road tracing"
          to: "Road network"
          target: "JSON paths and distances"
        - from: "Trader inventories"
          source: "Stock and price ranges"
          action: "Python data build"
          to: "Goods catalogue"
          target: "JSON trader and item data"
        - from: "MapGenie"
          source: "Visible map tiles"
          action: "Zoom levels 15–17"
          to: "Next.js app"
          target: "React map · SVG routes"
    - title: Browser storage and planning
      flows:
        - from: "Game save"
          source: "Local file import"
          action: "Price snapshot"
          to: "Next.js app"
          target: "Trader quotes"
        - from: "Next.js app"
          source: "Quotes and wagon settings"
          action: "Read and write"
          to: "localStorage"
          target: "Browser persistence"
          twoWay: true
        - from: "Next.js app"
          source: "Roads, prices and capacity"
          action: "postMessage"
          to: "Web Worker"
          target: "TypeScript planner"
        - from: "Beam search"
          source: "Candidate stop orders"
          action: "Route and cargo options"
          to: "Min-cost flow"
          target: "Slot allocation per leg"
        - from: "Web Worker"
          source: "Best run found"
          action: "postMessage"
          to: "React itinerary"
          target: "Stops, loads and profit"
---

### Look up traders and goods

The map covers 153 trading locations across Pywel. I can check what each trader sells, how much they’ll buy and the usual price range. The catalogue lets me start with any of the 68 packaged goods and find its traders.

### Update prices from a save

I can enter quotes by hand or preview prices imported from a game save. The browser remembers my entries between sessions. Where a price is missing, I can allow the planner to use a marked estimate and check it in the game before buying.

### Plan around travel time

I pick one of 11 Wagon Masters and set my average speed. The planner follows traced roads, flags off-road sections and counts the journey to the first purchase. A time limit filters out runs that would take too long, excluding time spent at stops.

### Make each wagon slot count

A load bound for the third stop ties up a slot for two legs. Selling at the second stop and filling the slot again might earn more. The planner compares those choices and gives me a loading and unloading plan for each stop.

I use beam search to keep promising routes as I add stops. For each route, a minimum-cost flow model assigns cargo to the available slots, accounting for stack sizes and the point where each slot becomes free again.
