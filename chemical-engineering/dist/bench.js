// One setup per lesson in course order. Values use the units shown on each control.
const lessonBench=(()=>{
const fmt=x=>+x.toFixed(4);
const knob=(name,min,max,start=min,step=1)=>({name,min,max,start,step});
const setups=[];
function lab(task,scene,controls,measure){setups.push({task,scene,controls,measure})}
function select(task,rows,scene='structure',name='Sample'){
  lab(task,scene,[knob(name,1,rows.length)],n=>rows[n-1].split('|'))
}
const k=knob;
lab('Push the cup down. Tilt it underwater to let the air out.','cup',[k('Depth',0,100),k('Tilt °',0,60)],(d,a)=>[d<29?'Above water':a<26?'Trapped air':'Air escapes',d<29?'Lower the rim into the tank.':a<26?'The air pocket keeps water out.':'Bubbles rise as water takes the place of air.']);
lab('Move the ball toward the lamp. Does its mass change?','shadow',[k('Distance · cm',10,40,30)],x=>['Ball · 30 g','Shadow diameter at the screen ≈ '+fmt(200/x)+' cm. The ball stays the same.']);
select('Inspect both balls. Look for a texture clue.',['Smooth|A smooth surface has no raised bumps.','Bumpy|Same red color, different texture.'],'texture');
select('Match the red square. Change your sorting rule.',['Shape|Both squares belong together.','Color|Both red objects belong together.'],'sort','Rule');
lab('Cut a 4 g sheet. Keep every piece on the tray.','paper',[k('Pieces',1,4)],n=>['Total · 4 g',n+' × '+fmt(4/n)+' g ≈ 4 g. Smaller pieces still add up.']);
lab('Test two towels. Give them equal soaking time for a fair test.','bars',[k('A · seconds',1,5,2),k('B · seconds',1,5,4)],(a,b)=>['A '+2*a+' mL  /  B '+3*b+' mL',a===b?'Equal time. Towel B holds more in this model.':'Match the times to compare towels.',2*a,3*b]);
lab('Stretch the ribbon from mark 2 to mark 7. Count the gaps.','ruler',[k('End · cm',2,10,4)],n=>[n+' − 2 = '+(n-2)+' cm','The ribbon starts at 2 cm. Each gap adds 1 cm.']);
lab('Drag gold weights onto the right pan. Can you level the beam?','balance',[k('10 g weights',0,6,0),k('Stone · g',10,60,30,10)],(n,m)=>[m===10*n?'Balanced · '+m+' g':m>10*n?'Stone is heavier':'Weights are heavier',n+' × 10 g = '+10*n+' g. '+(m===10*n?'Change the stone and try again.':m>10*n?'Add a weight.':'Drag a weight back to the tray.')]);
lab('Tile a floor. Build 3 rows of 4 tiles.','blocks',[k('Across',1,5,4),k('Rows',1,4)],(a,b)=>[a+' × '+b+' = '+a*b+' cm²','Each square covers 1 cm².']);
lab('Stack four layers. How many cubes are hidden inside?','blocks',[k('Layers',1,4),k('Across',1,4,3)],(a,b)=>[b+' × 2 × '+a+' = '+a*b*2+' cm³','Each layer holds '+2*b+' unit cubes.']);
lab('Split eight supply bags evenly between the bins.','bins',[k('Bins',0,3,1)],n=>['8 ÷ '+2**n+' = '+8/2**n,'Each bin gets '+8/2**n+' bags of 1 kg each.']);
lab('Make the block float in water. Then sink it without changing its size.','float',[k('Mass · g',1,12,6),k('Volume · cm³',1,12,2)],(m,v)=>[m+' ÷ '+v+' ≈ '+fmt(m/v)+' g/cm³',m===v?'Same density as water. It can stay submerged.':m>v?'It sinks. More than 1 g fits in each cm³.':'It floats with about '+Math.round(m/v*100)+'% underwater.']);
lab('Pour the same water into a narrower vessel.','vessel',[k('Base · cm²',10,30,25)],n=>['100 mL · '+fmt(100/n)+' cm deep','The base gets smaller as the water rises.']);
select('Move from solid to gas. Track the gold particle.',['Solid|It vibrates near one spot.','Liquid|Neighbors can change places.','Gas|Particles travel across the jar.'],'particles','State');
lab('Warm the sealed gas. Watch how fast the particles travel.','particles',[k('Temperature · K',100,600,200,10)],t=>['Speed × '+fmt(Math.sqrt(t/100)),'Typical speed compared with 100 K for the same gas.']);
lab('Melt the ice in a sealed jar. Check the mass.','particles',[k('Melted · %',0,100,0,5)],n=>[(100-n)+' g ice + '+n+' g liquid','Total mass stays at 100 g.']);
lab('Spread out the towel. Compare water left after ten minutes.','bars',[k('Exposed area · %',10,100,20,10)],n=>['Left · '+(100-n*.8)+' g','Illustrative drying model. Blue stays, gold evaporates.',100-n*.8,n*.8]);
lab('Cool the glass below the 12 °C dew point.','dew',[k('Glass · °C',0,25,20)],n=>[n<12?'Droplets appear':'Dry glass','Water comes from surrounding air when the surface cools below the dew point.']);
lab('Add a second gas to the sample. Count the colors.','particles',[k('Gold particles',0,10)],n=>[n?'Mixture':'Pure sample','Each color represents a different gas.']);
lab('Stir sugar into 100 g of water. Watch the scale.','liquid',[k('Sugar · g',0,10)],n=>['Scale · '+(100+n)+' g','Dissolved sugar still contributes mass.']);
lab('Add more than 20 g. Find the first grains that stay on the bottom.','liquid',[k('Added · g',0,30,15)],n=>[Math.min(n,20)+' g dissolved',Math.max(0,n-20)+' g undissolved at this temperature.']);
lab('Adjust the filter to stop 5 mm beads while 1 mm beads pass.','filter',[k('Opening · mm',0,7,6)],n=>[n<=1?'Both caught':n<=5?'Small beads pass':'Both pass','A bead needs a gap wider than its diameter in this model.']);
lab('Distill salt water. Collect the condensed water on the right.','transfer',[k('Collected · g',0,100,0,5)],n=>[(100-n)+' g water left','All 5 g of salt stay on the left. '+n+' g pure water collected.']);
select('Inspect iron after two different changes.',['Fe|Cutting leaves the same element.','Fe₂O₃|Oxygen is now bonded to iron. Simplified rust model.']);
const symbols=['','H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg'];
function atom(task,controls,counts,explain){
 lab(task,'atom',controls,(a,b)=>{let [p,n,e]=counts(a,b);return [symbols[p]+' · mass number '+(p+n),explain(p,n,e),p,n,e]})
}
atom('Swap a proton. Watch the element symbol.',[k('Protons',5,8,6)],p=>[p,6,p],p=>p+' protons identify '+symbols[p]+'. Electrons adjusted to keep charge zero.');
atom('Build a helium-4 nucleus. Gold is positive and white is neutral.',[k('Neutrons',1,2)],n=>[2,n,2],(p,n)=>'2 protons + '+n+' neutrons. Blue dots are electrons.');
atom('Turn carbon into oxygen in this counting model.',[k('Protons',6,8)],p=>[p,8,p],p=>p===8?'Eight protons identify oxygen.':'Oxygen needs '+(8-p)+' more protons.');
atom('Find carbon-14 without changing the element.',[k('Neutrons',6,8)],n=>[6,n,6],(p,n)=>'6 protons + '+n+' neutrons = '+(6+n)+'.');
atom('Remove one electron from sodium.',[k('Electrons',10,11,11)],e=>[11,12,e],(p,n,e)=>'Charge = 11 − '+e+' = '+(11-e)+'.');
lab('Replace one light atom with a heavier isotope.','isotope',[k('Heavy atoms',0,4)],n=>['Mean · '+(10+n*.5)+' u',((4-n)*10+n*12)+' mass units shared by 4 atoms.']);
atom('Build neutral carbon. Count the outer blue dots.',[k('Atomic number',3,10,4)],p=>[p,p,p],p=>'2 inner electrons and '+(p-2)+' outer electrons.');
atom('Compare lithium with sodium. Find the common outer pattern.',[k('Period',2,3)],i=>i===2?[3,4,3]:[11,12,11],p=>p===3?'Lithium · 2, 1':'Sodium · 2, 8, 1');
lab('Balance one magnesium ion with chloride ions.','ions',[k('Chlorides',0,3)],n=>['Net charge · '+(2-n),n===2?'MgCl₂ is neutral.':'Each chloride adds one negative charge.']);
select('Compare the number of shared pairs.',['H–H|One shared pair.','O=O|Two shared pairs.','N≡N|Three shared pairs.'],'bond');
lab('Place the four remaining electrons around oxygen.','water',[k('Lone pairs',0,2)],n=>[4+2*n+' of 8 electrons placed','Two bonds use four electrons. '+(4-2*n)+' left to place.']);
select('Compare two bond directions. Where do the pulls add up?',['O=C=O|Equal and opposite pulls cancel.','H₂O|The pulls add toward oxygen.'],'polar');
select('Compare a lowercase o with a capital O.',['Co|One cobalt atom.','CO₂|One carbon and two oxygen atoms.'],'formula');
lab('Build two formula units. Count every OH group.','formula',[k('Copies',1,3)],n=>[n+' Ca(OH)₂',n+' Ca, '+2*n+' O and '+2*n+' H.']);
lab('Move the decimal point with the exponent.','decimal',[k('Exponent',-3,3,0)],n=>['2.70 × 10^'+n,(2.70*10**n).toPrecision(3)+' in scientific precision, or '+fmt(2.7*10**n)+' in decimal form.']);
lab('Extend the tape to 3 meters. Read centimeters.','ruler',[k('Meters',1,10)],n=>[n+' m = '+100*n+' cm','Multiply by 100 cm/m. The meter units cancel.']);
lab('Build a cube with edges measured in meters.','blocks',[k('Edge · m',1,3)],n=>[n**3+' m³',100*n+' cm on each edge gives '+(100*n)**3+' cm³.']);
lab('Change the cylinder precision. Which digits can you report?','liquid',[k('Significant figures',1,3,2)],n=>[(2.5).toPrecision(n)+' g/mL','5.00 g ÷ '+(2).toPrecision(n)+' mL. Report '+n+' significant figure(s).']);

lab('Follow carbon and oxygen through a sealed reaction.','bars',[k('Reacted · %',0,100,0,25)],n=>['Total · 44 g','Reactants '+fmt(44-.44*n)+' g → product '+fmt(.44*n)+' g.',44-.44*n,.44*n]);
lab('Use exactly one O₂. Match H and O on both sides.','reaction',[k('H₂',1,3),k('H₂O',1,3)],(a,b)=>[a+'H₂ + O₂ → '+b+'H₂O',a===2&&b===2?'Balanced.':'H atoms '+2*a+' vs '+2*b+' · O atoms 2 vs '+b]);
lab('Scale a water sample. Count moles of H atoms.','formula',[k('Water · mol',1,4)],n=>[n+' mol H₂O',2*n+' mol H and '+n+' mol O.']);
lab('Weigh out 2 mol of water.','liquid',[k('Water · g',9,72,18,9)],n=>[n+' ÷ 18 = '+n/18+' mol','Approximate molar mass of water is 18 g/mol.']);
lab('Feed oxygen into excess hydrogen. Track water yield.','bars',[k('O₂ · mol',1,5)],n=>[2*n+' mol H₂O','Blue '+n+' mol O₂ produces gold '+2*n+' mol H₂O, about '+36*n+' g.',n,2*n]);
lab('Supply hydrogen until all 3 mol of oxygen can react.','bars',[k('H₂ · mol',0,10,4)],n=>[Math.min(n,6)+' mol water',n===6?'Both used up.':n<6?'H₂ runs out. '+(3-n/2)+' mol O₂ left.':'O₂ runs out. '+(n-6)+' mol H₂ left.',n,Math.min(n,6)]);
lab('Compress the gas to half its volume. Keep temperature fixed.','gas',[k('Volume · L',1,4,4,.25)],v=>[fmt(4/v)+' atm','Pressure × volume stays at 4 L·atm.']);
lab('Double the absolute temperature in the rigid chamber.','gas',[k('Temperature · K',150,600,300,10)],t=>[fmt(t/300)+' atm',fmt(t-273.15)+' °C. Pressure scales with kelvin.']);
lab('Adjust pressure on 1 mol of ideal gas at 300 K.','gas',[k('Pressure · atm',1,4,2,.25)],p=>[fmt(24.618/p)+' L','V = nRT/P. More pressure means less space.']);
lab('Pull water molecules apart. Track the bonds inside each molecule.','steam',[k('Separation',1,10)],n=>['2 H₂O molecules','The O–H bonds remain intact as neighbors separate.']);
lab('Prepare a 2 M solution with 0.50 mol solute.','liquid',[k('Total · mL',100,500,400,25)],v=>[fmt(500/v)+' mol/L','0.50 mol ÷ '+v/1000+' L.']);
lab('Dilute 100 mL of 3 M stock to 1 M.','liquid',[k('Total · mL',100,500,100,25)],v=>[fmt(300/v)+' M','0.30 mol remains in the vessel. Only the volume changes.']);
lab('Transfer heat to surrounding water.','transfer',[k('Heat · J',0,400,0,20)],q=>['Water +'+q+' J','Reaction −'+q+' J. Net energy exchanged with the outside is zero.']);
lab('Heat 10 g of water from 20 to 22 °C.','thermo',[k('Final · °C',20,30)],t=>[fmt(41.8*(t-20))+' J','10 × 4.18 × '+(t-20)+' = heat absorbed in joules.']);
lab('Change the energy released as bonds form. Find zero net heat.','bars',[k('Released · kJ',300,700,650,25)],q=>['ΔH ≈ '+(500-q)+' kJ','Breaking costs 500 kJ. '+(q>500?'Heat exits.':q===500?'Changes cancel.':'Heat enters.'),500,q]);
lab('Time a rise from 0.10 M to 0.40 M.','slope',[k('Time · s',2,20,10)],t=>[fmt(.3/t)+' M/s','Average slope = 0.30 M ÷ '+t+' s.']);
lab('Lower the peak. Check the starting energy.','peak',[k('Peak · kJ/mol',30,100,95)],q=>['Barrier · '+(q-20)+' kJ/mol','Peak minus 20 kJ/mol. The endpoints stay fixed.']);
lab('Double A. Then double the rate constant.','bars',[k('A · M',1,4),k('k · M⁻¹s⁻¹',1,3)],(a,b)=>[b*a*a+' M/s','Rate = k[A]². Blue is the 1 M reference at this k.',b,b*a*a]);
lab('Match the reverse rate of 5 per second.','bars',[k('Forward / s',0,10,2)],n=>['Net B · '+(n-5)+' /s',n===5?'Both directions continue at equal rates.':'Forward minus reverse gives the net change.',n,5]);
lab('Test equilibrium samples for A ⇌ 2B at different conditions.','bars',[k('B · M',.1,1,.3,.1)],b=>['K ≈ '+fmt(b*b/.2),'[B]² ÷ [A] with A at 0.20 M. Blue A, gold B.',.2,b]);
lab('Adjust B until Q matches K = 4.','bars',[k('B · M',1,8,2)],b=>['Q = '+b,b===4?'At equilibrium.':b<4?'More B forms.':'More A forms.',b,4]);
select('Move one proton from water to ammonia.',['NH₃ + H₂O|Water is the proton donor.','NH₄⁺ + OH⁻|Ammonia gained H⁺. Net charge stays zero.'],'structure','Proton position');
lab('Lower pH by one. Compare hydronium concentration.','ph',[k('pH',1,13,5)],n=>['≈ 10^(−'+n+') M','Relative to pH 5, hydronium is × '+(10**(5-n)).toPrecision(2)+'.']);
lab('Tune a buffer with pKₐ 4.8. Try equal concentrations.','bars',[k('Base / acid',.1,10,1,.1)],n=>['pH ≈ '+fmt(4.8+Math.log10(n)),'4.8 + log₁₀(base / acid). Blue is acid, gold is base.',1,n]);
lab('Move two particles between two compartments. Find all four arrangements.','rooms',[k('Arrangement',1,4)],n=>[['Left · Left','Left · Right','Right · Left','Right · Right'][n-1],'Only one of four has both particles on the left.']);
lab('Heat the system until ΔG changes sign.','slope',[k('Temperature · K',100,400,150,10)],t=>['ΔG = '+fmt(10-t*.05)+' kJ/mol','10 − 0.050 × '+t+'. '+(t>200?'Forward favored.':t===200?'At equilibrium.':'Reverse favored.')]);
lab('Change K at 298 K. Find where ΔG° vanishes.','slope',[k('K',.1,5,2,.1)],n=>['ΔG° ≈ '+fmt(-2.478*Math.log(n))+' kJ/mol','−RT ln K. At equilibrium actual ΔG is zero.']);
lab('Move the electron pair from zinc to copper.','cell',[k('Transfer · %',0,100,0,5)],n=>[n===100?'Zn²⁺ + Cu':n?'Electron flow →':'Zn + Cu²⁺','Two electrons lost by zinc are gained by copper.']);
select('Swap the meter leads on a standard zinc–copper cell.',['+1.10 V|Copper at the positive lead. 0.34 − (−0.76).','−1.10 V|The reading reverses when you swap the leads.'],'cell','Leads');
lab('Run the tank for four minutes. Stop accumulation by matching the inlet.','liquid',[k('Outlet · kg/min',0,8,5),k('Minutes',1,6,1)],(a,b)=>[(8-a)*b+' kg accumulated','(8 in − '+a+' out) × '+b+' min. Tank starts empty.']);
function choices(task,...rows){select(task,rows,'structure','Model')}
choices('Check the four bond units around each carbon.','CH₄|Four C–H singles.','H₂C=CH₂|Two singles and a double per carbon.','HC≡CH|One single and a triple per carbon.');
lab('Extend the zigzag. Count ends and corners.','chain',[k('Segments',1,6)],n=>[n+1+' carbons','Open alkane with '+(2*n+4)+' hydrogen atoms.']);
select('Reshape four carbons. Which change removes two H?',['Butane|Open chain · C₄H₁₀','2-methylpropane|Branched · C₄H₁₀','Cyclobutane|Ring · C₄H₈'],'chain','Shape');
select('Number the chain from both ends. Choose the lower branch number.',['Branch at 3|Try numbering from the other end.','Branch at 2|2-methylbutane uses the lower number.'],'chain','Direction');
choices('Move O between the carbons. Does an O–H bond remain?','CH₃–CH₂–OH|Ethanol has an O–H bond.','CH₃–O–CH₃|Dimethyl ether has no O–H bond.');
choices('Move the double bond or locate the alcohol.','CH₂=CH–CH₂–CH₃|But-1-ene starts the double bond at 1.','CH₃–CH=CH–CH₃|But-2-ene starts it at 2.','CH₃–CH(OH)–CH₃|Propan-2-ol puts OH at 2.');
select('Compare directions around one carbon.',['Tetrahedral|Four directions · 109.5° in 3D.','Trigonal planar|Three directions · about 120°.','Linear|Two directions · 180°.'],'geometry');
select('Increase carbon bond order. Count the extra π bonds.',['C–C|One σ bond.','C=C|One σ and one π.','C≡C|One σ and two π.'],'bond');
lab('Twist ethane by 60° looking down the C–C bond.','twist',[k('Rotation °',0,120,0,5)],n=>[n%120===0?'Eclipsed':n===60?'Staggered':'Turning','Relative torsional energy ≈ '+Math.round(50+50*Math.cos(n*Math.PI/60))+'% of the barrier.']);
choices('Replace one methyl with ethyl. Is the center chiral?','CH₃–CH(OH)–CH₃|Two methyls match. The center is achiral.','CH₃–CH(OH)–CH₂CH₃|Four different groups make this center chiral.');
select('Keep H away. Exchange Cl and F and trace Br → Cl → F.',['R|Clockwise with H behind.','S|Counterclockwise with H behind.'],'stereo','Arrangement');
select('Place methyl groups on the same or opposite sides.',['Z · but-2-ene|Higher priorities together.','E · but-2-ene|Higher priorities opposite.'],'ez','Isomer');
choices('Add bonds at oxygen. Recount lone electrons.','OH⁻|6 − 6 − 1 = −1.','H₂O|6 − 4 − 2 = 0.','H₃O⁺|6 − 2 − 3 = +1.');
choices('Swap the drawn double bond in acetate.','⁻O–C(=O)–CH₃|Left oxygen carries the written charge.','O=C(–O⁻)–CH₃|The other oxygen now carries it. Both drawings describe one ion.');
choices('Locate the electron donor and its target.','HO⁻|Oxygen has a pair available.','CH₃–Br|Carbon is partially positive.','HO–CH₃ + Br⁻|Oxygen shared its pair with carbon.');
choices('Trace both pair movements in a proton transfer.','B: + H–A|Follow the lone pair from B to H.','B⋯H⋯A|As B bonds to H, the H–A pair shifts to A.','BH⁺ + A⁻|Charge is conserved.');
choices('Compare conjugate bases. Which spreads charge?','CH₃CH₂O⁻|Ethanol pKₐ ≈ 16. Charge is localized.','CH₃COO⁻|Acetic acid pKₐ ≈ 4.8. Charge is shared across two oxygens.');
lab('Double each reactant in a one-step substitution.','bars',[k('OH⁻ · M',1,4),k('CH₃Br · M',1,4)],(a,b)=>['Rate × '+a*b,'Relative to 1 M each. Both concentrations matter.',1,a*b]);
lab('Vary the donor while holding substrate steady in an SN1 model.','bars',[k('Donor · M',1,4),k('Substrate · M',1,4)],(a,b)=>['Rate × '+b,'Blue shows relative donor concentration. Gold rate depends on substrate alone.',a,b]);
choices('Track the carbon skeleton through elimination.','CH₃–CH₂Br|Identify H on the neighboring carbon.','CH₂=CH₂|H and Br leave the framework. Carbon gains a double bond.');
choices('Compare substrates with a strong, small base that can also donate a pair.','CH₃Br|No adjacent carbon. SN2 possible, E2 impossible.','(CH₃)₃CBr|Crowding blocks SN2. E2 is possible.');
choices('Follow the major ionic addition pathway.','CH₃–CH=CH₂|Add H to the terminal carbon.','CH₃–CH⁺–CH₃|The middle carbon carries positive charge.','CH₃–CHBr–CH₃|Bromide capture gives 2-bromopropane.');
lab('Fit the 4n + 2 rule to benzene’s six π electrons.','ring',[k('n',0,2)],n=>[4*n+2+' π electrons',n===1?'Match. Six electrons are delocalized.':'Compare with the six dots in the ring.']);
select('Trace aromaticity during substitution.',['Ring + H|Six π electrons form an aromatic system.','E and H attached|Aromaticity is temporarily lost.','Ring + E|Loss of H⁺ restores aromaticity.'],'ring','Stage');
choices('Swap the neighbor of the carbonyl carbon.','CH₃–C(=O)–H|Aldehyde.','CH₃–C(=O)–CH₃|Ketone.','CH₃–C(=O)–OH|Carboxylic acid.','CH₃–C(=O)–NH₂|Amide.');
choices('Add a donor Nu⁻. Track the C–O bond order.','CH₃–CH=O|Flat carbonyl carbon.','CH₃–CH(Nu)–O⁻|Four directions at carbon.','CH₃–CH(Nu)–OH|Oxygen gained a proton.');
choices('Trace the ester’s methoxy group during hydrolysis.','CH₃COOCH₃ + H₂O|Locate OCH₃ in the ester.','CH₃COOH + CH₃OH|The alcohol contains that methoxy group plus H.');
choices('Compare oxidation levels by counting C–H links at the oxygen-bearing carbon.','CH₃–CH₂OH|Alcohol · two C–H links.','CH₃–CHO|Aldehyde · one C–H link.','CH₃–COOH|Acid · no C–H links there.');
lab('Link amino acids into a single peptide.','chain',[k('Amino acids',1,7)],n=>[n-1+' peptide links','Net loss of '+(n-1)+' water molecules in this model.']);
lab('Grow a polyethylene chain one repeat at a time.','chain',[k('Repeats',1,5)],n=>['[–CH₂–CH₂–] × '+n,2*n+' carbon atoms in the repeat units.']);
lab('Remove H pairs from C₄H₁₀O. Count rings plus π bonds.','bars',[k('Hydrogens',4,10,10,2)],n=>['Unsaturation · '+(10-n)/2,'(10 − '+n+') ÷ 2. A ring or double bond costs two H.',10,n]);
select('Scan for a broad O–H band or a sharp carbonyl band.',['Alcohol|Broad O–H near 3300 cm⁻¹.','Ketone|Strong C=O near 1700 cm⁻¹.'],'trace');
select('Compare equivalent H groups. Bar heights show counts.',['Propanone|One environment with six H.','Methoxyethane|Three groups with 3, 2 and 3 H.'],'trace');
lab('Change the number of equivalent neighboring protons.','trace',[k('Neighbors',0,4)],n=>[n+1+' lines','Simple first-order splitting. '+n+' neighbors + 1.']);
select('Swap isomers. Can the molecular ion alone identify the sample?',['Ethanol|C₂H₆O · nominal molecular ion at m/z 46.','Dimethyl ether|Same m/z 46. You need another clue.'],'trace');
select('Match a broad O–H band and three proton environments.',['Dimethyl ether|One H environment. No O–H bond.','Ethanol|Match. H counts 3, 2 and 1 with an O–H group.'],'trace');

// Canvas coordinates are in a 400 × 228 instrument window.
function draw(g,id,s,[a,b],result,t,state){
 const blue='#53dbff',gold='#ffbd55',white='#e5f5ff',red='#ff7280',dark='#092039',mint='#60f7bd';
 const [title,,p,n,e]=result, tau=2*Math.PI;
 const repeat=(m,f)=>{for(let j=0;j<m;j++)f(j)};
 function path(points,c,w=2,fill=false){
   g.beginPath();points.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));
   if(fill){g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 }
 const line=(x,y,u,v,c=white,w=2)=>path([[x,y],[u,v]],c,w);
 function box(x,y,w,h,c,r=4){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
 function txt(str,x,y,c=white,size=16,max=370){g.fillStyle=c;g.font='600 '+size+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(str,x,y,max)}
 function ball(x,y,r,c=blue,label=''){
  let grad=g.createRadialGradient(x-r*.35,y-r*.5,0,x,y,r);
  grad.addColorStop(0,'white');grad.addColorStop(.32,c);grad.addColorStop(1,'#183455');
  dot(x,y,r,grad);if(label)txt(label,x,y,dark,Math.min(18,r*.88),r*1.65)
 }
 function tank(x,w,h,c='#159bef88'){
  box(x-w/2,194-h,w,h,c);if(h)line(x-w/2,194-h,x+w/2,194-h,blue,3);
  path([[x-w/2,22],[x-w/2,195],[x+w/2,195],[x+w/2,22]],'#bdeaff',3);
  repeat(8,j=>line(x-w/2,175-j*20,x-w/2+12,175-j*20,white,1))
 }
 function cube(x,y,w,h=w*.83){
  const d=w*.48;
  path([[x-w,y],[x,y+d],[x,y+h+d],[x-w,y+h]],'#187bc0',0,true);
  path([[x+w,y],[x,y+d],[x,y+h+d],[x+w,y+h]],'#105297',0,true);
  path([[x-w,y],[x,y-d],[x+w,y],[x,y+d],[x-w,y]],blue,0,true);
  path([[x-w,y],[x,y+d],[x+w,y],[x,y-d],[x-w,y]],'#d5faff',1);
  line(x,y+d,x,y+d+h,blue,1)
 }
 function weight(x,y){box(x-16,y-14,32,28,'#b66c22');box(x-16,y-15,32,24,gold);txt('10',x,y-2,dark,15)}
 function water(x,y,pairs=0){
  for(let sign of [-1,1]){line(x,y,x+sign*38,y+29,white,7);ball(x+sign*38,y+29,15,white,'H')}
  ball(x,y,23,red,'O');repeat(pairs,j=>{dot(x-19+j*30,y-28,4,gold);dot(x-11+j*30,y-28,4,gold)})
 }
 g.clearRect(0,0,400,228);g.lineJoin='round';g.lineCap='round';
 repeat(21,j=>line(j*20,0,j*20,228,'#8edcff10',1));repeat(12,j=>line(0,j*20,400,j*20,'#8edcff10',1));
 switch(s){
 case 'balance':{
  const target=22*Math.tanh((10*a-b)/18);
  state.tilt+=(target-state.tilt)*state.ease;
  let y=112+state.tilt,z=112-state.tilt;
  box(145,151,110,12,'#537292');path([[168,151],[200,97],[232,151]],'#91bed7',0,true);
  line(80,z,320,y,white,8);ball(200,112,12,gold);
  for(let [x,h] of [[80,z],[320,y]]){box(x-65,h-12,130,10,'#5280a1');box(x-65,h-15,130,5,blue)}
  let r=34*Math.cbrt(b/60);ball(80,z-15-r,r,'#afc4dc');txt(b+' g',80,z-15-r,dark,15);
  repeat(a,j=>{if(!state.drag||state.drag.tray||j!==a-1)weight(282+j%3*38,y-29-30*Math.floor(j/3))});
  box(16,170,368,52,'#102f48');txt('TRAY',64,197,blue,14);
  repeat(6-a,j=>{if(!state.drag?.tray||j!==state.drag.j)weight(132+j*42,197)});
  if(state.drag)weight(state.drag.x,state.drag.y);
  if(a*10===b)txt('LEVEL',200,42,mint);
  break}
 case 'cup':{
  const y=6+a*.97,angle=b*Math.PI/180;
  box(0,125,400,103,'#1486c599');line(0,125,400,125,blue);
  g.save();g.translate(200,y+46);g.rotate(angle);
  g.beginPath();g.rect(-57,-46,114,92);g.clip();
  g.rotate(-angle);let level=Math.max(125-y-46,46*Math.cos(angle)-56*Math.sin(angle)-a*.07);
  box(-110,-110,220,level+110,'#142b43',0);box(-110,level,220,110,'#178cdc',0);
  repeat(20,j=>{let yy=-48+j*37%103;if(yy<level-3)ball((j*61%102)-51,yy,4,gold)});
  g.rotate(angle);g.restore();
  g.save();g.translate(200,y+46);g.rotate(angle);path([[-58,46],[-58,-46],[58,-46],[58,46]],white,5);g.restore();
  if(a>=29&&b>=26&&y+46+46*Math.cos(angle)-58*Math.sin(angle)>125)repeat(6,j=>{let f=(t*.62+j/6)%1;ball(125-27*f+4*Math.sin(j+t*5),125+(1-f)*Math.max(0,y+46+46*Math.cos(angle)-58*Math.sin(angle)-125),6,blue)});
  break}
 case 'shadow':ball(33,111,14,gold);path([[33,111],[363,111-800/a],[363,111+800/a]],'#ffcf6644',0,true);ball(33+a*6.6,111,16,red);box(355,111-800/a,15,1600/a,'#020914');break;
 case 'texture':ball(200,114,72,red);if(a===2)repeat(44,j=>ball(200+9*Math.sqrt(j)*Math.cos(j*2.4),114+9*Math.sqrt(j)*Math.sin(j*2.4),8,red));break;
 case 'sort':box(40,78,73,73,red);box(162,78,73,73,blue);dot(322,114,38,red);for(let x of [76,a===1?198:322])txt('✓',x,177,mint,25);break;
 case 'paper':repeat(a,j=>box(40+j*320/a,52,304/a,126,white));break;
 case 'ruler':repeat(11,j=>{line(30+j*34,116,30+j*34,145);txt(j,30+j*34,166)});box(id===7?98:30,78,34*(id===7?a-2:a),34,gold);txt(id===7?'cm':'m',200,201,blue);break;
 case 'blocks':{
 let w=id===9?a:id===10?b:a,d=id===9?b:id===10?2:a,h=id===9?1:id===10?a:a;
 let size=Math.min(355/(w+d),186/((w+d)*.48+h*.83));
 repeat(h,l=>repeat(w,i=>repeat(d,j=>cube(200+(i-j-(w-d)/2)*size,114+((i+j-(w+d-2)/2)*.48+((h-2)/2-l)*(id===9?.15:.83))*size,size,size*(id===9?.15:.83)))));break}
 case 'bins':repeat(2**a,j=>{let x=21+j%4*92,y=28+Math.floor(j/4)*94;box(x,y,82,82,'#144971');repeat(8/2**a,i=>ball(x+17+i%3*24,y+16+Math.floor(i/3)*24,11,gold))});break;
 case 'float':{
 let r=18*Math.cbrt(b),dest=a>b?194-r:a===b?139:91+(2*a/b-1)*r;
 state.y+=(dest-state.y)*(state.ease===1?1:state.ease*.52);
 let y=state.drag?state.drag.y:state.y;
 if(state.drag)state.y=y;
 box(200-r,y-r,2*r,2*r,'#cf782c');box(200-r,y-r,2*r,2*r-6,gold);txt(a+' g',200,y-2,dark);
 tank(200,328,103,'#168cdd66');txt('Water · 1 g/cm³',200,212);break}
 case 'vessel':tank(200,a*10,1500/a);break;
 case 'dew':tank(200,126,122);repeat(Math.max(0,12-a)*3,j=>ball(145+j*71%110,48+j*39%139,6,blue));break;
 case 'particles':case 'gas':{
 let width=id===49?80*a:id===51?320/a:320,x=200-width/2;
 tank(200,width,0);line(x,22,x+width,22,white,4);
 if(s==='gas')box(x+width-6,19,10,178,gold);
 let speed=Math.sqrt((id===15||id===50?a:300)/100),f=q=>Math.abs((q%2)-1);
 repeat(24,j=>{
 let phase=id===14?a:id===16?(j<Math.round(a*.24)?2:1):3;
 let u=phase===1?(j%6+.5)/6+.006*Math.sin(j+15*t):f(j*.74+t*speed*(.17+j%4*.04)*320/width);
 let v=phase===1?.94-Math.floor(j/6)*.135+.009*Math.cos(18*t+j):phase===2?.58+.42*f(j*.33+t*.47):f(j*.239+t*speed*(.22+j%5*.03));
 ball(x+12+(width-24)*u,35+146*v,7,id===19?j<a?gold:blue:j?blue:gold)
 });break}
 case 'liquid':{
 let h=({20:122,21:122,42:115,46:a*2,53:a*.31,54:a*.31,72:(8-a)*b*3.3})[id];
 tank(200,202,h,'rgba(35,155,245,'+(id===53||id===54?.25+65/a:.6)+')');
 if([20,21,53,54].includes(id))repeat(id<22?Math.min(a,20):16,j=>ball(125+j*67%150+5*Math.sin(t+j),185-(h-18)*((j*17%23)/23)+3*Math.cos(t+j),5,gold));
 if(id===21)repeat(Math.max(0,a-20),j=>ball(146+j*12,188,6,white));
 if(id===42)txt((2).toPrecision(a)+' mL',200,53);break}
 case 'filter':repeat(10,j=>box(30+j*34,111,34-4*a,5,white,0));repeat(8,j=>ball(47+j*43,a>(j%2?1:5)?179:89,j%2?3:14,j%2?blue:gold));break;
 case 'transfer':{let r=a/(id===23?100:400);tank(107,126,150*(1-r));tank(293,126,150*r);txt('→',200,100,gold,32);if(id===23)repeat(5,j=>ball(73+17*j,187,6,white));else{txt('System',107,211);txt('Water',293,211)}break}
 case 'atom':{
 let rest=e;[2,8,8].forEach((cap,j)=>{let m=Math.min(cap,rest);rest-=m;if(!m)return;let r=54+j*23;g.beginPath();g.arc(200,114,r,0,tau);g.strokeStyle='#7bb7d877';g.stroke();repeat(m,i=>{let q=t*.25+tau*i/m;ball(200+r*Math.cos(q),114+r*Math.sin(q),7,blue)})});
 repeat(p+n,j=>ball(200+7.3*Math.sqrt(j)*Math.cos(j*2.4),114+7.3*Math.sqrt(j)*Math.sin(j*2.4),8,j<p?gold:white));txt(p+' p⁺',47,71,gold);txt(n+' n',47,112);txt(e+' e⁻',47,153,blue);break}
 case 'isotope':repeat(4,j=>ball(68+88*j,114,j<a?38:33,j<a?gold:blue,j<a?'12':'10'));break;
 case 'ions':ball(200,114,34,gold,'+2');repeat(a,j=>ball(200+97*Math.cos(tau*j/a),114+85*Math.sin(tau*j/a),26,blue,'−1'));break;
 case 'water':water(200,110,a);break;
 case 'steam':water(143-9*a,107);water(257+9*a,107);break;
 case 'polar':if(a===2){water(200,110);txt('↑',200,49,gold,32)}else{line(100,114,300,114);[100,200,300].forEach((x,j)=>ball(x,114,26,j===1?blue:red,j===1?'C':'O'));txt('←           →',200,51,gold,26)}break;
 case 'bond':repeat(a,j=>line(121,114+(j-(a-1)/2)*16,279,114+(j-(a-1)/2)*16,white,6));for(let x of [110,290])ball(x,114,39,id===80?blue:[white,red,blue][a-1],title[0]);break;
 case 'formula':{
 let units=id===37?1:a;repeat(units,j=>{let x=200+(j-(units-1)/2)*(330/units),labels=id===37?(a===1?['Co']:['O','C','O']):id===38?['Ca','O','H','O','H']:['H','O','H'];repeat(labels.length,i=>ball(x+(i%3-1)*26,98+Math.floor(i/3)*37,15,labels[i]==='O'?red:labels[i]==='H'?white:blue,labels[i]))});break}
 case 'decimal':txt(fmt(2.7*10**a),200,85,white,40);repeat(7,j=>{ball(50+j*50,150,9,j===a+3?gold:blue);txt(j-3,50+j*50,180)});break;
 case 'reaction':for(let [y,l,r,c] of [[66,2*a,2*b,white],[158,2,b,red]]){repeat(l,j=>ball(28+j*27,y,13,c));repeat(r,j=>ball(231+j*27,y,13,c));txt(l===r?'=':'≠',200,y,l===r?mint:gold,24)}txt('White H    /    Red O',200,205);break;
 case 'thermo':box(185,21,30,159,white,15);box(192,162-(a-20)*13,16,20+(a-20)*13,red);dot(200,178,23,red);txt(a+' °C',273,162-(a-20)*13);break;
 case 'bars':{
 const max=Math.max(p,n,1);
 for(let [y,v,c] of [[63,p,blue],[139,n,gold]]){box(31,y,260,32,'#203e59');if(v)box(31,y,260*v/max,32,c);txt(fmt(v),340,y+16,c,17,77)}break}
 case 'peak':path([[29,188],[371,188]],white);g.beginPath();g.moveTo(35,156);g.bezierCurveTo(126,156,130,188-a*1.6,200,188-a*1.6);g.bezierCurveTo(270,188-a*1.6,284,173,365,173);g.strokeStyle=blue;g.lineWidth=4;g.stroke();txt(a,200,171-a*1.6,gold);txt('Reaction progress →',200,208);break;
 case 'slope':{
 let fn=id===58?x=>.1+.3*x/a:id===68?x=>10-.05*x:x=>-2.478*Math.log(x);
 let lo=id===58?0:id===68?100:.1,hi=id===58?20:id===68?400:5;
 let xy=x=>[38+320*(x-lo)/(hi-lo),id===58?190-fn(x)*360:100-fn(x)*9];
 line(38,id===58?190:100,365,id===58?190:100);line(38,22,38,190);
 path(Array.from({length:101},(_,j)=>xy(lo+((id===58?a:hi)-lo)*j/100)),blue,4);ball(...xy(a),9,gold);txt(id===58?'Time (s)':id===68?'Temperature (K)':'K',200,210);txt(lo,38,209);txt(hi,359,209);break}
 case 'ph':repeat(13,j=>box(18+j*28,90,27,45,'hsl('+j*23+' 80% 55%)'));txt('▼',32+(a-1)*28,65);txt(a,32+(a-1)*28,158);break;
 case 'rooms':line(200,24,200,205);ball(a<=2?98:302,73,24,blue);ball(a%2?98:302,154,24,gold);break;
 case 'cell':tank(92,110,80);tank(308,110,80);path([[92,160],[92,55],[308,55],[308,160]],white,6);txt('Zn',92,210);txt('Cu',308,210);if(id===70)repeat(2,j=>ball(92+a*2.16,45+j*21,10,gold,'−'));else txt(title,200,93,gold,22);break;

 case 'chain':{
 let count=id===74?a+1:id===101?a:id===102?2*a:4;
 let pts=Array.from({length:count},(_,j)=>[200+(j-(count-1)/2)*Math.min(78,315/count),116+23*(j%2?1:-1)]);
 let edges=pts.slice(1).map((_,j)=>[j,j+1]);
 if(id===75&&a===3){pts=[[140,60],[260,60],[260,170],[140,170]];edges.push([3,0])}
 if(id===75&&a===2){pts=[[200,58],[200,119],[120,171],[280,171]];edges=[[0,1],[1,2],[1,3]]}
 if(id===76){pts.push([pts[2][0],36]);edges.push([2,4])}
 edges.forEach(([i,j])=>line(...pts[i],...pts[j],white,6));
 pts.forEach(([x,y],j)=>ball(x,y,Math.min(22,145/count),j===4&&id===76?gold:blue,id===76&&j<4?''+(a===1?4-j:j+1):id===101?''+(j+1):'C'));break}
 case 'geometry':case 'twist':case 'stereo':{
 if(s==='geometry'&&a===1){for(let [x,y,w] of [[200,32,5],[113,150,5],[242,177,12],[281,116,2]]){line(200,114,x,y,blue,w);ball(x,y,w===12?24:w===2?13:18,white,'H')}ball(200,114,22,blue,'C');break}
 let m=s==='geometry'?5-a:3;
 function arms(angle,r,c,labels){repeat(m,j=>{let q=angle+tau*j/m,x=200+r*Math.cos(q),y=114+r*Math.sin(q);line(200,114,x,y,c,5);ball(x,y,18,c,labels[j]||'H')})}
 if(s==='twist')arms(-Math.PI/2,93,gold,[]);
 arms(-Math.PI/2+(s==='twist'?a*Math.PI/180:0),s==='twist'?58:78,blue,s==='stereo'?(a===1?['Br','Cl','F']:['Br','F','Cl']):[]);
 ball(200,114,22,white,'C');if(s==='stereo')txt('H behind',335,61);break}
 case 'ez':for(let y of [108,120])line(152,y,248,y,white,4);
 for(let sign of [-1,1]){let x=200+sign*48;for(let d of [-1,1]){let methyl=(sign===1&&a===2?1:-1)===d;line(x,114,x+sign*64,114+d*60);ball(x+sign*64,114+d*60,27,methyl?gold:white,methyl?'CH₃':'H')}ball(x,114,20,blue,'C')}break;
 case 'ring':{
 let pts=Array.from({length:7},(_,j)=>[200+79*Math.cos(tau*j/6),114+79*Math.sin(tau*j/6)]);
 path(pts,blue,5);
 if(id===95||a!==2)repeat(6,j=>ball(200+43*Math.cos(t*.3+tau*j/6),114+43*Math.sin(t*.3+tau*j/6),8,gold));
 if(id===96)txt(['H','H + E','E'][a-1],331,114);break}
 case 'trace':{
 let peaks=id===105?(a===1?[6]:[3,2,3]):id===106?[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]][a]:id===108?(a===1?[6]:[3,2,1]):[1];
 line(32,183,368,183,white);
 if(id===104){path(Array.from({length:331},(_,i)=>[35+i,47+121*Math.exp(-(((i-(a===1?66:216))/(a===1?34:7))**2))]),blue,4);txt('4000         cm⁻¹         500',200,205)}
 else{peaks.forEach((v,i)=>{let x=200+(i-(peaks.length-1)/2)*58,h=125*v/Math.max(...peaks);line(x,182,x,182-h,gold,8);txt(id===107?'46':v,x,39+125-h)});txt(id===107?'Molecular ion · m/z':id===106?'Relative intensity':'H per environment',200,206)}break}
 case 'structure':{
 const atoms=title.match(/Cl|Br|Nu|Fe|[A-Z]/g)||[];
 txt(title,200,78,white,29);
 const gap=Math.min(45,335/atoms.length);
 atoms.forEach((v,j)=>ball(200+gap*(j-(atoms.length-1)/2),143,Math.min(21,gap*.48),({O:red,H:white,C:blue,Br:gold})[v]||mint,v));
 txt('Symbols in reading order',200,195,'#a3bed7',14);break}
 default:throw Error('Unknown instrument '+s)
 }
}
function mount(at,previous,explore=false,onTrial=()=>{}){
 const index=Math.floor(at/7)*6+at%7,id=index+1;
 const setup=setups[index],{controls,scene,task,measure}=setup;
 const root=document.getElementById('model');
 const state=previous||{values:controls.map(c=>c.start),tilt:0,y:62,record:''};
 state.drag=null;
 const starting=controls.map(c=>c.start);
 const describe=values=>controls.map((c,i)=>c.name+' '+(id===11?2**values[i]:values[i])).join(' · ');
 const hint=id===8?'Drag weights between tray and pan':id===12?'Lift the block and release it':id===1?'Drag down, then sideways':'Drag sideways to adjust';
 root.innerHTML=`<div class="benchTop"><b class="kicker">LESSON LAB</b><button data-reset>Reset</button></div>
 <h3 class="say">${task}</h3><div class="instrument"><canvas width="800" height="456" aria-label="${hint}. Use the controls below for keyboard input."></canvas><div>${hint}</div></div>
 <div class="result" role="status"><strong></strong><div></div></div>
 ${controls.map((c,i)=>`<div class="dial"><label for="dial${i}">${c.name} <b></b></label><button aria-label="Decrease ${c.name}">−</button><input id="dial${i}" type="range" min="${c.min}" max="${c.max}" step="${c.step}"><button aria-label="Increase ${c.name}">+</button></div>`).join('')}
 <div class="benchTop"><button data-save>Save reading</button><button data-free>3D free lab ↗</button></div><div class="saved"></div>
 <details class="flash"><summary>Recall card &amp; unit explorer</summary><p><b>${chemistryUnits[Math.floor(at/7)].lessons[at%7].card.term}</b> · ${chemistryUnits[Math.floor(at/7)].lessons[at%7].card.definition}</p><button data-unit>Explore unit model</button></details>`;
 const find=q=>root.querySelector(q),canvas=find('canvas'),ctx=canvas.getContext('2d');
 ctx.scale(2,2);
 const dials=[...root.querySelectorAll('.dial')];
 let result,frame,last=0,time=0,visible=true;
 const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const continuous=['atom','particles','gas','ring','liquid','cup'].includes(scene);
 function paint(now){
  frame=0;
  if(!canvas.isConnected||!visible)return;
  let dt=Math.min(.05,(now-last)/1000);last=now;
  if(motion)time+=dt;
  state.ease=motion?1-Math.exp(-14*dt):1;
  draw(ctx,id,scene,state.values,result,time,state);
  if(motion&&(continuous||(['float','balance'].includes(scene)&&performance.now()<state.until)))frame=requestAnimationFrame(paint)
 }
 function refresh(){
  state.until=performance.now()+1100;
  if(!frame)frame=requestAnimationFrame(paint)
 }
 function update(){
  dials.forEach((d,i)=>{
   const c=controls[i],v=state.values[i];
   d.querySelector('input').value=v;
   d.querySelector('b').textContent=id===11?2**v:v;
   d.children[1].disabled=v<=c.min;d.children[3].disabled=v>=c.max
  });
  result=measure(...state.values);
  const baseline=measure(...starting);
  const changed=starting.some((v,i)=>v!==state.values[i]);
  if(changed)state.first=state.values.slice();
  const comparison=changed?state.values:state.first||state.values;
  state.report=[starting,comparison].map(v=>[describe(v),...measure(...v).slice(0,2)]);
  const observe=(r,v)=>{
   if(id===7)return (v[0]-2)+' cm of ribbon';
   if(id===9)return (v[0]*v[1])+' tiles';
   if(id===10)return (v[0]*v[1]*2)+' cubes';
   if(id===11)return (8/2**v[0])+' bags per bin';
   if(id===12)return v[0]<v[1]?'Floats':v[0]>v[1]?'Sinks':'Stays underwater';
   if(id===8)return v[0]*10===v[1]?'Level beam':v[0]*10>v[1]?'Right pan drops':'Left pan drops';
   if(r[0].includes(' = ')&&!['structure','reaction'].includes(scene))return r[0].split(' = ').pop();
   if(r[0].includes(' ≈ '))return r[0].split(' ≈ ').pop();
   return /[=÷×]| − |≈/.test(r[0])&&!['structure','bond','polar','formula','reaction'].includes(scene)?describe(v):r[0]
  };
  state.observation=observe(result,state.values);
  find('.result strong').textContent=explore?observe(result,state.values):result[0];
  find('.result div').textContent=explore?'Start · '+observe(baseline,starting):result[1];
  if(explore&&id===12)find('.result div').textContent=state.values[0]>=state.values[1]?'Try more volume or less mass. Then lift and release.':'Keep the volume still. Add mass until it sinks.';
  if(explore&&id===1)find('.result div').textContent=state.values[0]<90?'Push the cup near the bottom.':state.values[1]<26?'Now tilt it to the right.':'Watch the air escape from the rim.';
  find('.flash').hidden=explore;
  find('[data-save]').textContent=explore?'Pin observation':'Save reading';
  onTrial(state);
  find('.saved').textContent=state.record;
  refresh()
 }
 function change(i,value){
  let c=controls[i];
  const next=fmt(Math.max(c.min,Math.min(c.max,c.min+Math.round((value-c.min)/c.step)*c.step)));
  if(state.values[i]===next)return;
  state.values[i]=next;
  update()
 }
 dials.forEach((d,i)=>{
  d.children[1].onclick=()=>change(i,state.values[i]-controls[i].step);
  d.children[2].oninput=ev=>change(i,+ev.target.value);
  d.children[3].onclick=()=>change(i,state.values[i]+controls[i].step)
 });
 find('[data-reset]').onclick=()=>{state.values=controls.map(c=>c.start);state.record='';if(explore)state.first=null;state.y=62;state.tilt=0;update()};
 find('[data-save]').onclick=()=>{state.record='Previous trial · '+controls.map((c,i)=>c.name+' '+(id===11?2**state.values[i]:state.values[i])).join(' / ')+' → '+(explore?state.observation:result[0]+' · '+result[1]);update()};
 find('[data-free]').onclick=()=>course.free();
 find('[data-unit]').onclick=()=>course.showModel();
 function coords(ev){let r=canvas.getBoundingClientRect();return [(ev.clientX-r.left)*400/r.width,(ev.clientY-r.top)*228/r.height]}
 canvas.onpointerdown=ev=>{
  if(state.drag)return;
  let [x,y]=coords(ev),tray=y>166,j=Math.round((x-132)/42),count=state.values[0];
  if(id===8&&(tray?(j<0||j>=6-count||Math.abs(x-132-j*42)>20):(!count||x<247||y>146)))return;
  canvas.setPointerCapture(ev.pointerId);
  state.drag={x,y,x0:x,y0:y,initial:state.values.slice(),tray,j,pointer:ev.pointerId};refresh()
 };
 canvas.onpointermove=ev=>{
  let d=state.drag;if(!d||ev.pointerId!==d.pointer)return;
  let [x,y]=coords(ev);d.x=x;d.y=id===8?y:Math.max(40,Math.min(155,y));
  if(id===8||id===12){refresh();return}
  let c=controls[0];
  if(id===1){change(0,d.initial[0]+y-d.y0);change(1,d.initial[1]+(x-d.x0)*.65)}
  else change(0,d.initial[0]+(x-d.x0)*(c.max-c.min)/230)
 };
 canvas.onlostpointercapture=canvas.onpointercancel=()=>{state.drag=null;refresh()};
 canvas.onpointerup=ev=>{
  let d=state.drag;if(!d||ev.pointerId!==d.pointer)return;
  state.drag=null;
  let [x,y]=coords(ev);
  if(id===8&&d.tray&&x>240&&y<165)change(0,state.values[0]+1);
  else if(id===8&&!d.tray&&y>=165)change(0,state.values[0]-1);
  else refresh()
 };
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)refresh()});
 observer.observe(canvas);
 const cleanup=new MutationObserver(()=>{if(!canvas.isConnected){cleanup.disconnect();observer.disconnect();cancelAnimationFrame(frame)}});
 cleanup.observe(document.getElementById('course'),{childList:true,subtree:true});
 update();return state
}
return {mount,setups,draw}
})();


