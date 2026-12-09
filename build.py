"""Builds index.html (one self-contained page) from the files in src/."""
from pathlib import Path
src = Path(__file__).parent / "src"
shell = (src / "shell.html").read_text(encoding="utf-8")
js = "".join((src / f).read_text(encoding="utf-8") + "\n"
             for f in ["questions.js", "questions2.js", "topics.js", "core.js", "views.js"])
assert "</script" not in js.lower(), "A question contains </script>, which would break the page."
out = shell.replace("/*QUESTIONS*/\n/*APP*/", js)
(Path(__file__).parent / "index.html").write_text(out, encoding="utf-8")
print(f"Built index.html ({len(out):,} bytes)")
