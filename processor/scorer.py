# processor/scorer.py
from functools import reduce

def match_tags_score(item, prefs):
    wanted = prefs.get('tags', [])
    if not wanted:
        return 0.0
    matches = len(set(item.get('tags', [])).intersection(wanted))
    return matches / max(len(wanted),1)

def price_score(item, prefs):
    price_max = prefs.get('price_max')
    if price_max is None:
        return 0.0
    price = item.get('price', 0)
    return 1.0 - min(price / (price_max + 1e-6), 1.0)

def rating_score(item, prefs):
    return (item.get('rating', 0) / 5.0)

def score_item(item, prefs, weights=(0.4, 0.2, 0.4)):
    parts = [
        match_tags_score(item, prefs),
        price_score(item, prefs),
        rating_score(item, prefs)
    ]
    weighted = [p*w for p,w in zip(parts, weights)]
    score = sum(weighted) / sum(weights)
    item_copy = dict(item)
    item_copy['score'] = round(score,4)
    return item_copy

def score_items(items, prefs, context):
    # pure functional pipeline (map)
    return list(map(lambda it: score_item(it, prefs), items))
