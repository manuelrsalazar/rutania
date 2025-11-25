# logic/engine.py
RULES = [
    {'if_tag':'education', 'boost': 0.15, 'note': 'boost education'},
    {'if_tag':'sci-fi', 'boost': 0.10, 'note': 'boost sci-fi'},
]

def apply_rules(items, prefs, context):
    adjusted = []
    for it in items:
        score = it.get('score',0)
        reasons = []
        for r in RULES:
            if r['if_tag'] in it.get('tags', []):
                score += r['boost']
                reasons.append(r['note'])
        it['score'] = round(min(score, 1.0),4)
        it['reasons'] = reasons
        adjusted.append(it)
    return adjusted
