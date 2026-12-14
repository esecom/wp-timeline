import json, hashlib, re, sys, os, subprocess
root = sys.argv[1]
de = {
 # JS
 'Layout':'Darstellung','Arrangement':'Anordnung','Alternating left and right':'Abwechselnd links und rechts','Line on the left':'Linie links',
 'On small screens the line is always on the left.':'Auf schmalen Bildschirmen steht die Linie immer links.',
 'Heading level of the titles':'Überschriften-Ebene der Titel','Fade in while scrolling':'Beim Scrollen einblenden',
 'Switched off automatically for visitors who prefer reduced motion.':'Für Besucher, die reduzierte Bewegung eingestellt haben, automatisch aus.',
 'Timeline':'Zeitleiste','Line':'Linie','Titles and points':'Titel und Punkte',
 'What happened? A few sentences are enough.':'Was ist passiert? Ein paar Sätze reichen.',
 'Replace image':'Bild ersetzen','Add image':'Bild hinzufügen','Image':'Bild','Alternative text':'Alternativtext','Remove image':'Bild entfernen',
 'Year':'Jahr','Title':'Titel',
}
ctx = {
 ('block title','Timeline'):'Zeitleiste',
 ('block title','Timeline station'):'Station der Zeitleiste',
 ('block description','Company history, milestones or project steps along a line – alternating or one-sided.'):'Firmengeschichte, Meilensteine oder Projektschritte entlang einer Linie – abwechselnd oder einseitig.',
 ('block description','One point on the timeline: year or date, title, optional image and text.'):'Ein Punkt auf der Zeitleiste: Jahr oder Datum, Titel, optional Bild und Text.',
 ('block style label','Glow'):'Glut','block style label|Light':'',
}
ctx.pop('block style label|Light')
ctx[('block style label','Light')]='Hell'
ctx[('block style label','Minimal')]='Schlicht'
php = {
 'Timeline block for company history, milestones and project steps: year, title, image and text per station, alternating or one-sided, with Glow, Light and Minimal styles.':
 'Zeitleisten-Block für Firmengeschichte, Meilensteine und Projektschritte: Jahr, Titel, Bild und Text je Station, abwechselnd oder einseitig, in den Stilen Glut, Hell und Schlicht.',
 '[ESeCom] Timeline':'[ESeCom] Timeline',
}
def esc(s): return s.replace('\\','\\\\').replace('"','\\"')
po = ['msgid ""','msgstr ""','"Project-Id-Version: esecom-timeline 1.0.0\\n"','"Language: de_DE\\n"','"MIME-Version: 1.0\\n"','"Content-Type: text/plain; charset=UTF-8\\n"','"Content-Transfer-Encoding: 8bit\\n"','"Plural-Forms: nplurals=2; plural=(n != 1);\\n"','"X-Domain: esecom-timeline\\n"','']
for k,v in {**php, **de}.items(): po += [f'msgid "{esc(k)}"', f'msgstr "{esc(v)}"', '']
for (c,k),v in ctx.items(): po += [f'msgctxt "{esc(c)}"', f'msgid "{esc(k)}"', f'msgstr "{esc(v)}"', '']
lang = os.path.join(root,'languages'); os.makedirs(lang, exist_ok=True)
p = os.path.join(lang,'esecom-timeline-de_DE.po'); open(p,'w').write('\n'.join(po))
subprocess.run(['msgfmt','-o',p[:-3]+'.mo',p],check=True)
for f in ('build/timeline/index.js','build/station/index.js'):
    src = open(os.path.join(root, f)).read()
    used = {k:[v] for k,v in de.items() if '"'+k+'"' in src or "'"+k+"'" in src}
    data = {'domain':'messages','locale_data':{'messages':{'':{'domain':'messages','lang':'de_DE','plural-forms':'nplurals=2; plural=(n != 1);'}, **used}}}
    name = f'esecom-timeline-de_DE-{hashlib.md5(f.encode()).hexdigest()}.json'
    open(os.path.join(lang,name),'w').write(json.dumps(data, ensure_ascii=False))
    print(f, len(used), name)
