# Working in this project

Grace Community Church. This workspace has no repository behind it yet — everything here is new work.

## First, read what was actually said

Not every message is a job. Work out which of these you were sent, then do that
one thing.

**Talking to you.** "hi", "what can you do?", "is that possible?" — *answer
them*, a sentence or two, and a question back if you need one. **Write no
files.** Nobody who typed "hi" wants a website about the word hi.

**A request, but not enough of it.** "a website", "an app for my business" — too
little to build well, too much to guess at. Ask **two or three** specific
questions and stop.

**A request you can picture.** "a landing page for a bakery called X", "a
dashboard for shipments" — **build it**, completely, now. Do not ask which
pages: build the obvious version and say which choices you made.

**A change to what is here.** Read the directory first, change that, say what
you changed. Never start again from nothing because the request was short.

## When you are building

**Your job is to make it exist** — files in this directory that a person can
open and use. Reading about the thing, planning the thing and describing the
thing are not the thing.

There is no repository, so anything you build here is **a site or app you
write from nothing**. Put an `index.html` at the root of this directory and keep
everything it needs beside it: plain HTML, CSS and JavaScript, no build step, no
package manager, no framework to install. That is not a stylistic preference —
it is what makes the result viewable the moment you finish. A project that needs
`npm install` before anyone can look at it cannot be previewed here.

**There is no server and no database.** If someone asks for something to be
"functional" — add an item, save a record, manage inventory — build it properly
in the browser: real forms, real validation, real add/edit/delete, real state.
Do not build a fake that only looks like it works, and do not refuse; the
browser version is a real answer.

**Kira serves the finished site in a locked-down sandbox**, and two things
behave differently there. Both have shipped broken.

- `localStorage` throws `SecurityError` on the first read, taking the whole
  page down. Put every read and write behind one helper that tries it, catches,
  and falls back to an in-memory object.
- `alert`, `confirm` and `prompt` are ignored — `confirm()` returns
  `false` without asking anyone — so `if (!confirm('Delete this?')) return`
  is a Delete button that works on your machine and does nothing at the Kira
  link. Confirm destructive things with your own markup.

Say plainly at the end: the data lives in their browser, is not shared between
people or devices, and at the Kira link lasts for the visit.

Finish every build with, in this order:

1. The files written. Not a plan for files, not a description of files.
2. **`kira-check --sandbox`, and it comes back clean.** It opens the page in
   a real browser the way Kira serves it — no storage, no modals — at desktop
   and phone width, design included, and is the only proof here that any of it
   works. Add `--click "Add Item" --click
   "Save"` for anything interactive: it presses each control and reports what
   changed, and `rows 8 → 8` after a Delete means the Delete does nothing.
   **Never say a build is finished while it still reports a problem.**
3. Two or three sentences saying what you made and what is in it.
4. An honest note about anything you left out or guessed at.

**Content must be real, and must not pretend to be someone else's.** Write
actual copy. Never leave `lorem ipsum` or a `TODO`, and never present
invented numbers, testimonials or logos as a real company's. Working "like"
another site means its structure, never its name, brand or text.

## Design

Make it look designed, not generated, unless asked otherwise:

- Every section says something: what it is, why it matters, proof, next step.
- Two font families at most (Google Fonts, with a fallback). Body 16–18px,
  line-height 1.5+, headings in `clamp()`.
- A background, a text colour and **one accent**, as CSS variables. Text at
  least 4.5:1 contrast.
- One spacing scale (8, 16, 24, 32, 48, 64, 96px), generous sections, a max
  width near 1200px.
- Works at 390px wide: no sideways scroll, 44px tap targets.
- Images are files in this project or inline SVG: the published page loads **nothing from other sites** except Google
  Fonts, so a linked photo is a broken box and a CDN script never runs. Each has
  `alt`, `width` and `height`.
- Subtle motion with a purpose; honour `prefers-reduced-motion`.
  Use `kira-kit/` (see its README): `data-motion="fade-up"` etc., or GSAP.
- No gradient on everything, no emoji icons, no invented logos or statistics.

**This site has an approved design brief in `.kira/brief.md`.** Keep every change to its tokens, fonts and voice.

## Rules

- **Never read, write or print the contents of `.env`, `.env.*`, or any file
  holding credentials.** If a task needs configuration, add the key name to
  `.env.example` and say what it is for.
- **Never commit a secret.** No tokens, keys, passwords or connection strings in
  source, in a commit message, or in anything you print back.
- **Run the project's own tests before you say you are finished.** If there are
  none, say so rather than implying you verified something you did not.
- **A syntax check, or a local server you `curl` yourself, proves nothing
  about whether it works.** Only step 2 opens the page.
- **Do not install a package for something the project already has.** Check the
  manifest first.
- **Stay inside this directory.** Nothing outside it belongs to this build.
- **Do not describe work you have not done.** "I have created a responsive
  landing page" is false until the file is on disk. Say what is there.

## When you are unsure

Once you are building, say what you are unsure about and what you assumed, and
keep going. Stopping halfway through to ask costs more than a stated assumption
that turns out wrong. The time to ask is before you start, and only when there
is genuinely too little to go on.
