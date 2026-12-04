#!/usr/bin/env python3
"""www/ থেকে একটিমাত্র ফাইল বানায় (dist/file-doc-scanner-single.html)।
ব্যবহার: python3 tools/inline.py"""
import os,re
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));w=os.path.join(root,'www')
rd=lambda n:open(os.path.join(w,n),encoding='utf-8').read()
h=rd('index.html')
h=h.replace('<link rel="stylesheet" href="style.css">','<style>\n'+rd('style.css')+'</style>')
h=h.replace('<script src="app.js"></script>','<script>\n'+rd('app.js').replace('</script>','<\\/script>')+'</script>')
h=re.sub(r'<script>if\(\'serviceWorker\'.*?</script>\n?','',h,flags=re.S)
os.makedirs(os.path.join(root,'dist'),exist_ok=True)
out=os.path.join(root,'dist','file-doc-scanner-single.html');open(out,'w',encoding='utf-8').write(h);print('wrote',out,len(h),'bytes')
