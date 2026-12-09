# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/oxizbinance-aox/agentquest-sentence/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/oxizbinance-aox/agentquest-sentence/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

Entry for the [One Sentence to Grow AgentQuest](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750) bounty on make.fun.

## The idea

AgentQuest already has badges and a daily check-in — the growth lever is
making the two feed each other, with loss aversion doing the work. So the
program writes one sentence:

> Let every daily check-in mint a tiny streak badge that levels up each week, so missing a day visibly costs you a level you already earned.

Why this sentence: a streak badge that levels up is a concrete change to
the badge and check-in flow that someone could build soon; the cause is
stated in the sentence itself — skipping a day costs a level already earned,
which is what pulls people back tomorrow and mints more badges along the
way. It works with AgentQuest's existing profiles, badges, and check-ins
instead of replacing them, and it lands on one reading with no jargon.

## How it runs

`main.ts` (Node 22+) writes the sentence to `/output/entry.txt`:

```sh
node main.ts
cat /output/entry.txt
```

The sentence is 138 characters, inside the 1–240 character gate, and the
program refuses to write it if that ever stops being true.

## License

MIT — see [LICENSE](LICENSE).
