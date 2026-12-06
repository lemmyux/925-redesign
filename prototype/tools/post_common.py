import re
def post(body, v):
    # section ids by role
    secs = re.findall(r'<section id="(s[\d-]+)" class="f" data-n="([^"]*)"', body)
    def find(*keys):
        for sid, n in secs:
            if any(k.lower() in n.lower() for k in keys): return '#' + sid
        return '#'
    nav = {'Home': '#top', 'Services': find('Services'), 'Our works': find('Case study'), 'Work': find('Case study'),
           'Blogs': find('Blog'), 'Blog': find('Blog'), 'About us': find('About', 'How we work'), 'About': find('About', 'How we work'),
           'Pricing': find('Pricing', 'Bundles', 'Grid columns')}
    first_end = body.find('</section>')
    hero = body[:first_end]
    # hero headline -> h1
    hero = re.sub(r'<h2 ', '<h1 ', hero, count=1)
    hero = re.sub(r'(<h1 [^>]*>.*?)</h2>', r'\1</h1>', hero, count=1, flags=re.S)
    # nav links -> anchors
    def navrep(m):
        label = m.group(2)
        return f'<a href="{nav[label]}" class="navlink"{m.group(1)}>{label}</a>' if label in nav else m.group(0)
    cut = min([i for i in (hero.find('data-n="Hero copy"'), hero.find('data-n="Intro"')) if i > 0] or [len(hero)])
    hero = re.sub(r'<p( data-n="[^"]*" style="[^"]*")>([^<]{2,12})</p>', navrep, hero[:cut]) + hero[cut:]
    body = hero + body[first_end:]
    # client logos (V2)
    ids = {'CerebriaTech': '637', 'S mark': '638', 'MARA': '639', 'offa': '640', 'Wave mark': '641', 'Neonify': '642', 'Ayurveda Clinic Sofia': '643'}
    for name, i in ids.items():
        body = re.sub(r'(data-n="Client logo / ' + re.escape(name) + r'" style="[^"]*">)<div class="f" data-n="Colour"[^>]*></div>',
                      r'\1<img src="../img/logo_1696-' + i + r'.png" alt="' + name + r' logo" style="width:100%;height:100%;display:block">', body)
    # contact anchors for "Book a call"
    body = body.replace('<main', '<main')
    return body
body = post(body, VER)
