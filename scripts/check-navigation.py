"""Check the published directory, shared navigation and Sunday Table deep links."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit

docs = Path(__file__).resolve().parents[1] / 'docs'
projects = {'/design/', '/daisys-farm/'}  # Separate GitHub Pages sites
destinations = {'/recipes/', '/alyna/', '/daisy/', '/alyna/birthday-2027/',
                '/sam/resume/', '/memorial/', '/memorial/kimkoeut/'} | projects
recipes = {f'/recipes/{p.parent.name}/' for p in (docs / 'recipes').glob('*/index.html')}
sources = docs.parent / 'family' / 'recipes'
assert recipes == {f'/recipes/{p.parent.name}/' for p in sources.glob('*/index.html')}
daytime = {'/recipes/pancakes/', '/recipes/skillet/', '/recipes/italian/', '/recipes/tamago/', '/recipes/burritos/', '/recipes/pitas/', '/recipes/cheddar/'}
assert {'/recipes/tenderloin/', '/recipes/shawarma/', '/recipes/pasta/', '/recipes/miso/'} | daytime <= recipes
routes = (destinations - projects - {'/alyna/birthday-2027/'}) | recipes | {'/'}


class Page(HTMLParser):
    def __init__(self, route):
        super().__init__()
        self.ids, self.links, self.header, self.directory = set(), set(), set(), set()
        self.in_header = self.in_directory = False
        self.feed((docs / route[1:] / 'index.html').read_text())

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if 'id' in attr:
            self.ids.add(attr['id'])
        if tag == 'header' and attr.get('class') == 'family-header':
            self.in_header = True
        if tag == 'nav' and attr.get('id') == 'links':
            self.in_directory = True
        for name in ('src', 'href'):
            url = attr.get(name)
            if not url:
                continue
            self.links.add(url)
            if tag == 'a' and self.in_directory:
                self.directory.add(url)
            if tag == 'a' and self.in_header:
                self.header.add(url)

    def handle_endtag(self, tag):
        if tag == 'header':
            self.in_header = False
        if tag == 'nav':
            self.in_directory = False


pages = {route: Page(route) for route in routes}
assert pages['/'].directory == destinations
for route, page in pages.items():
    assert page.header == {'/', '/#links', '/#family', '/recipes/', '/memorial/'} | projects, route
    assert 'family-header' not in page.ids, f'Unfilled header in {route}'
    if route.startswith('/recipes/'):
        assert recipes <= page.links, f'Missing recipe link in {route}'
        if route == '/recipes/':
            assert 'quick-lunches' in page.ids and '#quick-lunches' in page.links
        if route in daytime:
            assert 'notes' in page.ids and '#notes' in page.links, route
        if route in recipes:
            assert {'ingredients', 'instructions', 'toddler'} <= page.ids, route
            assert {'#ingredients', '#instructions', '#toddler'} <= page.links, route
    for url in page.links:
        target = urlsplit(urljoin(route, url))
        if target.netloc or target.scheme or target.path in projects:
            continue
        path = docs / target.path[1:]
        if target.path.endswith('/'):
            path /= 'index.html'
        assert path.is_file(), (route, url)
        # Angular creates the résumé skip target when the app renders.
        if target.fragment and url != '#main-content':
            assert target.fragment in pages[target.path].ids, (route, url)
print(f'Checked {len(pages)} shared headers, {len(destinations)} destinations and {len(recipes)} recipes.')
