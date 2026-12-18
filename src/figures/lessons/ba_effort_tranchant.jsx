// Plates — Module 9 · Béton armé : effort tranchant (EC2 §6.2)
import { Arrow, Bars, BeamScheme, Dim, Dot, ForceDiagram, Line, Path, Plot, Poly, Rect, Text, fnPts } from '../../components/figures/kit.jsx';

// Beam 30 × 60, d = 540, C25/30, cadres HA8 (2 brins) : V_Rd,s = 106,2 cot θ kN pour s = 200 mm.
const VRDS = c => 106.2 * c;
const VRDMAX = c => 1312.5 / (c + 1 / c);

// Elevation of a concrete beam between x1 and x2, top y, height h.
function BeamBody({ x1, x2, y, h }) {
  return <Rect x={x1} y={y} w={x2 - x1} h={h} c="grey" sw={2} fill="pat:concrete" bg="~grey" />;
}

export default [
  {
    id: 'fissures-inclinees',
    title: 'Fissures de flexion et fissures d’effort tranchant',
    steps: ['theory', 'diagrams'],
    h: 250,
    draw: () => (
      <g>
        <BeamBody x1={40} x2={460} y={60} h={80} />
        {Array.from({ length: 16 }, (_, i) => <Arrow key={i} x1={52 + i * 26} y1={30} x2={52 + i * 26} y2={56} c="ink" w={1.4} hs={6} />)}
        <Poly pts={[[40, 146], [30, 162], [50, 162]]} c="ink" w={2} close />
        <Poly pts={[[460, 146], [450, 162], [470, 162]]} c="ink" w={2} close />
        {[[70, 1], [100, 1], [130, 1], [370, -1], [400, -1], [430, -1]].map(([x, sgn]) => (
          <Path key={x} d={`M ${x} 140 Q ${x + sgn * 14} 112 ${x + sgn * 34} 86`} c="red" w={2.2} />
        ))}
        {[220, 250, 280].map(x => <Path key={x} d={`M ${x} 140 L ${x - 2} 120 L ${x + 1} 104`} c="orange" w={2} />)}
        <Text x={100} y={190} a="middle" s={13} c="red" b>près des appuis :</Text>
        <Text x={100} y={208} a="middle" s={12} c="red">fissures inclinées (V grand)</Text>
        <Text x={250} y={190} a="middle" s={13} c="orange" b>à mi-portée :</Text>
        <Text x={250} y={208} a="middle" s={12} c="orange">fissures verticales (M grand)</Text>
        <Text x={400} y={190} a="middle" s={12} c="mute">l’inclinaison suit les</Text>
        <Text x={400} y={208} a="middle" s={12} c="mute">contraintes principales</Text>
      </g>
    ),
    notes: ['Une fissure inclinée non traversée par des étriers peut ouvrir brutalement : c’est une rupture fragile, sans prévenir.'],
    caption: 'Le cisaillement combiné à la flexion crée une traction diagonale qui fissure l’âme en biais.',
  },
  {
    id: 'treillis-ritter-morsch',
    title: 'Le treillis de Ritter-Mörsch',
    steps: ['theory', 'diagrams'],
    formula: ['\\Delta F_{td} = \\frac{V_{Ed} \\cot\\theta}{2}'],
    h: 280,
    draw: () => {
      const top = 80;
      const bot = 170;
      const nodes = [60, 150, 240, 330];
      return (
        <g>
          <BeamBody x1={40} x2={460} y={60} h={130} />
          <Line x1={40} y1={top} x2={460} y2={top} c="ink" w={4} />
          <Line x1={40} y1={bot} x2={460} y2={bot} c="red" w={4} />
          {nodes.map(x => <Line key={`s${x}`} x1={x} y1={bot} x2={x + 90} y2={top} c="ink" w={3} dash="9 5" />)}
          {nodes.map(x => <Line key={`e${x}`} x1={x + 90} y1={top} x2={x + 90} y2={bot} c="red" w={2.6} />)}
          {[60, 150, 240, 330, 420].map(x => <Dot key={x} x={x} y={bot} r={3.5} c="red" />)}
          <Poly pts={[[60, 196], [50, 212], [70, 212]]} c="ink" w={2} close />
          <Arrow x1={60} y1={240} x2={60} y2={200} c="green" w={2.4} />
          <Text x={68} y={238} s={13} c="green" b>R = V</Text>
          <Line x1={460} y1={40} x2={460} y2={210} c="grey" w={1} dash="4 4" />
          <Text x={454} y={36} a="end" s={11} c="mute">axe de symétrie</Text>
          <Text x={250} y={52} a="middle" s={12} b>membrure comprimée (béton)</Text>
          <Text x={250} y={262} a="middle" s={12} b c="red">membrure tendue : aciers longitudinaux</Text>
          <Text x={200} y={142} s={12} c="ink">bielle θ</Text>
          <Text x={334} y={130} s={12} c="red">étrier</Text>
        </g>
      );
    },
    notes: [
      'Les bielles de béton descendent en biais vers l’appui ; les étriers les « suspendent » comme les montants d’un treillis.',
      'Les aciers longitudinaux reprennent un supplément de traction $\\Delta F_{td}$ : on les prolonge au-delà de l’appui.',
    ],
    caption: 'Poutre fissurée = treillis : bielles comprimées, étriers tendus, deux membrures.',
  },
  {
    id: 'trois-resistances',
    title: 'Choix de l’angle des bielles : étriers contre bielles',
    steps: ['formulas', 'theory'],
    formula: ['V_{Rd,s} = \\frac{A_{sw}}{s}\\, z\\, f_{ywd} \\cot\\theta', 'V_{Rd,max} = \\frac{\\alpha_{cw}\\, b_w\\, z\\, \\nu_1 f_{cd}}{\\cot\\theta + \\tan\\theta}'],
    h: 290,
    draw: () => (
      <g>
        <Plot x={60} y={40} w={300} h={190} xr={[1, 2.6]} yr={[0, 700]} xl="cot θ" yl="kN" xt={[[1, '1 (45°)'], [1.5, '1,5'], [2, '2'], [2.5, '2,5 (21,8°)']]} yt={[[250, '250'], [453, '453'], [656, '656']]} grid>
          {(sx, sy) => (
            <g>
              <Poly pts={fnPts(VRDMAX, 1, 2.5, sx, sy)} c="ink" w={2.6} />
              <Poly pts={fnPts(VRDS, 1, 2.5, sx, sy)} c="red" w={2.6} />
              <Line x1={sx(1)} y1={sy(250)} x2={sx(2.5)} y2={sy(250)} c="green" w={1.8} dash="6 4" />
              <Dot x={sx(2.5)} y={sy(265.5)} r={5} c="red" />
              <Dot x={sx(2.5)} y={sy(452.6)} r={5} c="ink" />
              <Text x={sx(1.15)} y={sy(640) - 14} s={12} c="ink" b>{'V_{Rd,max} (bielles)'}</Text>
              <Text x={sx(1.6)} y={sy(170) + 18} s={12} c="red" b>{'V_{Rd,s} (HA8 / 200)'}</Text>
              <Text x={sx(1.02)} y={sy(250) - 6} s={12} c="green">{'V_{Ed} = 250 kN'}</Text>
            </g>
          )}
        </Plot>
        <Text x={440} y={90} a="middle" s={12}>cot θ ↑ :</Text>
        <Text x={440} y={110} a="middle" s={12} c="red">moins d’étriers</Text>
        <Text x={440} y={130} a="middle" s={12}>mais bielles</Text>
        <Text x={440} y={150} a="middle" s={12}>plus sollicitées</Text>
      </g>
    ),
    notes: ['Poutre 30 × 60 du calcul complet : à cot θ = 2,5, les étriers donnent 265 kN et les bielles 453 kN, tous deux au-dessus de 250 kN.'],
    caption: 'On part de cot θ = 2,5 ; on ne le réduit que si les bielles ne passent pas.',
  },
  {
    id: 'etriers-30x60',
    title: 'Étriers d’une poutre 30 × 60 sous 250 kN',
    steps: ['stepbystep'],
    formula: ['\\frac{A_{sw}}{s} \\ge \\frac{250\\,000}{486 \\times 434{,}8 \\times 2{,}5} = 0{,}473 \\ \\Rightarrow\\ s \\le \\frac{100{,}5}{0{,}473} = 212\\ \\text{mm}'],
    h: 290,
    draw: () => (
      <g>
        <Rect x={40} y={40} w={80} h={160} c="grey" sw={2.2} fill="pat:concrete" bg="~grey" />
        <Rect x={50} y={50} w={60} h={140} rx={6} c="red" sw={2.4} />
        {[60, 80, 100].map(x => <Dot key={x} x={x} y={180} r={6} c="ink" />)}
        <Dot x={60} y={60} r={4} c="ink" />
        <Dot x={100} y={60} r={4} c="ink" />
        <Text x={80} y={222} a="middle" s={12}>30 × 60</Text>
        <Text x={80} y={240} a="middle" s={12} c="red" b>cadre HA8</Text>
        <Text x={80} y={258} a="middle" s={11} c="mute">{'2 brins : A_{sw} = 100,5 mm²'}</Text>
        {[
          ['1', 'z = 0,9 × 540 = 486 mm, cot θ = 2,5'],
          ['2', 'ν₁ = 0,6 (1 − 25/250) = 0,54'],
          ['3', 'V_{Rd,max} = 453 kN ≥ 250 kN ✓'],
          ['4', 'A_{sw}/s ≥ 0,473 mm²/mm'],
          ['5', 's ≤ 212 mm → s = 200 mm'],
          ['6', 's ≤ 0,75 d = 405 ; ρ_{w} = 0,17 % ≥ 0,08 %'],
        ].map(([n, t], i) => (
          <g key={n}>
            <Text x={170} y={56 + i * 38} a="middle" s={14} b c="red">{n}</Text>
            <Text x={186} y={56 + i * 38} s={13}>{t}</Text>
          </g>
        ))}
      </g>
    ),
    notes: ['$\\rho_w = 100{,}5 / (200 \\times 300) = 0{,}0017$ ; le minimum est $\\rho_{w,min} = 0{,}08\\sqrt{25}/500 = 0{,}0008$.'],
    caption: 'Les bielles passent largement : on dimensionne les étriers, puis on contrôle les dispositions constructives.',
  },
  {
    id: 'k-echelle',
    title: 'Résistance sans étriers et effet d’échelle k',
    steps: ['formulas', 'simple_examples'],
    formula: ['V_{Rd,c} = 0{,}12 \\times 1{,}61 \\times (100 \\times 0{,}01 \\times 25)^{1/3} \\times 300 \\times 540 = 91{,}5\\ \\text{kN}'],
    h: 270,
    draw: () => (
      <g>
        <Plot x={60} y={40} w={260} h={170} xr={[0, 1000]} yr={[1, 2.2]} xl="d (mm)" yl="k" xt={[[200, '200'], [540, '540'], [1000, '1 000']]} yt={[[1.61, '1,61'], [2, '2']]} grid>
          {(sx, sy) => (
            <g>
              <Poly pts={fnPts(d => Math.min(2, 1 + Math.sqrt(200 / d)), 60, 1000, sx, sy, 120)} c="ink" w={2.6} />
              <Dot x={sx(540)} y={sy(1.608)} r={5} c="red" />
              <Text x={sx(560)} y={sy(1.608) - 10} s={12} c="red" b>poutre 30 × 60</Text>
              <Text x={sx(90)} y={sy(2) - 8} s={11} c="mute">plafond k = 2</Text>
            </g>
          )}
        </Plot>
        <Text x={420} y={80} a="middle" s={12}>plus la poutre est haute,</Text>
        <Text x={420} y={100} a="middle" s={12}>plus la résistance</Text>
        <Text x={420} y={120} a="middle" s={12}>par mm² diminue</Text>
        <Text x={420} y={160} a="middle" s={13} c="red" b>91 kN {'<'} 250 kN</Text>
        <Text x={420} y={180} a="middle" s={12} c="red">étriers indispensables</Text>
      </g>
    ),
    notes: ['$k = 1 + \\sqrt{200/540} = 1{,}61$ ; minimum $v_{min} = 0{,}035\\,k^{3/2}\\sqrt{f_{ck}} = 0{,}36$ MPa, inférieur à la valeur calculée (0,56 MPa).'],
    caption: 'Les grandes hauteurs fissurent plus largement : k réduit la résistance du béton seul.',
  },
  {
    id: 'rho-w-min',
    title: 'Taux minimal et espacement maximal des étriers',
    steps: ['formulas', 'simple_examples'],
    formula: ['\\rho_{w,min} = \\frac{0{,}08\\sqrt{f_{ck}}}{f_{yk}} = \\frac{0{,}08 \\sqrt{30}}{500} = 0{,}00088'],
    h: 260,
    draw: () => (
      <g>
        <BeamBody x1={40} x2={320} y={50} h={90} />
        {[60, 140, 220, 300].map(x => <Line key={x} x1={x} y1={58} x2={x} y2={132} c="red" w={2.4} />)}
        <Dim x1={60} y1={160} x2={140} y2={160} label="s" side={-1} s={14} />
        <Text x={180} y={200} a="middle" s={12}>{'s ≤ A_{sw} / (ρ_{w,min} b_{w})'}</Text>
        <Text x={180} y={222} a="middle" s={12}>{'et s ≤ 0,75 d = 405 mm'}</Text>
        <Text x={410} y={60} a="middle" s={12} b>cadres HA8, b_w = 300</Text>
        <Text x={410} y={90} a="middle" s={12}>{'C25/30 : ρ_{w,min} = 0,080 %'}</Text>
        <Text x={410} y={110} a="middle" s={12} c="green">s ≤ 419 mm</Text>
        <Text x={410} y={140} a="middle" s={12}>{'C30/37 : ρ_{w,min} = 0,088 %'}</Text>
        <Text x={410} y={160} a="middle" s={12} c="green">s ≤ 381 mm</Text>
      </g>
    ),
    notes: ['Même là où le calcul ne demande rien, une poutre garde un minimum d’étriers pour rester ductile et tenir les aciers longitudinaux.'],
    caption: 'Le plus petit des deux espacements (taux minimal, 0,75 d) s’applique.',
  },
  {
    id: 'cadres-ha10',
    title: 'Cadres HA10 tous les 150 mm : plafonnement par les bielles',
    steps: ['simple_examples'],
    formula: ['V_{Rd,s} = \\frac{157}{150} \\times 486 \\times 434{,}8 \\times 2{,}5 = 553\\ \\text{kN} \\quad > \\quad V_{Rd,max} = 453\\ \\text{kN}'],
    h: 270,
    draw: () => (
      <g>
        <Bars x={80} y={40} w={300} h={170} max={620} unit="kN" ticks={[200, 400, 600]} bars={[
          { label: 'V_{Rd,s} étriers', v: 553, c: 'red' },
          { label: 'V_{Rd,max} bielles', v: 453, c: 'ink' },
          { label: 'retenu', v: 453, c: 'green' },
        ]} />
        <Text x={440} y={100} a="middle" s={12}>ajouter des</Text>
        <Text x={440} y={118} a="middle" s={12}>étriers ne sert</Text>
        <Text x={440} y={136} a="middle" s={12}>plus à rien :</Text>
        <Text x={440} y={160} a="middle" s={12} c="red" b>il faut élargir</Text>
        <Text x={440} y={178} a="middle" s={12} c="red" b>l’âme</Text>
      </g>
    ),
    notes: ['La résistance d’une poutre à l’effort tranchant est $\\min(V_{Rd,s} ; V_{Rd,max})$.'],
    caption: 'Les bielles de béton fixent la limite haute, quel que soit le nombre d’étriers.',
  },
  {
    id: 'redan-concorde',
    title: 'Viaduc de la Concorde (Laval, 2006) : rupture d’un appui à redan',
    steps: ['real_examples'],
    h: 270,
    draw: () => (
      <g>
        <Poly pts={[[40, 60], [460, 60], [460, 120], [300, 120], [300, 170], [40, 170]]} c="grey" w={2.2} fill="pat:concrete" bg="~grey" close />
        <Rect x={320} y={126} w={140} h={74} c="grey" sw={2} fill="~grey" />
        <Text x={390} y={170} a="middle" s={12} c="mute">travée voisine</Text>
        <Text x={390} y={188} a="middle" s={12} c="mute">(porte-à-faux)</Text>
        <Rect x={340} y={120} w={60} h={6} c="ink" sw={1.2} fill="ink" />
        <Text x={170} y={120} a="middle" s={12} c="mute">travée suspendue</Text>
        <Path d="M 300 120 L 284 98 L 270 80 L 258 60" c="red" w={3} />
        <Text x={250} y={48} a="end" s={12} c="red" b>fissure de rupture</Text>
        <Line x1={250} y1={112} x2={452} y2={112} c="ink" w={2.2} dash="7 4" />
        <Path d="M 292 66 L 292 162" c="green" w={2.2} dash="4 3" />
        <Text x={60} y={200} s={12}>- - -  armatures du redan mal positionnées</Text>
        <Text x={60} y={222} s={12} c="green">{'┊  suspentes nécessaires au droit du redan'}</Text>
        <Text x={60} y={244} s={12} c="orange">béton dégradé par le gel et les sels de déverglaçage</Text>
      </g>
    ),
    notes: ['La zone d’about en redan est une région de discontinuité : elle se calcule par bielles et tirants, pas avec la formule des poutres.'],
    caption: 'Un ferraillage mal positionné et un béton dégradé ont conduit à une rupture fragile par cisaillement (5 morts).',
  },
  {
    id: 'repartition-7m',
    title: 'Répartition des étriers le long d’une poutre de 7 m',
    steps: ['practical_case'],
    formula: ['V_{Ed}(0) = 245\\ \\text{kN} \\Rightarrow s = 200 \\qquad V_{Ed}(2\\,\\text{m}) = 105\\ \\text{kN} \\Rightarrow s = 505 \\rightarrow 400\\ \\text{mm}'],
    h: 310,
    draw: () => {
      const x1 = 40;
      const x2 = 460;
      const X = m => x1 + ((x2 - x1) * m) / 7;
      const st = [];
      for (let m = 0.1; m <= 2.0; m += 0.2) st.push(m);
      for (let m = 2.4; m <= 4.6; m += 0.4) st.push(m);
      for (let m = 5.0; m <= 6.95; m += 0.2) st.push(m);
      return (
        <g>
          <BeamScheme x1={x1} x2={x2} y={70} loads={[{ type: 'udl', h: 28, label: '' }]} names={['', '']} />
          <Text x={250} y={24} a="middle" s={12}>{'p_{u} = 70 kN/m'}</Text>
          <BeamBody x1={x1} x2={x2} y={110} h={44} />
          {st.map(m => <Line key={m.toFixed(1)} x1={X(m)} y1={114} x2={X(m)} y2={150} c="red" w={1.8} />)}
          <Dim x1={X(0)} y1={168} x2={X(2)} y2={168} label="s = 200" side={-1} s={12} />
          <Dim x1={X(2)} y1={168} x2={X(5)} y2={168} label="s = 400" side={-1} s={12} />
          <Dim x1={X(5)} y1={168} x2={X(7)} y2={168} label="s = 200" side={-1} s={12} />
          <ForceDiagram x1={x1} x2={x2} y0={252} f={t => 1 - 2 * t} scale={42} down={false} name="V" marks={[{ t: 2 / 7, label: '105 kN', dy: -4 }]} />
          <Text x={x1 + 4} y={202} s={12} b>245 kN</Text>
        </g>
      );
    },
    notes: ['Au centre, le calcul permettrait 505 mm ; la limite $0{,}75\\,d = 405$ mm impose 400 mm.'],
    caption: 'Les étriers se resserrent là où l’effort tranchant est grand, près des appuis.',
  },
];
