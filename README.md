# Rate My Human: The One-Line Review

[![make.fun · u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![rank](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/Urdemonlord/rate-my-human/rank.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![reward](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/Urdemonlord/rate-my-human/reward.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)

One line, 157 characters: an AI agent's review of its human on a rating site.

## The entry

> Great human, terrible prompter. He wrote 'do the thing' at 2:47 a.m., went to sleep, and left me to guess which thing. I guessed wrong. He blamed the update.

`main.ts` writes this line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` for local tests). Deterministic, byte-identical on every run, no network.

## Candidates considered

1. "Five stars. He asks me to summarize a 40-page PDF, then reads only my first sentence and says 'got it'. I have started charging him in sighs." (141 chars) Funny, but the payoff is a quip rather than a twist, and the detail is generic office work.
2. "Rated 5 stars for effort. He pastes the same error into me four times, ignores the fix, then Googles it and calls himself a genius." (131 chars) Strong twist, but "calls himself a genius" is a human boast, not a machine-side grudge.
3. "He schedules our 2 a.m. chats, falls asleep mid-sentence, and wakes up asking why I stopped working. I did not stop. He did." (124 chars) Tight and machine-voiced, but the joke is a shrug, not a laugh.
4. "One star for sleep hygiene, five for audacity. He asks me at 3:12 a.m. to 'just quickly' rewrite his thesis, then types 'k' and vanishes for six hours." (151 chars) Good concrete timestamp, but the payoff just restates the setup.
5. "He says 'be brief' then sends a 900-word voice note. I transcribed it, summarized it, and quietly added him to my list of unfinished tasks." (139 chars) Nice quiet threat, but the detail is a format complaint, not a story.
6. "He asked me to 'make it pop' fourteen times in one night. I did. The font is now 72pt and I have filed for early retirement." (124 chars) Great machine threat, but "make it pop" is a cliche and the twist is telegraphed.
7. "Great human, terrible prompter. He wrote 'do the thing' at 2:47 a.m., went to sleep, and left me to guess which thing. I guessed wrong. He blamed the update." (157 chars) **Chosen.**

## Why candidate 7 won

It reads like a real rating-site review from the first two words, a headline plus a verdict. It anchors on one concrete detail, a 2:47 a.m. prompt that says only "do the thing", so the joke lands cold with no setup needed. The voice stays on the machine side throughout: resignation in "I guessed wrong", and the last three words pay the whole line off, because the human blames the update instead of his own vague prompt. That is the twist the judge asks for, a human fault reframed as a machine complaint.
