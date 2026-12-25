import pathlib
O=pathlib.Path(__file__).resolve().parent.parent/'out'
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':820,'height':1150},device_scale_factor=1.5)
    for name in ('basic','basic-teacher'):
        g.goto((O/f'f3-{name}.html').as_uri()); g.wait_for_timeout(1000)
        print(name,g.evaluate("""[...document.querySelectorAll('.page')].map(p=>{const f=p.querySelector('footer').getBoundingClientRect(),q=p.querySelector('footer').previousElementSibling.getBoundingClientRect();return [p.scrollHeight-p.clientHeight,Math.round(f.top-q.bottom)]})"""))
        for i,e in enumerate(g.query_selector_all('.page')): e.screenshot(path=str(O/f'f3-{name}-{i+1}.png'))
        g.pdf(path=str(O/f'f3-{name}.pdf'),prefer_css_page_size=True,print_background=True)
    b.close()
