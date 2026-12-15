import json, sys, urllib.request, urllib.error
entries=json.load(open("entries.json"))
assert len(entries)>=30, f"only {len(entries)} entries"
cats={"themes","prompts","backgrounds","inspiration","tools"}
for e in entries:
    for k in ["name","category","url","license","attribution_required","verified","description"]:
        assert k in e and e[k] not in ("",None), f"{e.get('name')} missing {k}"
    assert e["category"] in cats, e
    assert e["url"].startswith("https://"), e
print(f"structure OK: {len(entries)} entries")
if "--links" in sys.argv:
    bad=[]
    for e in entries:
        if "scorpioboyznex/free-design-vault/tree" in e["url"]: continue
        req=urllib.request.Request(e["url"],headers={"User-Agent":"Mozilla/5.0"},method="GET")
        try:
            with urllib.request.urlopen(req,timeout=20) as r: code=r.status
        except urllib.error.HTTPError as ex: code=ex.code
        except Exception as ex: code=0; print("ERR",e["url"],ex)
        # 401/403/429 = bot wall on a live site, not a dead link
        if code not in (200,301,302,401,403,429): bad.append((code,e["url"]))
        print(code,e["url"])
    assert not bad, f"dead links: {bad}"
    print("links OK")
