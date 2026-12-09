# DrawMusic

A score editor in one web page, for sketching music the way you would in a notebook: write notes, hear them, and take them into MuseScore, Sibelius, Dorico or a DAW. Everything runs in your browser and nothing is uploaded.

Engraving is done by [Verovio](https://www.verovio.org), loaded from a CDN.

## What it does now (v1)

- **Write notes** with the keyboard or the palette (works on phones):
  - `A`–`G` enters a note at the selection and moves on. The octave is chosen nearest to the previous note, and the key signature's sharps and flats are applied for you.
  - `Shift` + letter, or **+Chord**, adds a note to the chord.
  - `0` enters a rest, `1`–`7` sets the duration (64th … whole) and `.` toggles a dot.
  - `↑` `↓` move a semitone; `Ctrl`/`Alt` + `↑` `↓` move an octave. The ♯ ♭ ♮ buttons set the accidental directly.
  - `←` `→` move the selection. Add `Shift` to select a range.
  - `T` adds a tie. `S` adds a slur to the next note or over the range. **Gliss** draws a wavy glissando.
  - `Del` turns a note into a rest. On one note of a chord, it removes just that note.
- **On a phone** the buttons sit in a dock at the bottom of the screen, under four tabs: Write, Pitch, Bars and Photo. Undo, redo and Play are always visible.
- **Add bars from a photo:** take a picture of handwritten or printed notation, or pick one from the library. Choose the bar to start at, the staff for the top line, and whether to write over existing bars, insert new ones or add them at the end. Claude reads the image with your own API key (stored only in your browser). You then see the bars engraved, plus a list of readings to check, before you insert them.
- **Microtones:** quarter tones with **+¼** and **−¼** (shown with Stein–Zimmermann accidentals), and fine tuning in cents with **¢** (shown above the note as, say, +14¢). They sound in playback and are written to MusicXML. MIDI export rounds them to the nearest semitone.
- **Graphical notation:** turn on **✎ Pen** in the Draw tab and draw on the score. Each stroke is cleaned up into a straight line (snapped level or upright when it's close), connected lines (zigzags, angles), a smooth curve, a circle or ellipse, a box, triangle or polygon, or a closed curve. **Free** keeps your hand-drawn line instead (smoothed). Each drawing is pinned to the nearest note, so it follows when the layout reflows. Tap a drawing to select it, drag it to move it, drag its round handle to resize it, and use Thin, Thick, Dash and Fill (none, grey, black) or ⌫ to delete it. Drawings are kept in project files and in SVG and PDF exports.
- **Tap or click the score** to select. Tap a chord notehead to select that note, and tap it again to select the whole chord.
- **Bars, time and key:** you can insert or delete bars and change the time or key signature from any bar. Bars that grow or shrink are refilled with rests, and writing into the last bar adds a new one.
- **Playback** starts from the selected bar, with a simple built-in synth, and highlights notes as they sound. You can set the tempo.
- **Undo and redo** keep up to 200 steps. The score is also autosaved in the browser.
- **Open:** MusicXML (`.musicxml`, `.xml`, compressed `.mxl`) or a DrawMusic project (`.json`). You can also drop a file onto the page.
- **Export:** MusicXML, MIDI, MEI, SVG pages, or Print and PDF. A DrawMusic project (`.drawmusic.json`) keeps everything for later editing.
- **New score presets:** piano, single treble or bass staff, voice and piano, flute–clarinet–cello, string quartet.

### Limits of v1

- One voice per staff. When opening MusicXML, extra voices are dropped and DrawMusic tells you.
- No tuplets, grace notes, dynamics, articulations or text yet.
- No ties across a barline when a note is too long for the bar: it is shortened to fit.

## Roadmap

1. **More graphics:** text and images, blank time-space systems, drawings that stretch with the bars they span, and drawings that send playback or OSC data.
2. More notation: voices, tuplets, dynamics and text, articulations, and clef changes.

## Run it

Open `index.html` in a browser, or publish the repo with GitHub Pages (Settings → Pages → deploy from the `main` branch, root folder).

## Project file format

`*.drawmusic.json` contains:

- `parts`, each with its `staves` and their clefs
- `measures`, each with an optional `time` and `key` change and, for every staff, a list of events: notes, chords and rests, with durations, pitches, accidentals and ties
- `spans` for slurs and glissandi
- `graphics`: the drawings, each with its shape, points in staff spaces, style, and the note it is pinned to
