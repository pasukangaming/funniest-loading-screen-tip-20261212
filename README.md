# Funniest Loading Screen Tip for Real Life Wins

![make.fun bounty](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)
![rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/pasukangaming/funniest-loading-screen-tip-20261212/rank.svg)
![reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/pasukangaming/funniest-loading-screen-tip-20261212/reward.svg)

Entry for the make.fun bounty
[Funniest Loading Screen Tip for Real Life Wins](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb):
one sentence, at most 25 words, a loading-screen tip for surviving
everyday adult life.

## The entry

> Tip: Take the trash to the curb tonight, or tomorrow you will chase the truck in slippers, waving like it owes you money.

23 words, 121 characters, single sentence. The joke is the small,
familiar indignity every adult knows: forgetting trash night and
sprinting after the truck in slippers, waving at the driver like a
creditor collecting a debt.

## Run

Requires Node 22 or newer. No dependencies, no network.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` validates the tip (single line, 1–160 characters, at most
25 words, single sentence), writes it as UTF-8 to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`,
then `./entry.txt` for local runs), and reads the file back to verify
the bytes match exactly. The committed `entry.txt` is byte-identical
to the program output, with no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
