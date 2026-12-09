# Roadmap

Arms is a coat-of-arms maker that follows the rules of heraldry, at arms.eurth.org: pick a shield, a field, an ordinary and charges, and it writes the blazon, checks the rule of tincture and draws the arms. Type a blazon and it draws that instead. It is door 1 of Eurth's 2026 advent calendar and opens on 10 December 2026 at 00:00 Europe/Brussels. It is Flagwright's sister tool and should feel like it.

Three parts: what comes next, what each release added (newest first), and what's not planned.

## Where to pick up

**28 November 2026.** Arms is built, caught up with the handbook, and waiting for its door. The handbook moved from `@eurth/style` 1.1 to 1.11 after Arms was first finished, and asked for things Arms didn't have; on 28 November it was read again from the top and Arms was brought up to it (the section dated 28 November below says what changed). Everything in the brief is done, and all of the handbook's checks pass on this machine: `npm run check` (pages and components), `npm run build`, `npm test` (215 tests, among them the handbook's own suites on the built site, the "Adopted" checks included), `npm run axe` (13 pages, both themes, no findings) and `npm run smoke`. CI holds the deploy back until the door. The launch workflow is set for 22:30 UTC on 9 December and waits for `LAUNCH_AT`. **Next: the short list under "Before the door" below.**

**10 December 2026.** Arms is live at arms.eurth.org: the door opened on time, at 00:00 in Brussels (23:00 UTC on the 9th). The shield now stays in view while you scroll (the section dated 9 December below); it was pushed ten minutes before the door, CI's deploy waited for the door, and it went live at 23:00:53 UTC, straight after the launch. All four pages answer. **Next: delete `.github/workflows/launch.yml`, and Stijn to look at the pinned shield in Safari and on a real phone, which were not tested.**

The handbook keeps moving: `@eurth/style` arrives by itself on the nightly run, and from 1.11.0 its tests can turn CI red without Arms changing. Before saying Arms is ready, run `npm ci`, read `node_modules/@eurth/style/HANDBOOK.md` and that package's `roadmap.md` again, and look at the open issues of eurth-org/eurth-arms (issue 1 listed what 1.4 to 1.11 asked for; it was closed on 28 November, with all eight points done).

Astro 7 needs Node 22.23 or newer, and the default `node` on Stijn's machine is older: put a newer one first on the PATH. On 22 November Homebrew's Node 26 would not start (it wanted a `simdjson` library a Homebrew update had replaced; `brew upgrade node` should mend it), and `/opt/homebrew/opt/node@24/bin` builds and tests Arms without trouble.

What a new session should know:

- **The engine is in `src/arms/`** and has no browser or framework in it. `armsSvg(arms)` draws, `blazon(arms)` writes, `parseBlazon(text)` reads, `checkTincture(arms)` checks, `describeArms(arms)` describes, `compact`/`expand` are the link, `toSection`/`fromSection` the profile, `randomSimple`/`fromSimple` Simple mode and Random. The README has the full map.
- **The lions and eagles are not ours.** On Stijn's word (14 November) they are heraldic art from Wikimedia Commons: Sodacan's lions (CC BY-SA 3.0) and two public-domain eagles, in fourteen attitudes. `art/commons/README.md` lists every file, author and licence; `NOTICE` says what is under which licence; `tools/beasts.py` converts them. This sets three duties for the site, all met: the credit in the footer's "With thanks" on every page (`src/components/ArmsPage.astro`), a notice beside the downloads when a design has a lion in it (`creditsFor(arms)`), and loading each beast's drawing only when it is needed (the fourteen drawings are about 450 KB of path data).
- **`npm run sheet`** writes a contact sheet of everything the engine draws to `sheet/` (not committed), for checking the drawing by eye.
- **Every page is `src/components/ArmsPage.astro`** around its content: the suite's `Page` with the mark in front of the name and the lions' and eagles' lines of the footer's "With thanks". A new page starts from it, never from `Page` itself.
- **The mark is `src/assets/mark.svg`:** a heater shield in eurth-blue carrying the Eurth yurt, on Stijn's word (28 November). `npm run images` makes the favicon, the home-screen icons and the sharing image from it.
- **Pictures on written pages are `Shield.astro`,** which shows one of the figure files the build writes. It stops the build if asked for arms no guide page, glossary entry or template shows.
- **The link format is frozen at version 1:** the order of the model's lists (shapes, lines, divisions, attitudes and so on) is part of it. Only ever add to their ends; a test holds them still.

Waiting on others:

- Nothing. @eurth/style 1.11.0 and @eurth/profile 1.0.1 are released and installed. The profile's `arms` section already holds what the brief asks for; Arms adds one key of its own, `shape`, which the schema allows.

Answered by Stijn, or settled by the brief:

1. **The drawn charges:** the beasts come from Wikimedia Commons (above). Stijn confirmed on 15 November that Sodacan's lions stay, share-alike licence and all (CC BY-SA 3.0). The mullet, crescent, roundel, annulet, fleur-de-lis and the emu are drawn here.
2. **The mock-up's Crest tab and "Add to country card" button:** no Crest step in v1; the button is the profile's "Save profile" until Card's door opens on 24 December. (Assumed from the brief; say if not.)
3. **Template nations:** invented names, sharing the suite's example nations (Hesperwick, Vantmoor, Calderwyn, Hohenfels, Ostaril). (Assumed; say if not.)

## Next

- **The launch holds its own door (5 December 2026).** GitHub starts scheduled runs hours late, so `launch.yml` is now scheduled every half hour from noon on 8 December to noon on 10 December, and the suite's doorkeeper (`@eurth/style` 1.16.0) lets the first run that arrives hold the door and open it at 00:00 on the minute. Nothing to do by hand on the night. Still to do once: a rehearsal, `gh workflow run launch.yml -f rehearsal=+4`, which walks the whole path with a pretend door and deploys nothing.
### Before the door (10 December 2026, 00:00 Europe/Brussels)

- **Stijn to look it over:** `npm run preview`, then http://localhost:8787. Above all the mark (a plain eurth-blue heater shield with the white yurt), and the three things assumed rather than asked: no Crest step, "Save profile" in place of "Add to country card", and invented template nations.
- **Launched on time (10 December).** Still to do: delete `.github/workflows/launch.yml`; its last scheduled runs see the open door and stop without an error until noon on the 10th.
- **The pinned shield in Safari and on a real phone:** it was tested in Chromium only, at eleven window sizes.

### After launch

- **Wide beasts drawn larger:** three lions passant in pale are sized by the circle each must fit, and could fill more of the shield's width.
- **The full achievement:** helm, crest, mantling, supporters and a motto scroll around the shield.
- **Hatching:** the arms in black and white with the engravers' lines and dots for each tincture, as a view and a download.
- **Marshalling in the maker:** impale or quarter two finished arms.
- **Cadency marks** as charges: the label, and the marks for younger sons.
- **More of everything:** bend sinister, pall and the diminutives (bars, pallets, bendlets); lines nebuly, dovetailed and raguly; more attitudes (regardant, eagle close and volant) and more beasts from Wikimedia Commons (griffin, stag, boar, horse, dragon); more furs (ermines, erminois, pean, counter-vair); counterchanging.
- **The picture in the wikitext:** the Export card writes an IIWiki section with the blazon, the parts and room for the symbolism; it could also name the picture's file, once the visitor has uploaded it.
- **The link to Card,** once its door has opened.

## 9 December 2026: the shield stays in view

On Stijn's word, an hour before the door: the preview should stay visible while you scroll, on desktop and on a phone, as Flagwright's flag does.

- **The shield is pinned while you build.** On a wide screen (over 900px, and at least 640px tall) the right-hand column (the "Your arms" card and its downloads) sticks under the suite's pinned name line. The shield takes the height the window has left after the rest of the column, which is measured, so the column fits the window whatever the blazon's length; if even a 120px shield leaves it too tall, the column scrolls by itself. On a phone, a narrow window or a short one there is one column: the shield comes first and stays pinned above the steps, small, with its blazon beside it. Jumps and keyboard focus land below it (`scroll-padding-top` follows the card's real height).
- **A pinned grid item is held by its whole grid, not by its own cell.** The first try had the pinned column and the "Save & share" and "Export" cards in one grid, and the column slid over those cards at the end of the scroll (Stijn caught it). So the steps and the arms have a grid to themselves (`.work`), and the two cards follow it. To check a change here, scroll the whole page at several window sizes with a long blazon that has a lion in it, and look for any card over another: one screenshot at the top proves nothing.
- **The blazon is written on the shield's card,** so it changes in view as you build. The Blazon card (Copy blazon, "Or type a blazon") moved to the left column under the rule of tincture: everything that changes the arms is on the left, and the arms are on the right the whole way down.
- **A link on the shield's card says whether the rule of tincture is kept,** with a word and an icon, and jumps to the rule's card and its fixes. It is what Flagwright's score beside the flag is.
- Where it lives: the markup and the styles at the foot of `src/ui/Maker.svelte` (`.work`, `.result`, `.stage`, `.picture`; the `@media` blocks say which layout is which).

## 2 December 2026: About, in Arms's own words

`@eurth/style` 1.15 gave every page of every tool an About window: the About pill in the blue bar, the "?" button on the name's line and the ? key open it. The window is the suite's; what it says about Arms is Arms's own.

- **What Arms does, in two paragraphs** (`about` in `eurth.config.mjs`): what you choose and what comes back, the rule of tincture and its fix, and where to begin. Until now the description written for search engines stood in.
- **No shortcuts to list:** Arms listens for no key of its own. The arrow keys in the row of steps are that row's own keyboard operation, not shortcuts, so there is no `keys` and nothing for the window's single-key switch to turn off.
- **`@eurth/style` 1.15.1 and `@eurth/profile` 1.1.1** installed, as the nightly run would.

## 28 November 2026: caught up with the handbook (0.2.0)

The handbook was read again from the top before launch. Between `@eurth/style` 1.1 and 1.11 it had gained a good deal, and Arms now has all of it.

- **A mark of its own:** a heater shield in eurth-blue carrying the Eurth yurt, in place of the yurt on its blue disc. It stands in front of the name on every page, the 404 page too, and is the favicon, the home-screen icon and the mark on the sharing image. A test holds the yurt to the suite's own drawing, and the shield to the maker's own heater.
- **The maker in sections:** the four steps are four cards under numbered headings with icons (Shield, Field, Ordinary, Charges), each with a line of help; the rule of tincture has a card of its own. The result side is built the same way: "Your arms" and "Blazon".
- **Random that asks once:** the suite's `RandomButton`. It rolls straight away on untouched arms, and asks the first time there is something to lose. "Start again" turns red when it would clear something, and says so.
- **"Save & share" and "Export":** two cards across the foot of the maker. The share row has Copy link, Share, Copy picture, Copy description, the new Copy Markdown, and the profile's Load and Save. Export hands the arms over as text: Markdown (for the forum), the blazon as plain text, wikitext for IIWiki (the blazon, the parts as a table, room for the symbolism) and JSON. Each ends with the link that brings the arms back, credits Sodacan where there is a lion, and writes a typed name literally, so it can never become markup.
- **"Download as"** beside the picture: SVG, PNG and WebP. A browser that can't make WebP saves a PNG, and the file is now named for what it is.
- **Written pages on the suite's parts:** the guide's front page, its eight parts, the glossary and the templates each open with the shared page head and a picture, and end by sending the reader on. The guide's text has "On this page" beside it and a tip that every picture opens in the maker; six figures now say "Does." or "Doesn't.". Glossary terms and templates are the suite's cards and tiles, and the glossary's pictures open in the maker too.
- **Own lines in "With thanks":** the lions' and the eagles' makers and licences, and Flagwright, on every page.
- **Animated icons** where something happens: downloads, Copy blazon (a tick for a moment), Draw it, and the rule's verdict, which draws itself again when it changes.
- **Put right on the way:** a stray space after links in the guide's text and in the glossary's "See also", which newer builds had started to show; `npm run check` now checks the Svelte components as well as the pages, as the starter does, and the type errors it found in the maker are fixed.
- **215 tests,** with the export formats, the mark and the footer's credit on every built page among them.

## 15 November 2026: built, and waiting for its door (0.1.0)

The first version. It goes live on 10 December 2026.

**The site**

- **The maker:** Simple mode (a shield, a field, an ordinary, a charge) and Advanced mode (lines of partition, a chief and a bordure beside the ordinary, charges on the ordinary and on the chief, attitudes, points and arrangements); Random; undo, redo and start again.
- **The blazon, live:** written under the shield as the design changes, with a button to copy it; and a box to type one, which is drawn or answered with what couldn't be read.
- **The rule of tincture, live:** a status line with a word and an icon, each finding in a sentence with its own fix, and "Fix all".
- **Taking it away:** the design in the link (`?d=1.…`, or `?blazon=…` for a typed one); SVG, PNG and WebP from 320 to 3840 pixels wide and in the six sharing sizes; Copy link, Copy picture, Copy description and the Share dialog; the Eurth profile file, loaded and saved.
- **Credit where it is due:** a notice beside the downloads when a lion is in the picture, the footer's line, and a section on the guide's front page.
- **Pages for search engines and newcomers:** the maker with how-to and questions; the guide's front page and eight parts, each with sources and its date; the glossary; the templates. Structured data on each, a sitemap, `robots.txt`, `llms.txt`, and a sharing image.
- **Delight:** a newly placed charge settles onto the shield with a small drop (and a soft knock, once sound is on); "Or, an emu proper" draws an emu and gets a word from the herald.
- **The kit:** from @eurth/style's starter (1.1.0): the shared shell, tokens only, the strict Content-Security-Policy, the service worker, the web manifest, and the CI, nightly and launch workflows. The beasts' drawings are fetched one at a time, as a design first needs them; the 163 figures are files of their own, loaded as they scroll into view.

**The engine**

- **Tinctures:** two metals, five colours and two furs, painted flat, with azure in Eurth's blue and lightness set so that red and green, gold and green, and blue and purple can be told apart without their hue.
- **The model:** six shield shapes; plain, divided (ten ways) and patterned (four ways) fields; seven principal ordinaries with a chief and a bordure beside them; five lines of partition; charges on the field, on the ordinary and on the chief, one to six, in nine arrangements.
- **Charges:** mullet (five, six or eight points), crescent, roundel, annulet and fleur-de-lis drawn here; lions in twelve attitudes and eagles in two, from Wikimedia Commons; 99 modern charges from Font Awesome Free; and one emu.
- **The blazon, both ways:** written in the herald's order in one fixed style, and read back by a forgiving parser that says plainly, and where, what it can't read. Every blazon the writer can produce reads back to the same arms.
- **The rule of tincture:** every layer checked against what it lies on, each finding with a word, a sentence and a one-click fix.
- **Drawing:** one function from arms to SVG. Charges settle into the room the shield, the ordinary, the chief and the bordure leave them, so a design keeps working when the shield changes shape. Pictures that use a beast carry its author and licence.
- **In plain words:** a description of any arms without heraldry's terms.
- **Simple mode and Random:** arms in four choices; random arms that always respect the rule.
- **Saving:** a compact, versioned form for the link that says only what differs from the default arms; a typed blazon as a link; the profile's `arms` section, written and read back.
- **24 templates** for invented nations, each with its blazon as the source.
- **The guide,** eight pages with sources: tinctures, divisions, ordinaries, charges, blazon, marshalling, cadency, and designing arms for a fictional nation; every figure a blazon the engine draws.
- **The glossary:** 121 terms, 83 with a figure.
- **118 tests,** among them a thousand random arms through the writer and parser, the tincture check rule by rule, and every template's blazon read back word for word.

## Not planned

- **Accounts, a gallery, or arms kept on a server.** Arms live in their link or the profile file; nothing is stored, in the browser either.
- **Real arms as templates.** Templates are arms of invented nations. Real arms belong to real people, cities and states, and in some countries bearing them is a matter of law.
- **Granting or registering arms.** Arms is for fiction. The guide says where real grants come from.
- **The whole of blazon.** The parser reads the subset the maker can draw, and says plainly what it doesn't know, rather than guessing at the rest.
- **AI-generated charges.** Every shape is drawn by code or by a person, as on Flagwright. The lions and eagles are by heraldic artists, from Wikimedia Commons.
- **Art we may not pass on.** Only public-domain work and work whose licence allows re-use and changes (CC0, CC BY, CC BY-SA). Nothing marked non-commercial or no-derivatives, however good the lion.
- **Lettering on the shield.** Mottoes belong on the scroll, which is on the list above.
- **Trackers and analytics.**
