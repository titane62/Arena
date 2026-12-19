import json,sys
def mk(lang,d):
    P=d['player'];C=d['computer'];M=d.get('mega','Mega')
    r={
    r"^Joueur \d+$":rf"^(Joueur|{P}) \d+$",
    r"^(Ordinateur|Robo |Cyber |Turbo |Méga )":rf"^(Ordinateur|{C}|Robo |Cyber |Turbo |Méga |{M} )",
    r"^(Joueur \d+|Ordinateur|Robo |Cyber |Turbo |Méga )":rf"^(Joueur \d+|{P} \d+|Ordinateur|{C}|Robo |Cyber |Turbo |Méga |{M} )",
    r"^(robo|cyber|turbo|méga) ":rf"^(robo|cyber|turbo|méga|{M.lower()}) ",
    r"^Plein centre":"^"+d['bullseye'],
    r"^Centre$":"^"+d['bull']+"$",
    r"^Raté ! La réponse était (.+)$":"^"+d['wrong']+" (.+)$",
    r"^Raté":"^"+d['miss'],
    r"^Dépassé":"^"+d['bust'],
    r"^Cent\.\.\. quatre-vingts":"^"+d['c180'],
    r"^Victoire de (.+?) !?$":"^"+d['victory']+" (.+?) ?!?$",
    r"^À vous, (.+)$":"^"+d['yourturn']+" (.+)$",
    r"^(.+) prend la tête":"^(.+) "+d['lead'],
    r"^(.*?)!? ?Que le meilleur gagne":"^(.*?)!? ?"+d['best'],
    r"^Trophée pour (.+)$":"^"+d['trophy']+" (.+)$",
    r"passe au niveau (\d+)":d['level']+r" (\d+)",
    r"^Défi du jour réussi":"^"+d['daily'],
    r"^Gage pour [^:]+: (.+)$":"^"+d['gage']+" [^:]+: (.+)$",
    r"^Bonne réponse":"^"+d['correct'],
    r"^Champion du tournoi : (.+?) !?$":"^"+d['champ']+" (.+?) ?!?$",
    r"^(À vous, |Victoire de |Bienvenue |Champion du tournoi : |Bravo )(.+)$":"^("+d['yourturn']+" |"+d['victory']+" |"+d['welcome']+" |"+d['champ']+" |"+d['bravo']+" )(.+)$",
    r"Mes joueurs":d['myplayers'],
    r"bloquée":d['blocked']}
    r.update(d.get('extra',{}))
    json.dump(r,open(f'rx_{lang}.json','w'),ensure_ascii=False,indent=0)
L=json.load(open('rxwords.json'))
for k,v in L.items(): mk(k,v)
