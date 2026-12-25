# Breakout Starfall

**English** · [Nederlands](README.nl.md)

Smash through a wall of bricks, take down a UFO and catch the purple capsule to unleash chain lightning. Chase falling stars every third level and take on a moving boss every fifth.

<p align="center">
  <a href="https://rahoebe.github.io/BreakoutHTML/"><img src="docs/play.svg" alt="Play Breakout Starfall online" width="360"></a>
  <br>
  Play in your browser · No installation required
</p>

[![Play Breakout Starfall – the opening arena](docs/en/starfall.jpg)](https://rahoebe.github.io/BreakoutHTML/)

[Controls](#controls) · [High scores](#online-high-scores) · [Upgrades](#upgrades) · [Special bricks](#special-bricks) · [Rewards](#rewards) · [Download ZIP](https://github.com/RAHoebe/BreakoutHTML/archive/refs/heads/main.zip)

## Getting started

**Online:** [open the game](https://rahoebe.github.io/BreakoutHTML/) and click **Play** or press Space.

**Offline:** [download the ZIP](https://github.com/RAHoebe/BreakoutHTML/archive/refs/heads/main.zip), unzip it and open [index.html](index.html) in a modern browser. All the graphics, music and sound effects are embedded in that one file.

You start with three lives. Keep at least one ball in play and clear every brick to advance. Bounce the ball off the center of the paddle to send it almost straight up. Use the edges for sharper angles.

## Controls

| Action | Mouse or touch | Keyboard |
| --- | --- | --- |
| Move the paddle | Move the mouse or drag a finger | ← → or A / D |
| Launch or release a held ball | Click or tap the arena | Space or Enter |
| Pause and open the guide | Pause or question mark | P or Esc |
| Switch audio mode | Speaker | M |
| Toggle fullscreen | Top-right corners icon | F |
| Cycle ball trails | — | C |
| Choose a reward | Click or tap a card | 1, 2 or 3, or ← → and Enter |
| Restart after game over | Play again | R outside the name field |

**Gamepad:** steer with the left stick or D-pad. Use the bottom face button (A on Xbox) to launch or confirm, and Start to pause. Choose a reward with left/right on the D-pad.

**Sound:** press P to adjust the music and effects separately from 0 to 125%. The default mix is 70% music and 100% effects. M cycles through music with effects, effects only and mute.

**Language:** English is the default. Choose **Nederlands** on the title screen or in the pause menu. Your browser remembers your choice. Direct links: [English](https://rahoebe.github.io/BreakoutHTML/?lang=en) · [Nederlands](https://rahoebe.github.io/BreakoutHTML/?lang=nl).

## Online high scores

Open **★ High scores** on the title screen or in the pause menu to see the global top 10. After Game Over, enter a nickname and choose **Submit** to share your nickname, score and level publicly. Choose **Play again** to skip sharing.

The board keeps the best result per nickname, ignoring capitalization. A higher level breaks a tie. No account is needed, so names are not reserved and scores are not independently verified. Pick a nickname you are comfortable sharing. The downloaded game keeps only a local top five.

## Upgrades

Catch a tumbling capsule on your paddle. A **Perfect** catch near the center gives you 25 extra points per active ball. Check the bottom of the arena for active powers. Catching the same timed upgrade again resets its timer.

| UFO incoming | Chain lightning on pickup |
| :---: | :---: |
| ![Two balls and twin cannons under a passing UFO](docs/en/ufo.jpg) | ![A purple bolt arcs from the paddle to three bricks](docs/en/bliksem.jpg) |

**The UFO** first appears after eight seconds if there are at least four bricks left. Hit it with a ball or cannon shot for 250 points. Catch the purple capsule to fire a bolt from your paddle. Sparks around your balls show when they can trigger more lightning.

| Icon | Capsule | Effect |
| :---: | --- | --- |
| <img src="docs/icons/arc.png" width="28" alt=""> | **Chain lightning** | Strikes the nearest vulnerable brick and up to two neighbors. For **10 s**, ball hits can arc to three more bricks each. |
| <img src="docs/icons/gun.png" width="28" alt=""> | **Twin cannon** | Fires automatically from both ends of your paddle while a ball is moving. Lasts until the end of the level. |
| <img src="docs/icons/auto.png" width="28" alt=""> | **Rapid fire** | Replaces the twin cannon with a faster version for the rest of the level. |
| <img src="docs/icons/clone.png" width="28" alt=""> | **Split shot** | Each shot splits into three for **12 s**. Grants a cannon if you need one. |
| <img src="docs/icons/bomb.png" width="28" alt=""> | **Sticky bomb** | Shots stick to bricks and explode just over half a second later. Lasts **12 s** and grants a cannon if needed. |
| <img src="docs/icons/turbo.png" width="28" alt=""> | **Overdrive** | Rapid fire, a faster and slightly wider paddle, and double brick points for **12 s**. |
| <img src="docs/icons/multi.png" width="28" alt=""> | **Multiball** | Doubles the balls in play up to four. Worth 250 points if you already have four. |
| <img src="docs/icons/fire.png" width="28" alt=""> | **Fireball** | Balls pierce bricks and break armor in one hit for **12 s**. |
| <img src="docs/icons/wide.png" width="28" alt=""> | **Wide paddle** | Adds 50 units to your paddle width for **12 s**. |
| <img src="docs/icons/magnet.png" width="28" alt=""> | **Magnet** | Holds returning balls for **12 s** of magnetic play. Move and launch again. |
| <img src="docs/icons/slow.png" width="28" alt=""> | **Slow motion** | Slows balls, moving bricks, UFOs and falling capsules for **12 s**. |
| <img src="docs/icons/pull.png" width="28" alt=""> | **Attraction** | Pulls falling capsules toward the paddle for **12 s**. |
| <img src="docs/icons/shield.png" width="28" alt=""> | **Safety net** | Bounces one missed ball back. Stack up to three nets, then earn 150 points per extra net. |
| <img src="docs/icons/life.png" width="28" alt=""> | **Extra life** | Adds one life, up to five. At five lives, get 500 points instead. |
| <img src="docs/icons/bonus.png" width="28" alt=""> | **Star** | Awards 50 points per active ball. Four balls make one star worth 200 points. |
| <img src="docs/icons/shard.png" width="28" alt=""> | **Crystal** | Adds one crystal toward your next ball trail. |

## Special bricks

A white symbol on a dark badge tells you which capsule will drop. A marking directly on a brick tells you how it behaves.

| Brick | Type | How to clear it |
| :---: | --- | --- |
| <img src="docs/bricks/power.png" width="60" alt=""> | **Upgrade brick** | Break it and catch the capsule shown on the brick. This one drops Multiball. |
| <img src="docs/bricks/boom.png" width="60" alt=""> | **Explosive** | Exactly one per level. The blast hits surrounding bricks. |
| <img src="docs/bricks/armor.png" width="60" alt=""> | **Armor** | Takes two hits. Look for a crack after the first. A fireball breaks it in one hit. |
| <img src="docs/bricks/guard.png" width="60" alt=""> | **Shield brick** | Protects nearby bricks beside and above it. Approach from below to break the shield first. |
| <img src="docs/bricks/move.png" width="60" alt=""> | **Moving brick** | Slides along its row. Aim ahead of it. |
| <img src="docs/bricks/ghost.png" width="60" alt=""> | **Ghost** | The ball passes through while it is faded. Hit it when fully visible. |
| <img src="docs/bricks/regen.png" width="60" alt=""> | **Regenerator** | Land two hits within four seconds or it heals. |
| <img src="docs/bricks/split.png" width="60" alt=""> | **Splitter** | Breaks into two smaller bricks. Clear both to finish the level. |
| <img src="docs/bricks/switch.png" width="60" alt=""> | **Switch** | The first hit activates linked bricks, the second deactivates them. The third destroys the switch and leaves them active. |
| <img src="docs/bricks/link.png" width="60" alt=""> | **Linked brick** | Look for a gold dot. When the brick is faded, hit the switch first. |
| <img src="docs/bricks/chest.png" width="60" alt=""> | **Treasure** | Awards two crystals and drops an extra life, Overdrive, Sticky bomb, Multiball or Fireball. |

| The core · every fifth level | Star shower · after every third level |
| :---: | :---: |
| ![Moving boss with an orange core and health bar](docs/en/kern.jpg) | ![Golden stars fall toward the paddle in a bonus round](docs/en/sterrenregen.jpg) |

**The core** is a moving boss. A ball hitting its orange center deals three damage instead of one. The boss moves faster at half health and explodes when destroyed.

**Star shower** lasts nine seconds. Catch as many of the fourteen stars as you can for 100 points each. Catch ten for three extra crystals. Missing a star costs no lives.

## Rewards

**Combo.** Every five broken bricks raise your multiplier by one step, up to ×6 at 25 bricks. A bounce off the paddle or a safety net resets it. Active balls multiply your points too: at ×3 with two balls, a normal brick is worth 10 × 3 × 2 = **60 points**.

**Challenges.** Check the bottom left for your goal: catch three upgrades, land a 12-hit combo, clear the level in 75 seconds or avoid losing a life. Success earns 1,000 extra points and a bonus crystal. Finishing a regular level earns one crystal, and a boss level earns three.

**Three stars.** Earn one for finishing the level, one for clearing it in under 100 seconds with at least two lives left, and one for completing the challenge with a best combo of at least eight.

**Pick one of three cards** for the next level:

| Card | Reward |
| --- | --- |
| Wide paddle | Adds 12 units of width per card for the rest of the run, up to 48 extra. |
| Score boost | Adds 15% to brick points per card for the rest of the run. |
| Resupply | More upgrade bricks in upcoming levels. |
| Spare life | One extra life. |
| Double net | Two extra saves. |
| Crystal stash | Four crystals for your collection. |
| Score pack | 1,500 points if too few other choices remain. |

**Ball trails.** Start with Ice, then unlock Gold at 10 crystals, Plasma at 30 and Spectrum at 60. Press **C** to switch. Your browser remembers your crystals, trail, language, sound settings and local top five when storage is available. Games in progress are not saved.
