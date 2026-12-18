---
name: Git Gif
title: Showing a UI change in a pull request
summary: I use Astro, TypeScript and FFmpeg compiled to WebAssembly to turn screen recordings into GIFs for pull requests, directly in the browser.
stack: Astro · TypeScript · FFmpeg · WebAssembly
outcome: I can drop in a screen recording, adjust the width and frame rate, then preview and download a looping GIF without uploading the video to a server.
---

## Showing the interaction

A pair of screenshots can show a menu open and closed. They miss the moment the layout jumps as the menu opens. I built [Git Gif](https://git-gif.vercel.app) so I could put that moment directly in a pull request and let a reviewer watch it repeat.

## Running FFmpeg in a browser

Astro serves the page and a TypeScript service loads the WebAssembly build of FFmpeg. The initial download is sizeable, so the interface reports loading separately from conversion. The service reuses the loaded instance for subsequent recordings.

The service writes the video into FFmpeg’s virtual file system. Once conversion finishes, it reads the output into a browser Blob, creates a URL for the preview and download, and removes the temporary files.

## Keeping text and motion readable

Width and frame rate solve different problems. If the recording shows a small label changing, I want enough pixels to read it. If it shows a transition, I want enough frames to judge the timing. Git Gif starts at 480 pixels wide and 10 frames per second.

I run FFmpeg twice. The first pass scales the frames and builds a colour palette with extra weight on pixels that change. That helps a small moving element compete with a large static background. The second pass applies the palette using Bayer dithering to approximate shades between the available colours.

[Try Git Gif](https://git-gif.vercel.app) or [read the source on GitHub](https://github.com/NickFitton/git-gif).
