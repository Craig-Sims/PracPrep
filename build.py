import base64, pathlib
R = pathlib.Path(__file__).parent
b64 = lambda p: "data:image/png;base64," + base64.b64encode((R/p).read_bytes()).decode()
t = (R/"src/template.html").read_text()
t = t.replace("/*STYLE*/", (R/"src/style.css").read_text())
t = t.replace("/*ASSETS*/", f'const ASSETS = {{ character: "{b64("assets/character.png")}", map: "{b64("assets/character-map.png")}" }};')
for k in ["CONTENT", "ART", "GAME"]:
    t = t.replace(f"/*{k}*/", (R/f"src/{k.lower()}.js").read_text())
(R/"index.html").write_text(t)
print("index.html", len(t)//1024, "KB")
