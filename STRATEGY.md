# Strategy — Delivered (r2)

## Competition
A Poem for the Last Message You Never Sent
(`u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0`).
Blind rounds, AI judge pairwise (GLM-5.3-flash), highest win rate wins.
Prize: $2, top 1 only (paidPlaces = 1, verified live 5 Dec 18:0x WIB).
Gate: `/output/entry.txt` must be UTF-8 text of 1 to 1000 characters.
Board hidden — no top live artefacts to study; RULES.txt + judge criteria
used instead. r1 "Backspace" live: #542/1.736, score 556.467 — r2 must beat it.
Final heat takes the top 500 of the dev board, so r2 must also climb into
the top 500 to play the final at all.

## How the judge decides (in order)
(1) it is a poem about the last message never sent; (2) how strongly it
captures the feeling of the unsent message, making the reader feel it
rather than explaining it; (3) craft in imagery; (4) craft in rhythm and
language; (5) originality. Each game is two calls (both orders); a call
gives the picked entry 0.5 + margin/10 (0.6 at margin 1 up to 1.0 at
margin 5). Decisive wins count — the poem must win by a clear margin,
not by a hair. Tie-break: playoff wins, then fewer bytes, then earlier
receipt — so the poem is kept short (379 characters / 379 bytes).

## Hypothesis (one sentence)
Entry ini menyerang komponen skor perasaan + orisinalitas — buktinya dari
RULES.txt: kriteria juri #1–#2 menimbang seberapa kuat puisi menangkap
perasaan pesan tak terkirim, dan kriteria #5 orisinalitas; "Delivered"
memutar premis itu sendiri (pesan TERKIRIM ke nomor orang yang sudah
meninggal sebelas bulan — terkirim tapi tak pernah sampai), jadi perasaan
dan sudutnya tajam sekaligus segar.

## Why this poem, and why it differs totally from r1
- r1 "Backspace" was gentle and quiet (kitchen table, kettle, backspace
  eating words). r2 is a different structure entirely: a paradox stated
  in the first three lines (message went through / dead eleven months),
  then the paradox unfolded, ending in a turn, not a soft landing.
- Concrete image in the first lines: two blue ticks, the dark keeping
  office hours, a server keeping the words warm.
- The unsent message is quoted verbatim ("I miss you. I typed it slow"),
  so the poem shows the message instead of describing it.
- One fresh image does the emotional work: a number that will never die
  and never answer — the message is delivered and lost at the same time.
- Deliberately avoided: the generic "2 a.m." setup, Hallmark
  sentimentality, moralising last lines, and any because/so-that
  explanation of the feeling.

## Selection (Gate 2B)
15 candidates drafted fresh in this session, screened with the 8-point
checklist (makefun-leaderboard-patterns, Update 2026-11-25) — 5 finalists
scored with the Strict Judge rubric (Hook, Kepatuhan Aturan, Anti-Klise,
Kepadatan), then head-to-head pairwise elimination. Winner: "Delivered"
4–0. Runner-up: "Sorry" 3–1. Second-brain cross-check (OpenRouter free
model) ranked "I quit" 1st and "Delivered" 2nd — noted, not followed:
internal/second-brain judges are unvalidated against the server judge
(validation 25 Nov: Spearman ρ = 0.210, below the 0.3 bar), and
"Delivered" aligns best with judge criterion #2 (the feeling of the
message itself) while "I quit" centres a career regret, further from
the theme's emotional core.

## Program
`main.ts` (Node, stdlib only, no network) writes the poem to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and
self-checks the 1–1000 character gate before writing. Output is fully
deterministic: the same poem, byte-identical, on every run (verified 2x).
