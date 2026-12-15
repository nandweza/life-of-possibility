# Community voice recordings

People who cannot read depend on hearing the lessons. Phones rarely have a voice
for Kinyarwanda, Kirundi, or Swahili, so speakers from those communities record
the lessons themselves.

## How it works

1. A speaker opens **Record your voice** (`#/record`), agrees to three statements
   (open publication under CC BY 4.0, reading only the sentences, aged 18 or
   over), and optionally gives a name for credit.
2. They record each sentence on their own phone. Recordings stay in the
   browser (IndexedDB) and are never uploaded by the site. They can also flag a
   sentence whose translation is wrong and type a correction.
3. **Send my recordings** makes one `.zip` that they send by email or message.
   It holds the audio plus `metadata.json`: contributor number, credit name,
   consent statements and time, the exact text of every clip, and suggested
   corrections.
4. A maintainer listens to the clips, then runs:

   ```sh
   npm run import-voice -- path/to/export.zip --dry-run   # check first
   npm run import-voice -- path/to/export.zip
   ```

   Clips go to `public/voice/<lang>/` and are listed in `public/voice/index.json`.
   Suggested corrections are printed for a reviewer and never applied automatically.
5. The Listen button plays human recordings when every needed clip exists, and
   shows who spoke. It falls back to the phone's voice otherwise.

A recording plays only while its text matches the current sentence exactly, so
correcting a translation never plays an outdated recording. `npm run validate`
warns about recordings that need to be re-recorded.

## Withdrawal

Each speaker gets a contributor number (for example `HTA-7KQ2-M9XD`). If they ask
to be removed, delete their entries from `index.json` and their files, then
redeploy. The consent text says honestly that copies already downloaded under
CC BY may remain.

## Known limits

- Chrome and Android record WebM/Opus; Safari and iPhone record M4A. Older iPhones
  may not play WebM. Converting published clips to one format, for example with
  ffmpeg, is a next step.
- Quality control is a person listening. A second-speaker review step would be
  the next governance feature.
- Speakers see only lesson and card text. Wizard and menu words are not
  recorded yet.
