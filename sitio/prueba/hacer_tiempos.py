# Arma prueba/tiempos-coordinadora.js con los días hábiles de transporte de Coordinadora desde Barranquilla.
# Fuente: coordinadora.com/envios/tiempos-de-entrega (producto «PAQ 1-2»; si no aparece, «Mcia»).
# uso: python3 prueba/hacer_tiempos.py prueba/coordinadora-barranquilla.json
import json, sys, unicodedata, re, datetime
def norm(s):
    s = unicodedata.normalize('NFD', s); s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'\s+', ' ', re.sub(r'[^A-Z0-9 ]', ' ', s.upper())).strip()
datos = json.load(open(sys.argv[1], encoding='utf-8'))   # {departamento: {"d2": [municipios...], ...}}
tab, sin = {}, []
for dep, grupos in datos.items():
    for dd, munis in grupos.items():
        d = int(dd[1:])
        for mu in munis:
            if not mu.strip() or d <= 0: continue
            k = norm(mu) + '|' + norm(dep)
            tab[k] = max(tab.get(k, 0), d)   # si hay dos con el mismo nombre, el más largo
hoy = datetime.date.today().isoformat()
js = ('// Coordinadora · días hábiles de TRANSPORTE desde Barranquilla hasta cada municipio (sin contar el despacho).\n'
      f'// Consultado el {hoy} en coordinadora.com/envios/tiempos-de-entrega (producto «PAQ 1-2»). {len(tab)} destinos.\n'
      '// Se rehace con: python3 prueba/hacer_tiempos.py prueba/coordinadora-barranquilla.json\n'
      'const TIEMPOS_COORD = ' + json.dumps(tab, ensure_ascii=False, separators=(',', ':'), sort_keys=True) + ';\n')
open('prueba/tiempos-coordinadora.js', 'w', encoding='utf-8').write(js)
print(len(tab), 'destinos')
