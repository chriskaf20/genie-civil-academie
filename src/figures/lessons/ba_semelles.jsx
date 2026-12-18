// Plates — Module 9 · Béton armé : semelles de fondation
import { Arrow, Dim, Dot, Force, Line, Path, Poly, Rect, SoilLayers, Text } from '../../components/figures/kit.jsx';

// Footing in elevation: centre cx, top y, width w, height h px; column width cw above it.
function Footing({ cx, y, w, h, cw, colTop, bars = 7, hooks = false }) {
  const x0 = cx - w / 2;
  const by = y + h - 9;
  return (
    <g>
      <Rect x={x0} y={y} w={w} h={h} c="grey" sw={2.2} fill="pat:concrete" bg="~grey" />
      <Rect x={cx - cw / 2} y={colTop} w={cw} h={y - colTop} c="grey" sw={2.2} fill="~grey" />
      <Line x1={x0 + 8} y1={by} x2={x0 + w - 8} y2={by} c="red" w={2.6} />
      {hooks && <Path d={`M ${x0 + 8} ${by} Q ${x0 + 6} ${by - 4} ${x0 + 8} ${by - 24}`} c="red" w={2.6} />}
      {hooks && <Path d={`M ${x0 + w - 8} ${by} Q ${x0 + w - 6} ${by - 4} ${x0 + w - 8} ${by - 24}`} c="red" w={2.6} />}
      {Array.from({ length: bars }, (_, i) => <Dot key={i} x={x0 + 14 + ((w - 28) * i) / (bars - 1)} y={by - 5} r={3} c="red" />)}
    </g>
  );
}

// Uniform soil pressure arrows under [x1, x2] from y down by len.
function Pressure({ x1, x2, y, len = 22, n = 9, c = 'soil' }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = x1 + ((x2 - x1) * i) / (n - 1);
        return <Arrow key={i} x1={x} y1={y + len} x2={x} y2={y + 2} c={c} w={1.6} hs={6} />;
      })}
      <Line x1={x1} y1={y + len} x2={x2} y2={y + len} c={c} w={1.6} />
    </g>
  );
}

