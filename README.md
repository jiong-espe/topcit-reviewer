# TOPCIT Mock Exam

A practice reviewer for TOPCIT that copies the real exam screen. Made by TEAM ASTROPHAGE (BSIT, SLU SAMCIS) for our juniors.

- **Full mock exam**: a fresh, balanced 75 questions each attempt, 150 minutes, scored out of 1,000, one essay per module.
- **Practice mode**: study topic by topic (Summary, Talking points, Key notes, Questions and answers, Connections).
- **Module drill**: every question in one module, checked as you go.

Everything runs in the browser. Progress is saved in the browser's localStorage only.

## Run it

Open `index.html` in a browser. No server or install needed.

## Edit it

The page is built from the files in `src/`. Edit those, then rebuild:

```
python build.py
```

| File | What's in it |
|---|---|
| `src/topics.js` | The mind map: each topic's summary, talking points, key notes, branches and connections |
| `src/questions.js` | The first 75 questions (recalled topics) |
| `src/questions2.js` | Branch questions and the four essays |
| `src/core.js` | Grading, answer types, diagrams and the drawing canvas |
| `src/views.js` | Start page, exam screen, practice mode, results |
| `src/shell.html` | Page layout and styles |

### Adding a question

Add an object to `BANK` in `questions2.js`. Every question needs a unique `id`, a module `d` (`SD`, `DM`, `SA`, `IB`), a topic `t` (an id from `topics.js`), a `type`, `pts`, the question text `q` and an explanation `exp`. Copy an existing question of the same type as a template:

| type | Extra fields |
|---|---|
| `mcq` | `opts` (list), `ans` (index of the correct option, from 0) |
| `short` | `blanks`: `[{label, accept:[...], num, tol}]` |
| `code` | `code` with `[[1]]`, `[[2]]` markers, `blanks`: list of accepted answers per blank |
| `match` | `items`: `[[left, correct]]`, `pool`: choices |
| `order` | `items` in the correct order (shown shuffled) |
| `dslots` | `dia` (diagram with `{1}` slots), `slots` (correct answers), `pool` |
| `write`, `essay` | `model` answer and `rubric`: `[[points, "criterion"]]` that add up to `pts` |
| `canvas` | `kind`, `model` diagram and `rubric` |

All questions are practice items written from topics examinees remembered; they are not actual TOPCIT items.
