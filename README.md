# DrawMusic

A score editor in one web page, in the spirit of Sibelius and MuseScore, with things they can't do: graphical notation you draw by hand, composition tools that generate and harmonize, and bars read from a photo. Everything runs in your browser and nothing is uploaded, except photos you choose to send to Claude.

Engraving is done by [Verovio](https://www.verovio.org), loaded from a CDN.

## Where things are

| Tab | Contents |
|---|---|
| **Write** | durations · letters C–B · Rest, +Chd, Tie, Slur, Gliss, Grace, ⌫ · V1, 3:2, n:m, ✂ Split, Join, staff menu · Copy, Cut, Paste, Rpt, 🎹 Piano |
| **Pitch** | ♯ ♭ ♮, semitone ↑ ↓, Oct ↑ ↓ · +¼ −¼, cents, ♯⇄♭ Respell · intervals +3 … −8 |
| **Marks** | articulations, Text, remove marks · dynamics · cresc, dim, 8va, More… · tr, mordent, turn, arpeggio, breath, ≡ tremolo, ◇ notehead · Lyrics, Chords, Tempo…, Reh., rit., accel. |
| **Draw** | pen, exact or free, snap, dash, fill, sizes and colours, notes from drawing |
| **Score** | Instruments, Concert, Time…, Key… · +Bar, −Bar, Clef…, Repeats… · Jumps…, ♩ = (tempo and tempo changes), Go to… · ◎ Focus…, 👁 View… |
| **Tools** | Transpose, Harmonize, Generate, Transform · Again, Photo |
| **⋯** (top) | zoom −/+, fit, View…, Mixer…, Focus, Loop, Go to…, Find, sound |

Undo, Redo, Loop and Play sit next to the tabs (on a phone, on the row under them); **‹ ›** next to **⬚ Range** step through the notes.

## Help

- **? Help** (or the `?` key) explains every function in sections you can open and close: Getting around, Writing notes, Selecting and editing, Rhythm and bars, Pitch, Marks and text, Contemporary notation, Drawing, The score, Composing tools, Playback, Your scores, Sharing and export, and a table of keyboard shortcuts. A search box shows only the matching lines; Open all / Close all; the sections you keep open are remembered; What's new is one tap away. Section titles name the tab or menu they are about (Write tab, Marks tab, Scores button…), and each function carries a 📍 tag that says where to find it. The **?** button is highlighted in orange.

## Layout

- **On a computer**, a Sibelius-style ribbon at the top has five tabs: **Write · Pitch · Marks · Draw · Tools**. Undo, Redo and Play are always visible.
- **On a phone held upright**, the same tabs sit in a dock at the bottom, with buttons in a fixed grid.
- **On a phone held sideways**, the dock moves to the right-hand side so the score keeps the full height.
- Safe areas (notch, home bar) are respected. Press `?` or the **?** button for help and shortcuts.

## Writing

- **Notes:** `A`–`G` or the letter buttons enter a note and move on, at the octave nearest the previous note and with the key's accidentals applied. Set durations with `1`–`7` or the note buttons, and use `.` for a dot.
- **Rests:** `0` enters one. **Rest** mode turns the duration buttons into rest symbols.
- **Chords:** `Shift`+letter or **+Chd** adds a note to the chord.
- **Selecting:** tap a note, or a single note of a chord. Shift-tap or `Shift`+`←` `→` selects a passage. On a phone, hold a note for half a second to extend the selection to it.
- **⬚ Range (no keyboard needed):** the Range button next to the status line turns on passage selection: tap the first note, then the last (on the same or another instrument). Tools that need a passage, such as Transform and Harmonize, switch it on by themselves and open once the passage is chosen.
- **Box selection with the mouse:** press on the score and drag; a dashed box shows the area, and everything inside it is selected when you let go (several instruments give a passage across staves).
- **Colours:** the selection is blue; notes outside an instrument's usual range are orange, and selecting one says so in the status line with the range. **View…** turns the orange off.
- **Transform → Permutation:** *Shuffle the pitches* keeps the rhythm and reorders the pitches at random (optionally keeping the first and last note in place); *Shuffle the notes* reorders notes with their rhythms; *Rotate* starts the phrase from a later note. **Spread over ± 1–3 octaves** throws each note into a random octave (kept inside the instrument's range), and **Versions** writes up to four different permutations one after another. **↻ Again** makes a new random version.
- **Write it** is *in the same place* by default (augmentation, diminution, sequence and several versions are written after the selection). The dialog remembers your last choices.
- **↻ Again** with a new passage selected applies the same transformation there; with the same passage still selected it makes another random version.
- **Transform → Rhythm:** keeps the pitches and rewrites the rhythm. *Shuffle* reorders the durations; *Reverse* plays them backwards; *Long–short* turns pairs into dotted + short, *Short–long* into the Scotch snap; *Even* gives every note the same value; *Random* draws new values (simple, with dotted values, or slow); *Accelerando* and *Ritardando* move smoothly from one value to another; *Displace* starts the passage later by a chosen value; *Punctuate* turns every 2nd, 3rd or 4th note into a rest. Tuplets stay tuplets, and when the result is shorter than the passage it is written in place with rests filling the rest. **↻ Again** repeats the same rhythm change on a new selection.
- **Feathered beams** (select eighths or shorter in one bar with ⬚ Range, then Marks → More… → ⫸ Feathered beam…, or the command search): the selected notes are drawn with one main beam plus two lines that meet it at one end and spread at the other: fanning out to the right for accelerando, closing in for ritardando. The notes keep their real values (used for playback, MIDI and MusicXML); playback spaces the notes closer and closer (or further apart) within the same total time. Exported to MusicXML as a fanned beam. Open the dialog again on the same notes to switch direction or remove it.
- **Extended techniques** (Marks → More… → ⚙ Techniques…, or the command search): a palette of technique texts for strings (arco, pizz., col legno battuto/tratto, sul pont., molto sul pont., sul tasto, flautando, overpressure, con/senza sord., molto/senza vib., ric., gettato, Bartók pizz.), winds and brass (flz., slap, air, air + tone, multiph., key clicks, tongue ram, whistle tones, bisb., half-valve, harmon mute, open), voice (bocca chiusa, sprechstimme, whispered, breathy) and any instrument (ord., nat., l.v., sec., étouffé, damp, senza misura, a niente, dal niente). Where it's usual the noteheads change too (air and whistle tones ◇, key clicks and sprechstimme ×, tongue ram △, slap +), and ord./nat./arco put them back. With a ⬚ Range selected, **gradual changes** (e.g. ord. – – – sul pont.) are written with a dashed line between the two. **Clusters**: turn a chord into a cluster bar between its outer notes; every semitone in between sounds. Playback follows pizz., col legno (a short wooden pluck, or breathy for tratto), air and whistle tones (breath noise), slap, key clicks and tongue ram (short clicks), until ord., nat. or arco.
- **Aleatoric boxes** (Marks → More… → Aleatoric box…, or the command search): select a figure on one staff (⬚ Range for several notes) and box it. It can repeat *freely* (marked *ad lib.*, with an arrow to the end of a bar you choose), *×N* times, or for *≈ N seconds*. Playback loops the figure in its own time: free repeats get small random gaps, and written notes under the arrow are skipped. Tap a box in the score to change or remove it.
- **Extra staff for a passage** (Score → + Passage staff): a staff above or below any staff that appears only where it has music — an ossia, the actual sound of a passage, a hummed line, an extra action. Choose its name (written in italics at the start of each fragment), sound, clef and size (small, cue-sized, or normal); it can start with a copy of the music of that staff in chosen bars.
- **Boxed text** (Marks → Text… → Frame, or More… → Boxed text…): expression or technique text in a box, a dashed box or a circle. In Techniques… a “Put it in a box” option frames the technique too.
- **Footnotes and performance notes** (More… → Footnote…, the Footnote field in Text…, Score → Performance notes): footnote numbers [1], [2]… follow the order of the score. The performance notes page has your general notes (“-” lines become a list) and every footnote with its bar and instrument; “Add the signs used in this score” writes explanations of the special noteheads and techniques you used. It prints before the score and, if you want, before each part.
- **Inside piano and pedal techniques** (More… → Techniques…): on keys, inside, pizz. (string), mute strings (+ head), touch node and silently depressed (◇ heads), gliss. over strings, strum, scrape, e-bow, hum into the piano; Ped., sempre Ped., Ped. (until the end!), ½ Ped., senza Ped., una corda, tre corde, sost. Ped., l.v. sempre. Playback: muted and plucked strings, the harmonic an octave up for a touch node, silently pressed keys don't sound, and sempre Ped. holds the sound until senza Ped.
- **Tuplets of any kind** (n:m): any number of notes in the time of any other (5:3, 7:6, 11:8), with the number, the ratio or nothing shown and the bracket automatic, always or never. Select a note of a tuplet and open n:m again to change how it looks, remove it, or put a tuplet inside it (e.g. 3:2 eighths inside a 5:4 of quarters). MusicXML keeps both levels.
- **Cross-staff notes** (Ctrl+Shift+↑/↓, or More… → To staff below / above): notes of a piano, harp or organ staff are drawn on the other staff of the same instrument, and beams follow them; they still belong to (and play from) their own staff.
- **Hide bars, cutaway scores** (Score → Hide bars, or search "hide" / "cutaway"): hides chosen bars on chosen staves, staff lines included, so an instrument can appear only where it plays. With bars or a block of staves selected, the dialog starts from that selection. *Cutaway score* hides every bar where an instrument only rests; writing a note brings that bar back. Hidden bars show faintly while you edit (switch this off in the same dialog to see the real page) and disappear in Perform, PDF, print and SVG; bar lines are redrawn only across the staves that show. Hidden notes still play. Parts for the players show every bar; MusicXML marks hidden staves with `print-object="no"`.
- **Senza misura** (Score → Time… → ∿ Senza misura…, Marks → More…, or search "senza"): makes one or more bars unmeasured. Each has a length in seconds (1 second = one quarter in the rhythm values underneath), no time signature (it comes back after the free bars), bar lines invisible, dashed, dotted or normal, and proportional notation: notes without stems or beams, each followed by a line as long as it lasts, spaced by time on a grid of quarters, 8ths, 16ths or 32nds. In these bars:
  - **tap the score where a note should start** — the empty time there is selected — then choose the pitch as usual; writing past the end makes the bar longer;
  - **drag the end of a note's line** to make it longer or shorter (it stops at the next note; marks on it stay);
  - **Fit these bars to their notes** trims the silence at the end;
  - a **timeline** (0:05, 0:10… every 5, 10, 15 or 30 seconds) can run over the top staff, and the length or start time can be shown above each bar;
  - **playback** follows the seconds exactly, or **loose**: each note a little earlier or later and longer or shorter every time you play; the click track stays quiet in these bars;
  - turning it off lays the notes out again in ordinary bars (adding bars if needed). MusicXML export writes these bars with `<senza-misura/>` and import reads them back.
- **Coordination signs** (Marks → More…, or the search): **Cue numbers** ①②③… counting up, **Link two entries** (select the first note, press it, tap the note that comes in after it: a dashed arrow joins them; tap the arrow to remove it), **Downbeat sign** (↓) and **Fermata in seconds** (a fermata with "~5″").
- **Time-space bars** (Score → Time… → ⏱ Time-space bars…, Marks → More…, or the command search): give one or more bars a length in seconds (senza misura). Playback makes each bar last exactly that long, whatever it contains. Above the bar you can show its length (*8″*), the time it starts (*0:12*), or both; bar lines can be dashed, and the time signature hidden. "Turn time-space off" brings the bars back to beats.
- **Microphone input** (🎤 in the Write tab, next to 🎹 Piano): sing or play into the phone or computer. Each note you hold for a moment is written at the cursor with the selected duration (like typing a letter), and the cursor moves on; a new pitch starts a new note, and a short gap lets you repeat a pitch. A small bar at the top shows the note and how many cents sharp or flat you are, with a level meter. Works from about E1 to C7, follows the A4 tuning set in Sound, and doesn't play notes back while listening (so the speaker doesn't feed the mic). Stops when you tap Stop or leave the app.
- **Develop** (Tools → ✦ Develop, or search "develop"): works on whole bars of the selected passage — across instruments (a range over several staves), on one staff (a range on it), or, with one note selected, on that bar in every instrument. The key is found from the notes (or chosen).
  - *Transform the section* (in place, after it in new bars, or over the following bars): **Reharmonize** under the top line (classical, jazz, quartal, planing, clusters, spectral or negative harmony; a chord per note, beat or bar; 1–3 notes per part) · **Change mode or scale** (by scale degree, optionally on a new key note) · **Open or close the voicing** (drop 2 and 4, wide, or inner voices packed under the top) · **Swap the parts** (each line moves to the next instrument down or up, or top and bottom exchange; fitted to each range) · **Chords into figures** (the chord on each beat, half bar or bar broken into 8ths, 16ths or 32nds going up, down, up and down or at random, each note played by the instrument that had it, ringing or short) · **Figures into held chords** (each part keeps its main note per beat, half bar or bar) · **Change the texture** (repeated 8ths or 16ths, tremolo, staccato, shimmer with the note above, off-beat pulses) · **Double a line** in another instrument (octave, unison, 3rd, 6th, 10th, diatonic) · **Thin out** (melody and bass, plus the busiest inner part, or the melody only).
  - *Continue from it* (in new bars after it, or over the next bars): **Continue** (each part keeps the rhythm of its last bar; a functional progression from the last chord to a full, half, deceptive or open ending, 1, 2 or 4 chords a bar) · **Sequence** (1–4 times a step, a 3rd, a semitone or a fifth down/up) · **Develop a motif** (the end of the top line passes from instrument to instrument every half bar, bar or two bars, whole, in fragments, inverted or a mix, each entry a step lower or higher; the others hold a note or rest) · **Variation** (passing, neighbour and turn figures, light to florid, on every part or the top line) · **Answer the phrase** (the first half again, then a new ending on the tonic, dominant, relative chord or deceptively) · **Modulate** (through a pivot chord and the new dominant 7th to any key, major or minor, with the new key signature) · **Morph to a chord** (each part moves from the last chord to a major, minor, quartal, whole-tone, diminished or augmented chord, stacked fifths, a chromatic or quarter-tone cluster, a unison, or back to the first chord — by semitones, quarter tones, one part at a time, or in glissandi).
- **Closing dialogs:** the title of every dialog stays at the top while it scrolls; tap the title or its ✕, or anywhere outside the dialog, to close it without changes (like Cancel).
- **Choosing instruments by section:** in the instrument checklists (Generate, Harmonize), the instruments are grouped by section (woodwinds, brass, percussion, keyboards and harp, contemporary, voices, strings). Each section has a box that ticks or clears all of it (half-ticked when only some are), and quick buttons choose All, None, or Only one section.
- **Ensemble generation** (Tools → Generate):
  - *Cluster or drone spread over the ensemble*: tick the instruments taking part (strings, winds, choir, anything pitched), choose the harmony (chromatic, scale, quarter-tone or whole-tone cluster, stacked fifths or fourths, the key's chord, or a harmonic spectrum with one partial per instrument), notes per instrument (1–4), a close band or each instrument in its own register (instruments in the same register share the tones instead of doubling them), the register, length, entries (together, bottom up, top down, random, with a gap of half a beat to a bar) and dynamics (pp held, dal niente crescendo, or a pp < f > pp swell). Notes are kept inside each instrument's range. Each generation (and ↻ Again) varies the voicing: where the band sits and which tones or partials each part takes.
  - *Melody with harmony or counterpoint for the ensemble*: generates a melody (scale, key, shape, rhythm, register as for a phrase) on the staff you choose, and the other ticked instruments get a chorale (a chord on every note), chords on the beats, held chords once a bar (in the Harmonize styles: classical, jazz, quartal, planing, clusters, spectral; 1–3 notes per instrument), counterpoint note against note, free counterpoint with their own rhythms (consonant on the beats, stepwise, no parallel fifths or octaves, cadence on the key note), or imitation (the melody enters again on each instrument every half bar, bar or two bars, at the octave or the fifth).
- **Harmonize over many instruments**: "Chords go to → Spread over the other staves" shares each chord out over the ticked staves, high to low, with the lowest taking the bass; "Notes per staff" (1–4, or as the style wants) also limits the chords written on the same staff or on one other staff. With a single note selected you can harmonize just that note or the whole bar.
- **Find anything** (the highlighted 🔍 button, or ⌘K / Ctrl+K): one search box for every command and every individual item inside the dialogs: each extended technique, dynamic, articulation and ornament, notehead, octave line and pedal, graphic-notation shape, and instrument to add. It understands other names (pizzicato, ponticello, ottava, flutter tongue, sustain pedal, sordino…), ignores accents, tolerates a one-letter typo, and shows what kind of thing each result is. Choosing a result applies it straight to the selected note (or adds the instrument, places the shape). Typing a number (or "bar 12") jumps to that bar; rehearsal marks and rehearsal notes are searchable too. With an empty box, your last picks come first.
- **Copy, paste and duplicate** (⌘C ⌘X ⌘V ⌘D on a Mac, Ctrl+C Ctrl+X Ctrl+V Ctrl+D on Windows, or the Copy / Cut / Paste buttons): with a drawing or graphic-notation shape selected they act on the drawing; pasting puts the copy on the selected note (keeping its position relative to the note), or next to the original if no note is selected. Copying notes also copies what is attached to them: drawings, dynamics and texts, boxes, slurs and other lines; copying bars across staves also copies their rehearsal notes. ⌘D / Ctrl+D (or ⧉ Duplicate in the Draw tab) duplicates the selected drawing, or repeats the selected notes after themselves.
- **Alt / Option + drag** (with a mouse or trackpad): drag a copy and leave the original in place, like in Ableton. Works for notes (the selection, or the note you grab), drawings and shapes, dynamics and text marks, chord symbols, lyric syllables, tempo marks and rehearsal marks. The copy goes to the note or bar where you let go; the clipboard isn't touched. One undo removes the copy.
- **Import MIDI into a staff** (⋯ → Import MIDI into a staff…, or the command search): choose a MIDI file, one of its tracks (listed with its note count), the staff and the bar to start from, and how to round the rhythm (16ths, 8ths, eighth-note triplets, 32nds). The track is written as one line into that staff, replacing what's there, with ties across this score's bar lines; the silence before its first note can be kept or dropped. One undo takes it back. (Opening a .mid file from Open still makes a new score from all its tracks.)
- **Graphic notation** (Draw → ◆ Graphic notation…, or the command search): a palette of 20 shapes for graphic and contemporary notation: growing and fading wedges, a band for a sustained sound and a band that thins out, an arrow, dashed and dotted lines, a wavy line (vibrato, trill) and a widening wave, zigzag (tremolo), sawtooth (repeated glissandi), rising and falling lines, arch and valley contours, a cloud (texture, cluster), circle, box, spiral and scribble. Choose whether it goes on, above or below the staff, then tap a shape: it's pinned to the selected note, drawn with the current ink colour and stroke, and selected so you can drag it, stretch it with its handles, or delete it. Shapes are ordinary drawings: they move with their note, print, appear in the performance view, can be turned into notes with ♪ Notes from drawing, and travel in project files and share links. Also: highest and lowest possible note (Penderecki ▲ ▼), short (triangular) and long (square) fermatas, slow, irregular and fading vibrato, step glissandi up and down, an hourglass (cluster narrowing to one note and opening) and a diamond (unison opening and closing), a hatched noise band, impulses, loops for circular bowing, an on/off square wave, a scattered grain cloud and a |—| duration line — 37 shapes in all, also findable with the 🔍 search.
- **MIDI out** (⋯ → MIDI out…, or the command search): sends the playback as MIDI to another program or device, so your DAW and its VSTs (or a hardware synth) play the score. Works in Chrome and Edge on computers and Chrome on Android; iPhone and iPad browsers have no MIDI. Choose the output port; each instrument gets its own channel (1–16, editable, channel 10 is skipped because it means drums), and its General MIDI sound is sent as a program change (can be turned off). Microtones can be sent as pitch bend (±2 semitones). DrawMusic's own sound can stay on, or go silent so only the MIDI device sounds, which also makes playback start at once. A delay in milliseconds lines the MIDI up with the audio if needed. Loops, tempo changes, time-space bars, boxes and feathered beams are sent exactly as they play. "Send a test note" checks the connection. To reach a DAW on the same computer, use a virtual port: the IAC Driver on a Mac (Audio MIDI Setup), loopMIDI on Windows. Stopping sends All Notes Off on every channel.
- **Performance view** (Score → 🎼 Perform, the ⋯ menu, or the command search): the score fills the screen with pages sized to it, one page at a time, or two side by side when the screen is wide (landscape tablets, computers). Turn pages by tapping the right two-thirds of the screen (the left third goes back), swiping, or with the keyboard: →, ↓, Page Down, Space or Enter for the next page and ←, ↑, Page Up for the previous one, which is what Bluetooth page-turner pedals send. Tap the top edge to show the controls: the page number, Full score or any single part, A− / A+ for the size (remembered), 🌙 night mode (white on black), and ▶ to play from the first bar of the page on screen, with the pages turning by themselves to follow the music. Esc or ✕ goes back to the editor. The screen is kept awake where the browser allows it, and on computers the view goes full screen. Nothing can be edited here, so a stray tap or key never changes the score.
- **Rehearsal notes** (Score → 📝 Notes…, or the command search): pin a note to a bar, for one instrument or the whole score. Each shows as a small numbered yellow tag above the bar; tap it to edit it, tick it done (done notes are hidden unless you choose to show them) or delete it. The list jumps to any note. Tags don't print unless "Print the tags too" is ticked. Notes are saved with the score and travel in share links and project files.
- **Keeping your scores safe:** every save goes to two places on the device: the quick store (localStorage, about 5 MB) and a safety copy in the browser's database (IndexedDB, far larger). Opening always takes the newest of the two, so if the quick store fills up nothing is lost; old version histories it no longer needs are cleared from it to make room. On first start, everything already saved is copied into the safety copy (nothing is deleted). DrawMusic asks the browser for persistent storage, so it isn't cleared to free space. In **Scores**:
  - **Back up all**: one file (`DrawMusic backup YYYY-MM-DD.json`) with every score, through the share sheet (Save to Files / iCloud Drive) or as a download. A gentle reminder appears when the last backup is more than a week old.
  - **Restore backup** (or open the backup file with Open a file): adds the scores that aren't here; a score that is here and identical is skipped; one that differs is added as a copy "(from backup)". Nothing is ever replaced.
  - **Recently deleted**: deleted scores stay for 30 days and can be restored.
  - **🕘 Earlier versions** keeps the last 40 versions of each score (one every few minutes while you work).
  - On iPhone and iPad, Safari and the app on the Home Screen keep completely separate storage: neither can see or change the other's scores. Removing the app's icon from the Home Screen deletes its storage, so back up first.
- **Share** (Export → Share): choose **🔗 Send a link** or **📄 Send the file**.
  - A *link* holds the whole score after the # (nothing is uploaded, it never expires; whoever opens it gets their own copy). Note and event ids nothing points to are left out and made again on opening, so links are about a quarter of their old length (a 24-bar orchestral piece ≈ 5 KB). Old links still open. Waveform pictures are left out of links. Some chat apps cut very long links; for those, send the file.
  - A *short link* (`…#k=Ab3dE9xQ`, when the link service is set up — see `cloudflare/README.md`): the score is kept by the DrawMusic link service for 1 hour, 1 day (default) or 1 week and then deleted by itself; whoever opens it in time gets their own copy. Opening needs a connection. If the service can't be reached, Share sends the long link instead.
  - The *file* (`title.drawmusic.json`) goes through the share sheet (AirDrop, Messages, Mail, WhatsApp, Files) or is downloaded; open it with **Scores → Open a file**.
  - **Scores → 🔗 Paste a link** opens a link you copied, e.g. in the DrawMusic app on your Home Screen. On iPhone and iPad, links always open in Safari and Safari keeps its scores apart from the Home Screen app; a link opened in Safari therefore offers **Copy the link**, to paste in the app.
- **Stems and click** (Export → Stems and click): one WAV per instrument, a click track and optionally the full mix, rendered with the same length and the same gain so they line up and keep the balance in a DAW; delivered as a .zip. Mute and solo in the Mixer are ignored here; choose the instruments in the dialog.
- **Drawings follow bar edits:** adding or deleting bars moves drawings with their bar.
- **Zoom limit:** zooming in (buttons or pinch) stops at a size where a bar still fits the screen width.
- **Offline:** DrawMusic works without a connection after the first visit. ⋯ → **Offline…** (also in **Scores → Use offline…**) shows what is kept on this device (the app, the engraver, fonts, and the instrument sounds for this score and for all instruments), how much space it uses, and whether the browser keeps it permanently. *Download sounds → For this score / All instruments* fetches them in one go with a progress bar (each instrument is about 1–3 MB) and asks the browser to keep the data permanently. The engraver and fonts are kept automatically. App updates no longer clear what was downloaded. Scores are always saved on the device; sounds that were not downloaded play with the built-in synth when offline. On iPhone and iPad, adding DrawMusic to the Home Screen helps Safari keep it.
- **Tap an instrument's name** (at the left of any system) to focus on that instrument; tap the name again to show the whole score. Taps on the staves themselves select notes as usual.
- **Landscape on phones:** the tools sit in a panel on the right, sized to fit next to the notch, with labels that always fit their buttons; the buttons grow to use the full height of the panel. The handle on the panel's left edge folds it to a slim column with ☰ Tools and ▶ (tap it or swipe right); tap ☰ Tools or swipe left to open it again.
- **Seamless loops:** the loop is written out many times in a row (about 45 seconds of audio) with each pass carrying the ringing end of the one before, so looping plays without a pause; edits while looping are swapped in at the same point of the loop.
- **Time signatures:** tap a time signature in the score (or use Score → Time…) to change it, move the change to another bar, remove it (the bars go back to the previous time), hide it while the bars keep counting in it, or show 4/4 as C and 2/2 as ¢. Drag it to nudge it on the page; "Put it back in its place" undoes the nudge. The dialog lists every time change; tap one to jump to it.
- **Tempo changes:** the ♩ = button in the Score tab and Tempo… in the Marks tab open the same dialog at the selected bar. Bar 1 sets the starting tempo; any other bar starts a tempo change there, with optional tempo text. A change can come suddenly or gradually over 1, 2, 3, 4, 6 or 8 bars before it: it is engraved as *accel.* or *rit.* with a dashed line up to the new tempo, and playback speeds up or slows down smoothly. The dialog lists every change; tap one to edit it or remove it.
- **Contemporary and electronic instruments** (Score → Instruments → "Contemporary and electronic"):
  - **Empty staff:** five lines with no clef and no name, for graphic or open notation. It doesn't play.
  - **Synthesizer:** choose its sound next to its name in the Instruments list: saw lead, square lead, pure sine, soft triangle, warm pad, polysynth, sweep pad, synth bass, FM bells, atmosphere or filtered noise. Sounds with a recorded set use it in "realistic" mode; sine, triangle and noise always use the built-in synth.
  - **Electronics:** a one-line cue staff. Notes sit on the line as cues and play a short tone.
  - **Fixed media:** a one-line staff that carries a waveform. Choose an audio file and the waveform is drawn from it, stretched over as many bars as the sound lasts at the tempo (or over the bars you choose), and it plays with the score, also when playback starts in the middle of it. Or choose a picture of a waveform and stretch it over any number of bars. The waveform follows line breaks; tap it to move, resize, replace or remove it. The audio itself is kept in this browser (not in project files); the waveform and its bars are saved with the score.
  - Rests on these staves are faint placeholders on screen and are left out of prints and SVG exports.
- **Transform → Rhythm → Stretch or compress:** scales every note and rest of the passage by a ratio (new length : old, e.g. 3 : 2, 5 : 4, 2 : 3, or any ratio from 1–9 : 1–9), or fits the passage into a chosen length (an eighth up to 16 beats). Results that plain notes can show stay plain; otherwise the exact result is written as a tuplet (2 : 3 gives triplets, 5 : 4 a 4-in-the-time-of-5 group), or, if you prefer, rounded to sixteenths or 32nds. Ties inside tuplets are now kept too.
- **Transform → Dynamics:** crescendo or diminuendo (with hairpin) between two levels, swell (< >) or fade and return (> <), random dynamics on every note, beat or bar between a softest and loudest level (optionally with hairpins between them), terraced (a new level each bar), or remove all dynamics and hairpins. Works on several instruments at once when a passage across staves is selected; existing dynamics in the passage are replaced, and everything plays back.
- **Passages for several instruments:** Shift-tap (or hold) a note on another staff to select those bars on all the staves in between. **Copy**, **Cut**, **Paste**, **Rpt** and **⌫** then work on all of them (voice 1). `Ctrl`+`Shift`+`A` selects the whole score.
- **Other staves:** the staff menu in **Write** (▾), or `Alt`+`↑`/`↓`, moves the selection to the piano's bass staff or to any instrument at the same beat, so the next letter writes there (a rest is split at that beat if needed).
- **Linking notes:** tie (`T`), slur (`S`), and glissando (wavy).
- **Bars:** add or delete bars, and change the time or key signature from any bar.
- **Voices:** up to four per staff. **Voice** steps through them, or use `Alt`+`1`, `Alt`+`2`, `Alt`+`Shift`+`3` and `Alt`+`4`. Voices 1 and 3 have stems up, voices 2 and 4 stems down. Accidentals carry across all voices in a bar. The cursor stays at the same beat when you switch.
- **Grace notes:** **Grace** (`/`) adds a grace note before the selected note. Type a letter or use ↑ ↓ to set its pitch, and press Grace on it again to switch between acciaccatura (slashed) and appoggiatura. ⌫ removes it. Grace notes sound just before the beat.
- **Tuplets:** **3:2** (`Alt`+`3`) makes a triplet of the current note value at the cursor. **n:m** makes any ratio: 2, 3, 4, 5, 6, 7 or 9 notes in the time of 2, 3, 4, 6 or 8. Write into the tuplet as usual. **n:m** on a tuplet note removes it.
- **Beams** are added automatically by beat: quarter notes in simple time, dotted quarters in 6/8, 9/8 and 12/8. Tuplets are beamed on their own.
- **Lyrics:** **Lyrics** (`L`) opens a small box right under the selected note. Type a syllable and press `Space` for the next note or `-` to split a word (hap-py); `_` holds a vowel over a note, `Backspace` in an empty box goes back, `Tab`/`Shift`+`Tab` move without changing anything, `Enter` or ✓ ends. **V1/V2** switches verse. Tap any syllable in the score to fix it in place. A whole session is one undo step. To paste a block of text, use **⌕ Find → Lyrics from a block of text**. Rests and tied notes are skipped; lyrics are engraved with hyphens and saved in MusicXML.
- **Copy and paste:** **Copy**, **Cut**, **Paste** (`Ctrl`+`C`/`X`/`V`) paste at the selected note and run on over bar lines (notes that cross a bar line are split and tied; tuplets stay whole). Marks, slurs, glissandi and hairpins come along. **Rpt** (`R`) repeats the selection right after itself. `Ctrl`+`A` selects the whole staff.
- **Piano and MIDI:** 🎹 shows a two-octave keyboard (‹ › change octave) in place of the letter buttons. **View… → MIDI keyboard** writes what you play on a connected keyboard; notes played together become a chord (Chrome, Edge, Android).
- **Repeats:** **Tools → Repeats…** adds repeat signs, 1st, 2nd and 3rd endings, and double or final bar lines to the selected bars.
- **Jumps:** **Tools → Jumps…** adds segno, coda, To Coda and Fine, and D.C. or D.S. (plain, al Fine or al Coda). Playback follows repeats and jumps. After a D.C. or D.S. the repeats are not taken again, playback stops at Fine, or goes from To Coda to the coda.
- **Clefs:** **Tools → Clef…** changes a staff's clef from any bar (treble, bass, alto, tenor, treble 8vb). Notes keep their pitch.

## Seeing the score

- **Fold the tools away:** on a phone, drag the handle at the top of the tools down (in landscape: to the right), or tap it, and they fold into a small bar with an icon and ▶ Play, giving the score the whole screen. Drag it up (or tap it) to bring them back. The choice is remembered.
- **Safari's address bar** shrinks again while you scroll; the tools follow the visible bottom of the screen as Safari's bars grow and shrink. If they ever drift on your phone, **View… → Phones: keep the page still** locks the page (the tools can never move, but the address bar stays full size).

- **Zoom only the score:** pinching zooms the music, never the buttons; the page itself stays fixed in portrait and landscape.

- **Focus** (`Z`) shows only the instrument you are writing for, larger. ‹ › step to the previous or next instrument, **Choose…** shows several, **Show all** returns. Playback still plays everything.
- **Zoom:** pinch the score on a phone or tablet, or **− Zoom** / **+ Zoom**; **Fit** goes back to the page width.
- **View…:** pages or **panorama** (one endless line, scroll sideways), standard or **proportional** spacing, bar numbers on each system, every 5 bars or every bar, and hiding empty staves.
- **Go to…** (`Ctrl`+`G`) jumps to a bar.
- **⌕ Find** (`Ctrl`+`K`) finds any command by name, with its shortcut.
- **Parts for the players:** **Export → Parts for the players** makes a part for each chosen instrument: written (transposed) pitch, empty bars joined into multi-bar rests, A4 pages with the title, composer, instrument name and page numbers, in three staff sizes. Print or save as PDF, or get every part as MusicXML in one .zip for Sibelius, MuseScore, Finale or Dorico.
- **Scores** keeps every score on this device, saved as you work: open, duplicate, delete, start a new one or open a file. 🕘 shows earlier versions (one every few minutes, the last 12) and restores any of them; Undo brings back the newer one.

## Pitch

- **Hold a letter for its accidentals:** in Write, hold C, D, E… for half a second: a menu with 𝄫 ♭ ♮ ♯ 𝄪 and the quarter tones (¼♭ ¾♭ ¼♯ ¾♯) opens above it. Slide to one and let go, or tap it. The key signature's own accidental is outlined. A quick tap still writes the note as the key says.

- **Semitones and octaves:** `↑` `↓` move a semitone, `Ctrl`/`Alt` + `↑` `↓` an octave. The ♯ ♭ ♮ buttons set the accidental directly, and **♯⇄♭** (`J`) respells a note enharmonically.
- **Microtones:** **+¼** and **−¼** (`=` and `-`) add quarter-tone accidentals. **¢** sets a cents offset, shown above the note.
- Microtones play back and are kept in MusicXML.
- **Intervals:** **+3 +4 +5 +6 +8** add a note that interval above the top note (in the key), **−3 −8** below the bottom note; `Shift`+`3`…`8` from the keyboard. Works on a whole selected passage.

## Marks

- **Articulations:** staccato, accent, tenuto, marcato and fermata.
- **Dynamics:** ppp to fff, sfz and fp.
- **Hairpins:** crescendo and diminuendo, over a selected passage or to the next note.
- **Expression text:** italic, plain or bold, above or below the staff, with presets (dolce, pizz., sul pont., con sord., flz. …).
- All of these are engraved, affect playback, and are exported to MusicXML. Importing reads them back.

## Seeing and removing what a note has

- **Lit buttons:** when a note or chord is selected, the buttons for what it has light up with an outline: its duration and dot, the letters of its notes (and the keys of the on-screen piano), tie, slur, glissando and hairpins, articulations, fermata, dynamics, ornaments, tremolo (the button shows the slashes), notehead, tuplet, grace, lyrics, chord symbol, text, rit./accel., rehearsal mark and tempo of the bar, and More… when it has something from there. Tap a lit button to remove that thing, another button to change or add. A lit Slur, Gliss., cresc or dim removes the line that touches the note even if it starts elsewhere. With **+Chd** on, tapping a lit letter takes that note out of the chord.
- **Chips:** a row under the status line lists everything attached to the selection, each with a ✕: the notes of a chord, ties going out and coming in, slurs, glissandi, hairpins, 8va lines and pedal that start, end or pass through it, dynamics and text, articulations, ornaments, tremolo, notehead, cents, lyrics, chord symbols, tuplets and grace notes. With a passage selected they summarise it (e.g. *Staccato ×5*) and ✕ removes it from all. Undo brings anything back.

## Splitting notes, tremolos, ornaments and more

- **✂ Split** (Write tab) turns each selected note into a series of shorter notes on the same pitch: eighths, sixteenths or 32nds, 2 or 4 equal notes, or a triplet, quintuplet, sextuplet or septuplet. Dynamics, lyrics and chord symbols stay on the first note, a tie to the next note stays on the last. **Join** does the opposite: the selected notes become one long note (tied over bar lines when needed).
- **≡ Trem** adds a tremolo: each tap adds a slash (1, 2, 3), then a buzz roll (z), then removes it. Playback repeats the note at that speed.
- **◇ Head…** changes the notehead: x, diamond, triangle, slash, square, cross.
- **Ornaments** (Marks tab): trill, mordent, turn, arpeggio (rolled chord), breath mark; **More…** adds the inverted mordent, caesura, staccatissimo, up-bow and down-bow, harmonic, snap and left-hand pizzicato, glissando, and **8va, 8vb, 15ma, 15mb** lines and the **piano pedal** over the selected passage. Trills, mordents, turns and arpeggios play as written; breath marks and caesuras make a small gap; snap and left-hand pizzicato play pizzicato; the pedal sustains until it is released; notes under an 8va line are shown an octave lower and sound where they belong. All of it is kept in MusicXML.

## Chords, tempo, rehearsal marks

- **Moving text:** drag any expression text, dynamic, chord symbol, lyric syllable, tempo mark or rehearsal letter to move it; the position is kept with the score and in the parts. Tap a text or dynamic to edit it (wording, above or below, italic, plain or bold, delete, or put it back in its place). **⌕ Find → Put moved text back** resets the selection, **Put all moved text back** the whole score.

- **Typed marks:** **Marks → Text** (`X`) opens a box under the selected note, like a Dorico popover: type a dynamic (`mf`, `pp`, `sfz`), `<` or `>` for a hairpin to the next note (also `p<f`), or words (pizz., dolce, sul pont., rit.). `Space` after a dynamic or hairpin moves to the next note, `Tab` after words, `Enter` ends. The dialog with placement and style options is in **⌕ Find → Expression text with style options**.

- **Chord symbols:** **Marks → Chords** (`K`) opens a box above the selected note: type C, Am7, F#m7b5, Bb/D, Gsus4, C7#9… and press `Space` for the next note or rest; `Enter` ends. Tap a chord symbol to change it. They are engraved with proper ♯ and ♭, exported and imported as MusicXML harmony, and can play as a soft piano (Mixer).
- **Tempo:** **Marks → Tempo…** sets a tempo change and/or tempo text (Allegro, Andante…) from the selected bar; on bar 1 it sets the starting tempo and whether ♩ = … is shown. Playback follows every change.
- **rit., accel., a tempo:** the rit. and accel. buttons (or the text marks rit., rall., accel., a tempo) slow down or speed up the playback over about two bars.
- **Rehearsal marks:** **Reh.** toggles a boxed letter at the bar; letters follow the order of the score.

## Draw: graphical notation

- **Apple Pencil:** on an iPad the Pencil always draws, even with the pen tool off, while fingers select notes and scroll; a Pencil tap still selects. **View…** turns this off.

- **Before drawing:** pick a stroke size (fine to heavy), a colour, dashed or solid, and a fill. Then turn on **✎ Pen** (`P`) and draw on the score.
- **Cleanup:** each stroke becomes a clean shape:
  - a straight line, made level or upright when it's close
  - connected lines, such as zigzags and angles
  - a smooth curve
  - a circle or ellipse
  - a box, triangle or other shape
  - a closed curve
- **Exact/Free** switches between the cleaned-up shape and your own hand-drawn line.
- **Pinning:** each drawing is pinned to the nearest note, so it moves with the music when the layout reflows.
- **Editing:** tap a drawing to select it.
  - Drag it to move it.
  - Drag the **8 handles** to resize. Hold Shift to keep the proportions.
  - Drag the **point handles** to move single corners or points.
  - Arrow keys nudge it by ¼ staff space (Shift for a whole staff space).
  - Moves and sizes snap to ¼ staff space. Hold Alt, or switch off **Snap**, for free movement.
- **Size…** sets an exact width, height, stroke and offset in staff spaces. The status line shows the current size.
- **♪ Notes from drawing** turns the drawing's outline into a melody, quantized to a scale you choose: higher on the staff means higher in pitch.
- Drawings are kept in project files and in SVG and PDF exports.

## Tools

- **Instruments:** 45 instruments in woodwinds, brass, percussion, keyboards (with harp and guitar), voices and strings, each with its clef, transposition and range.
  - Add, remove, rename and reorder instruments, or sort them into score order.
  - New-score presets range from solo piano to a symphony orchestra, including string quartet, Pierrot ensemble, wind and brass quintets, choirs and a jazz combo.
  - Instrument families get brackets, and parts get short names on later systems.
- **Concert / Transposed:** switches between showing everything as it sounds and showing transposing instruments as their players read them, with their own key signatures. Notes outside an instrument's range are shown in red.
- **Transpose:** a selection, the selected bars, a staff or the whole score.
  - Move by an interval (including a quarter tone), to a key, or by steps of the scale.
  - Key signatures follow, and spelling stays clear of keys beyond seven sharps or flats.
- **Harmonize** a selected melody:
  - classical functional triads, with cadences
  - jazz seventh chords
  - quartal (stacked fourths)
  - planing (parallel chords in the scale)
  - clusters
  - **spectral:** each melody note is treated as the 5th harmonic, with harmonics 2–4 and the fundamental written in quarter tones and cents
  - **negative harmony:** a counter-line mirrored around the tonic–dominant axis
  - Chords go under the melody or onto another staff, and the bass line onto a third. Chords can change on every note, every beat or once a bar.
- **Generate:**
  - **phrases:** 18 scales and modes, including twelve-tone rows and a quarter-tone scale; arch, rising, falling, wave or valley shapes; calm, flowing or busy rhythm; low, middle or high register
  - **forms:** AB, ABA, AABA, rondo, theme and variations, canon, and melody over an ostinato; sections are labelled
  - **tones:** drones, clusters, harmonic spectra and pulses
  - Ranges follow the instrument. **↻ Again** makes a new version of the last generated material.
- **Transform** a passage: retrograde, inversion (diatonic or exact), retrograde inversion, augmentation, diminution, sequence, or a canon on another staff with a delay and interval.
- **📋 Transcriptions from a Claude chat** (Tools → 📷 Photo → *Transcribed in a Claude chat?*, or search "paste notation"): free with a Claude subscription, no API key. Send a photo of notation to Claude with the **drawmusic-transcribe** skill ([download the zip](skills/drawmusic-transcribe.zip), then in claude.ai: Customize → Skills → + → Create skill → Upload a skill; *Code execution and file creation* must be on in Settings → Capabilities; Help → 📷 Photo has the steps); it answers with a block of DrawMusic transcription JSON (and the same as a `.dmbars.json` file). Tap **📋 Paste** (or **Open its file**, or open the file from Scores): you get the preview and the list of things to check, then choose the start bar, the staff for the top line, and whether to write over, insert or add at the end. The format is the same one the Photo button uses: key, time changes, clefs, notes and chords with accidentals and ties, rests, dots, slurs, glissandi, and also dynamics, articulations, fermatas, expression text, grace notes, tuplets and hairpins.
- **📷 Photo:** add bars from a photo of handwritten or printed notation. Claude reads the image with your own API key, which is stored only in your browser.

## Playback

- Repeats and 1st/2nd endings are played in order, and both voices and tuplets play at their exact timing.
- **Realistic sounds:** every instrument plays recorded samples from the FluidR3 General MIDI set, loaded the first time it is used. If the samples can't be loaded, the synth plays automatically.
- **Mixer…** (`M`): realistic or synth sound, room (small room, studio, concert hall, church, dry) and reverb amount, master volume, speed (25–200 %), metronome click, one-bar count-in, and each instrument's volume, pan, mute and solo. Settings are kept on the device; volume, pan, mute and solo are saved with the score.
- **Loop** (⟲, `O`): the first tap loops everything written so far, the second loops only the selected bar (or selected bars), the third turns it off. Your edits are picked up while it plays. Without loop, playback stops at the end. `Shift`+`Space` plays from the start.
- **Swing and human feel:** swing from light (58 %) to hard (75 %) on eighth notes, and a human feel slider that adds small timing and loudness variations.
- **Playback line:** a line follows the music in the score (Mixer to turn it off).
- **Smooth held notes:** a note longer than its recorded sample loops the middle of the sample, with a crossfade at the loop point so there is no click.
- **Instant playback:** while a score is open, its instrument sounds are downloaded and decoded in the background (after loading and after each change), and pieces up to 90 seconds are rendered ahead, so Play starts at once. Nothing is prepared while playing, looping or using MIDI out.
- **Start and Follow buttons** next to Play: **⇤ Start** takes the cursor and the view back to the beginning of the score; while playing, playback starts again from the top (also Shift+Space); **⇥ Follow** (lit when on) lets the view scroll sideways to keep up with the music, or keeps it still when off. The vertical page-turning follow stays a separate option in the mixer.
- **No jumping while playing:** the view never jumps up and down to what is playing (it only scrolls sideways in panorama view). Mixer → *Scroll down with the music* turns the page down a whole system at a time when the music leaves the screen.
- **Remembered options:** the tool dialogs (Generate, Harmonize, Transform, Transpose, Split notes, Time-space bars, Import MIDI into a staff, Notes from drawing, Parts, Stems, Drawing size) open with the choices you made last time on this device. The starting bar and staff still come from the selection.
- **Zoom (phones and computers):** pinching the score, ⌘/Ctrl + mouse wheel or trackpad pinch, ⌘/Ctrl + and −, or the − / + buttons magnify the page like a map, up to 6×: the bars and line breaks stay as they are, only bigger, and you move around with one finger, the scroll wheel or the scroll bars (playback with ⇥ Follow keeps up sideways). Tap **⤢ Fit** (top right on phones) or the % button (⌘/Ctrl 0) to see the whole width again. Or tap **⇲ Fit bars here** to lay the music out again at about the zoomed size (bigger notes, fewer bars per line, up to about an eighth of the screen width per staff space), keeping the bar you were looking at in view. Zooming out past the full width makes the music itself smaller, so more bars fit on a line. In panorama view (no line breaks) zoom makes the music itself bigger or smaller.
- **Tuning:** A4 from 415 to 466 Hz (Mixer), for baroque pitch or orchestras tuning higher.
- **Audio export:** **Export → Audio (WAV)** saves the whole playback as a sound file.
- **Expression:** glissandi slide in pitch, slurred notes play legato, and the text marks pizz./arco, trem. and con sord./senza sord. switch to the matching sound.
- **Dynamics** play with a wide range (pp to ff about 17 dB, ppp to fff more); hairpins grow or shrink towards the dynamic written at their end; soft music stays soft instead of being turned up to full volume.
- Dynamics, hairpins, accents, staccato, fermatas and grace notes shape the performance, and soft dynamics also sound darker.
- **iPhone silent switch:** the score is rendered into an audio file and played as media, so it plays even with the silent switch on. Tapping a note plays it the same way.

## Updates

The app checks for a new version whenever it comes back to the screen and reloads itself (your score is saved first). **?** shows the version number.

## First visit

The first time DrawMusic opens it asks for a new score (title, composer, instruments, time, key, bars, tempo), with buttons to open the example (the notebook sketch), open a file, or start from a blank piano score. The example is always available from **⌕ Find → Open the example score**.

## Add to Home Screen

On the first visit in a browser, the welcome screen shows **⊕ Add DrawMusic to your Home Screen** where the browser can install web apps itself (Chrome and Edge on Android and computers): one tap installs it. On iPhone and iPad a web page can't install itself, so a section that opens with a tap shows the steps for that device (Safari → Share → Add to Home Screen), with the other devices underneath. It's also in ⋯ → **Add to Home Screen** and in the search. Inside the installed app it doesn't appear. Scores in the browser and in the Home Screen app are kept separately on iPhone and iPad: move them with Scores → Back up all / Restore backup.

## Files

- **MIDI files** (.mid) open too: each track becomes an instrument (named from the track or its General MIDI sound; piano parts get two staves split at middle C), with the file's tempo, time and key signature. Notes are quantized to sixteenths, chords are kept, notes crossing a bar line are tied, and drum tracks are left out. Overlapping notes are shortened to one voice per staff.

- **Open:** MusicXML (`.musicxml`, `.xml`, `.mxl`) and DrawMusic projects (`.drawmusic.json`). You can also drop a file onto the page.
- **Export:** MusicXML, with written pitch and transposition for transposing instruments, up to four voices, grace notes, tuplets, beams, lyrics, clef changes, repeats, endings, segno, coda and D.C./D.S., dynamics, articulations, hairpins and text. Also MIDI, MEI, SVG pages and Print or PDF.
- MusicXML import reads all of these back.

## Limits

- Four voices per staff at most. Tuplets can't be nested or cross a bar line, which standard notation avoids anyway. A clef change takes effect at the start of a bar.
- Segno and coda signs are drawn by DrawMusic itself, so they appear in SVG and PDF exports and are saved in MusicXML.
- Drawings are kept in project files, SVG and PDF, but not in MusicXML, which has no way to store them.
- MIDI export rounds microtones to the nearest semitone.

## Run it

Live at **https://gdinello.github.io/DrawMusic/** once GitHub Pages is on (Settings → Pages → Deploy from a branch → `main`, root folder).

### Install it as an app

- **iPhone or iPad:** open the page in Safari → Share → **Add to Home Screen**.
- **Android or desktop Chrome or Edge:** use the install icon in the address bar, or the menu's **Install app** option.

It opens full screen like a native app. After the first visit it works offline: the page, the engraver and fonts, and any instrument sounds you have already played are kept. Scores autosave on the device.

When you update the code, change `VERSION` in `sw.js` so installed copies pick up the new files.