export default [
  {
    id: 'surface-plan',
    title: 'Dimensions en plan : la portance du sol fixe la surface',
    steps: ['theory', 'formulas'],
    formula: ['A \\cdot B \\ge \\frac{N_{ser}}{q_{adm}} \\qquad \\frac{A}{B} = \\frac{a}{b}\\ \\text{(semelle homothétique)}'],
    h: 270,
    draw: () => (
      <g>
        <Rect x={50} y={50} w={180} h={130} c="grey" sw={2.2} fill="~grey" />
        <Rect x={122} y={98} w={36} h={26} c="ink" sw={2} fill="~ink" />
        <Dim x1={50} y1={198} x2={230} y2={198} label="A" side={-1} s={14} />
        <Dim x1={30} y1={180} x2={30} y2={50} label="B" side={1} s={14} />
        <Text x={140} y={90} a="middle" s={12}>a × b</Text>
        <Line x1={50} y1={50} x2={122} y2={98} c="grey" w={1} dash="4 4" />
        <Line x1={230} y1={180} x2={158} y2={124} c="grey" w={1} dash="4 4" />
        <Text x={140} y={240} a="middle" s={12} c="mute">débords proportionnels</Text>
        <Text x={370} y={70} a="middle" s={13} b>{'N_{ser} = 720 kN'}</Text>
        <Text x={370} y={92} a="middle" s={13}>{'q_{adm} = 250 kPa'}</Text>
        <Text x={370} y={124} a="middle" s={12}>720 / 250 = 2,88 m²</Text>
        <Text x={370} y={144} a="middle" s={12}>+ 5 % poids propre → 3,02 m²</Text>
        <Text x={370} y={174} a="middle" s={13} c="red" b>A = B = 1,75 m</Text>
      </g>
    ),
    notes: ['La surface se calcule avec les charges de service (ELS), poids propre de la semelle et des terres compris.'],
    caption: 'Plan d’une semelle homothétique : même proportion que le poteau, débords égaux en pente.',
  },
  {
    id: 'bielles-tirant',
    title: 'Fonctionnement en bielles et tirant',
    steps: ['theory', 'diagrams'],
    formula: ['A_s = \\frac{N_u (A - a)}{8\\, d\\, f_{yd}}'],
    h: 290,
    draw: () => (
      <g>
        <Footing cx={250} y={140} w={280} h={72} cw={48} colTop={60} />
        <Force x={250} y={58} len={40} c="red" label="N_u" />
        {[-1, 1].map(sg => [0.15, 0.45, 0.8, 1].map(t => (
          <Line key={`${sg}${t}`} x1={250 + sg * 12} y1={142} x2={250 + sg * (12 + t * 118)} y2={198} c="ink" w={2} dash="7 4" />
        )))}
        <Pressure x1={112} x2={388} y={212} />
        <Text x={250} y={256} a="middle" s={12} c="soil">réaction du sol uniforme</Text>
        <Arrow x1={300} y1={203} x2={386} y2={203} c="red" w={2.2} hs={8} />
        <Arrow x1={200} y1={203} x2={114} y2={203} c="red" w={2.2} hs={8} />
        <Text x={420} y={196} s={12} c="red" b>tirant</Text>
        <Text x={420} y={214} s={12} c="red">(aciers)</Text>
        <Text x={40} y={110} s={12} c="ink">bielles</Text>
        <Text x={40} y={126} s={12} c="ink">comprimées</Text>
      </g>
    ),
    notes: ['Les bielles s’écartent en descendant : les aciers inférieurs les retiennent comme le tirant d’un arc.'],
    caption: 'La charge du poteau descend en éventail jusqu’au sol ; l’écartement est repris par les armatures du bas.',
  },
  {
    id: 'rigidite',
    title: 'Condition de rigidité : d ≥ (A − a) / 4',
    steps: ['formulas', 'theory'],
    formula: ['d \\ge \\frac{A - a}{4} = \\frac{1{,}75 - 0{,}30}{4} = 0{,}36\\ \\text{m} \\Rightarrow d = 0{,}40\\ \\text{m},\\ h = 0{,}45\\ \\text{m}'],
    h: 270,
    draw: () => (
      <g>
        <Footing cx={250} y={110} w={280} h={72} cw={48} colTop={50} bars={2} />
        <Line x1={226} y1={112} x2={118} y2={173} c="ink" w={2.4} dash="7 4" />
        <Dim x1={110} y1={206} x2={226} y2={206} label="(A − a) / 2" side={-1} s={12} />
        <Dim x1={406} y1={173} x2={406} y2={110} label="d" side={-1} s={14} />
        <Text x={250} y={250} a="middle" s={12}>{'d ≥ ½ × (A − a)/2 : bielles inclinées d’au moins 26,6°'}</Text>
        <Text x={160} y={132} s={11} c="ink">bielle</Text>
      </g>
    ),
    notes: ['Une semelle trop mince fléchit comme une dalle : il faut alors vérifier le poinçonnement et la flexion au lieu de la méthode des bielles.'],
    caption: 'La hauteur utile doit être au moins le quart du débord total pour que les bielles restent assez raides.',
  },
  {
    id: 'semelle-175',
    title: 'Semelle isolée de 1,75 × 1,75 m sous un poteau 30 × 30',
    steps: ['stepbystep'],
    formula: ['A_s = \\frac{10^6 \\times 1\\,450}{8 \\times 400 \\times 434{,}8} = 1\\,042\\ \\text{mm}^2 \\Rightarrow 10\\ \\text{HA12} = 1\\,131\\ \\text{mm}^2\\ \\text{par sens}'],
    h: 290,
    draw: () => (
      <g>
        <Rect x={40} y={40} w={175} h={175} c="grey" sw={2.2} fill="~grey" />
        {Array.from({ length: 10 }, (_, i) => <Line key={`a${i}`} x1={48 + i * 17.6} y1={46} x2={48 + i * 17.6} y2={209} c="red" w={1.6} />)}
        {Array.from({ length: 10 }, (_, i) => <Line key={`b${i}`} x1={46} y1={48 + i * 17.6} x2={209} y2={48 + i * 17.6} c="red" w={1.6} />)}
        <Rect x={112.5} y={112.5} w={30} h={30} c="ink" sw={2} fill="~ink" />
        <Dim x1={40} y1={232} x2={215} y2={232} label="1,75 m" side={-1} s={12} />
        <Text x={128} y={274} a="middle" s={12} c="red" b>10 HA12 dans chaque sens</Text>
        {[
          ['1', 'A² ≥ 3,02 m² → A = 1,75 m'],
          ['2', 'd ≥ 0,36 → d = 0,40, h = 0,45 m'],
          ['3', 'A_{s} = 1 042 mm² par sens'],
          ['4', '10 HA12 espacés de ≈ 18 cm'],
          ['5', 'σ = (720 + 34) / 3,06 = 246 kPa ≤ 250'],
        ].map(([n, t], i) => (
          <g key={n}>
            <Text x={256} y={62 + i * 42} a="middle" s={14} b c="red">{n}</Text>
            <Text x={270} y={62 + i * 42} s={12.5}>{t}</Text>
          </g>
        ))}
      </g>
    ),
    notes: ['Poids propre réel : $1{,}75^2 \\times 0{,}45 \\times 25 = 34$ kN, vérifié a posteriori sur la contrainte du sol.'],
    caption: 'Nappe inférieure croisée : la même section d’acier dans les deux directions pour une semelle carrée.',
  },
  {
    id: 'filante',
    title: 'Semelle filante sous un mur de 20 cm',
    steps: ['simple_examples', 'formulas'],
    formula: ['B \\ge \\frac{120}{200} = 0{,}60\\ \\text{m} \\qquad A_s = \\frac{165\\,000 \\times (600 - 200)}{8 \\times 150 \\times 434{,}8} = 126\\ \\text{mm}^2/\\text{m}'],
    h: 270,
    draw: () => (
      <g>
        <Footing cx={150} y={150} w={192} h={64} cw={64} colTop={40} bars={5} />
        <Force x={150} y={38} len={30} c="red" label="165 kN/m" />
        <Dim x1={54} y1={232} x2={246} y2={232} label="B = 0,60 m" side={-1} s={12} />
        <Dim x1={118} y1={130} x2={182} y2={130} label="0,20" side={1} s={11} />
        <Dim x1={264} y1={214} x2={264} y2={150} label="h = 0,20" side={-1} s={12} />
        <Text x={380} y={80} a="middle" s={12}>{'d ≥ (0,60 − 0,20)/4 = 0,10 m'}</Text>
        <Text x={380} y={100} a="middle" s={12}>→ d = 0,15 m (minimum</Text>
        <Text x={380} y={118} a="middle" s={12}>constructif)</Text>
        <Text x={380} y={160} a="middle" s={12} c="red" b>{'A_{s} = 126 mm²/m'}</Text>
        <Text x={380} y={180} a="middle" s={12} c="red">HA8 e = 25 cm (201 mm²/m)</Text>
        <Text x={380} y={210} a="middle" s={11} c="mute">aciers transversaux au mur</Text>
      </g>
    ),
    notes: ['Le calcul se fait par mètre de mur ; des filants longitudinaux de répartition complètent la nappe.'],
    caption: 'Même méthode des bielles qu’une semelle isolée, dans une seule direction.',
  },
  {
    id: 'excentree',
    title: 'Semelle sous effort excentré : diagramme trapézoïdal',
    steps: ['simple_examples', 'formulas'],
    formula: ['\\sigma_{max,min} = \\frac{500}{2{,}56}\\left(1 \\pm \\frac{6 \\times 0{,}10}{1{,}6}\\right) = 268\\ \\text{et}\\ 122\\ \\text{kPa}'],
    h: 290,
    draw: () => (
      <g>
        <Rect x={100} y={110} w={256} h={56} c="grey" sw={2.2} fill="pat:concrete" bg="~grey" />
        <Rect x={208} y={40} w={40} h={70} c="grey" sw={2.2} fill="~grey" />
        <Force x={244} y={38} len={30} c="red" label="N = 500 kN" />
        <Path d="M 214 30 A 22 22 0 0 1 242 26" c="red" w={2} />
        <Text x={190} y={30} a="end" s={12} c="red">M = 50 kN·m</Text>
        <Poly pts={[[100, 166], [356, 166], [356, 166 + 0.25 * 268], [100, 166 + 0.25 * 122]]} c="soil" w={2} fill="~soil" close />
        {[0, 0.25, 0.5, 0.75, 1].map(t => {
          const x = 100 + 256 * t;
          const v = 122 + (268 - 122) * t;
          return <Arrow key={t} x1={x} y1={166 + 0.25 * v} x2={x} y2={168} c="soil" w={1.6} hs={6} />;
        })}
        <Text x={96} y={206} a="end" s={13} c="soil" b>122 kPa</Text>
        <Text x={362} y={238} s={13} c="red" b>268 kPa</Text>
        <Text x={228} y={278} a="middle" s={12}>{'e = 0,10 m ≤ B/6 = 0,27 m : sol entièrement comprimé'}</Text>
      </g>
    ),
    notes: ['Si $e > B/6$, une partie de la semelle se soulève : la contrainte de bord augmente fortement.'],
    caption: 'Le moment incline le diagramme des contraintes du sol : le bord le plus chargé gouverne.',
  },
  {
    id: 'ancrage',
    title: 'Ancrage des armatures en bout de semelle',
    steps: ['theory'],
    h: 250,
    draw: () => (
      <g>
        <Footing cx={130} y={80} w={200} h={70} cw={40} colTop={30} bars={2} hooks />
        <Text x={130} y={176} a="middle" s={12} c="red">crochets d’about</Text>
        <Footing cx={370} y={80} w={200} h={70} cw={40} colTop={30} bars={2} />
        <Text x={370} y={176} a="middle" s={12} c="green">barres droites</Text>
        <Text x={130} y={210} a="middle" s={12}>débord court ou</Text>
        <Text x={130} y={228} a="middle" s={12}>gros diamètre</Text>
        <Text x={370} y={210} a="middle" s={12}>longueur d’ancrage</Text>
        <Text x={370} y={228} a="middle" s={12}>disponible suffisante</Text>
      </g>
    ),
    notes: ['L’effort du tirant est maximal sous le poteau mais reste important jusqu’aux bords : les barres doivent être ancrées dès l’extrémité.'],
    caption: 'Les aciers de semelle vont d’un bord à l’autre et s’ancrent par crochets si la longueur droite manque.',
  },
  {
    id: 'tassements-entrepot',
    title: 'Entrepôt sur argile : grandes et petites semelles tassent différemment',
    steps: ['real_examples'],
    h: 290,
    draw: () => (
      <g>
        <SoilLayers x1={30} x2={470} y0={80} layers={[{ h: 190, fill: 'pat:clay', label: '' }]} grass={false} />
        <Text x={460} y={260} a="end" s={12} c="soil">argile compressible</Text>
        <Rect x={90} y={70} w={40} h={14} c="grey" sw={2} fill="~grey" />
        <Rect x={270} y={70} w={140} h={14} c="grey" sw={2} fill="~grey" />
        <Path d="M 90 84 Q 110 150 130 84" c="red" w={2} dash="5 4" />
        <Path d="M 270 84 Q 340 330 410 84" c="red" w={2} dash="5 4" />
        <Text x={110} y={60} a="middle" s={12}>poteau de rive</Text>
        <Text x={340} y={60} a="middle" s={12}>poteau central</Text>
        <Text x={110} y={176} a="middle" s={12} c="red">bulbe peu profond</Text>
        <Text x={340} y={160} a="middle" s={12} c="red" b>bulbe profond</Text>
        <Text x={340} y={178} a="middle" s={12} c="red">tassement plus grand</Text>
        <Text x={250} y={30} a="middle" s={12} c="mute">même contrainte q sous les deux semelles</Text>
      </g>
    ),
    notes: ['À contrainte égale, une semelle plus large sollicite le sol plus profondément : tassements différentiels, fissures en toiture et dans le dallage.'],
    caption: 'Sur sol compressible, on dimensionne aussi aux tassements, pas seulement à la portance.',
  },
  {
    id: 'rive-longrine',
    title: 'Poteau en limite de propriété : semelle excentrée et longrine',
    steps: ['practical_case'],
    formula: ['e = \\frac{1{,}60}{2} - \\frac{0{,}30}{2} = 0{,}65\\ \\text{m} \\ >\\ \\frac{B}{6} = 0{,}27\\ \\text{m}'],
    h: 300,
    draw: () => (
      <g>
        <Line x1={60} y1={30} x2={60} y2={250} c="red" w={2} dash="8 5" />
        <Text x={54} y={44} a="end" s={11} c="red">limite</Text>
        <Rect x={60} y={150} w={150} h={40} c="grey" sw={2.2} fill="pat:concrete" bg="~grey" />
        <Rect x={60} y={70} w={28} h={80} c="grey" sw={2.2} fill="~grey" />
        <Force x={74} y={68} len={34} c="red" label="N" />
        <Line x1={135} y1={196} x2={135} y2={210} c="ink" w={1.2} />
        <Dim x1={74} y1={212} x2={135} y2={212} label="e = 0,65" side={-1} s={11} />
        <Rect x={340} y={150} w={110} h={40} c="grey" sw={2.2} fill="pat:concrete" bg="~grey" />
        <Rect x={381} y={70} w={28} h={80} c="grey" sw={2.2} fill="~grey" />
        <Rect x={60} y={120} w={390} h={30} c="green" sw={2.2} fill="~green" />
        <Text x={275} y={140} a="middle" s={12} c="green" b>longrine de redressement</Text>
        <Text x={135} y={262} a="middle" s={12} c="red">seule : décollement</Text>
        <Text x={395} y={232} a="middle" s={12}>semelle intérieure</Text>
        <Text x={260} y={290} a="middle" s={12}>{'la longrine reprend N × e et recentre la réaction du sol'}</Text>
      </g>
    ),
    notes: ['Avec $e = 0{,}65$ m, bien au-delà de $B/6$, la semelle seule basculerait : la longrine rigide la relie à une semelle intérieure.'],
    caption: 'Ne pas déborder chez le voisin impose une semelle décalée, à équilibrer par une longrine.',
  },
];
