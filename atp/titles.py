"""Read a title from the first page, including small caps and wrapped lines."""
import re


def clean(text):
    return ' '.join(text.split())


def update_title(c, paper_id, previous, title):
    title = clean(title)
    if not title or len(title) > 500 or re.match(r'(?i)^arxiv\s*:', title):
        raise ValueError('请输入完整的论文标题')
    changed = c.execute('update papers set title=? where id=? and title=?', (title, paper_id, previous))
    if not changed.rowcount:
        raise ValueError('论文不存在或标题已更改，请先重新查询')
    c.execute('update atlas_revision set rev=rev+1 where k=1')
    return title


def _heading_rows(page):
    parts = []
    for block in page.get_text('dict', flags=0)['blocks']:
        for line in block.get('lines', []):
            if abs(line['dir'][0]) < .9 or line['bbox'][1] > min(350, page.rect.height * .48):
                continue
            spans = [s for s in line['spans'] if s['text'].strip()]
            if not spans:
                continue
            text = clean(''.join(s['text'] for s in line['spans']))
            if re.match(r'(?i)^(?:arxiv\s*:|published as a conference paper\b)', text):
                continue
            main = max(spans, key=lambda s: s['size'])
            left, _, right, _ = line['bbox']
            parts.append((main['origin'][1], left, right, main['size'], text))

    # One visual row can be split into several PDF lines separated by word spaces.
    rows = []
    for y, left, right, size, text in sorted(parts):
        if rows and abs(y - rows[-1][0]) <= .25 * size:
            rows[-1][1].append((left, right, size, text))
        else:
            rows.append((y, [(left, right, size, text)]))
    for y, chunks in rows:
        chunks.sort()
        size = max(c[2] for c in chunks)
        words = [c for c in chunks if c[2] >= .75 * size]
        text = ' '.join(c[3] for c in words)
        if any(c.isalpha() for c in text):
            yield y, words[0][0], words[-1][1], size, text


def paper_title(doc, fallback):
    meta = clean(doc.metadata.get('title') or '')
    if re.match(r'(?i)^(?:untitled$|arxiv\s*:|microsoft word\s*-)', meta):
        meta = ''
    rows = list(_heading_rows(doc[0]))
    if not rows:
        return meta or fallback
    peak = max(range(len(rows)), key=lambda i: rows[i][3])
    _, left, right, size, _ = rows[peak]

    def adjacent(index, previous):
        y, x0, x1, font, text = rows[index]
        return (font >= .80 * size and abs(y - rows[previous][0]) <= 1.55 * size
                and min(abs(left - x0), abs((left + right - x0 - x1) / 2)) <= 2 * size
                and '@' not in text and text.lower() not in ('abstract', '摘要'))

    first = last = peak
    while first and peak - first < 4 and adjacent(first - 1, first):
        first -= 1
    while last + 1 < len(rows) and last - first < 4 and adjacent(last + 1, last):
        last += 1
    heading = rows[first][4]
    for *_, line in rows[first + 1:last + 1]:
        join = heading.endswith(('-', '‐', '‑')) or re.search(r'[\u3400-\u9fff]$', heading) and re.match(r'[\u3400-\u9fff]', line)
        heading += ('' if join else ' ') + line
    if meta and not (len(meta) >= 8 and size >= 13 and heading.casefold().startswith(meta.casefold() + ' ')):
        return meta
    return heading
