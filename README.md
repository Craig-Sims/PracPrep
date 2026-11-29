# Prac Ready!

A cartoon game for pre-service teachers about what to do (and definitely not do) on prac. Students replay each stage until they get 100%, then download a certificate with their name, student ID, date and a verification code.

## Files

- `index.html`: the whole game in one file (artwork included). This is all students need.
- `checker.html`: for staff. Paste in a certificate's name, ID, date and code to confirm it's genuine. Don't link to it from the game.
- `src/`: editable source. `src/content.js` holds all the scenarios, answers and jokes.
- `assets/`: the character drawing and its colour map.
- `build.py`: rebuilds `index.html` from `src/` and `assets/` (`python3 build.py`).

## Put it on GitHub Pages

1. Create a new repository on GitHub (public, so Pages is free).
2. Upload all these files (Add file > Upload files), keeping the folder structure.
3. Go to Settings > Pages, set Source to "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
4. After a minute or two the game is live at `https://<your-username>.github.io/<repo-name>/`.
5. The checker is at the same address with `/checker.html` on the end.

## Editing content

All the words live in `src/content.js`. Change the text, run `python3 build.py`, then upload the new `index.html`.

Levels marked `draft: true` show a "Draft: check handbook" tag. Once the handbook wording is confirmed, set `showDraftTags: false` in `CONFIG`.

If you change `verifySecret`, rebuild so the game and `checker.html` match. Old certificates will then no longer verify.

## Notes

- Progress saves in the student's browser, so they can stop and come back on the same device.
- The verification code makes casual faking hard, but it isn't tamper-proof. It's there for accountability, not legal evidence.
