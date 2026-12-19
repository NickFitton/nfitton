---
name: Yara
title: A recipe book for the kitchen
summary: I built a shared recipe book with React, Expo and NestJS so I can find a dish, make a shopping list and follow the steps on a kitchen display.
overview: Yara brings recipes from cookbooks, friends and family into one searchable collection. I can look up a dish on my laptop, take a shopping list to the supermarket and follow the recipe on a kitchen display.
tech: The React web app uses TanStack Start and the React Native app uses Expo. Both share a TypeScript client for the NestJS API, which stores recipes in PostgreSQL. In cook mode, the phone sends the current step to a TypeScript app running on a Google Cast display.
diagram:
  groups:
    - title: Recipe library
      flows:
        - from: "Cloudflare Pages"
          source: "Static web app"
          action: "TanStack Start"
          to: "Browser"
          target: "React"
        - from: "Web and Expo clients"
          source: "Shared TypeScript client"
          action: "Clerk session tokens"
          to: "NestJS API"
          target: "Google Compute Engine"
        - from: "NestJS API"
          source: "Recipes and shopping lists"
          action: "SQL · reads and writes"
          to: "Cloud SQL"
          target: "PostgreSQL 17"
          twoWay: true
    - title: Cookbook import
      flows:
        - from: "Phone or browser"
          source: "Cookbook photos"
          action: "Signed PUT requests"
          to: "Cloud Storage"
          target: "Quarantine bucket"
        - from: "Cloud Storage"
          source: "New image event"
          action: "Upload notification"
          to: "Cloud Run"
          target: "ClamAV scan · JPEG rebuild"
        - from: "API worker"
          source: "Clean JPEGs from storage"
          action: "Images and recipe data"
          to: "Vertex AI"
          target: "Gemini 3.5 Flash-Lite"
          twoWay: true
    - title: Cooking session
      flows:
        - from: "Expo mobile app"
          source: "Step and timer state"
          action: "Cast messages and controls"
          to: "Google Cast"
          target: "TypeScript Web Receiver"
          twoWay: true
---

### Scan a cookbook

I can photograph a spread and choose which recipe to import. After the upload passes file checks, Gemini reads the pages through Vertex AI. I can compare the draft ingredients and instructions with the original photos before saving.

### Find a dish from a half-remembered detail

Sometimes I remember the cookbook, the person who shared a dish or a single ingredient better than its name. Yara searches those details and shows what matched. A search for Indian food also finds recipes filed under regional cuisines such as Hyderabadi.

### Share a particular version

I can keep a collection private or edit it with other people. When I send someone a read-only link, I choose which revision to publish. They can keep cooking from that version while I experiment with the quantities.

### Build a shopping list

Once I’ve adjusted the serving count, I select just the ingredients missing from my cupboard. Yara copies the quantities, units and notes into my personal list. Later edits to the shared recipe leave that list intact.

### Cook on a bigger screen

My phone keeps track of the recipe, step and timer while the kitchen display shows what to do next. On a touch display I can also send controls back to the phone.

For meals where timing several dishes is the hard part, I also built a [Christmas dinner planner](/cooking/christmas/).
