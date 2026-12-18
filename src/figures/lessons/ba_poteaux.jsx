// Plates — Module 9 · Béton armé : poteaux
import { Arrow, Circle, Dim, Dot, Ground, Hinge, Force, Line, Path, Pin, Plot, Poly, Rect, Text, fnPts } from '../../components/figures/kit.jsx';

// Coefficient α of the French simplified method.
const alpha = l => (l <= 60 ? 0.86 / (1 + (l / 62) ** 2) : (32 / l) ** 1.3);

// Square column section centred at (cx, cy), side a px, n bars per side (corners included).
function ColumnSection({ cx, cy, a, n = 3, r = 6, cover = 14, label }) {
  const x0 = cx - a / 2;
  const y0 = cy - a / 2;
  const step = (a - 2 * cover - 2 * r) / (n - 1);
  const pos = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === 0 || j === 0 || i === n - 1 || j === n - 1) pos.push([x0 + cover + r + i * step, y0 + cover + r + j * step]);
    }
  }
  return (
    <g>
      <Rect x={x0} y={y0} w={a} h={a} c="grey" sw={2.2} fill="pat:concrete" bg="~grey" />
      <Rect x={x0 + cover - 5} y={y0 + cover - 5} w={a - 2 * cover + 10} h={a - 2 * cover + 10} rx={5} c="ink" sw={1.8} />
      {pos.map(([x, y]) => <Dot key={`${x}-${y}`} x={x} y={y} r={r} c="red" />)}
      {label && <Text x={cx} y={cy + a / 2 + 22} a="middle" s={13} b>{label}</Text>}
    </g>
  );
}

