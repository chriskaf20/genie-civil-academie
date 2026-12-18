// Plates — Module 9 · Béton armé : flexion simple
import { Arrow, BeamScheme, Dim, Dot, ForceDiagram, Line, Path, Plot, Poly, Rect, RCSection, Text, fnPts } from '../../components/figures/kit.jsx';

// Section (left), strain diagram (middle) and equivalent stress block (right), sharing levels.
// top: top fibre y; xu: neutral-axis depth px; dy: steel level y.
function SectionStrainStress({ x = 40, top = 50, w = 110, h = 200, xu = 70, bars = 3, labels = true }) {
  const dy = top + h - 22;
  const na = top + xu;
  const sx = x + w + 70;
  const kx = sx + 140;
  const blk = 0.8 * xu;
  return (
    <g>
      <RCSection x={x} y={top} w={w} h={h} bars={bars} top={2} labels={labels} />
      <Line x1={x - 6} y1={na} x2={kx + 110} y2={na} c="grey" w={1.1} dash="5 4" />
      {/* strains */}
      <Line x1={sx} y1={top} x2={sx} y2={top + h} c="txt" w={1.4} />
      <Poly pts={[[sx, top], [sx - 46, top], [sx + (46 * (dy - na)) / xu, dy], [sx, dy]]} c="ink" w={2} fill="~ink" close />
      <Text x={sx - 48} y={top - 8} a="middle" s={12} c="ink">{'ε_{cu} = 3,5 ‰'}</Text>
      <Text x={sx + (46 * (dy - na)) / xu + 4} y={dy + 4} s={12} c="red">{'ε_{s}'}</Text>
      <Text x={sx} y={top + h + 22} a="middle" s={12} c="mute">déformations</Text>
      {/* stresses */}
      <Line x1={kx} y1={top} x2={kx} y2={top + h} c="txt" w={1.4} />
      <Rect x={kx - 52} y={top} w={52} h={blk} c="ink" sw={2} fill="~ink" />
      <Text x={kx - 56} y={top + blk / 2 + 4} a="end" s={12}>{'0,8 f_{cd}'}</Text>
      <Arrow x1={kx + 6} y1={top + blk / 2} x2={kx + 56} y2={top + blk / 2} c="ink" w={2.4} hs={10} />
      <Text x={kx + 62} y={top + blk / 2 + 5} s={14} b>{'F_{c}'}</Text>
      <Arrow x1={kx + 56} y1={dy} x2={kx + 6} y2={dy} c="red" w={2.4} hs={10} />
      <Dot x={kx} y={dy} r={4} c="red" />
      <Text x={kx + 62} y={dy + 5} s={14} b c="red">{'F_{s}'}</Text>
      <Dim x1={kx + 92} y1={top + blk / 2} x2={kx + 92} y2={dy} label="z" side={-1} s={14} />
      <Text x={kx} y={top + h + 22} a="middle" s={12} c="mute">contraintes</Text>
      <Text x={kx + 112} y={na - 6} a="end" s={12} c="grey">{'axe neutre (x_{u})'}</Text>
    </g>
  );
}

