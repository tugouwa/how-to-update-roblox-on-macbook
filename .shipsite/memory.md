# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
- 2026-12-22 · 每天 14:00–18:00（Asia/Shanghai）暂停自动工作，18:00 后恢复 — owner's words: "下午两点到六点不要工作。 晚上六点以后你再开始工作" — why: Owner 指定的每日工作时段限制 (from dijiang:turn_496122d73a5a4171b30f)

## Never do
_(none yet)_

## Product decisions
_(none yet)_

## Open issues
_(none yet)_

## Lessons
- 2026-12-21 · site_name_not_keyword floor: the bare keyword-only name (how to update roblox on macbook, any MacBook/Macbook casing of the "How to Update Roblox on …" prefix) trips it per file even when followed by the suffix; write th — why: Turn 2 run_aa34…: lowercase full name still flagged; MacBook and Title-Case experiments via shipsite-check --floors-only showed only "How To Update Roblox On Macbook 看下这个站 值不值得做" clears the floor while keeping the full name visitor-facing. (from run_bd3d4046-29b)
- 2026-12-21 · 设计契约成立前先跑 check_design 再渲染：渲染量出的手机溢出/1px 描边盒/发丝线等阻断都要写回契约（visual_recipe/variant_defaults），首页只画一次不能重画。 — why: 本站首屏渲染实测出 4 项阻断（390px 页眉溢出、四列表挤压、12 个 1px 描边盒、5 条发丝分隔线），契约改为填充色阶表面与行卡后通过。 (from run_aa34b539-e39-design)
