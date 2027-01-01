# ABHI AI FILM STUDIO

A cinematic documentary-production workspace for ABHI SINGH SERIES.

## Current stage

This repository is the starter UI prototype. It includes project planning, script editing, storyboard planning, voice-over and export settings, and a production quality checklist. AI generation, cloud persistence, media sourcing, and final video rendering are not connected yet.

## Research desk integration

The **Research desk** page reads the latest public report from the companion [YouTube Idea Agent](https://github.com/ABHISINGHSERIES/YouTube-Idea-Agent) and links to its Render dashboard. Agent Reach runs in the companion research workflow; this static frontend does not run CLI commands, hold cookies, or receive provider secrets.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Configuration

Copy `.env.example` to `.env` and add provider keys only to local environment or your hosting provider's secret environment settings. Never commit real API keys.

## Roadmap

1. Stable backend API and project persistence.
2. Research and Hindi script generation with source tracking.
3. Storyboard-to-asset workflow with licensed media checks.
4. Hindi voice-over integration and subtitle timing.
5. FFmpeg render worker, preview, export, and automated quality checks.

The UI must clearly mark integrations as unavailable until they are configured and tested.