export default [
  {
    id: 'compression-centree',
    title: 'Compression centrée : béton et aciers raccourcis de 2 ‰',
    steps: ['theory', 'simple_examples'],
    formula: ['N_{Rd} = A_c f_{cd} + A_s \\sigma_s = 160\\,000 \\times 20 + 804 \\times 400 = 3\\,522\\ \\text{kN}'],
    h: 280,
    draw: () => (
      <g>
        <ColumnSection cx={110} cy={140} a={140} n={2} r={7} label="40 × 40 – 4 HA 16" />
        <Force x={110} y={66} len={40} ang={90} c="red" label="N" />
        <Rect x={240} y={60} w={50} h={160} c="grey" sw={2} fill="~grey" />
        <Text x={265} y={244} a="middle" s={12}>béton</Text>
        <Text x={265} y={50} a="middle" s={12} c="ink">{'f_{cd} = 20 MPa'}</Text>
        <Rect x={330} y={60} w={14} h={160} c="red" sw={2} fill="~red" />
        <Text x={337} y={244} a="middle" s={12} c="red">acier</Text>
        <Text x={337} y={50} a="middle" s={12} c="red">400 MPa</Text>
        <Text x={420} y={110} a="middle" s={12}>{'ε_{c2} = 2 ‰ pour tous'}</Text>
        <Text x={420} y={134} a="middle" s={12}>{'σ_{s} = 0,002 × 200 000'}</Text>
        <Text x={420} y={154} a="middle" s={12}>= 400 MPa {'<'} 434,8</Text>
      </g>
    ),
    notes: ['Béton et acier se raccourcissent ensemble : à 2 ‰, l’acier B500 n’a pas encore atteint $f_{yd}$, il travaille à 400 MPa.'],
    caption: 'Résistance de la section seule, avant de tenir compte de l’élancement.',
  },
  {
    id: 'elancement',
    title: 'Longueur de flambement et élancement',
    steps: ['formulas', 'simple_examples'],
    formula: ['\\lambda = \\frac{l_0}{i} = \\frac{l_0\\sqrt{12}}{h} = \\frac{3\\,000 \\times \\sqrt{12}}{300} = 34{,}6'],
    h: 300,
    draw: () => (
      <g>
        <Line x1={60} y1={40} x2={60} y2={240} c="ink" w={4} />
        <Pin x={60} y={244} />
        <Hinge x={60} y={40} />
        <Path d="M 60 40 Q 92 140 60 240" c="red" w={2} dash="6 4" />
        <Text x={60} y={290} a="middle" s={12}>{'l_{0} = 1,0 l'}</Text>
        <Line x1={170} y1={40} x2={170} y2={240} c="ink" w={4} />
        <Line x1={145} y1={241} x2={195} y2={241} c="ink" w={3} />
        <Ground x1={145} x2={195} y={243} />
        <Hinge x={170} y={40} />
        <Path d="M 170 40 Q 206 110 182 190 Q 176 226 170 240" c="red" w={2} dash="6 4" />
        <Text x={170} y={290} a="middle" s={12}>{'l_{0} ≈ 0,7 l'}</Text>
        <Dim x1={22} y1={240} x2={22} y2={40} label="l" side={1} s={14} />
        <Text x={115} y={22} a="middle" s={12} c="mute">structure contreventée</Text>
        <Rect x={300} y={80} w={100} h={100} c="grey" sw={2.2} fill="pat:concrete" bg="~grey" />
        <Line x1={300} y1={130} x2={400} y2={130} c="grey" w={1} dash="4 4" />
        <Dim x1={300} y1={196} x2={400} y2={196} label="h = 300" side={-1} s={13} />
        <Text x={350} y={60} a="middle" s={13} b>{'i = h / √12 = 86,6 mm'}</Text>
        <Text x={370} y={234} a="middle" s={12} c="red">{'λ ≈ 35 : second ordre à examiner'}</Text>
      </g>
    ),
    notes: ['L’élancement se calcule dans les deux directions ; c’est la plus défavorable (λ le plus grand) qui gouverne.'],
    caption: 'Plus le poteau est long et fin, plus il risque de flamber avant d’écraser sa section.',
  },
  {
    id: 'coef-alpha',
    title: 'Coefficient α de la méthode simplifiée',
    steps: ['formulas', 'theory'],
    formula: ['\\alpha = \\frac{0{,}86}{1 + (\\lambda/62)^2}\\ (\\lambda \\le 60) \\qquad \\alpha = \\left(\\frac{32}{\\lambda}\\right)^{1{,}3}\\ (60 < \\lambda \\le 120)'],
    h: 270,
    draw: () => (
      <g>
        <Plot x={60} y={30} w={330} h={190} xr={[0, 120]} yr={[0, 0.9]} xl="λ" yl="α" xt={[[24.2, '24'], [34.6, '35'], [60, '60'], [120, '120']]} yt={[[0.86, '0,86'], [0.746, '0,75'], [0.44, '0,44']]} grid>
          {(sx, sy) => (
            <g>
              <Poly pts={fnPts(alpha, 0, 60, sx, sy)} c="ink" w={2.6} />
              <Poly pts={fnPts(alpha, 60, 120, sx, sy)} c="orange" w={2.6} />
              <Dot x={sx(24.2)} y={sy(alpha(24.2))} r={5} c="red" />
              <Text x={sx(26)} y={sy(alpha(24.2)) - 10} s={12} c="red" b>50 × 50, l₀ = 3,5 m</Text>
              <Dot x={sx(34.6)} y={sy(alpha(34.6))} r={4.5} c="green" />
              <Text x={sx(37)} y={sy(alpha(34.6)) + 4} s={12} c="green">30 × 30 : α = 0,66</Text>
            </g>
          )}
        </Plot>
        <Text x={440} y={80} a="middle" s={12}>au-delà de 120 :</Text>
        <Text x={440} y={98} a="middle" s={12}>calcul au second</Text>
        <Text x={440} y={116} a="middle" s={12}>ordre obligatoire</Text>
      </g>
    ),
    notes: ['Même trapu, un poteau garde $\\alpha = 0{,}86$ : le coefficient couvre aussi les imperfections et l’excentricité minimale.'],
    caption: 'α chute vite avec l’élancement : à λ = 60, il ne reste que la moitié de la résistance.',
  },
  {
    id: 'poteau-50x50',
    title: 'Vérification d’un poteau 50 × 50 sous 3 200 kN',
    steps: ['stepbystep'],
    formula: ['N_{Rd} = 0{,}746 \\times (4\\,168 + 1\\,093) = 3\\,925\\ \\text{kN} \\ge N_{Ed} = 3\\,200\\ \\text{kN}'],
    h: 290,
    draw: () => (
      <g>
        <ColumnSection cx={100} cy={130} a={150} n={3} r={7} label="8 HA 20 = 2 513 mm²" />
        {[
          ['1', 'λ = 3 500 × √12 / 500 = 24,2'],
          ['2', 'α = 0,86 / 1,153 = 0,746'],
          ['3', 'A_{c} f_{cd} = 250 000 × 16,67 = 4 168 kN'],
          ['4', 'A_{s} f_{yd} = 2 513 × 434,8 = 1 093 kN'],
          ['5', 'N_{Rd} = 3 925 kN ≥ 3 200 kN ✓'],
          ['6', 'A_{s,min} = 736 ≤ 2 513 ≤ A_{s,max} = 10 000'],
        ].map(([n, t], i) => (
          <g key={n}>
            <Text x={212} y={52 + i * 38} a="middle" s={14} b c="red">{n}</Text>
            <Text x={228} y={52 + i * 38} s={13}>{t}</Text>
          </g>
        ))}
      </g>
    ),
    notes: ['Taux d’utilisation $3\\,200 / 3\\,925 = 82$ % : le poteau est vérifié avec une marge raisonnable.'],
    caption: 'Méthode simplifiée : élancement, coefficient α, puis résistance béton + aciers.',
  },
  {
    id: 'excentricite-min',
    title: 'Excentricité minimale : jamais de poteau parfaitement centré',
    steps: ['formulas', 'simple_examples'],
    formula: ['e_0 = \\max\\left(\\frac{450}{30} ; 20\\right) = 20\\ \\text{mm} \\qquad M_{Ed,min} = 2\\,000 \\times 0{,}020 = 40\\ \\text{kN·m}'],
    h: 260,
    draw: () => (
      <g>
        <Rect x={80} y={70} w={120} h={160} c="grey" sw={2.2} fill="pat:concrete" bg="~grey" />
        <Line x1={140} y1={50} x2={140} y2={240} c="grey" w={1} dash="5 4" />
        <Force x={156} y={66} len={50} ang={90} c="red" label="N_{Ed}" />
        <Dim x1={140} y1={40} x2={156} y2={40} label="" side={1} s={12} />
        <Text x={148} y={30} a="middle" s={12} c="red" b>{'e_{0}'}</Text>
        <Text x={140} y={252} a="middle" s={12}>h = 450 mm</Text>
        <Text x={340} y={90} a="middle" s={12}>imperfections de montage,</Text>
        <Text x={340} y={110} a="middle" s={12}>faux aplomb, coffrage…</Text>
        <Text x={340} y={150} a="middle" s={13} b>{'h/30 = 15 mm < 20 mm'}</Text>
        <Text x={340} y={180} a="middle" s={13} c="red" b>{'M_{Ed,min} = 40 kN·m'}</Text>
      </g>
    ),
    notes: ['Le poteau se vérifie toujours sous le couple $(N_{Ed} ; N_{Ed}\\,e_0)$, même si le calcul ne donne aucun moment.'],
    caption: 'L’effort normal est supposé décalé d’au moins 20 mm de l’axe.',
  },
  {
    id: 'interaction-nm',
    title: 'Flexion composée : le diagramme d’interaction N-M',
    steps: ['theory', 'diagrams'],
    formula: ['e = \\frac{M_{Ed}}{N_{Ed}} \\ \\ge\\ e_0'],
    h: 290,
    draw: () => (
      <g>
        <Arrow x1={60} y1={250} x2={330} y2={250} c="txt" w={1.6} hs={8} />
        <Arrow x1={60} y1={270} x2={60} y2={24} c="txt" w={1.6} hs={8} />
        <Text x={336} y={255} s={13}>{'M_{Rd}'}</Text>
        <Text x={68} y={24} s={13}>{'N_{Rd}'}</Text>
        <Path d="M 60 40 C 180 60 270 120 280 170 C 285 210 220 245 150 262 L 60 268" c="ink" w={2.6} fill="~ink" />
        <Dot x={60} y={40} r={4.5} c="ink" />
        <Text x={70} y={56} s={11} c="mute">compression pure</Text>
        <Dot x={280} y={170} r={4.5} c="orange" />
        <Text x={290} y={168} s={11} c="orange">moment max (équilibré)</Text>
        <Dot x={160} y={140} r={5} c="green" />
        <Text x={150} y={162} s={12} c="green" b>(M ; N) dedans : OK</Text>
        <Dot x={300} y={90} r={5} c="red" />
        <Text x={308} y={94} s={12} c="red" b>dehors : renforcer</Text>
        <Line x1={60} y1={250} x2={160} y2={140} c="green" w={1.2} dash="4 3" />
        <Text x={110} y={226} s={11} c="green">pente = 1/e</Text>
      </g>
    ),
    notes: [
      'Un peu de compression augmente le moment résistant (le béton comprimé aide), beaucoup de compression le réduit.',
      'On place le point $(M_{Ed} ; N_{Ed})$ : la section est vérifiée s’il est à l’intérieur de la courbe.',
    ],
    caption: 'La courbe d’interaction résume toutes les combinaisons N-M que la section peut reprendre.',
  },
  {
    id: 'dispositions',
    title: 'Dispositions constructives d’un poteau',
    steps: ['theory'],
    formula: ['A_{s,min} = \\max\\left(\\frac{0{,}10\\,N_{Ed}}{f_{yd}} ; 0{,}002\\,A_c\\right) \\qquad A_{s,max} = 0{,}04\\,A_c'],
    h: 290,
    draw: () => (
      <g>
        <Rect x={60} y={30} w={90} h={230} c="grey" sw={2.2} fill="pat:concrete" bg="~grey" />
        {[74, 105, 136].map(x => <Line key={x} x1={x} y1={34} x2={x} y2={256} c="red" w={3} />)}
        {[50, 100, 150, 200, 250].map(y => <Line key={y} x1={66} y1={y} x2={144} y2={y} c="ink" w={2} />)}
        <Dim x1={160} y1={100} x2={160} y2={150} label="s_{cl}" side={-1} s={13} />
        <Text x={290} y={60} a="middle" s={13} b>{'s_{cl} ≤ min(20 Ø ; b ; 400 mm)'}</Text>
        <Text x={290} y={82} a="middle" s={12}>{'8 HA 20, b = 500 : s_{cl} ≤ 400 mm'}</Text>
        <Text x={290} y={124} a="middle" s={12}>au moins 4 barres, Ø ≥ 8 mm</Text>
        <Text x={290} y={158} a="middle" s={12}>{'A_{s,min} = 736 mm² (0,10 N_{Ed}/f_{yd})'}</Text>
        <Text x={290} y={180} a="middle" s={12}>{'A_{s,max} = 4 % A_{c} = 10 000 mm²'}</Text>
        <Text x={290} y={214} a="middle" s={12} c="red">8 % au droit des recouvrements</Text>
      </g>
    ),
    notes: ['Les cadres tiennent les barres comprimées : sans eux, elles flamberaient en faisant éclater l’enrobage.'],
    caption: 'Barres longitudinales maintenues par des cadres régulièrement espacés.',
  },
  {
    id: 'sampoong',
    title: 'Sampoong (Séoul, 1995) : poteaux affaiblis et poinçonnement',
    steps: ['real_examples'],
    h: 280,
    draw: () => (
      <g>
        <Circle cx={90} cy={100} r={60} c="grey" sw={2} dash="6 4" />
        <Circle cx={90} cy={100} r={45} c="red" sw={2.4} fill="~red" />
        <Text x={90} y={186} a="middle" s={12}>prévu Ø 80 cm</Text>
        <Text x={90} y={204} a="middle" s={12} c="red" b>réalisé Ø 60 cm</Text>
        <Text x={90} y={226} a="middle" s={12} c="red">section : − 44 %</Text>
        <Rect x={240} y={80} w={240} h={30} c="grey" sw={2} fill="pat:concrete" bg="~grey" />
        <Rect x={340} y={110} w={40} h={110} c="grey" sw={2} fill="~grey" />
        <Line x1={340} y1={110} x2={300} y2={80} c="red" w={2.6} />
        <Line x1={380} y1={110} x2={420} y2={80} c="red" w={2.6} />
        <Text x={392} y={150} s={12} c="red" b>{'cône de\npoinçonnement'}</Text>
        <Arrow x1={300} y1={30} x2={300} y2={74} c="ink" w={2} hs={8} />
        <Arrow x1={420} y1={30} x2={420} y2={74} c="ink" w={2} hs={8} />
        <Text x={360} y={246} a="middle" s={12}>étages ajoutés + climatiseurs</Text>
        <Text x={360} y={264} a="middle" s={12}>déplacés sur la toiture</Text>
      </g>
    ),
    notes: ['$(60/80)^2 = 0{,}56$ : le poteau n’avait plus que 56 % de la section prévue, alors que les charges augmentaient.'],
    caption: 'Un poinçonnement local a déclenché l’effondrement progressif du grand magasin (502 morts).',
  },
  {
    id: 'descente-charges',
    title: 'Descente de charges sur un poteau intérieur R+4',
    steps: ['practical_case'],
    formula: ['N_{Ed} = 36 \\times [4 \\times 13{,}2 + 9{,}6] = 36 \\times 62{,}4 = 2\\,246\\ \\text{kN}'],
    h: 300,
    draw: () => {
      const levels = ['toiture : 346', 'R+3 : 821', 'R+2 : 1 296', 'R+1 : 1 771', 'RDC : 2 246'];
      return (
        <g>
          {[0, 1, 2].map(i => [0, 1, 2].map(j => <Dot key={`${i}${j}`} x={50 + i * 70} y={60 + j * 70} r={6} c="ink" />))}
          {[0, 1, 2].map(i => <Line key={`h${i}`} x1={40} y1={60 + i * 70} x2={200} y2={60 + i * 70} c="grey" w={1} />)}
          {[0, 1, 2].map(i => <Line key={`v${i}`} x1={50 + i * 70} y1={50} x2={50 + i * 70} y2={210} c="grey" w={1} />)}
          <Rect x={85} y={95} w={70} h={70} c="red" sw={2} fill="~red" dash="5 4" />
          <Dot x={120} y={130} r={7} c="red" />
          <Text x={120} y={240} a="middle" s={12}>trame 6 × 6 m : 36 m²</Text>
          {levels.map((t, i) => (
            <g key={t}>
              <Line x1={270} y1={40 + i * 50} x2={360} y2={40 + i * 50} c="ink" w={3} />
              <Rect x={308} y={42 + i * 50} w={14} h={46} c="grey" sw={1.6} fill="~grey" />
              <Text x={372} y={46 + i * 50} s={12} c={i === 4 ? 'red' : 'txt'} b={i === 4}>{t}</Text>
            </g>
          ))}
          <Text x={420} y={290} a="middle" s={11} c="mute">N cumulé en kN</Text>
        </g>
      );
    },
    notes: ['Par niveau courant : $1{,}35 \\times 7 + 1{,}5 \\times 2{,}5 = 13{,}2$ kN/m² ; toiture : $9{,}6$ kN/m². La dégression des charges d’exploitation (EC1) peut réduire $N_{Ed}$.'],
    caption: 'Chaque plancher ajoute la charge de sa surface d’influence ; l’effort est maximal en pied de poteau.',
  },
];
