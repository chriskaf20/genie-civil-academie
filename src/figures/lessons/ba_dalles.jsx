// Plates — Module 9 · Béton armé : dalles
import { Arrow, Bars, Dim, Dot, ForceDiagram, Line, Path, Plot, Poly, Rect, Text } from '../../components/figures/kit.jsx';

// Table of the lesson (panneau articulé sur 4 côtés, ELU).
const RHO = [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0];
const MUX = [0.1101, 0.0966, 0.0812, 0.0683, 0.0561, 0.0456, 0.0368];
const MUY = [0.25, 0.25, 0.3054, 0.432, 0.5959, 0.7834, 1.0];

// Slab panel in plan, top-left (x, y), size w × h px, simply supported edges drawn thick.
function Panel({ x, y, w, h, fill = '~grey' }) {
  return (
    <g>
      <Rect x={x} y={y} w={w} h={h} c="grey" sw={0} fill={fill} />
      <Rect x={x} y={y} w={w} h={h} c="ink" sw={3} />
    </g>
  );
}

export default [
  {
    id: 'un-ou-deux-sens',
    title: 'Dalle portant dans un sens ou dans deux sens',
    steps: ['theory', 'formulas'],
    formula: ['\\rho = \\frac{l_x}{l_y} \\quad \\begin{cases} \\rho < 0{,}4 : \\text{un sens} \\\\ \\rho \\ge 0{,}4 : \\text{deux sens} \\end{cases}'],
    h: 270,
    draw: () => (
      <g>
        <Panel x={40} y={50} w={60} h={180} />
        <Arrow x1={50} y1={140} x2={90} y2={140} c="red" w={2.6} hs={8} both />
        <Text x={70} y={36} a="middle" s={12}>2 × 6 m</Text>
        <Text x={130} y={120} s={12}>ρ = 0,33</Text>
        <Text x={130} y={140} s={12} c="red" b>un sens</Text>
        <Text x={130} y={160} s={11} c="mute">comme une poutre</Text>
        <Panel x={290} y={50} w={144} h={180} />
        <Arrow x1={300} y1={140} x2={424} y2={140} c="red" w={2.6} hs={8} both />
        <Arrow x1={362} y1={60} x2={362} y2={220} c="orange" w={2} hs={8} both />
        <Text x={362} y={36} a="middle" s={12}>4 × 5 m</Text>
        <Text x={372} y={132} s={12} c="red" b>{'M_{x}'}</Text>
        <Text x={368} y={82} s={12} c="orange" b>{'M_{y}'}</Text>
        <Text x={362} y={254} a="middle" s={12}>ρ = 0,8 : deux sens</Text>
      </g>
    ),
    notes: ['La charge suit le chemin le plus raide : la petite portée $l_x$ reprend toujours la plus grande part du moment.'],
    caption: 'Le rapport des portées décide du mode de fonctionnement du panneau.',
  },
  {
    id: 'bande-1m',
    title: 'Dalle portant dans un sens : calcul sur une bande de 1 m',
    steps: ['theory', 'simple_examples'],
    formula: ['M_{Ed} = \\frac{p_u\\, l^2}{8} = \\frac{12 \\times 3{,}5^2}{8} = 18{,}4\\ \\text{kN·m/m}'],
    h: 270,
    draw: () => (
      <g>
        <Poly pts={[[60, 110], [300, 110], [380, 50], [140, 50]]} c="ink" w={2} fill="~grey" close />
        <Poly pts={[[180, 110], [220, 110], [300, 50], [260, 50]]} c="red" w={2} fill="~red" close />
        <Poly pts={[[60, 110], [60, 160], [140, 100], [140, 50]]} c="ink" w={2} fill="pat:wall" />
        <Poly pts={[[300, 110], [300, 160], [380, 100], [380, 50]]} c="ink" w={2} fill="pat:wall" />
        <Text x={240} y={40} a="middle" s={12} c="red" b>bande de 1 m</Text>
        <Text x={40} y={182} s={12} c="mute">mur</Text>
        <Text x={300} y={182} s={12} c="mute">mur</Text>
        <Dim x1={60} y1={200} x2={300} y2={200} label="l = 3,50 m" side={-1} s={13} />
        <Text x={440} y={100} a="middle" s={12}>{'p_{u} = 12 kN/m²'}</Text>
        <Text x={440} y={120} a="middle" s={12}>sur 1 m de large</Text>
        <Text x={440} y={140} a="middle" s={12}>= 12 kN/m</Text>
      </g>
    ),
    notes: ['La bande se calcule comme une poutre de 1 m de large : moments en kN·m par mètre, aciers en mm² par mètre.'],
    caption: 'Une dalle sur deux murs parallèles travaille comme une série de poutres côte à côte.',
  },
  {
    id: 'coefficients-mu',
    title: 'Coefficients μx et μy d’un panneau articulé',
    steps: ['formulas'],
    formula: ['M_x = \\mu_x\\, p_u\\, l_x^2 \\qquad M_y = \\mu_y\\, M_x'],
    h: 270,
    draw: () => (
      <g>
        <Plot x={50} y={40} w={170} h={170} xr={[0.4, 1]} yr={[0, 0.12]} xl="ρ" yl="μ_x" xt={[[0.4, '0,4'], [0.8, '0,8'], [1, '1']]} yt={[[0.0561, '0,056'], [0.1101, '0,110']]} grid>
          {(sx, sy) => (
            <g>
              <Poly pts={RHO.map((r, i) => [sx(r), sy(MUX[i])])} c="red" w={2.6} />
              {RHO.map((r, i) => <Dot key={r} x={sx(r)} y={sy(MUX[i])} r={3} c="red" />)}
              <Dot x={sx(0.8)} y={sy(0.0561)} r={5.5} c="ink" />
            </g>
          )}
        </Plot>
        <Plot x={300} y={40} w={170} h={170} xr={[0.4, 1]} yr={[0, 1.05]} xl="ρ" yl="μ_y" xt={[[0.4, '0,4'], [0.8, '0,8'], [1, '1']]} yt={[[0.25, '0,25'], [0.5959, '0,60'], [1, '1']]} grid>
          {(sx, sy) => (
            <g>
              <Poly pts={RHO.map((r, i) => [sx(r), sy(MUY[i])])} c="orange" w={2.6} />
              {RHO.map((r, i) => <Dot key={r} x={sx(r)} y={sy(MUY[i])} r={3} c="orange" />)}
              <Dot x={sx(0.8)} y={sy(0.5959)} r={5.5} c="ink" />
            </g>
          )}
        </Plot>
        <Text x={250} y={258} a="middle" s={12}>● panneau 4 × 5 m : ρ = 0,8 → μ_x = 0,0561 ; μ_y = 0,5959</Text>
      </g>
    ),
    notes: ['Panneau carré ($\\rho = 1$) : $\\mu_y = 1$, les moments sont égaux dans les deux directions.'],
    caption: 'Plus le panneau est allongé, plus le moment se concentre dans la petite portée.',
  },
  {
    id: 'panneau-4x5',
    title: 'Panneau de 4,0 × 5,0 m : moments et ferraillage',
    steps: ['stepbystep'],
    formula: ['M_x = 0{,}0561 \\times 12{,}53 \\times 4{,}0^2 = 11{,}2\\ \\text{kN·m/m}', 'A_s = \\frac{11{,}2 \\times 10^6}{147{,}7 \\times 434{,}8} = 175\\ \\text{mm}^2/\\text{m}'],
    h: 290,
    draw: () => (
      <g>
        <Panel x={40} y={40} w={120} h={150} />
        {[0, 1, 2, 3, 4, 5].map(i => <Line key={`x${i}`} x1={48} y1={52 + i * 25} x2={152} y2={52 + i * 25} c="red" w={1.6} />)}
        <Dim x1={40} y1={206} x2={160} y2={206} label="l_x = 4,0 m" side={-1} s={12} />
        <Dim x1={176} y1={190} x2={176} y2={40} label="l_y = 5,0" side={-1} s={12} />
        <Text x={100} y={250} a="middle" s={12} c="red" b>HA8 e = 25 cm</Text>
        {[
          ['1', 'p_{u} = 1,35 × 6,5 + 1,5 × 2,5 = 12,53 kN/m²'],
          ['2', 'ρ = 0,8 → μ_{x} = 0,0561 ; μ_{y} = 0,5959'],
          ['3', 'M_{x} = 11,2 ; M_{y} = 6,7 kN·m/m'],
          ['4', 'μ_{cu} = 0,030 → z = 147,7 mm'],
          ['5', 'A_{s} = 175 mm²/m'],
          ['6', 'A_{s,min} = 200 mm²/m gouverne'],
        ].map(([n, t], i) => (
          <g key={n}>
            <Text x={222} y={52 + i * 38} a="middle" s={14} b c="red">{n}</Text>
            <Text x={236} y={52 + i * 38} s={12.5}>{t}</Text>
          </g>
        ))}
      </g>
    ),
    notes: ['Dalle de 18 cm, $d = 150$ mm : le moment réduit est très faible, c’est la section minimale qui fixe le ferraillage (HA8 tous les 25 cm = 201 mm²/m).'],
    caption: 'Les aciers parallèles à l’x (petite portée) sont placés dans le lit le plus bas, avec le plus grand bras de levier.',
  },
  {
    id: 'dalle-carree',
    title: 'Panneau carré de 5 × 5 m : l’intérêt des deux sens',
    steps: ['simple_examples'],
    formula: ['M_x = M_y = 0{,}0368 \\times 12 \\times 5^2 = 11{,}0\\ \\text{kN·m/m}'],
    h: 260,
    draw: () => (
      <g>
        <Bars x={80} y={40} w={260} h={170} max={42} unit="kN·m/m" ticks={[10, 20, 30, 40]} bars={[
          { label: 'deux sens', v: 11.0, c: 'green', txt: '11,0' },
          { label: 'un seul sens', v: 37.5, c: 'red', txt: '37,5' },
        ]} />
        <Text x={420} y={100} a="middle" s={12}>{'12 × 5² / 8 = 37,5'}</Text>
        <Text x={420} y={130} a="middle" s={13} b c="green">3,4 fois moins</Text>
        <Text x={420} y={150} a="middle" s={12}>de moment par</Text>
        <Text x={420} y={170} a="middle" s={12}>direction</Text>
      </g>
    ),
    notes: ['La charge se partage entre les deux directions : chaque bande porte moins et la dalle peut être plus mince.'],
    caption: 'Un panneau carré appuyé sur ses quatre côtés est beaucoup plus efficace qu’une dalle sur deux murs.',
  },
  {
    id: 'section-par-metre',
    title: 'Section d’acier par mètre de dalle',
    steps: ['simple_examples'],
    formula: ['A_s = \\frac{1\\,000}{150} \\times 50{,}3 = 335\\ \\text{mm}^2/\\text{m}'],
    h: 240,
    draw: () => (
      <g>
        <Rect x={40} y={60} w={420} h={70} c="grey" sw={2} fill="pat:concrete" bg="~grey" />
        {Array.from({ length: 7 }, (_, i) => <Dot key={i} x={70 + i * 60} y={112} r={6} c="red" />)}
        <Dim x1={70} y1={150} x2={130} y2={150} label="150" side={-1} s={12} />
        <Dim x1={40} y1={40} x2={460} y2={40} label="1 000 mm" side={1} s={13} />
        <Text x={250} y={196} a="middle" s={13}>{'1 000 / 150 = 6,67 barres HA8 de 50,3 mm²'}</Text>
        <Text x={250} y={220} a="middle" s={13} c="red" b>{'A_{s} = 3,35 cm²/m'}</Text>
      </g>
    ),
    notes: ['Formule générale : $A_s = (1\\,000 / e) \\times \\pi\\varnothing^2/4$, avec l’espacement $e$ en mm.'],
    caption: 'Coupe sur 1 m de dalle : on compte les barres par mètre, pas une à une.',
  },
  {
    id: 'continuite',
    title: 'Dalle continue : moments en travée et chapeaux sur appui',
    steps: ['theory', 'practical_case'],
    formula: ['M_t = 0{,}85 \\times 11{,}2 = 9{,}5 \\qquad M_a = 0{,}5 \\times 11{,}2 = 5{,}6\\ \\text{kN·m/m}'],
    h: 290,
    draw: () => (
      <g>
        <Rect x={40} y={60} w={420} h={24} c="grey" sw={2} fill="pat:concrete" bg="~grey" />
        <Rect x={34} y={84} w={14} h={40} c="ink" sw={1.6} fill="pat:wall" />
        <Rect x={293} y={84} w={14} h={40} c="ink" sw={1.6} fill="pat:wall" />
        <Line x1={46} y1={79} x2={454} y2={79} c="red" w={2.2} />
        <Line x1={240} y1={65} x2={360} y2={65} c="orange" w={3} />
        <Dim x1={240} y1={46} x2={300} y2={46} label="0,80 m" side={1} s={11} />
        <Dim x1={300} y1={46} x2={360} y2={46} label="0,80 m" side={1} s={11} />
        <Text x={420} y={40} a="middle" s={12} c="orange" b>chapeaux</Text>
        <ForceDiagram x1={41} x2={300} y0={170} f={t => 4 * t * (1 - t) - 0.5 * t} scale={70} name="M" marks={[{ t: 0.44, label: 'M_t ≈ 0,85 M_0' }, { t: 0.98, label: '− 0,5 M_0', dx: -30 }]} />
        <Text x={380} y={196} a="middle" s={12} c="mute">panneau voisin</Text>
        <Text x={250} y={278} a="middle" s={12}>{'A_{s,appui} = 88 mm²/m < A_{s,min} → HA8 e = 25 cm'}</Text>
      </g>
    ),
    notes: ['Sur l’appui continu, le moment est négatif : les aciers (chapeaux) sont en partie haute, prolongés de $0{,}2\\,l_x = 0{,}80$ m de chaque côté.'],
    caption: 'Le moment isostatique M_0 est réparti entre la travée et l’appui continu.',
  },
  {
    id: 'pipers-row',
    title: 'Pipers Row (Wolverhampton, 1997) : poinçonnement d’un plancher-dalle',
    steps: ['real_examples'],
    h: 270,
    draw: () => (
      <g>
        <Rect x={40} y={80} w={420} h={40} c="grey" sw={2} fill="pat:concrete" bg="~grey" />
        <Rect x={225} y={120} w={50} h={110} c="grey" sw={2} fill="~grey" />
        <Line x1={225} y1={120} x2={175} y2={80} c="red" w={2.8} />
        <Line x1={275} y1={120} x2={325} y2={80} c="red" w={2.8} />
        <Line x1={60} y1={86} x2={440} y2={86} c="green" w={2} dash="6 4" />
        <Line x1={60} y1={102} x2={440} y2={102} c="ink" w={2.4} />
        <Text x={440} y={140} a="end" s={11} c="green">- - - position prévue des chapeaux</Text>
        <Text x={60} y={140} s={11}>— chapeaux réels, trop bas</Text>
        <Rect x={40} y={64} w={420} h={16} c="soil" sw={1.2} fill="pat:gravel" bg="~soil" />
        <Text x={250} y={56} a="middle" s={12} c="soil">gravillons et étanchéité ajoutés lors des réparations</Text>
        <Text x={340} y={170} s={12} c="red" b>{'cône de\npoinçonnement'}</Text>
        <Text x={60} y={200} s={12} c="orange">béton dégradé</Text>
        <Text x={60} y={218} s={12} c="orange">(chlorures, gel)</Text>
      </g>
    ),
    notes: ['Des chapeaux plus bas réduisent la hauteur utile autour du poteau, exactement là où le poinçonnement se joue.'],
    caption: 'Une partie du dernier niveau du parking s’est effondrée de nuit par poinçonnement autour d’un poteau.',
  },
  {
    id: 'espacements',
    title: 'Espacements maximaux des barres d’une dalle',
    steps: ['theory'],
    formula: ['s_{max,principal} = \\min(3h ; 400\\ \\text{mm}) \\qquad s_{max,répartition} = \\min(3{,}5h ; 450\\ \\text{mm})'],
    h: 260,
    draw: () => (
      <g>
        <Rect x={40} y={40} w={200} h={180} c="grey" sw={2} fill="~grey" />
        {[0, 1, 2, 3, 4, 5, 6].map(i => <Line key={`p${i}`} x1={46} y1={52 + i * 26} x2={234} y2={52 + i * 26} c="red" w={2.2} />)}
        {[0, 1, 2, 3, 4, 5].map(i => <Line key={`r${i}`} x1={56 + i * 34} y1={46} x2={56 + i * 34} y2={214} c="orange" w={1.6} />)}
        <Text x={140} y={244} a="middle" s={12}>treillis vu en plan</Text>
        <Text x={370} y={66} a="middle" s={13} b>dalle de 18 cm</Text>
        <Text x={370} y={100} a="middle" s={12} c="red">principales : ≤ min(540 ; 400)</Text>
        <Text x={370} y={120} a="middle" s={12} c="red" b>≤ 400 mm</Text>
        <Text x={370} y={154} a="middle" s={12} c="orange">répartition : ≤ min(630 ; 450)</Text>
        <Text x={370} y={174} a="middle" s={12} c="orange" b>≤ 450 mm</Text>
        <Text x={370} y={210} a="middle" s={12} c="green">HA8 e = 25 cm : conforme</Text>
      </g>
    ),
    notes: ['Des barres trop espacées laissent s’ouvrir de larges fissures entre elles, même si la section totale suffit.'],
    caption: 'Barres principales (rouge) et barres de répartition (orange) : chacune a son espacement maximal.',
  },
];
