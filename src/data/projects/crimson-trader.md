---
name: Crimson Trader
title: Planning a wagon run in Crimson Desert
summary: I built a trading map for Crimson Desert that compares prices, traces roads and works out what to carry on each leg of a wagon journey.
overview: Crimson Trader helps me plan a profitable wagon trip in Crimson Desert. I choose where to start and how long I have to play. The planner suggests a route, what to buy at each stop and where to sell it.
tech: Python scripts turn map tiles and trader inventories into a road network and a goods catalogue. A Next.js app uses React and SVG to draw routes over the map. It sends prices and wagon settings to a TypeScript Web Worker so I can keep exploring while the planner compares runs.
diagram:
  groups:
    - title: Building the trading map
      description: Python turns MapGenie tiles and inventories into JSON. The React map combines that data with visible tiles. The browser stores quotes and settings locally.
      rows:
        - nodes:
            - ["map", "MapGenie", "Zoom 16 road tiles"]
            - ["file", "Trader inventories", "Stock and price ranges"]
        - nodes:
            - ["data", "Road network", "Paths and distances"]
            - ["data", "Goods catalogue", "Trader and item data"]
          links: [["Python road tracing"], ["Python data build"]]
        - nodes:
            - ["map", "Next.js trading map", "React · SVG routes · MapGenie tiles at zoom 15–17"]
          links: [["JSON edges"], ["JSON inventory"]]
        - nodes:
            - ["file", "Game save", "Price snapshot"]
            - ["data", "localStorage", "Browser persistence"]
          links: [["Local price import", "up"], ["Quotes and settings", "both"]]
    - title: Route planning in the browser
      description: The React app sends a request to a worker. Beam search finds routes and minimum-cost flow allocates wagon slots. The worker returns an itinerary.
      rows:
        - nodes:
            - ["app", "React planner", "Roads, prices and wagon capacity"]
        - nodes:
            - ["chip", "Web Worker · beam search", "Compare candidate stop orders"]
          links: [["postMessage"]]
        - nodes:
            - ["chip", "Web Worker · min-cost flow", "Assign stacks to wagon slots on each leg"]
          links: [["Routes and cargo options"]]
        - nodes:
            - ["map", "React itinerary", "Stops, loads and estimated profit"]
          links: [["postMessage"]]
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
