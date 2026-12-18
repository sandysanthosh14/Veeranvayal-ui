"""Make the demo tour voice files (female voice) in public/tour/{ta,en}/N.mp3.

Run again after changing src/components/tourSteps.js:
    pip install edge-tts
    python scripts/gen-tour-audio.py
Tamil: ta-IN-PallaviNeural, English: en-IN-NeerjaNeural (Microsoft online voices).
"""
import asyncio, json, os, subprocess
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'tour')
VOICES = {'ta': 'ta-IN-PallaviNeural', 'en': 'en-IN-NeerjaNeural'}

dump = (
    "import('./src/components/tourSteps.js').then(m => console.log(JSON.stringify("
    "m.TOUR_STEPS.map(s => ({ ta: s.ta.title + '. ' + s.ta.text, en: s.en.title + '. ' + s.en.text })))))"
)
steps = json.loads(subprocess.run(['node', '--input-type=module', '-e', dump], cwd=ROOT,
                                  capture_output=True, text=True, encoding='utf-8', check=True).stdout)


async def one(lang, i, text, sem):
    async with sem:
        for _ in range(3):
            try:
                await edge_tts.Communicate(text, VOICES[lang], rate='-8%').save(os.path.join(OUT, lang, f'{i}.mp3'))
                return
            except Exception as e:  # network hiccup: retry
                err = e
                await asyncio.sleep(2)
        print('FAILED', lang, i, err)


async def main():
    sem = asyncio.Semaphore(4)
    for lang in VOICES:
        os.makedirs(os.path.join(OUT, lang), exist_ok=True)
    await asyncio.gather(*[one(l, i, s[l], sem) for i, s in enumerate(steps) for l in VOICES])
    print(f'Done: {len(steps)} steps x {len(VOICES)} languages')


asyncio.run(main())
