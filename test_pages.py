"""Serve only the Pages project path to a local, offline browser during tests."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import json, shutil, xml.etree.ElementTree as XML
from tempfile import TemporaryDirectory
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread

root = Path(__file__).resolve().parent / 'docs'
base = 'https://raphaelsr.github.io/divino-grao-menu/'
prefix = urlsplit(base).path
assert (root / '.nojekyll').exists()
assert XML.parse(root / 'sitemap.xml').find('.//{*}loc').text == base
assert base + 'sitemap.xml' in (root / 'robots.txt').read_text()

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=folder, **kwargs)

with TemporaryDirectory() as folder, sync_playwright() as pw:
    shutil.copytree(root, Path(folder) / prefix.strip('/'))
    server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
    Thread(target=server.serve_forever, daemon=True).start()
    url = 'http://127.0.0.1:%d%s' % (server.server_port, prefix)
    errors = []
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    for width, theme in [(360,'dark'),(390,'light'),(430,'dark'),(1280,'light')]:
        page = browser.new_page(viewport={'width':width,'height':820},color_scheme=theme)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('response',lambda r:errors.append(r.url) if r.status>=400 or not r.url.startswith(url) else None)
        page.on('requestfailed',lambda r:errors.append(r.url))
        page.set_default_timeout(4000)
        assert page.goto(url).status==200
        assert page.locator('link[rel=canonical]').get_attribute('href')==base
        assert page.locator('meta[property="og:image"]').get_attribute('content')==base+'capa.jpg'
        data=json.loads(page.locator('script[type="application/ld+json"]').text_content())
        assert data['menu']==base and data['logo']==base+'logo.jpg'
        assert sum(len(x['hasMenuItem']) for x in data['hasMenu']['hasMenuSection'])==124
        page.evaluate('document.fonts.ready')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert page.evaluate('getComputedStyle(document.documentElement).colorScheme')==theme
        page.locator('#info').press('Enter')
        page.locator('dialog img').evaluate('(el)=>el.decode()')
        page.keyboard.press('Escape')
        assert page.locator('#info').evaluate('el=>document.activeElement===el')
        for i in range(9):
            page.locator('#all').click()
            page.locator(f'dialog [data-cat="{i}"]').click()
            assert page.locator('main article').count()>0
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            if i==7: page.locator('img.coconut').evaluate('(el)=>el.decode()')
        page.locator('#query').fill('cafe expresso')
        page.locator('[data-plus="201"]').press('Enter')
        page.locator('[data-plus="202"]').press('Space')
        page.locator('#summary').click()
        assert '20,00' in page.locator('dialog').inner_text()
        page.keyboard.press('Escape')
        page.locator('#query').fill('zzzxyz')
        page.locator('#reset').click()
        page.locator('summary').press('Enter')
        assert page.locator('#plain li:visible').count()==124
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.close()
        print(width,theme,'OK')
    page=browser.new_page(java_script_enabled=False)
    page.goto(url)
    assert page.locator('#plain li:visible').count()==124
    page.goto(url+'check.html')
    assert len(page.frames)==4 and all(f.url==url for f in page.frames[1:])
    browser.close()
    server.shutdown()
    assert not errors, errors
    print("Subpath, assets, structured data, keyboard, cart, text and no-JS checks passed.")
