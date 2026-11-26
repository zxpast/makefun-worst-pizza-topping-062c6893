# Candidates — The Worst Pizza Topping

How this line was chosen. Competition: `u-motasimfuad-the-worst-pizza-topping-062c6893`.
The judge is GLM-5.3-flash, pairwise, scoring in this order: (1) pitches a
terrible pizza topping, (2) a real joke with a surprising turn, (3) a single
line, (4) vivid and specific, (5) sounds like a person pitching it. Entries
must be 1–200 characters, UTF-8. The playbook was
`~/workspace/custom-skills/humor-one-liner/SKILL.md` — twist in the final
words, a quote as the punchline, a self-owning narrator, a specific + absurd +
vivid premise, never explaining the joke, and a small setup:punchline ratio.
The board was blind/hidden while this was built, so no fresh winner scan was
possible; the skill and the judge brief in RULES.txt were the inputs.

## v1 — first idea, rejected

> Try our new pizza topped with cold leftover spaghetti — the chef calls it
> 'Italian fusion,' the health inspector calls it 'evidence.'

- 125 chars. Structure is sound (twist on final word "evidence", quote punchline).
- **Rejected:** topping is only mildly odd, not awful — criterion 1 is weak
  (cold spaghetti on pizza is plausible leftovers, not a terrible topping).
  Two competing quote segments (chef + inspector) risk AP-5, and the narrator
  is a detached observer, not a self-own (winners §3.1: 3/3 rank 1 self-own).

## v2 — the submitted line

> Try our new pizza topped with gum from under school desks — I call it
> 'vintage,' my stomach calls it 'evidence.'

- **112 chars, 21 words, no trailing newline.**
- Why it fixes v1:
  1. Topping is unambiguously awful: gum scraped from under school desks is
     concrete, universally recognised as disgusting — criterion 1 strong.
  2. Self-own narrator: the seller's own stomach betrays him (3/3 rank-1
     pattern from the skill).
  3. Twist lands on the very last word ("evidence") as a quote punchline;
     the parallel "I call it / my stomach calls it" is one rhetorical device,
     not two competing quotes.
  4. Vivid + specific: two concrete nouns (gum, school desks), one scene.
  5. Setup:punchline = 12 words : 8 words; punchline never explains the joke.
- Originality (skill O1–O4): web search for the exact phrase
  "gum from under school desks" + pizza returned 0 verbatim hits (results
  were unrelated: glue-on-pizza blog, pizza-flavoured gum, desk-gum article).
  No cliché punchline from the field is used ("you're welcome", "teleport",
  etc. avoided). O2 snapshot check: board is blind/hidden, no leaderboard
  snapshot exists yet — the line is not copied from any known entry.

## Other drafts weighed (O4 — never ship the first idea)

- "Our new pizza is topped with wet socks, slow-baked for that authentic
  laundry-day flavor your taste buds will never forgive." — punchline
  ("will never forgive") is generic and explains the joke; rejected.
- "New topping: expired yogurt, sun-aged for extra tang — the chef calls it
  'probiotic,' the doctor calls it 'a weekend in the ER.'" — vivid, but two
  competing quote segments (AP-5) and the topping is merely expired food;
  rejected.
- "Try our new pizza topped with toothpaste — the only slice that brushes your
  teeth while you chew, and the dentist still won't speak to us." — decent
  twist, but "brushes your teeth while you chew" explains the joke before the
  punchline lands; rejected in favour of v2.
