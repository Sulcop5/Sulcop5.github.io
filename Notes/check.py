import re
with open(r'E:\Study\Website\sulcop5.github.io\Notes\index.html','r',encoding='utf-8')as f:h=f.read()
tests=[('footnotes collect','const footnotes'),('fnKeys','fnKeys'),('display math cond','if (/\\^\\\\$\\\\$'),('inline $$','\\\\$\\\\$\\([\\^\\\\$]'),('KaTeX strict','strict:'),('@font-face','@font-face'),('--heading','--heading'),('--strong','--strong'),('--em','--em'),('serif:上古','上古明朝体'),('sans:更沙','更沙黑体'),('avatar','class="mark-img"'),('favicon','circle cx=\"16\"'),('outline math','getElementById(\"outline\")'),('italic fix','\\?<\\!\\\\\\*'),('bold nested','\\\\[\\\\s\\\\S')]
for n,p in tests:print(f'  {"OK" if re.search(p,h) else "MISS"} {n}')
