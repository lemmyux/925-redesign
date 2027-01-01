import sys,os,re,shutil
src='/tmp/conv/out'; repo='/home/user/925-redesign/prototype'
os.makedirs(repo+'/img',exist_ok=True)
TPL=open('/tmp/tools/template.html').read()
meta={'v1':('925 Studios: AI design agency (V1)','V1'),'v2':('925 Studios: AI design agency (V2)','V2')}
for v in ['v1','v2']:
    body=open(f'{src}/{v}.html').read()
    ns={'body':body,'VER':v}; exec(open('/tmp/tools/post_common.py').read(),ns); body=ns['body']
    body=body.replace('url(img/','url(../img/')
    body=body.replace('<div class="f" data-n="V1"','<div class="f" id="top" data-n="V1"').replace('<div class="f" data-n="V2"','<div class="f" id="top" data-n="V2"')
    out=TPL.replace('{{TITLE}}',meta[v][0]).replace('{{VER}}',v).replace('{{BODY}}',body)
    os.makedirs(f'{repo}/{v}',exist_ok=True)
    open(f'{repo}/{v}/index.html','w').write(out)
print('ok')
