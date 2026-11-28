"""Original pixel scenery for the portfolio: landscape strips that tile
horizontally, background tiles, and chunky-outline stickers."""
import math
import random
import sys

OUT = sys.argv[1]
W = 320


def svg(w, h, body, extra=''):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w * 4}" height="{h * 4}" '
            f'shape-rendering="crispEdges"{extra}>{"".join(body)}</svg>\n')


def save(name, text):
    with open(f'{OUT}/{name}', 'w') as f:
        f.write(text)


def ridge(base, amps):
    """Heights from a sum of sines whose periods divide W, so strips tile seamlessly."""
    return [round(base + sum(a * math.sin(2 * math.pi * k * x / W + p) for a, k, p in amps)) for x in range(W)]


def r(x, y, w, h, c):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>'


def fill_cols(body, heights, H, color, step=4):
    for x in range(0, W, step):
        body.append(r(x, heights[x], step, H - heights[x], color))


def round_tree(body, cx, ground, size, leaf, light, trunk='#7A4E2D'):
    body.append(r(cx, ground - size, 2, size, trunk))
    widths = [size - 2, size, size + 2, size + 2, size + 2, size, size - 2]
    top = ground - size - len(widths) * 2 + 2
    for i, w in enumerate(widths):
        body.append(r(cx + 1 - w // 2, top + i * 2, w, 2, leaf))
    body.append(r(cx - size // 2 + 1, top + 2, 3, 2, light))


# ---------- 1. Mountains (journey / "more rooms") ----------
def mountains():
    H = 96
    b = []
    peaks = [(30, 70, 0.9), (110, 84, 1.0), (175, 62, 0.85), (250, 78, 1.05), (318, 66, 0.9), (-8, 66, 0.9)]
    for x in range(0, W, 4):
        best, side = 0, 0
        for cx, ph, s in peaks:
            h = ph - abs(x + 2 - cx) * s
            if h > best:
                best, side = h, (1 if x + 2 > cx else 0)
        top = H - max(int(best), 0)
        b.append(r(x, top, 4, H - top, '#9FB4D8' if side else '#B9CBEA'))
        if best > 50:
            b.append(r(x, top, 4, min(8, int(best - 50) + 2), '#FFFFFF' if not side else '#E4ECF8'))
    fill_cols(b, ridge(68, [(4, 3, 0.7), (2, 8, 2.1)]), H, '#A9D394')
    near = ridge(80, [(3, 4, 1.9), (1.5, 10, 0.3)])
    fill_cols(b, near, H, '#7DBE6A')
    for cx, size in [(40, 6), (64, 8), (150, 7), (228, 6), (290, 8)]:
        round_tree(b, cx, near[cx], size, '#4E9A45', '#86CC70')
    for x in range(5, W, 13):
        b.append(r(x, near[x] + 3, 1, 1, ['#FFFFFF', '#F2A0B3', '#F5D76E'][x % 3]))
    save('mountains.svg', svg(W, H, b, ' preserveAspectRatio="xMidYMax slice"'))


# ---------- 2. Forest edge (projects: "the workshop in the woods") ----------
def forest():
    H = 80
    b = []
    fill_cols(b, ridge(40, [(4, 4, 0.2), (2, 9, 1.3)]), H, '#B5DCA2')
    rnd = random.Random(7)
    back = ridge(58, [(2, 5, 0.9)])
    for cx in range(4, W, 14):
        round_tree(b, cx, back[cx] + 4, rnd.choice([7, 8, 9]), '#5FA857', '#8ED07A', '#6B4428')
    near = ridge(66, [(2, 3, 2.4), (1, 11, 0.5)])
    fill_cols(b, near, H, '#6BAF5D')
    for cx in range(10, W, 22):
        round_tree(b, cx, near[cx], rnd.choice([9, 10, 12]), '#3F8B3B', '#6CC04A', '#5C3A22')
    for x in range(0, W, 4):
        b.append(r(x, near[x], 4, 1, '#8DCB72'))
    b.append(r(0, H - 5, W, 5, '#B57A4E'))
    for x in range(2, W, 9):
        b.append(r(x, near[x] + 4, 1, 1, ['#FFFFFF', '#F07AA8', '#F5D76E'][x % 3]))
    save('forest.svg', svg(W, H, b, ' preserveAspectRatio="xMidYMax slice"'))


# ---------- 3. Sunset hills (contact: "every path ends here") ----------
def sunset():
    H = 90
    b = []
    fill_cols(b, ridge(40, [(6, 2, 0.5), (3, 6, 1.7)]), H, '#E9A9A8')
    fill_cols(b, ridge(54, [(5, 3, 2.2), (2, 7, 0.1)]), H, '#C3809E')
    near = ridge(70, [(3, 4, 0.9), (1.5, 9, 2.6)])
    fill_cols(b, near, H, '#7A5687')
    for cx, size in [(30, 7), (88, 9), (196, 8), (262, 10)]:
        round_tree(b, cx, near[cx], size, '#5E4170', '#6E4F7E', '#4A3359')
    b.append(r(0, H - 6, W, 6, '#4A3863'))
    save('sunset.svg', svg(W, H, b, ' preserveAspectRatio="xMidYMax slice"'))


# ---------- 4. Flower garden (handmade page) ----------
def garden():
    H = 90
    b = []
    fill_cols(b, ridge(46, [(4, 3, 0.4), (2, 7, 1.0)]), H, '#BFE0A8')
    ground = ridge(70, [(2, 4, 1.2), (1, 10, 0.2)])
    # picket fence
    for x in range(2, W, 8):
        g = ground[x]
        b.append(r(x, g - 16, 3, 16, '#FFFDF6'))
        b.append(r(x + 1, g - 17, 1, 1, '#FFFDF6'))
    for x in range(0, W, 4):
        b.append(r(x, ground[x] - 12, 4, 2, '#F3EDE0'))
        b.append(r(x, ground[x] - 6, 4, 2, '#F3EDE0'))
    fill_cols(b, ground, H, '#6BAF5D')
    rnd = random.Random(3)
    for x in range(6, W, 12):
        g = ground[x] + 2
        if x % 24 == 6:  # sunflower
            h = rnd.choice([16, 18, 20])
            b.append(r(x, g - h, 1, h, '#2E8B3E'))
            b.append(r(x + 1, g - h + 8, 2, 2, '#6CC04A'))
            b.append(r(x - 2, g - h - 2, 5, 5, '#F7C531'))
            b.append(r(x - 1, g - h - 3, 3, 1, '#F7C531'))
            b.append(r(x - 1, g - h + 3, 3, 1, '#F7C531'))
            b.append(r(x - 1, g - h - 1, 3, 3, '#7A4A1F'))
        else:  # tulip
            h = rnd.choice([8, 10, 12])
            col = rnd.choice(['#F07AA8', '#E8574A', '#B37FE0', '#FFFFFF'])
            b.append(r(x, g - h, 1, h, '#2E8B3E'))
            b.append(r(x - 1, g - h - 3, 3, 3, col))
            b.append(r(x - 1, g - h - 4, 1, 1, col))
            b.append(r(x + 1, g - h - 4, 1, 1, col))
    b.append(r(0, H - 5, W, 5, '#B57A4E'))
    save('garden.svg', svg(W, H, b, ' preserveAspectRatio="xMidYMax slice"'))


# ---------- 5. Night hills (research page: thinking under the stars) ----------
def night():
    H = 90
    b = []
    fill_cols(b, ridge(42, [(5, 2, 1.1), (2, 6, 0.3)]), H, '#3A4C7E')
    mid = ridge(58, [(4, 3, 2.0), (2, 8, 0.6)])
    fill_cols(b, mid, H, '#2C3B66')
    near = ridge(72, [(3, 4, 0.4), (1.5, 11, 1.4)])
    fill_cols(b, near, H, '#1F2B4D')
    # a little house with a lit window
    hx = 220
    g = near[hx]
    b.append(r(hx, g - 12, 16, 12, '#2A365E'))
    for i in range(5):
        b.append(r(hx - 2 + i * 2, g - 14 - i * 2, 20 - i * 4, 2, '#3D2A4A'))
    b.append(r(hx + 3, g - 9, 4, 4, '#F5D76E'))
    b.append(r(hx + 10, g - 7, 3, 7, '#141C33'))
    for cx, size in [(40, 8), (96, 10), (160, 7), (286, 9)]:
        round_tree(b, cx, near[cx], size, '#17213D', '#1F2B4D', '#141C33')
    save('night.svg', svg(W, H, b, ' preserveAspectRatio="xMidYMax slice"'))


# ---------- Tiles ----------
def grass_tile():
    S = 48
    b = []
    for x, y in [(6, 10), (30, 34), (40, 8), (16, 40)]:
        b += [r(x, y, 1, 3, '#9CCB88'), r(x + 2, y - 1, 1, 4, '#9CCB88'), r(x + 4, y + 1, 1, 2, '#9CCB88')]
    for x, y, c in [(24, 18, '#F2A0B3'), (8, 28, '#F5D76E'), (42, 26, '#FFFFFF')]:
        b += [r(x, y, 1, 1, c), r(x - 1, y + 1, 3, 1, c), r(x, y + 2, 1, 1, c)]
    save('grass-tile.svg', svg(S, S, b))


def star_tile():
    S = 96
    rnd = random.Random(11)
    b = []
    for _ in range(14):
        x, y = rnd.randrange(2, S - 2), rnd.randrange(2, S - 2)
        b.append(r(x, y, 1, 1, rnd.choice(['#FFFFFF', '#FFF3B0', '#CFE3FF'])))
    for x, y in [(20, 30), (70, 64)]:
        b += [r(x, y - 1, 1, 3, '#FFFFFF'), r(x - 1, y, 3, 1, '#FFFFFF')]
    save('stars-tile.svg', svg(S, S, b))


# ---------- Stickers: chunky outline, limited palette ----------
def sprite(name, rows, pal):
    body = []
    for y, row in enumerate(rows):
        for x, ch in enumerate(row):
            if ch in pal:
                body.append(r(x, y, 1, 1, pal[ch]))
    w, h = max(len(row) for row in rows), len(rows)
    save(name, f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w * 6}" height="{h * 6}" shape-rendering="crispEdges">{"".join(body)}</svg>\n')


def stickers():
    sprite('sunflower.svg', [
        '....KKKKK....',
        '..KKYOYOYKK..',
        '.KYOYYYYYOYK.',
        '.KYYKKKKKYYK.',
        'KYOKBDBDBKOYK',
        'KYYKDBDBDKYYK',
        'KYOKBDBDBKOYK',
        '.KYYKKKKKYYK.',
        '.KYOYYYYYOYK.',
        '..KKYOYOYKK..',
        '....KKGKK....',
        '......G......',
        '..KK..G......',
        '.KlLK.G......',
        '.KLLLKG......',
        '..KLLGG..KK..',
        '......G.KlLK.',
        '......GKLLLK.',
        '......GGLLK..',
        '......G......',
        '......G......',
        '.....GGG.....',
    ], {'K': '#2B2340', 'Y': '#F7C531', 'O': '#E59A1C', 'B': '#7A4A1F', 'D': '#4A2A12',
        'G': '#2E8B3E', 'L': '#6CC04A', 'l': '#A8E06A'})
    sprite('bush.svg', [
        '...P......P.....',
        '..PpP....PpP....',
        '...G......G.....',
        '...G..K...G..K..',
        'K..G.KLK..G.KLK.',
        'KK.GKLLK.KGKLLK.',
        'KLKGKLGK.KLKLGK.',
        '.KLGLLGKKLLGLK..',
        '.KLLGLGLKLGLLK..',
        'KLLGLLGLLGLLGLK.',
        'KLGLLGLLGLLGLLK.',
        'KKKKKKKKKKKKKKK.',
    ], {'P': '#F07AA8', 'p': '#C24C80', 'G': '#3E9B3A', 'L': '#7ED957', 'K': '#1F4D2B'})
    sprite('sparkle-blue.svg', [
        '....B....',
        '.........',
        '....B....',
        '...BbB...',
        'B.BbWbB.B',
        '...BbB...',
        '....B....',
        '.........',
        '....B....',
    ], {'B': '#2F9BE8', 'b': '#8FD3FF', 'W': '#E8F7FF'})
    sprite('coin.svg', [
        '...OOOO...',
        '.OOyyyyOO.',
        '.OyyYYYoO.',
        'OyyYYYYYoO',
        'OyYYoYYYoO',
        'OyYYoYYYoO',
        'OyYYYYYooO',
        '.OYYYYooO.',
        '.OOooooOO.',
        '...OOOO...',
    ], {'O': '#C2561A', 'Y': '#F7C531', 'y': '#FBE07A', 'o': '#E8912A'})
    sprite('sun.svg', [
        '.....Y..Y.....',
        '..Y..........Y',
        '.....OOOO.....',
        '...OOyyyyOO...',
        '..OyyyyyyyyO..',
        'Y.OyyyyyyyyO..',
        '.OyyyyyyyyyyO.',
        '.OyyyyyyyyyyO.',
        '..OyyyyyyyyO.Y',
        '..OyyyyyyyyO..',
        '...OOyyyyOO...',
        '.....OOOO.....',
        'Y.............',
        '.....Y...Y....',
    ], {'O': '#F7B733', 'y': '#FFE27A', 'Y': '#FFD24A'})
    sprite('moon.svg', [
        '....MMMM..',
        '..MMmm....',
        '.MMm......',
        '.MMm......',
        'MMm.......',
        'MMm.......',
        'MMm.......',
        '.MMm......',
        '.MMmm.....',
        '..MMMmm...',
        '....MMMM..',
    ], {'M': '#FFF3B0', 'm': '#F5D76E'})
    sprite('bird.svg', [
        'K.....K',
        '.K...K.',
        '..K.K..',
        '...K...',
    ], {'K': '#46524A'})


mountains(); forest(); sunset(); garden(); night(); grass_tile(); star_tile(); stickers()
print('done')
