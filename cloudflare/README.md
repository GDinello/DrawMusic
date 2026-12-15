# DrawMusic short links: setting up the link service

Short links (`…/DrawMusic/#k=Ab3dE9xQ`) need a small service that keeps a shared score for a while
(1 hour, 1 day or 1 week) and then deletes it by itself. It runs on Cloudflare's free plan, in your account.
Without it, DrawMusic simply keeps using long links and files.

What it does, and nothing else:

- stores a shared score (only real DrawMusic scores, at most 512 KB each) under a random 8-character code;
- gives it back to anyone who opens the link before it expires;
- each score is deleted automatically when its time is up (Cloudflare does this itself);
- only accepts uploads coming from the DrawMusic page (`https://gdinello.github.io`).

The free plan allows 1,000 new links and 100,000 openings a day, and 1 GB of storage. Because links expire,
storage stays almost empty. If the daily limit were ever reached, DrawMusic would send long links until the next day.

## Setup (about 15 minutes, all in the browser)

1. **Create a free account** at [dash.cloudflare.com](https://dash.cloudflare.com/sign-up). No card needed.
2. **Create the storage**: go to **Storage & Databases → KV** → **Create a namespace**, name it `drawmusic-links`, then **Add**.
3. **Create the Worker**: go to **Workers & Pages** → **Create** → **Create Worker** (the "Hello World" starter),
   name it `drawmusic-links`, then **Deploy**.
4. **Put in the code**: on the Worker's page choose **Edit code**, delete everything in `worker.js`,
   paste the contents of [`worker.js`](worker.js) from this folder, then **Deploy**.
5. **Connect the storage**: on the Worker's page go to **Settings → Bindings → Add → KV namespace**.
   Variable name: `LINKS` (exactly that). KV namespace: `drawmusic-links`. Then **Deploy**.
6. **Copy the Worker's address**, shown on its page, like `https://drawmusic-links.yourname.workers.dev`.
   Open `https://drawmusic-links.yourname.workers.dev/s/test` in a browser: it should say `{"error":"expired"}`.
   That means it works.
7. **Switch it on in DrawMusic**: put that address in `index.html` as `const SHORT_API='https://drawmusic-links.yourname.workers.dev';`
   (or ask Claude to do it), commit and push. From then on, Share → **Send a short link** appears for everyone.

If DrawMusic is ever served from another address, add it in the Worker's **Settings → Variables**
as `ORIGINS` (comma-separated, e.g. `https://gdinello.github.io,https://drawmusic.example`).

To stop the service at any time, delete the Worker (or the namespace). Existing short links stop working;
long links, files and everyone's saved scores are not affected.
