import pathlib
O=pathlib.Path(__file__).resolve().parent.parent/'out'
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':820,'height':1150},device_scale_factor=1.5)
    g.goto((O/'basic.html').as_uri()); g.wait_for_timeout(1000)
    print(g.evaluate("""[...document.querySelectorAll('.page')].map(p=>{const f=p.querySelector('footer').getBoundingClientRect(),prev=p.querySelector('footer').previousElementSibling.getBoundingClientRect(),r=p.getBoundingClientRect();return [p.scrollHeight-p.clientHeight, Math.round(f.top-prev.bottom), Math.round(r.bottom-f.bottom)]})"""))
    for i,e in enumerate(g.query_selector_all('.page')): e.screenshot(path=str(O/f'basic-{i+1}.png'))
    g.pdf(path=str(O/'힘 3차시 중력 복습 학습지 기본형.pdf'),prefer_css_page_size=True,print_background=True)
    b.close()