export default [
  {
    id: 'resistances-calcul',
    title: 'Résistances de calcul du béton et de l’acier',
    steps: ['theory', 'formulas'],
    formula: ['f_{cd} = \\frac{\\alpha_{cc} f_{ck}}{\\gamma_c} = \\frac{0{,}85 \\times 25}{1{,}5} = 14{,}17\\ \\text{MPa}', 'f_{yd} = \\frac{500}{1{,}15} = 434{,}8\\ \\text{MPa}'],
    h: 270,
    draw: () => (
      <g>
        <Text x={125} y={24} a="middle" s={13} b>béton comprimé</Text>
        <Plot x={40} y={50} w={180} h={150} xr={[0, 4]} yr={[0, 30]} xl="ε ‰" yl="σ" xt={[[2, '2'], [3.5, '3,5']]} yt={[[25, 'f_{ck}'], [14.17, 'f_{cd}']]}>
          {(sx, sy) => (
            <g>
              <Poly pts={fnPts(e => 25 * (1 - (1 - e / 2) ** 2), 0, 2, sx, sy)} c="grey" w={1.6} dash="5 4" />
              <Line x1={sx(2)} y1={sy(25)} x2={sx(3.5)} y2={sy(25)} c="grey" w={1.6} dash="5 4" />
              <Poly pts={[...fnPts(e => 14.17 * (1 - (1 - e / 2) ** 2), 0, 2, sx, sy), [sx(3.5), sy(14.17)]]} c="ink" w={2.6} />
              <Text x={sx(2.9)} y={sy(14.17) + 22} a="middle" s={11} c="mute">{'÷ γ_{c}, × α_{cc}'}</Text>
            </g>
          )}
        </Plot>
        <Text x={375} y={24} a="middle" s={13} b>acier B500</Text>
        <Plot x={290} y={50} w={180} h={150} xr={[0, 10]} yr={[0, 560]} xl="ε ‰" yl="σ" xt={[[2.17, '2,17']]} yt={[[500, 'f_{yk}'], [434.8, 'f_{yd}']]}>
          {(sx, sy) => (
            <g>
              <Poly pts={[[sx(0), sy(0)], [sx(2.5), sy(500)], [sx(10), sy(500)]]} c="grey" w={1.6} dash="5 4" />
              <Poly pts={[[sx(0), sy(0)], [sx(2.17), sy(434.8)], [sx(10), sy(434.8)]]} c="red" w={2.6} />
              <Text x={sx(6)} y={sy(434.8) + 22} a="middle" s={11} c="mute">palier plastique</Text>
              <Text x={sx(2.6)} y={sy(220)} s={11} c="mute">{'E_{s} = 200 GPa'}</Text>
            </g>
          )}
        </Plot>
        <Text x={250} y={252} a="middle" s={12} c="red">{'on calcule toujours avec les valeurs de calcul, jamais les caractéristiques'}</Text>
      </g>
    ),
    notes: [
      'Béton C25/30 : $f_{ck} = 25$ MPa devient $f_{cd} = 14{,}17$ MPa avec $\\alpha_{cc} = 0{,}85$ (16,67 MPa avec $\\alpha_{cc} = 1{,}0$ de l’annexe nationale française).',
      'L’acier s’allonge élastiquement jusqu’à $\\varepsilon = 434{,}8 / 200\\,000 = 2{,}17$ ‰, puis travaille au palier $f_{yd}$.',
    ],
    caption: 'Lois de comportement de calcul : parabole-rectangle pour le béton, élastique-plastique pour l’acier.',
  },
  {
    id: 'bloc-rectangulaire',
    title: 'Équilibre de la section : bloc de compression et tirant',
    steps: ['theory', 'diagrams'],
    formula: ['0{,}8\\, f_{cd}\\, b\\, x_u = A_s\\, f_{yd}', 'M_{Rd} = 0{,}8\\, f_{cd}\\, b\\, x_u\\,(d - 0{,}4\\, x_u)'],
    h: 300,
    draw: () => (
      <g>
        <SectionStrainStress x={40} top={50} w={110} h={200} xu={70} />
        <Text x={95} y={290} a="middle" s={12} c="mute">section</Text>
      </g>
    ),
    notes: [
      'Le béton tendu sous l’axe neutre est fissuré : il est négligé, seul l’acier reprend la traction.',
      'Effort normal nul : $F_c = F_s$. Le couple $F_c \\times z$ équilibre le moment, avec $z = d - 0{,}4\\,x_u$.',
    ],
    caption: 'Le diagramme parabole-rectangle est remplacé par un bloc uniforme de hauteur 0,8 x_u.',
  },
  {
    id: 'mu-limite',
    title: 'Moment réduit limite : quand faut-il des aciers comprimés ?',
    steps: ['theory'],
    formula: ['\\mu = \\frac{M_{Ed}}{b\\, d^2 f_{cd}} \\le \\mu_{lim} = 0{,}372 \\quad \\left(\\frac{x_u}{d} = \\frac{3{,}5}{3{,}5 + 2{,}17} = 0{,}617\\right)'],
    h: 280,
    draw: () => {
      const top = 40;
      const d = 200;
      const x0 = 110;
      return (
        <g>
          <Line x1={x0} y1={top} x2={x0} y2={top + d} c="txt" w={1.4} />
          <Text x={x0} y={top - 12} a="middle" s={12}>fibre comprimée</Text>
          <Text x={x0 - 10} y={top + d + 4} a="end" s={12} c="red">aciers (d)</Text>
          <Line x1={x0 - 70} y1={top} x2={x0 + 90} y2={top + d} c="green" w={2.2} />
          <Text x={x0 + 96} y={top + d - 4} s={12} c="green">{'ε_{s} = 10 ‰ : x_{u} petit'}</Text>
          <Line x1={x0 - 70} y1={top} x2={x0 + 43} y2={top + d} c="orange" w={2.4} />
          <Text x={x0 + 50} y={top + d + 18} s={12} c="orange" b>{'ε_{s} = 2,17 ‰ : limite'}</Text>
          <Line x1={x0 - 70} y1={top} x2={x0 + 10} y2={top + d} c="red" w={2} dash="6 4" />
          <Text x={x0 - 6} y={top + d + 36} s={12} c="red">{'ε_{s} < 2,17 ‰ : acier mal utilisé'}</Text>
          <Dot x={x0 - 70} y={top} r={4.5} c="ink" />
          <Text x={x0 - 74} y={top - 8} a="end" s={12} b>3,5 ‰</Text>
          <Line x1={x0 - 80} y1={top + 0.617 * d} x2={x0 + 20} y2={top + 0.617 * d} c="orange" w={1} dash="3 3" />
          <Text x={x0 - 84} y={top + 0.617 * d + 4} a="end" s={11} c="orange">0,617 d</Text>
          <Rect x={300} y={50} w={180} h={64} c="green" sw={2} fill="~green" rx={8} />
          <Text x={390} y={76} a="middle" s={13} b c="green">μ ≤ 0,372</Text>
          <Text x={390} y={98} a="middle" s={12}>aciers tendus seuls</Text>
          <Rect x={300} y={140} w={180} h={78} c="red" sw={2} fill="~red" rx={8} />
          <Text x={390} y={164} a="middle" s={13} b c="red">μ {'>'} 0,372</Text>
          <Text x={390} y={184} a="middle" s={12}>{'aciers comprimés A_{s2}'}</Text>
          <Text x={390} y={204} a="middle" s={12}>ou section plus haute</Text>
        </g>
      );
    },
    notes: ['Au-delà de $x_u = 0{,}617\\,d$, l’acier n’atteint plus $f_{yd}$ : la rupture devient fragile, par écrasement du béton sans grande déformation.'],
    caption: 'Diagrammes de déformation pivotant autour du raccourcissement ultime de 3,5 ‰ : plus x_u descend, moins l’acier s’allonge.',
  },
  {
    id: 'poutre-30x60',
    title: 'Ferraillage d’une poutre 30 × 60 sous 150 kN·m',
    steps: ['stepbystep'],
    formula: ['\\mu = \\frac{150 \\times 10^6}{300 \\times 560^2 \\times 14{,}17} = 0{,}112 \\qquad A_s = \\frac{150 \\times 10^6}{526 \\times 434{,}8} = 655\\ \\text{mm}^2'],
    h: 290,
    draw: () => (
      <g>
        <RCSection x={60} y={40} w={96} h={192} bars={4} top={2} r={6.5} bl="300" hl="600" dl="d = 560" />
        <Text x={108} y={278} a="middle" s={13} b c="red">4 HA 16 = 804 mm²</Text>
        {[
          ['1', 'f_{cd} = 14,17 MPa ; f_{yd} = 434,8 MPa'],
          ['2', 'μ = 0,112 < 0,372 : pas d’aciers comprimés'],
          ['3', 'α = 1,25 (1 − √(1 − 2μ)) = 0,149'],
          ['4', 'z = d (1 − 0,4 α) = 526 mm ≈ 0,94 d'],
          ['5', 'A_{s} = 655 mm² → 4 HA 16 (804 mm²)'],
        ].map(([n, t], i) => (
          <g key={n}>
            <Text x={240} y={66 + i * 42} a="middle" s={14} b c="red">{n}</Text>
            <Text x={256} y={66 + i * 42} s={13}>{t}</Text>
          </g>
        ))}
      </g>
    ),
    notes: ['$d = h - c - \\varnothing_{étrier} - \\varnothing/2 \\approx 600 - 30 - 10 = 560$ mm ; les 4 HA 16 laissent 23 % de réserve.'],
    caption: 'Méthode du moment réduit : μ, puis α, puis z, puis A_s.',
  },
  {
    id: 'z-09d',
    title: 'Approche rapide : bras de levier z ≈ 0,9 d',
    steps: ['formulas', 'simple_examples'],
    formula: ['A_s = \\frac{M_{Ed}}{0{,}9\\, d\\, f_{yd}} = \\frac{80 \\times 10^6}{0{,}9 \\times 450 \\times 434{,}8} = 454\\ \\text{mm}^2'],
    h: 270,
    draw: () => (
      <g>
        <Rect x={70} y={40} w={84} h={170} c="grey" sw={2.2} fill="pat:concrete" bg="~grey" />
        <Rect x={70} y={40} w={84} h={36} c="ink" sw={0} fill="~ink" />
        <Arrow x1={162} y1={58} x2={210} y2={58} c="ink" w={2.4} />
        <Text x={216} y={63} s={14} b>{'F_{c}'}</Text>
        {[88, 112, 136].map(x => <Dot key={x} x={x} y={188} r={7} c="red" />)}
        <Arrow x1={210} y1={188} x2={162} y2={188} c="red" w={2.4} />
        <Text x={168} y={214} s={14} b c="red">{'F_{s} = A_{s} f_{yd}'}</Text>
        <Dim x1={250} y1={58} x2={250} y2={188} label="z ≈ 0,9 d" side={-1} s={13} />
        <Dim x1={48} y1={40} x2={48} y2={188} label="d = 450" side={1} s={13} />
        <Text x={112} y={234} a="middle" s={12}>b = 250 mm</Text>
        <Text x={390} y={80} a="middle" s={13} b>{'M_{Ed} = 80 kN·m'}</Text>
        <Text x={390} y={104} a="middle" s={12}>C20/25 – B500</Text>
        <Text x={390} y={140} a="middle" s={13} c="red" b>{'A_{s} = 454 mm²'}</Text>
        <Text x={390} y={166} a="middle" s={12}>3 HA 16 = 603 mm²</Text>
        <Text x={390} y={186} a="middle" s={12}>ou 4 HA 14 = 615 mm²</Text>
      </g>
    ),
    notes: ['Valable tant que $\\mu$ reste modéré (environ $\\mu \\le 0{,}2$) : c’est une estimation de prédimensionnement, à confirmer par le calcul exact.'],
    caption: 'Le moment devient un couple de deux forces égales séparées par le bras de levier z.',
  },
  {
    id: 'as-min',
    title: 'Section minimale d’armatures',
    steps: ['formulas', 'simple_examples'],
    formula: ['A_{s,min} = \\max\\left(0{,}26\\, \\frac{f_{ctm}}{f_{yk}}\\, b_t d \\, ; \\, 0{,}0013\\, b_t d\\right) = \\max(220 \\, ; \\, 215) = 220\\ \\text{mm}^2'],
    h: 260,
    draw: () => (
      <g>
        <Text x={125} y={30} a="middle" s={13} b c="red">{'sans A_{s,min}'}</Text>
        <Rect x={40} y={50} w={170} h={50} c="grey" sw={2} fill="pat:concrete" bg="~grey" />
        <Path d="M 125 100 L 121 86 L 129 74 L 123 62 L 127 50" c="red" w={2.4} />
        <Text x={125} y={126} a="middle" s={12}>la première fissure</Text>
        <Text x={125} y={142} a="middle" s={12}>casse la poutre net</Text>
        <Text x={375} y={30} a="middle" s={13} b c="green">{'avec A_{s} ≥ A_{s,min}'}</Text>
        <Rect x={290} y={50} w={170} h={50} c="grey" sw={2} fill="pat:concrete" bg="~grey" />
        <Line x1={296} y1={92} x2={454} y2={92} c="red" w={2.6} />
        {[320, 350, 380, 410, 440].map(x => <Line key={x} x1={x} y1={100} x2={x} y2={80} c="green" w={1.6} />)}
        <Text x={375} y={126} a="middle" s={12}>l’acier reprend la traction :</Text>
        <Text x={375} y={142} a="middle" s={12}>fissures fines et réparties</Text>
        <RCSection x={190} y={166} w={50} h={60} bars={2} top={0} r={5} cover={10} stirrup={false} labels={false} />
        <Text x={256} y={188} s={12}>b = 300, d = 550, C25/30</Text>
        <Text x={256} y={208} s={12}>{'f_{ctm} = 0,30 × 25^{2/3} = 2,56 MPa'}</Text>
      </g>
    ),
    notes: ['L’acier minimal doit pouvoir reprendre l’effort que le béton tendu portait juste avant de fissurer.'],
    caption: 'Le minimum réglementaire évite une rupture fragile à la fissuration.',
  },
  {
    id: 'vrdc-poutre',
    title: 'Le béton seul suffit-il à l’effort tranchant ?',
    steps: ['simple_examples', 'formulas'],
    formula: ['V_{Rd,c} = 0{,}12 \\times 1{,}63 \\times (100 \\times 0{,}0075 \\times 25)^{1/3} \\times 250 \\times 500 = 65\\ \\text{kN}'],
    h: 250,
    draw: () => (
      <g>
        <BeamScheme x1={50} x2={290} y={70} loads={[{ type: 'udl', h: 30 }]} span="" />
        <ForceDiagram x1={50} x2={290} y0={170} f={t => 1 - 2 * t} scale={40} down={false} name="V" marks={[{ t: 0.02, label: '120 kN', dx: 30 }]} />
        <Line x1={50} y1={170 - 40 * (65 / 120)} x2={290} y2={170 - 40 * (65 / 120)} c="green" w={1.8} dash="6 4" />
        <Text x={300} y={170 - 40 * (65 / 120) + 4} s={12} c="green">{'V_{Rd,c} = 65 kN'}</Text>
        <Rect x={50} y={130} w={55} h={40} c="red" sw={0} fill="~red" />
        <Text x={110} y={236} a="middle" s={12} c="red">{'zone où V_{Ed} dépasse V_{Rd,c} : étriers calculés'}</Text>
        <Text x={420} y={80} a="middle" s={12}>{'k = 1 + √(200/500) = 1,63'}</Text>
        <Text x={420} y={102} a="middle" s={12}>{'ρ_{l} = 942 / (250 × 500)'}</Text>
        <Text x={420} y={122} a="middle" s={12}>= 0,75 %</Text>
      </g>
    ),
    notes: ['Avec 3 HA 20 en C25/30, le béton seul reprend 65 kN : bien moins que les 120 kN appliqués, il faut des étriers (leçon suivante).'],
    caption: 'Près des appuis, l’effort tranchant dépasse ce que le béton seul peut reprendre.',
  },
  {
    id: 'poutre-r2-8m',
    title: 'Poutre principale de 8 m d’un immeuble R+2',
    steps: ['real_examples'],
    formula: ['M_{Ed} = \\frac{40 \\times 8^2}{8} = 320\\ \\text{kN·m} \\qquad A_s = \\frac{320 \\times 10^6}{0{,}9 \\times 615 \\times 434{,}8} = 1\\,330\\ \\text{mm}^2'],
    h: 295,
    draw: () => (
      <g>
        <BeamScheme x1={40} x2={290} y={70} loads={[{ type: 'udl', h: 30, label: 'q_{ELU} = 40 kN/m' }]} span="L = 8,00 m" spanY={104} />
        <ForceDiagram x1={40} x2={290} y0={140} f={t => 4 * t * (1 - t)} scale={60} name="M" marks={[{ t: 0.5, label: '320 kN·m' }]} />
        <Text x={165} y={240} a="middle" s={12} c="mute">{'V_{Ed} = 40 × 8 / 2 = 160 kN aux appuis'}</Text>
        <RCSection x={400} y={70} w={66} h={143} bars={4} top={2} r={5.5} cover={12} bl="30 cm" hl="65 cm" />
        <Text x={433} y={264} a="middle" s={12} c="red" b>4 HA 22 = 1 521 mm²</Text>
        <Text x={433} y={282} a="middle" s={12}>étriers HA 10 / 15 cm</Text>
      </g>
    ),
    notes: ['Béton C30/37 ($f_{cd} = 17$ MPa), $d = 615$ mm : le moment maximal est à mi-portée, l’effort tranchant maximal aux appuis.'],
    caption: 'Moment parabolique sous charge uniforme : les aciers sont dimensionnés au milieu de la travée.',
  },
  {
    id: 'passerelle-10m',
    title: 'Poutre de passerelle piétonne de 10 m',
    steps: ['practical_case'],
    formula: ['\\mu = \\frac{562{,}5 \\times 10^6}{400 \\times 855^2 \\times 19{,}83} = 0{,}097 \\qquad A_s = \\frac{562{,}5 \\times 10^6}{812 \\times 434{,}8} = 1\\,594\\ \\text{mm}^2'],
    h: 290,
    draw: () => (
      <g>
        <BeamScheme x1={40} x2={270} y={70} loads={[{ type: 'udl', h: 30, label: 'q_{ELU} = 45 kN/m' }]} span="10,00 m" spanY={104} />
        <Text x={170} y={150} a="middle" s={13}>{'M_{Ed} = 45 × 10² / 8 = 562,5 kN·m'}</Text>
        <Text x={170} y={174} a="middle" s={13}>{'V_{Ed} = 45 × 10 / 2 = 225 kN'}</Text>
        <Text x={170} y={206} a="middle" s={12} c="mute">{'C35/45 : f_{cd} = 19,83 MPa'}</Text>
        <Text x={170} y={226} a="middle" s={12} c="mute">enrobage 40 mm (exposition XC3)</Text>
        <Rect x={370} y={40} w={80} h={180} c="grey" sw={2.2} fill="pat:concrete" bg="~grey" />
        <Rect x={379} y={49} w={62} h={162} rx={6} c="ink" sw={1.8} />
        {[389, 410, 431].map(x => <Dot key={`a${x}`} x={x} y={200} r={6} c="red" />)}
        {[389, 410, 431].map(x => <Dot key={`b${x}`} x={x} y={184} r={6} c="red" />)}
        {[389, 431].map(x => <Dot key={`t${x}`} x={x} y={58} r={4} c="ink" />)}
        <Dim x1={370} y1={236} x2={450} y2={236} label="40 cm" side={-1} s={13} />
        <Dim x1={470} y1={220} x2={470} y2={40} label="90 cm" side={-1} s={13} />
        <Text x={410} y={276} a="middle" s={12} c="red" b>6 HA 20 en 2 lits = 1 885 mm²</Text>
      </g>
    ),
    notes: ['$\\mu = 0{,}097$ : section largement suffisante, $z \\approx 0{,}95\\,d$. Étriers HA 10 tous les 20 cm pour 225 kN.'],
    caption: 'Deux lits de 3 barres : le centre de gravité des aciers remonte un peu, d’où d = 855 mm.',
  },
];
