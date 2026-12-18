---
name: Yara
title: A recipe book for the kitchen
summary: I built a shared recipe book with React, Expo and NestJS so I can find a dish, make a shopping list and follow the steps on a kitchen display.
stack: TypeScript · TanStack Start · React Native · NestJS · PostgreSQL · Google Cast
outcome: I can find a recipe by the book it came from, pick out the ingredients I need on my phone and cast the instructions to a smart display while I cook.
---

## Finding a dish when I’ve forgotten its name

Sometimes I remember the cookbook, the person who shared a recipe or one ingredient better than I remember the title. Yara keeps those details searchable alongside the instructions. A book can have its own author and each recipe can credit a different contributor.

The web and mobile apps share a TypeScript definition of a recipe. Behind the NestJS API, a PostgreSQL query searches the selected revision and returns the fields that matched. A search for a cuisine also finds dishes filed under its regional variations.

## Sharing a recipe while I keep tweaking it

I can keep a collection to myself or work on it with other people. When I share a read-only link, I choose the revision to publish. If I start changing the quantities for the next time I cook, the person following the link still sees the last version I published.

Shopping lists are personal, even for a shared recipe. I can select just the ingredients missing from my cupboard without changing anyone else’s list.

## Moving from phone to kitchen display

The Expo app controls the cooking session. It sends the recipe and current step to a small TypeScript web app running on a Google Cast display. Both ends share the same message definitions, so the display can follow along as I move through the recipe on my phone.

For a meal where timing several dishes is the hard part, I also built a [Christmas dinner planner](/cooking/christmas/).
