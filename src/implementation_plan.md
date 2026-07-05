# Implementation Plan: Global Cinematic Scrollytelling

## Goal
Transform the website into an Awwwards-level global scrollytelling experience. The 300-frame image sequence will no longer be confined to a 400vh hero section. Instead, it will act as a `fixed` global background, where the entire scroll height of the website maps to frames 0-299. The hero section text will also move downward with the image, and the rest of the website's sections will be updated to a premium glassmorphism/translucent aesthetic so the background animation remains visible.

## Proposed Changes

### 1. New Component: `GlobalCanvasBackground.tsx`
- **Purpose**: A strictly `fixed inset-0 z-0` component that renders the HTML5 canvas.
- **Scroll Logic**: It will calculate progress as `window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)`. This ensures that scrolling from the very top of the page to the very bottom perfectly scrubs from frame 0 to frame 299.
- **Panning**: The canvas will pan downwards alongside the scroll progress to give the feeling that the image is traveling down with the user.

### 2. Update: `App.tsx`
- **Layout Shift**: Remove the `ScrollFrameHero` and the `-mt-[100vh]` hack. The page will return to a normal document flow.
- **Hero Section Parallax**: I will recreate the Hero text directly in `App.tsx` at the top, and apply a parallax effect so that it "moves downward" as the user scrolls, matching the user's request.
- **Translucent/Premium Styling**: To make the canvas visible, I will strip out all opaque backgrounds (e.g., `bg-[#FAF9F6]`, `bg-white`) from `App.tsx`'s sections and replace them with Apple-style glassmorphism (e.g., `bg-white/10 backdrop-blur-md border border-white/20`). Text colors will be adjusted to contrast elegantly against the `#1eafde` cyan background (primarily using crisp whites).

## Verification Plan
1. Start the dev server.
2. Scroll from top to bottom.
3. Verify that the hero text moves downwards as requested.
4. Verify that reaching the footer perfectly aligns with frame 299.
5. Verify that all content sections are readable and use premium glassmorphism over the animated background.
