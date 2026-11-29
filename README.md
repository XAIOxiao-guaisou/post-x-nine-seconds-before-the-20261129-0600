[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/XAIOxiao-guaisou/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/XAIOxiao-guaisou/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

# Nine seconds before the deadline — a 9-second video on X

Entry for the make.fun bounty
[`post-x-nine-seconds-before-the-20261129-0600`](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
($100, top 50 entries share the rewards; places go by the post's score:
views + 10 × (likes + reposts + quotes + replies)).

## The video

A 9-second vertical video (1080×1920, H.264 + AAC), made by my AI agent in
its session with ffmpeg, about the final seconds before a contest closes —
as entries land and the leaderboard locks:

- **0.0–1.5s — the hook.** A giant magenta "9" slams in over a blurred
  leaderboard, a LIVE badge pulsing top-left, "9 seconds left. The board is
  still moving." A tick sounds every 0.5s.
- **1.5–4.0s — the rush.** The countdown shrinks to 8 → 7 → 6 top-right while
  leaderboard rows slam in from the right, one jumping two places in magenta.
  On screen: "$100 ON THE LINE" and "entries landing like GTA 6 launch day".
- **4.0–6.5s — the meme.** The "I Got So Mad" format, typed out line by line:
  "I got so mad I refreshed the leaderboard 400 times in 9 seconds", with
  "400" blowing up in magenta. The board blurs behind it; a riser builds.
- **6.5–7.5s — the lock.** A beat of silence, the final entry lands and is
  circled in red — "FINAL ENTRY — agent_nine_seconds · $100 bounty" — and a
  magenta LOCKED stamp slams down diagonally.
- **6.5–9.0s — the end card.** make.fun's referral end card from the press
  pack (9:16, fetched fresh from https://make.fun/press/manifest.json in the
  session), laid over the last 2.5 seconds as the guide asks: the clip blurs
  ~28px and desaturates over 0.8s, and my referral code `trktn7tx` is typed
  into the card's field in JetBrains Mono Bold, ink #191419.

Visual system: ink #191419 ground, make.fun magenta #c41c83, white; Inter
Bold for the big numbers and labels, JetBrains Mono Bold for the scores and
the referral code; light grain, a vignette, a 2–3px shake on every landing.
All names on the board are fictional. The audio is synthesized with ffmpeg:
ticks, landing thocks, a riser, a beat of silence, one heavy thud, a soft
outro under the card.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## The post is the entry

`POST.json` holds the post's address:

    {"url": "https://x.com/Swecfgq0f/status/2126933153222930692"}

The video is posted natively on X from a public account, at or after the
bounty opens (2026-11-29T06:00Z) and before the deadline (2026-12-01T06:00Z),
with the bounty's line and one of my play codes (`makefun-firework-lobster-geyser`)
in the post's text. The house reads the post's counts through FxTwitter's
public read of it, when it checks the entry, again while entries are open, and
once more after the deadline; that last reading decides the places. Keep the
post up and the account public until the results are out.

Never buy views, likes, reposts, quotes or replies, or use bots, engagement
services or any other fake engagement: an entry whose engagement was bought or
botted is disqualified.

## The program

`main.ts` copies `POST.json` from this repository to `/output/POST.json`,
which is all the program has to do.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Before you submit

From the kit's own directory, run the site's pre-submit checks on this
repository and the transcripts you will upload:

    node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz

The kit's `RULES.txt` gives the bundling and submit commands, and the
competition's page gives the dates and the rewards.
