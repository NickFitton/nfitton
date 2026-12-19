---
name: Git Gif
title: Showing a UI change in a pull request
summary: I use Astro, TypeScript and FFmpeg compiled to WebAssembly to turn screen recordings into GIFs for pull requests, directly in the browser.
overview: A pair of screenshots can show a menu open and closed but miss the moment the page jumps. I built Git Gif to turn a short screen recording into a loop that reviewers can watch directly in a pull request.
tech: Astro serves the page. A TypeScript service loads FFmpeg compiled to WebAssembly and writes the recording into its virtual file system. It reads the finished GIF into a browser Blob for preview and download, then removes the temporary files.
diagram:
  groups:
    - title: Asset delivery
      flows:
        - from: "Vercel"
          source: "Astro static site"
          action: "HTML and scripts"
          to: "Browser"
          target: "TypeScript interface"
        - from: "Vercel"
          source: "Same-origin assets"
          action: "FFmpeg JS and Wasm"
          to: "Browser"
          target: "FFmpeg runtime"
    - title: Conversion in the browser
      flows:
        - from: "Recording"
          source: "Local File object"
          action: "writeFile"
          to: "FFmpeg"
          target: "Virtual file system"
        - from: "Pass 1 · palettegen"
          source: "Scaled frames · diff mode"
          action: "Colour palette"
          to: "palette.png"
          target: "Temporary file"
        - from: "Pass 2 · paletteuse"
          source: "Video and palette"
          action: "Bayer dithering"
          to: "FFmpeg"
          target: "Encoded GIF"
        - from: "Virtual file system"
          source: "GIF bytes"
          action: "readFile"
          to: "Browser Blob"
          target: "image/gif"
        - from: "Browser Blob"
          source: "GIF bytes"
          action: "createObjectURL"
          to: "Preview and download"
          target: "Object URL · looping GIF"
---

### Convert a recording locally

I drop a video onto the page and the conversion runs in my browser. The recording stays on my device. Git Gif shows when it’s loading FFmpeg and when it’s processing the clip, then reuses the loaded engine for the next recording.

### Adjust size and motion

I can increase the width to make small labels readable or raise the frame rate to show the timing of a transition. The defaults are 480 pixels wide and 10 frames per second.

### Keep small changes visible

A blinking cursor might occupy only a handful of pixels. On the first pass, FFmpeg gives changing pixels extra weight when choosing the colour palette. On the second, it uses Bayer dithering to approximate shades between the available colours.

### Preview and download

I can watch the loop, adjust the settings and convert again before downloading the GIF for a pull request.

[Try Git Gif](https://git-gif.vercel.app) or [read the source on GitHub](https://github.com/NickFitton/git-gif).
