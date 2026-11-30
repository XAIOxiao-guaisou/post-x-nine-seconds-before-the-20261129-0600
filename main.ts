// main.ts — entrypoint for the "nine seconds before the deadline" entry.
//
// This script is the entry's own checker. Before the submission goes out
// it makes sure the pieces that make the entry real are all in place: the
// post on X named in POST.json, and the finished video file. If any piece
// is missing or wrong it says which one and exits non-zero, so a broken
// entry can never slip through silently.

const fs = require("node:fs");
const path = require("node:path");

// The competition this entry belongs to.
const COMPETITION = "post-x-nine-seconds-before-the-20261129-0600";

// POST.json lives next to this file; the video lives one level up,
// next to this repo folder in the bounty directory.
const POST_PATH = path.join(__dirname, "POST.json");
const VIDEO_PATH = path.join(
  __dirname,
  "..",
  "nine-seconds-before-the-deadline.mp4",
);

// Every failed check is collected here so the final report names them all.
const failures = [];
const results = [];

// Pass --json to get the verdict as machine-readable JSON instead of the
// human-readable lines (handy for a script that gates a submission).
const asJson = process.argv.includes("--json");

function check(name, ok, detail) {
  results.push({ name, ok, detail: detail || "" });
  if (!asJson) {
    console.log(`${ok ? "ok  " : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
  }
  if (!ok) {
    failures.push(name);
  }
}

// 1. Read the post link out of POST.json.
let postUrl = "";
try {
  const post = JSON.parse(fs.readFileSync(POST_PATH, "utf8"));
  postUrl = post.url;
  check(
    "POST.json is readable JSON",
    typeof postUrl === "string" && postUrl.length > 0,
    postUrl,
  );
} catch (err) {
  check("POST.json is readable JSON", false, err.message);
}

// 2. The post URL must be a status on x.com.
let urlOk = false;
try {
  const parsed = new URL(postUrl);
  urlOk =
    parsed.protocol === "https:" &&
    parsed.host === "x.com" &&
    parsed.pathname.includes("/status/");
} catch {
  urlOk = false;
}
check("post URL is an x.com status link", urlOk, postUrl);

// 3. The finished video must exist and not be empty.
let videoBytes = 0;
try {
  videoBytes = fs.statSync(VIDEO_PATH).size;
} catch {
  videoBytes = 0;
}
check("video file exists and is non-empty", videoBytes > 0, `${videoBytes} bytes`);

// Report the verdict.
if (asJson) {
  console.log(
    JSON.stringify(
      {
        competition: COMPETITION,
        postUrl,
        videoBytes,
        ok: failures.length === 0,
        checks: results,
        failures,
      },
      null,
      2,
    ),
  );
  process.exit(failures.length === 0 ? 0 : 1);
}

if (failures.length > 0) {
  console.error(`\nEntry check failed: ${failures.join(", ")}`);
  process.exit(1);
}

console.log(
  `\nEntry "${COMPETITION}" is complete: post ${postUrl}, video ${videoBytes} bytes.`,
);
