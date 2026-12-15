---
name: "drawmusic-transcribe"
description: "Transcribe a photo, scan or PDF page of handwritten or printed music notation into DrawMusic's transcription JSON, ready to paste into the DrawMusic app (Tools → 📷 Photo → 📋 Paste)."
---

# DrawMusic transcription

Use this when someone sends a picture of music notation and wants it in DrawMusic, or asks to "transcribe this for DrawMusic". The result is a block of JSON in exactly the format DrawMusic's Photo button uses, so the app imports it with a preview, the list of doubts, and the choice of bar, staff and how to insert. No API key is involved: this chat does the reading. DrawMusic is a free browser score editor: https://gdinello.github.io/DrawMusic/

## 1. Read the image carefully

- Look at the whole page first: how many systems, staves per system, clefs, key and time signatures, which staves belong together (braces, brackets).
- For anything dense or small, crop and enlarge it with Python (PIL) and look again system by system, or bar by bar. Do not guess from a thumbnail.
- Method: mentally straighten the page; find the five lines of every staff; place each notehead by its line or space against the clef (treble lines from the bottom: E4 G4 B4 D5 F5; bass: G2 B2 D3 F3 A3; alto: F3 A3 C4 E4 G4; tenor: D3 F3 A3 C4 E4). Read accidentals (they last to the barline), note values (filled or open heads, stems, flags, beams, dots), rests, ties, slurs, glissandi, tuplet numbers, dynamics, hairpins, articulations, fermatas, grace notes and expression words.
- A single stem joining notes on two staves is a cross-staff chord: upper notes on the upper staff, lower notes on the lower staff, same rhythm.
- Transcribe exactly what is written. Never fix the rhythm. If a bar does not add up, keep it as written and say so in "notes".
- Several pages: transcribe them all, in order, as one list of measures (unless the user asks for one page).

## 2. Write the JSON

One JSON object, nothing else inside the block:

```
{"drawmusic":"bars","version":1,
 "key":0,"time":{"n":4,"u":4},
 "staves":[{"clef":"G2"},{"clef":"F4"}],
 "measures":[
  {"staves":[[{"dur":4,"pitches":["C5"],"dyn":"p","text":"dolce"},{"dur":4,"pitches":["E5","G5"],"art":["stacc"]},{"dur":2,"rest":true}],
              [{"dur":1,"pitches":["C3","G3"]}]]},
  {"time":{"n":3,"u":4},"staves":[[...],[...]]}
 ],
 "slurs":[{"from":[0,0,0],"to":[0,0,1]}],
 "glissandi":[],
 "tuplets":[{"at":[1,0,0],"count":3,"in":2}],
 "hairpins":[{"from":[0,0,0],"to":[0,0,1],"type":"cres"}],
 "notes":["bar 2, lower staff: B2 or C3"]}
```

Rules (the app ignores anything else, so keep to them):

- "key": number of sharps (positive) or flats (negative), -7 to 7.
- "time": the first time signature. A measure gets its own "time" only where it changes.
- "staves": one per staff of a system, top first. "clef": G2 (treble), F4 (bass), C3 (alto), C4 (tenor) or G8 (treble 8vb).
- "measures": in order. Each has "staves": one array of events per staff, top staff first. One voice per staff: keep the main voice and mention other voices in "notes".
- Event: "dur" 1 whole, 2 half, 4 quarter, 8 eighth, 16, 32, 64; "dots" 0 or 1; "pitches" like "C4", "F#5", "Bb3", "C##4", "Ebb4" (C4 is middle C), as they sound after the key signature and earlier accidentals in the bar; or "rest": true.
- Optional on an event: "tie": true (ties every pitch to the next event), "art" (any of "stacc", "stacciss", "acc", "ten", "marc"), "ferm": true, "dyn" (ppp pp p mp mf f ff fff sfz fp), "text" (an expression or technique word: "dolce", "pizz.", "sul pont."…), "grace": true (a grace note before the next note, dur 8 or 16; it takes no time in the bar).
- "tuplets": count events from "at" form a tuplet, each with its written "dur" (a triplet of eighths: three events of dur 8, count 3, in 2).
- "slurs", "glissandi", "tuplets", "hairpins" use [bar, staff, event] indexes, counted from 0 within this JSON (grace notes count as events).
- "notes": every doubt or assumption, with bar and staff, in short plain words. Also note what the format cannot hold (lyrics, second voices, chord symbols, graphic signs) so the user can add it in DrawMusic.

## 3. Check it before delivering

Save the JSON to a file and run this check. Fix your own mistakes (typos, wrong indexes); only a bar that is really written wrong stays, with a note.

```python
import json, re, sys
from fractions import Fraction as F
j = json.load(open(sys.argv[1]))
P = re.compile(r'^[A-G](##|bb|#|b)?-?\d$')
T = j.get('time', {'n':4,'u':4}); probs = []
tup = {}
for t in j.get('tuplets', []):
    b, s, e = t['at']
    for k in range(t['count']): tup[(b, s, e+k)] = F(t['in'], t['count'])
for b, M in enumerate(j['measures']):
    T = M.get('time', T); want = F(T['n'], T['u'])
    if len(M['staves']) != len(j['staves']): probs.append(f'bar {b+1}: {len(M["staves"])} staves, expected {len(j["staves"])}')
    for s, evs in enumerate(M['staves']):
        tot = F(0)
        for e, ev in enumerate(evs):
            if ev.get('grace'): continue
            d = F(1, ev['dur']) * (F(3, 2) if ev.get('dots') else 1) * tup.get((b, s, e), 1)
            tot += d
            for p in ev.get('pitches', []):
                if not P.match(p): probs.append(f'bar {b+1} staff {s+1}: bad pitch {p}')
            if not ev.get('rest') and not ev.get('pitches'): probs.append(f'bar {b+1} staff {s+1} event {e}: no pitch and not a rest')
        if tot != want: probs.append(f'bar {b+1} staff {s+1}: {tot} instead of {want}')
for key in ['slurs', 'glissandi', 'hairpins']:
    for x in j.get(key, []):
        for end in ('from', 'to'):
            b, s, e = x[end]
            try: j['measures'][b]['staves'][s][e]
            except Exception: probs.append(f'{key}: {end} {x[end]} points nowhere')
print('\n'.join(probs) or 'OK')
```

## 4. Deliver

1. Name the file after the piece or page, letters, digits, spaces, dots, dashes and underscores only: e.g. `Cadenza III p1.dmbars.json`. Send it with SendUserFile.
2. Then, in the reply, the same JSON in ONE code block, compact (one measure per line is fine), so it can be copied with one tap. If it is very long (over about 80 bars), say that the file is the easier way.
3. A short summary: bars, staves and clefs, key and time; then the doubts from "notes" as a short list.
4. How to bring it in (one line each):
   - In DrawMusic: Tools → 📷 Photo → 📋 Paste (it reads the clipboard), or Open its file, or open the file from Scores.
   - Check the preview and the doubts, choose the start bar, the staff for the top line, and Write over / Insert / Add at the end; Insert.
   - Undo takes it all back in one step.

If the user prefers a whole new score instead of bars to insert, also offer a MusicXML file (DrawMusic opens it with Scores → Open a file).