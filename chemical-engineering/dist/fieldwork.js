// Rows match the six lessons in each unit. Fields: rule, setting, task, answer(s), worked result.
// Numeric answers use @ and the expected unit. Decision rows put the correct choice first.
const fieldwork=(()=>{
const rows=`
#1
Two things cannot fill the same space at once. Count the bubbles as clues that air is leaving.|Diving bell|A diver needs an air pocket inside a model bell. How should the bell enter the water?|Lower it straight down with the opening below~Tip it sideways so bubbles escape~Lower it with the opening on top|The bell traps air above the opening. Tilting gives the air a way out and lets water in.
Matter has mass and takes up space. A change in shadow size adds zero mass.|Puppet theater|The director wants a bigger shadow without making the puppet heavier. What should you change?|Move the puppet toward the lamp~Glue a weight to the puppet~Move the puppet closer to the screen|The light spreads out from the lamp. Moving the same puppet closer to it blocks a wider patch on the screen.
Compare one property at a time. If color matches, test texture.|Toy inspection|Two red handles look alike. The design calls for raised dots. Which test checks that feature?|Feel both surfaces~Compare their colors~Count the handles|Raised dots change the texture. Your fingertips can tell the samples apart even when the colors match.
Choose one rule. Count only objects that fit it.|Recycling station|A sorter sends round lids down one chute. You have two blue circles, one red circle and a blue square. How many go down that chute?|3@lids|Shape decides. Two blue circles plus one red circle make three round lids.
Mass of all pieces = mass before cutting if every piece is kept.|Paper mill|A mill cuts a 12 g sheet into four equal pieces. How many grams of paper are on the tray if you keep them all?|12@g|Each piece is 3 g. Four pieces × 3 g gives the original 12 g.
Change one thing and keep the rest the same. Compare how much water each sample holds.|Raincoat test|You want to compare two fabrics. Which test lets you blame a difference on the fabric?|Same size and time, different fabrics~Larger piece of the first fabric~Twice the soaking time for the second|Matching size and time leaves the fabric as the only planned difference.
#2
Length = end mark − start mark. Count gaps, not marks.|Kite workshop|A repair strip starts at 4 cm on a ruler and ends at 13 cm. How long is the strip?|9@cm|13 − 4 = 9 cm. The first four centimeters lie outside the strip.
On equal arms, a level beam means equal masses. Total mass = number of weights × mass of each.|Parcel counter|A parcel balances four 20 g weights and one 5 g weight. What mass should you print on the label?|85@g|Four weights give 4 × 20 = 80 g. Add the small weight for 85 g.
Area = rows × tiles per row × area of one tile.|Greenhouse floor|Each square tile covers 1 m². The greenhouse floor takes 5 rows of 6 tiles. What area will you cover?|30@m²|5 × 6 = 30 tiles. Each covers one square meter.
Volume = length × width × height. Each layer adds the same number of cubes.|Cargo hold|A model hold fits 4 crates across, 3 deep and 5 high. Each crate fills 1 m³. How much space do they fill together?|60@m³|4 × 3 = 12 m³ per layer. Five layers fill 60 m³.
Average per container = total amount ÷ number of containers.|Food bank|Divide 24 kg of rice equally among 6 families. How much does each family get?|4@kg|24 kg ÷ 6 = 4 kg per family. Six shares of 4 kg use all the rice.
Density = total mass ÷ outside volume. In fresh water, compare with 1 kg/L, the same as 1 g/cm³.|Submarine pilot|Your model submarine has a mass of 8 kg and an outside volume of 12 L. Take on enough water to hold depth in fresh water. How much ballast must you add?|4@kg|At 12 L, neutral buoyancy needs 12 × 1 = 12 kg. The hull already has 8 kg, so add 4 kg. The submerged craft now displaces its own mass of water.
#3
For a straight-sided vessel, water depth = volume ÷ base area. One mL fills one cm³.|Aquarium design|A hatchery pours 600 cm³ of water into a tray with a 150 cm² base. How deep is the water?|4@cm|600 cm³ ÷ 150 cm² = 4 cm. A wider base spreads the same water into a shallower layer.
Compare spacing and motion. A gas has enough space between particles to compress easily.|Bike pump|You push a piston into a sealed pump. Which filling can shrink to half its volume most easily?|Air~Liquid water~A solid metal plug|The air particles start far apart. Pushing them closer reduces the space between them.
Divide the final temperature by the starting temperature. Then take the square root of that ratio.|Thermal chamber|A test gas warms from 100 K to 400 K. By what factor does its root-mean-square speed change?|2@times|400 ÷ 100 = 4. The square root of 4 is 2, so the speed doubles.
Total water mass = mass of ice + mass of liquid in this sealed model.|Cold shipment|A sealed pack starts with 250 g of ice. Now 90 g has melted. How much ice remains?|160@g|250 − 90 = 160 g of ice. The 90 g of liquid is still in the pack.
Water lost = starting water − remaining water. More exposed surface can speed evaporation.|Laundry line|Two towels start with 100 g of water each. The spread towel has 25 g left and the folded towel has 70 g left. How much MORE water did the spread towel lose?|45@g|The spread towel lost 75 g. The folded one lost 30 g. The difference is 45 g.
Compare surface temperature with the dew point. Below it, water vapor can become liquid.|Camera crew|The air has a dew point of 14 °C. Which lens is most likely to fog in that air?|A lens at 9 °C~A lens at 18 °C~A lens at 24 °C|9 °C is five degrees below the dew point. Water from the air condenses on the cold lens.
#4
Count kinds of substances. One kind is pure. Two or more together make a mixture.|Bottling line|A clear drink contains water, dissolved sugar and carbon dioxide. How many substances are listed?|3@substances|Water, sugar and carbon dioxide give three kinds. A clear appearance can hide a mixture.
Mass of solution = mass of solvent + mass of dissolved solute.|Juice factory|A sealed mixer dissolves 12 kg of sugar in 88 kg of water. How much syrup reaches the filling line if none is lost?|100@kg|88 + 12 = 100 kg. The balance still counts the dissolved sugar.
Excess solid = amount added − amount that dissolves.|Crystal shop|At this temperature a batch can dissolve 35 g of salt. You add 48 g. How much solid remains after mixing reaches equilibrium?|13@g|48 − 35 = 13 g. The solution has reached its capacity at this temperature.
Choose an opening larger than the small particles and smaller than the large ones.|Gravel plant|A sieve must pass 2 mm beads and retain 8 mm beads. Which opening works?|5 mm~1 mm~10 mm|2 < 5 < 8. The smaller beads fit through and the larger ones stay on top.
Starting water = water collected + water remaining when no vapor is lost.|Island desalination|A still starts with 80 L of water plus dissolved salts. It recovers 55 L of pure water. How many liters of the original water remain, assuming no losses and the same measurement temperature?|25@L|80 − 55 = 25 L of water remain with the salt. The collected vapor left the salt behind.
Ask whether the substances changed identity. A new shape alone does not make a new substance.|Bridge inspection|Which observation gives evidence of a chemical change in an iron beam?|A layer of iron oxide has formed~The beam was cut shorter~A clamp left a dent|Iron and oxygen combined into an oxide. The other changes affect shape or length.
#5
Atomic number = number of protons. Shape and sample size do not change element identity.|Jewelry workshop|A jeweler reshapes pure gold wire into a ring. Each nucleus started with 79 protons. How many does each still have?|79@protons|Bending changes the arrangement of atoms. Each gold nucleus still has 79 protons.
Mass number = protons + neutrons. Electrons do not enter this count.|Helium supplier|A detector identifies a helium nucleus with two protons and one neutron. What mass number goes on the sample label?|3@mass number|2 + 1 = 3. This sample is helium-3.
Read the atomic number from the proton count. An ion keeps its element identity.|Air analyzer|The detector finds a particle with eight protons and ten electrons. Which element should the software report?|Oxygen, atomic number 8~Neon, atomic number 10~Carbon, atomic number 6|Eight protons identify oxygen. The two extra electrons change the charge.
Neutrons = mass number − atomic number.|Archaeology lab|A dating instrument tracks carbon-14. Carbon has six protons. How many neutrons does this isotope have?|8@neutrons|14 − 6 = 8. Carbon-12 has only six neutrons, so the isotopes have different masses.
Charge in elementary units = protons − electrons.|Battery research|A lithium particle has three protons and two electrons. What charge should the model assign?|+1~−1~0|3 − 2 = +1. The ion has one more positive charge than negative charge.
Weighted mean = sum of all atomic masses ÷ atom count.|Materials catalog|A model sample has two atoms of mass 10 u and three of mass 12 u. What average mass belongs in the catalog?|11.2@u|Two light atoms contribute 20 u and three heavy atoms contribute 36 u. Divide 56 u by 5.
#6
For the first ten neutral atoms, fill the first shell with up to two electrons before counting the second.|Semiconductor model|A chip designer models neutral boron with five electrons. How many are in the second shell?|3@electrons|Five total minus two in the first shell leaves three in the second.
Compare the last number in each shell pattern to find a shared outer-electron pattern.|Materials search|A researcher wants an element in the same family as sodium, with shells 2, 8, 1. Which candidate fits?|Lithium · 2, 1~Magnesium · 2, 8, 2~Neon · 2, 8|Sodium and lithium each have one outer electron. Their inner shells differ.
For a neutral salt, add all positive and negative charges to get zero.|Water analysis|One calcium ion carries +2. Each chloride carries −1. How many chlorides balance one calcium ion?|2@chlorides|+2 + 2 × (−1) = 0. The formula is CaCl₂.
Bonding electrons = 2 × shared pairs. Each bond line represents a pair.|Gas sensor model|A nitrogen molecule has a triple bond. How many electrons are shared in that bond?|6@electrons|Three pairs × two electrons = six shared electrons.
Lone pairs = (total valence electrons − bonding electrons) ÷ 2.|Molecule kit|Your water model has eight valence electrons. Two O–H bonds use four. How many lone pairs should you place on oxygen?|2@pairs|Four remaining electrons make two pairs. These also occupy space around oxygen.
Add bond pulls as arrows. Equal arrows pointing in opposite directions cancel.|Microwave materials|Which molecule has a permanent net dipole that can respond to an alternating electric field?|Bent H₂O~Linear CO₂~Symmetric N₂|Water’s two bond pulls point partly in the same direction. CO₂ cancels and N₂ has no polar bond.
#7
A capital starts an element symbol. A lowercase letter continues it. A subscript counts copies.|Emissions monitor|A sensor detects CO. Which inventory entry describes one molecule?|One carbon and one oxygen~One cobalt atom~One carbon and two oxygens|Both letters are uppercase. Co means cobalt, while CO₂ has two oxygen atoms.
Multiply every atom inside parentheses by the outside subscript, then multiply by the number of copies.|Mineral analysis|A model shows three units of Ca(OH)₂. How many oxygen atoms do you need?|6@oxygen atoms|Each unit has two OH groups. Three units × two oxygen atoms = six.
A negative exponent divides by ten for every step. A positive exponent multiplies.|Precision scale|The instrument records 3.2 × 10⁻³ g of dust. Enter its mass in ordinary decimal notation.|0.0032@g|Move the decimal three places left. 3.2 ÷ 1,000 = 0.0032 g.
Multiply by a conversion fraction whose bottom unit cancels the starting unit.|Cable order|A machine needs 2.75 m of cable. The ordering system accepts centimeters. What length should you order?|275@cm|2.75 m × 100 cm per meter = 275 cm.
Cube the length conversion because volume has three dimensions.|Storage tank|A tank holds 2 m³. Each meter is 100 cm. What is its capacity in cubic centimeters?|2000000@cm³|2 × 100 × 100 × 100 = 2,000,000 cm³.
For multiplication or division, round the final result to the fewest significant figures in the measurements.|Quality report|A 9.00 g sample fills 4.0 mL. Using round-half-up, which density belongs in the report?|2.3 g/mL~2.25 g/mL~2 g/mL|9.00 ÷ 4.0 = 2.25. The volume has two significant figures, so the report gives 2.3 g/mL.
#8
In a closed system, total mass before = total mass after. Count gases too.|Carbon capture|A sealed model converts 24 g of carbon and 64 g of oxygen completely to CO₂. What mass of CO₂ must be captured?|88@g|24 + 64 = 88 g. The gas contains every starting atom.
Balance atoms by changing whole-molecule counts. Keep the subscripts fixed.|Fuel cell|Your model combines 6 H₂ molecules with oxygen to form 6 H₂O. How many O₂ molecules must enter?|3@O₂ molecules|Six waters need six oxygen atoms. Each O₂ supplies two, so you need three.
Moles of a given atom = moles of compound × that atom’s subscript.|Fertilizer accounting|A shipment contains 4 mol of NH₃. How many moles of hydrogen atoms does that represent?|12@mol H atoms|Every NH₃ contains three H atoms, so 4 × 3 = 12 mol of H atoms.
Amount in moles = sample mass ÷ molar mass.|Beverage carbonation|A line uses 132 g of CO₂. Use 44 g/mol. How many moles went into the drinks?|3@mol|132 g ÷ 44 g/mol = 3 mol. Grams cancel.
Multiply by the ratio of product coefficient to reactant coefficient.|Spacecraft water supply|A fuel cell follows 2H₂ + O₂ → 2H₂O. With excess hydrogen, how many moles of water can 4 mol of oxygen yield?|8@mol|4 mol O₂ × 2 mol H₂O per mol O₂ = 8 mol H₂O.
Divide each available amount by its equation coefficient. The smaller result sets the number of reaction batches.|Fuel cell endurance|The cell has 6 mol H₂ and 5 mol O₂. Each batch uses 2 mol H₂ and 1 mol O₂ to make 2 mol water. What is the maximum water output?|6@mol|6 ÷ 2 = 3 batches from hydrogen. Oxygen allows five. Three batches make 6 mol of water.

#9
For fixed temperature and amount of ideal gas, P₁V₁ = P₂V₂. Divide the original product by the new volume.|Underwater camera|A flexible air pocket occupies 6 L at 1 atm. At 3 atm absolute pressure and the same temperature, what volume does it occupy?|2@L|1 × 6 ÷ 3 = 2 L. Triple the pressure leaves one third of the volume.
At fixed volume and amount, pressure ratio = kelvin temperature ratio.|Environmental chamber|A rigid vessel reads 2 atm absolute at 250 K. What pressure does the ideal gas model predict at 375 K?|3@atm|375 ÷ 250 = 1.5. Multiply the original 2 atm by 1.5.
Rearrange PV = nRT into V = nRT ÷ P. Use R = 0.08206 L·atm/(mol·K).|Weather balloon|A balloon holds 2 mol of ideal gas at 300 K and 1 atm. Predict its volume to the nearest tenth of a liter.|49.2@L|2 × 0.08206 × 300 ÷ 1 = 49.236 L. Round to 49.2 L.
Distinguish the links inside a molecule from attractions between neighbors.|Steam turbine|In a power plant, water turns to steam. What happens to most water molecules?|They separate from neighbors and stay H₂O~They split into H₂ and O₂~They become single oxygen atoms|Vaporization overcomes attractions between molecules. The two O–H bonds in each molecule usually remain intact.
Molarity = moles of solute ÷ total liters of solution. Convert mL to L by dividing by 1,000.|Dye mixer|A color lab has 0.75 mol of dye in 250 mL of final solution. What is its concentration?|3@mol/L|250 mL = 0.250 L. Divide 0.75 mol by 0.250 L to get 3 mol/L.
Dilution keeps solute amount constant. Final volume = initial concentration × initial volume ÷ final concentration.|Greenhouse nutrients|A grower starts with 200 mL of 2 M stock. What FINAL volume gives 0.5 M after dilution?|800@mL|2 × 200 ÷ 0.5 = 800 mL total. The amount of solute stayed the same.
#10
Heat gained by one part equals heat lost by the other in an isolated pair. Their signed changes add to zero.|Heat recovery|A closed heat exchanger transfers 450 J from hot fluid to cold water with no other losses. What is the hot fluid’s energy change from this transfer?|−450 J~+450 J~0 J|The hot fluid loses 450 J. The water gains 450 J and the sum is zero.
Heat = mass × specific heat × temperature change. For water use 4.18 J per gram per °C.|Solar water heater|A prototype warms 50 g of water from 20 to 24 °C. How much heat reaches the water?|836@J|The rise is 4 °C. Multiply 50 × 4.18 × 4 = 836 J.
Estimate ΔH by subtracting energy released in forming bonds from energy needed to break bonds.|Reactor cooling|Breaking bonds costs 900 kJ and forming bonds releases 1,100 kJ in a model batch. What thermal effect should the engineer plan for at constant pressure?|200 kJ released~200 kJ absorbed~2,000 kJ released|900 − 1,100 = −200 kJ. The negative sign means energy leaves as heat under these conditions.
Average formation rate = change in product concentration ÷ elapsed time.|Production line|Product concentration rises from 0.20 to 0.80 M over 20 seconds. Find its average formation rate.|0.03@M/s|Subtract the initial concentration first. (0.80 − 0.20) ÷ 20 = 0.030 M/s.
Forward activation energy = peak energy − reactant energy on the same diagram.|Catalyst screening|A new pathway starts at 35 kJ/mol and peaks at 90 kJ/mol. Find the forward barrier.|55@kJ/mol|90 − 35 = 55 kJ/mol. The product energy is not needed for the forward barrier.
For rate = k[A]² at fixed k, multiply the rate by the square of the concentration factor.|Process planning|A reactor follows a second-order law in A. A feed change triples [A] with k fixed. By what factor does the rate change?|9@times|The rate factor is 3² = 9. This prediction assumes the same rate law continues to apply.
#11
Net change per second = forward events − reverse events for a one-to-one exchange.|Reversible dye|A color-changing film converts 12 pale molecules to dark each second and 12 dark to pale. How many additional dark molecules accumulate each second?|0@molecules/s|12 − 12 = 0. Both directions continue even though the color stays steady.
In the dilute A ⇌ 2B model, K ≈ [B]² ÷ [A] using equilibrium molarities.|Equilibrium monitor|At equilibrium the analyzer reads 0.50 M B and 0.25 M A. What numerical K should it report?|1@K value|Square 0.50 first to get 0.25. Divide by 0.25 to get 1.
For A ⇌ B, Q = [B] ÷ [A]. If Q exceeds K, the reverse reaction is favored.|Batch restart|A restarted vessel has 0.60 M B and 0.10 M A. K = 3. Which way will it shift initially?|Toward A~Toward B~No net change|Q = 0.60 ÷ 0.10 = 6. This exceeds 3, so B is consumed to make A.
Track one H⁺. The donor loses one hydrogen and one positive charge. The acceptor gains both.|Water chemistry|A water sample contains HCO₃⁻. What does it become when it accepts one proton?|H₂CO₃~CO₃²⁻~HCO₃⁺|One extra H gives two hydrogens. The −1 charge plus +1 gives a neutral molecule.
For dilute solutions, each one-unit drop in pH multiplies hydronium concentration by ten.|Stream monitoring|A stream shifts from pH 7 to pH 5. How many times as high is the hydronium concentration now?|100@times|Two steps downward give 10 × 10 = 100 times the original concentration.
Buffer pH ≈ pKₐ + log₁₀(base ÷ acid). A tenfold ratio adds one pH unit.|Calibration buffer|A dilute model buffer has pKₐ 6.2 and ten times as much conjugate base as acid. Predict its pH.|7.2@pH|log₁₀(10) = 1. Add 1 to 6.2 to obtain 7.2.
#12
With two independent side choices for each of N distinct particles, there are 2ᴺ assignments.|Diffusion simulator|Three tagged molecules can each be in the left or right chamber. How many assignments must the simulator track?|8@assignments|Each new tag doubles the options. 2 × 2 × 2 = 8 assignments.
ΔG = ΔH − TΔS. Use kelvin and convert joules to kilojoules before subtracting.|Material stability|A transition has ΔH = 12 kJ/mol and ΔS = 40 J/(mol·K). At 400 K, which direction is favored?|Forward, ΔG = −4 kJ/mol~Reverse, ΔG = +4 kJ/mol~Neither, ΔG = 0|40 J = 0.040 kJ. Then 12 − 400 × 0.040 = −4 kJ/mol. This predicts direction, not speed.
ΔG° = −RT ln K. A K above one gives a positive logarithm and a negative standard free energy change.|Product screening|A team compares reactions at the same temperature. Which has the most negative ΔG°?|K = 100~K = 1~K = 0.01|The largest K has the largest ln K. Multiplication by negative RT gives the most negative ΔG°.
Electrons lost must equal electrons gained. Each Cu²⁺ needs two electrons to become Cu.|Electroplating|A model surface collects five copper atoms from five Cu²⁺ ions. How many electrons are transferred?|10@electrons|5 × 2 = 10 electrons. Each incoming ion gains two.
Standard cell voltage = cathode reduction potential − anode reduction potential.|Battery tester|A test cell uses a cathode at +0.80 V and an anode at −0.76 V. Predict its standard voltage.|1.56@V|0.80 − (−0.76) = 1.56 V. Subtracting a negative adds its magnitude.
Final mass = initial mass + (inflow − outflow) × time when rates are steady.|Mixing tank|A tank starts with 20 kg. It receives 9 kg/min and discharges 6 kg/min for 5 minutes. How much is inside at the end?|35@kg|Net flow is 3 kg/min. Five minutes add 15 kg to the original 20 kg.
#13
For ordinary neutral carbon, add bond orders to four. A double counts twice and a triple three times.|Molecular design|A model carbon has a triple bond to its neighbor and no other bonds yet. How many single bonds to H complete it?|1@bond|A triple bond uses three of four bond units. One single bond completes the carbon.
In an open unbranched zigzag, carbon count = line segments + 1 when no other atoms are marked.|Fuel catalog|A fuel drawing has five connected single-line segments with no branches or labels. How many carbons should the catalog list?|6@carbons|Count both ends and the four corners. Six carbons make this straight-chain alkane hexane.
An open alkane has 2n + 2 hydrogens. One ring removes two. Branching alone preserves the formula.|Fuel sample matching|A sample has formula C₄H₁₀ but its four carbons do not form a straight chain. Which model fits?|2-methylpropane~Cyclobutane~But-1-ene|The branched alkane keeps ten H. One ring or one double bond would leave eight.
Find the longest continuous chain first. For one branch, number from the nearer end.|Chemical inventory|The longest chain has five carbons. A methyl branch is at carbon 4 from the left and 2 from the right. Choose the label.|2-methylpentane~4-methylpentane~2-methylbutane|Five gives pentane. The lower branch position is 2, so start at the right.
Look for O–H to identify an alcohol. An oxygen between two carbons in R–O–R is an ether.|Solvent selection|A coating needs a solvent molecule that can donate an O–H hydrogen bond. Which structure qualifies?|CH₃CH₂OH~CH₃OCH₃~CH₃CH₃|Ethanol has an H bonded directly to O. The ether oxygen can accept a hydrogen bond but has no H to donate.
Give the main alcohol group the lowest possible position number. Count the carbon carrying OH.|Bottle labeling|A four-carbon straight chain is drawn CH₃–CH₂–CH(OH)–CH₃. Which name belongs on the inventory card?|Butan-2-ol~Butan-3-ol~But-2-ene|Start at the right to reach OH at carbon 2. The ending ol indicates an alcohol.
#14
Count bonding directions around carbon. A multiple bond still occupies one direction. Four, three and two directions give roughly 109.5°, 120° and 180°.|3D model shop|A kit needs a connector for each carbon in ethyne, H–C≡C–H. What angle should separate its two directions?|180@degrees|Each carbon connects to one H and one C. Two directions give a straight line.
The first bond between two carbons is σ. Each extra bond is π.|Polymer feedstock|A model of ethene has one C=C double bond. How many π bonds in that link are available to change during addition polymerization?|1@π bond|The double bond has one σ and one π component. The π component changes as new links join monomers.
Viewed along ethane’s C–C bond, identical eclipsed arrangements repeat every 120°. Half a turn between them is staggered.|Molecular animation|An animator starts with the H atoms lined up. What is the smallest positive rotation that reaches a staggered pose?|60@degrees|Half of 120° is 60°. The rear hydrogens now sit between the front ones.
A tetrahedral carbon with four different groups is a stereocenter. Check for duplicate groups first.|Fragrance screening|Which alcohol has a carbon attached to four different groups and can occur as a pair of mirror-image forms?|Butan-2-ol~Propan-2-ol~Ethanol|Butan-2-ol has H, OH, methyl and ethyl at carbon 2. Propan-2-ol repeats methyl.
Trace priorities 1 → 2 → 3. With 4 away, clockwise is R. Reverse the answer if 4 points toward you.|Stereochemistry audit|A supplier drawing shows a clockwise 1 → 2 → 3 path, but priority 4 points toward you. Which assignment should you record?|S~R~No stereocenter because 4 faces you|Clockwise would be R with priority 4 away. Reversing for the front-facing group gives S.
Find the higher-priority group on each end of the double bond. Together is Z and opposite is E.|Food chemistry|A fatty acid has one H and one carbon chain at each end of a C=C. The two chains lie on opposite sides. Which label fits?|E~Z~No E or Z assignment|Carbon outranks H at both ends. The higher-priority groups are opposite, so this double bond is E.
#15
Formal charge = valence electrons − nonbonding electrons − sum of bond orders.|Structure editor|A drawn nitrogen has five valence electrons, four single bonds and no lone electrons. What charge should the editor show?|+1~0~−1|5 − 0 − 4 = +1. The editor must show a positive charge on this nitrogen.
Resonance drawings keep the same atom positions and total charge. Only electron placement changes.|Bond length analysis|An instrument finds equal C–O lengths in an isolated acetate ion. Which model best explains the data?|The two links share delocalized electrons~One permanent single and one permanent double bond~The oxygen atoms exchange places|The two resonance contributors describe one electronic structure. Both C–O bonds have the same average bond order.
A donor supplies a pair of electrons. An acceptor has a place for that pair.|Reaction mapping|In a model of OH⁻ approaching CH₃Br, which atom supplies the pair for the new C–O bond?|Oxygen in OH⁻~Carbon in CH₃Br~Hydrogen in CH₃Br|Oxygen has available lone pairs. The partially positive carbon accepts one pair.
A full curved arrow begins at an electron pair and points to its destination.|Mechanism review|A base B takes H from H–A. The first arrow goes from B’s lone pair to H. Where must the H–A bond pair go?|Onto A~Onto the new B–H bond as a second pair~Onto H as a lone pair|H can keep only one ordinary bond here. The original pair moves to A as the new bond forms.
A drop of one pKₐ unit means a tenfold larger Kₐ in the same solvent.|Acid comparison|A formulation team compares two acids with pKₐ values 4 and 6. How many times larger is Kₐ for the acid with pKₐ 4?|100@times|The difference is two units. 10² = 100, so the lower-pKₐ acid has a hundredfold larger Kₐ.
For SN2, rate = k × donor concentration × substrate concentration. Multiply both change factors.|Reaction timing|The donor concentration doubles and the substrate concentration triples at fixed k. By what factor does the initial SN2 rate change?|6@times|2 × 3 = 6. Both species participate in the rate-determining event.
#16
In a simple SN1 model, rate = k × substrate concentration. Donor concentration does not appear.|Kinetics lab|The substrate doubles and the donor triples while k stays fixed. By what factor does the ideal SN1 rate change?|2@times|Only the substrate factor enters the rate law. The predicted rate doubles.
Elimination removes groups from neighboring carbons and increases the bond order between them.|Product identification|A two-carbon bromoalkane loses H and Br from neighboring carbons in an elimination. Which carbon product should the analyzer look for?|CH₂=CH₂~CH₃CH₂OH~CH₃CH₃|The neighboring carbons form a double bond. The two-carbon alkene is ethene.
Check for a neighboring H before proposing elimination. Check crowding before proposing SN2.|Pathway filter|Software proposes E2 and SN2 for CH₃Br with a suitable nucleophile. Which proposal must be rejected because there is no neighboring carbon?|E2~SN2~Both for that reason|E2 needs a hydrogen on an adjacent carbon. Methyl bromide has only one carbon and can undergo SN2.
In ordinary ionic HBr addition, compare the possible positive carbon intermediates. The more substituted one is usually favored here.|Product forecast|A simulator adds HBr to propene under ordinary ionic conditions without peroxides. Which major product should it flag?|2-bromopropane~1-bromopropane~Propane|H addition at the end gives the more stable secondary carbocation. Bromide then bonds to the middle carbon.
For a planar, fully conjugated ring, test whether the π electron count equals 4n + 2 for a nonnegative integer n.|Aromaticity screening|A candidate ring meets the geometry and overlap conditions and has ten π electrons. What n makes the aromatic count fit?|2@n value|Subtract 2 from 10 and divide by 4. The integer 2 satisfies the rule.
In aromatic substitution, the ring temporarily loses continuous overlap. Removing H⁺ lets a pair restore the π system.|Aromatic product review|A model ring carbon temporarily carries both H and a new group E. Which step restores aromaticity while keeping E?|A base removes H⁺ and the bond pair rejoins the ring~Keep H and E on that saturated carbon~Remove E and keep the original product unchanged|The C–H pair restores a π bond. The ring regains its six-electron aromatic system with E attached.
#17
Inspect the groups directly bonded to the carbonyl carbon. H indicates an aldehyde here and two carbon neighbors indicate a ketone.|Flavor analysis|A flavor extract contains CH₃CH₂CHO. Which family should the analyst record?|Aldehyde~Ketone~Amide|The terminal CHO group has H bonded directly to the carbonyl carbon.
Carbonyl addition changes C=O into C–O as a new bond forms. Three directions at carbon become four.|Molecular geometry check|After a donor adds to an aldehyde carbonyl carbon, how many bonding directions should the intermediate have at that carbon?|4@directions|The oxygen stays attached and the donor adds a new direction. The center becomes tetrahedral.
In ester hydrolysis, trace the group attached through the single-bond oxygen into the alcohol product.|Aroma analysis|A lab models hydrolysis of ethyl acetate, CH₃COOCH₂CH₃. Which alcohol fragment should appear after proton transfer?|Ethanol, CH₃CH₂OH~Methanol, CH₃OH~Propanol, CH₃CH₂CH₂OH|The original O–CH₂CH₃ group gains H. Its two-carbon chain gives ethanol.
For a primary alcohol, the first oxidation to an aldehyde removes one C–H link from the alcohol carbon and creates C=O.|Fermentation monitor|A sensor follows the first oxidation of ethanol before further oxidation to acid. Which intermediate is it tracking?|Ethanal, CH₃CHO~Ethane, CH₃CH₃~Ethanoic acid, CH₃COOH|The alcohol carbon gains a second bond to oxygen and retains one H. That gives ethanal.
A single open chain of N amino acids has N − 1 peptide links.|Protein model|A designer connects 12 amino acids in a single open chain. How many peptide links are needed?|11@links|The first amino acid starts the chain. Each of the next eleven adds one link.
Total atoms in repeat units = number of repeats × atoms of that kind per repeat.|Packaging film|A polyethylene model contains 75 repeats of –CH₂–CH₂–. How many carbon atoms are in the repeat units, ignoring end groups?|150@carbon atoms|Each repeat contributes two carbons. 75 × 2 = 150.
#18
For ordinary neutral C, H and O formulas, degrees of unsaturation = (2C + 2 − H) ÷ 2. Oxygen does not change this count.|Unknown sample|A fragrance has formula C₅H₈O. How many total rings plus π bonds must its structure contain?|2@degrees|An open saturated five-carbon molecule would have 12 H. The deficit of four H gives 4 ÷ 2 = 2.
Compare both position and shape of infrared bands. Use multiple clues before assigning a structure.|Infrared station|An unknown has a strong band near 1700 cm⁻¹ and no broad alcohol band. Which group should you investigate first?|C=O~Alcohol O–H~Only C–C single bonds|A strong band near 1700 cm⁻¹ supports a carbonyl. More evidence is needed to identify the whole molecule.
Equivalent protons share a chemical environment. Count groups related by symmetry.|NMR screening|A symmetric sample is CH₃–O–CH₃. How many distinct proton environments should a simple spectrum show?|1@environment|The two methyl groups are equivalent. All six hydrogens contribute to one environment.
For simple first-order splitting by n equivalent neighbors, lines = n + 1.|Signal assignment|A CH₂ group couples only to three equivalent neighboring H atoms. How many lines should its signal show?|4@lines|3 + 1 = 4 lines, called a quartet. Line count and the number of H in the signal are different measurements.
Nominal molecular mass = sum of atom counts × common isotope mass numbers. Divide by charge magnitude for m/z.|Mass spectrometer|A singly charged intact ion has formula C₃H₆O. Use C = 12, H = 1 and O = 16. What nominal m/z should you seek?|58@m/z|3 × 12 + 6 × 1 + 16 = 58. A single charge leaves the same numerical m/z.
Test every candidate against every independent clue. Equal mass alone cannot separate isomers.|Mystery solvent|Two candidates share C₂H₆O. A dry sample has no O–H band and one proton environment containing six H. Which report fits both clues?|Dimethyl ether~Ethanol~The evidence fits both equally|Dimethyl ether has two equivalent methyl groups and no O–H bond. Ethanol would have several proton environments and an O–H band.
`.trim().split('\n').filter(line=>line&&!line.startsWith('#')).map(line=>{
 const [rule,setting,task,answer,why]=line.split('|');
 const [value,unit]=answer.split('@');
 return {rule,setting,task,why,unit,target:unit?Number(value):null,choices:unit?[]:answer.split('~')}
});

const get=at=>rows[Math.floor(at/7)*6+at%7];
function submarine(){
 return `<div class="dive">
 <svg viewBox="0 0 400 232" role="img" aria-label="Test tank with a model submarine">
 <defs><linearGradient id="ocean" x2="0" y2="1"><stop stop-color="#147698"/><stop offset="1" stop-color="#06203c"/></linearGradient>
 <linearGradient id="hull" x2="0" y2="1"><stop stop-color="#fff5bb"/><stop offset=".48" stop-color="#ffbd49"/><stop offset="1" stop-color="#b66117"/></linearGradient></defs>
 <rect width="400" height="232" rx="14" fill="url(#ocean)"/>
 <path d="M0 18 Q100 10 200 18 T400 18" stroke="#78edf6" fill="none" stroke-width="2"/>
 <path d="M0 116 H400" stroke="#8cfbe0" stroke-dasharray="6 7"/>
 <text x="15" y="106" fill="#a8fff0" font-size="13">TARGET</text>
 <path d="M0 209 L48 205 100 217 220 210 300 218 365 205 400 210 V232 H0Z" fill="#193d50"/>
 <g id="craft"><path d="M144 110 L115 96 V136 L144 122Z" fill="#ffa439"/>
 <path d="M185 99 V83 H223 V99" fill="#ee9734"/><path d="M202 84 V73 H213" stroke="#d9edf6" stroke-width="6" fill="none"/>
 <rect x="132" y="95" width="152" height="42" rx="21" fill="url(#hull)"/>
 ${[179,208,237].map(x=>'<circle cx="'+x+'" cy="114" r="9" stroke="#16334a" stroke-width="4" fill="#89e4fa"/>').join('')}
 <rect x="165" y="130" width="80" height="8" rx="4" fill="#132c47"/><rect id="load" x="165" y="130" width="0" height="8" rx="4" fill="#56deff"/></g></svg>
 <label for="ballast">Water ballast <b id="kg"></b></label>
 <div class="pump"><button type="button" aria-label="Pump out one kilogram">−</button><input id="ballast" type="range" min="0" max="8" value="0" step="1"><button type="button" aria-label="Take in one kilogram">+</button></div>
 <div id="depth" role="status"></div><small>Each test starts submerged at the line. The sealed hull keeps the same volume. Motion is illustrative.</small></div>`
}
function dive(ballast){
 const range=$('ballast');
 function run(){
  const v=+range.value;
  ballast.value=v;
  $('kg').textContent=v+' kg';
  $('craft').style.transform='translateY('+Math.sign(v-4)*67+'px)';
  $('load').setAttribute('width',v*10);
  $('depth').textContent=(8+v)+' kg ÷ 12 L ≈ '+((8+v)/12).toFixed(2)+' kg/L · '+(v<4?'Rises':v>4?'Sinks':'Holds depth');
  range.previousElementSibling.disabled=v===0;
  range.nextElementSibling.disabled=v===8;
 }
 range.value=ballast.value;
 range.oninput=run;
 range.previousElementSibling.onclick=()=>{range.stepDown();run()};
 range.nextElementSibling.onclick=()=>{range.stepUp();run()};
 run()
}
// Each instrument tests the learner's estimate against the physical setup.
function preview(at,v){
 const id=Math.floor(at/7)*6+at%7+1;
 const clamp=x=>Math.max(0,Math.min(1,x));
 const num=x=>Number(x.toPrecision(5));
 const panel=(graphic,caption)=>'<div class="testRig"><svg viewBox="0 0 360 145" aria-hidden="true">'+graphic+'</svg><div>'+esc(caption)+'</div></div>';
 const label=(x,y,text)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="14" fill="#e4f6ff">'+text+'</text>';
 const bar=(x,y,w,h,color)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+color+'"/>';
 const aqua='#58dfff',gold='#ffc266';
 if(id===8){
   const delta=v==null?0:Math.max(-28,Math.min(28,(v-85)*1.2));
   return panel('<path d="M158 128L180 84L202 128Z" fill="#668bad"/><path d="M70 '+(84-delta)+' L290 '+(84+delta)+'" stroke="#c3e2f9" stroke-width="7"/>'+
   bar(13,72-delta,114,9,aqua)+bar(234,72+delta,114,9,aqua)+
   bar(35,32-delta,70,40,'#99602d')+bar(62,32-delta,14,40,gold)+
   [0,1,2,3].map(i=>bar(238+i*27,48+delta,25,24,gold)+'<text x="'+(250+i*27)+'" y="'+(65+delta)+'" fill="#08253d" text-anchor="middle" font-size="13">20</text>').join('')+
   bar(279,32+delta,20,15,gold)+'<text x="289" y="'+(44+delta)+'" text-anchor="middle" font-size="12">5</text>'+
   label(70,136,v==null?'Parcel':v+' g')+label(290,136,'Weights (g)'),
   v==null?'The parcel balances the five weights.':v===85?'Your label matches the balance.':v<85?'Your label describes a lighter parcel.':'Your label describes a heavier parcel.')
 }
 if(id===9||id===10){
   let layers=5,per=id===9?6:12;
   let tiles='';
   for(let j=0;j<layers;j++)for(let i=0;i<per;i++)
    tiles+=bar(18+i*324/per,10+j*22,324/per-3,19,(j*per+i)<(v||0)?aqua:'#27506a');
   return panel(tiles+label(180,139,id===9?'6 tiles per row':'12 crates per layer'),v==null?'Enter a whole number to fill the grid.':!Number.isInteger(v)?'Use whole units.':v===per*layers?'Everything fits.':v<per*layers?'Some spaces are empty.':'The last units do not fit.')
 }
 if([13,54,72].includes(id)){
   const [max,goal,unit]=({13:[6,4,'cm'],54:[1000,800,'mL'],72:[50,35,'kg']})[id];
   let y=127-108*goal/max,h=108*clamp((v||0)/max);
   return panel(bar(101,127-h,158,h,'#178ed0')+'<path d="M100 13V128H260V13" fill="none" stroke="#aadde9" stroke-width="3"/><path d="M80 '+y+'H280" stroke="'+gold+'" stroke-dasharray="6 4" stroke-width="2"/>'+label(47,y+4,'Target')+label(180,141,unit),
     v==null?'Test your estimate against the gold target.':v>max?'Your estimate is beyond this scale.':id===13?'That depth would hold '+num(v*150)+' cm³.':id===54?v>0?'Resulting concentration ≈ '+num(400/v)+' M.':'A solution needs some volume.':id===72?'That would mean a net change of '+num(v-20)+' kg.':'Test reading · '+v+' g')
 }
 if(id===49||id===51){
   const width=290*clamp((v??(id===49?6:60))/(id===49?6:60));
   return panel(bar(30,16,300,95,'#103653')+bar(30+width,12,9,103,gold)+Array.from({length:22},(_,j)=>'<circle cx="'+(30+width*((j*31%67+2)/71))+'" cy="'+(24+j*23%79)+'" r="3" fill="'+aqua+'"/>').join('')+label(180,135,v==null?'Gas chamber':v+' L'),
     v>0?'At that volume the gas pressure would be about '+num((id===49?6:49.236)/v)+' atm.':'Enter a positive volume to test the gas pressure.')
 }
 return ''
}
function inputs(at,order,wrong){
 const f=get(at);
 if(!f.unit)return '<div class="quiz">'+order.map(j=>'<button class="say '+(j===wrong?'mistake':'')+'" onclick="course.answer('+j+')">'+esc(f.choices[j])+'</button>').join('')+'</div>';
 return '<form id="applyForm">'+(at===12?submarine():`<div id="testView">${preview(at,null)}</div><label for="estimate">Your answer in ${esc(f.unit)}</label>
 <div class="quantity"><input id="estimate" inputmode="decimal" type="text" autocomplete="off" required maxlength="30" placeholder="Enter a number"><b>${esc(f.unit)}</b></div>`)+
 '<p id="invalid" role="alert"></p><button type="submit" class="cta">'+(at===12?'Check depth':'Check my answer')+'</button></form>'
}
function attach(at,ballast,answer){
 const f=get(at);
 if(!f.unit)return;
 if(at===12)dive(ballast);
 else if($('testView')?.innerHTML){
   $('estimate').oninput=()=>{
     const v=$('estimate').value.trim();
     $('testView').innerHTML=preview(at,/^([0-9]+[.]?[0-9]*|[.][0-9]+)$/.test(v)?Number(v):null)
   }
 }
 $('applyForm').onsubmit=ev=>{
  ev.preventDefault();
  let raw=at===12?String(ballast.value):$('estimate').value.trim();
  if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(raw))raw=raw.replaceAll(',','');
  if(!/^(?:\d+\.?\d*|\.\d+)$/.test(raw)){
   $('invalid').textContent='Enter a number such as 4 or 0.25. The unit is already included.';return
  }
  let v=Number(raw);
  answer(v===f.target?0:v<f.target?1:2,v)
 }
}
// Keep mission calculations beside their inputs. The second line is the substitution, not the result.
const formulas=new Map(`
Recycling station|Round lids = blue circles + red circles|2 + 1
Paper mill|Mass after cutting = starting mass|4 × (12 g ÷ 4)
Kite workshop|Length = end − start|13 cm − 4 cm
Parcel counter|Mass = (count × large weight) + small weight|(4 × 20 g) + 5 g
Greenhouse floor|Area = rows × tiles per row × tile area|5 × 6 × 1 m²
Cargo hold|Volume = across × deep × high × crate volume|4 × 3 × 5 × 1 m³
Food bank|Share = total mass ÷ families|24 kg ÷ 6
Submarine pilot|Ballast mass = (water density × hull volume) − starting mass|(1 kg/L × 12 L) − 8 kg
Aquarium design|Depth = volume ÷ base area|600 cm³ ÷ 150 cm²
Thermal chamber|Speed factor = √(T₂ ÷ T₁)|√(400 K ÷ 100 K)
Cold shipment|Ice left = starting ice − melted ice|250 g − 90 g
Laundry line|Extra loss = spread towel loss − folded towel loss|(100 − 25) g − (100 − 70) g
Bottling line|Count each different substance once|1 water + 1 sugar + 1 carbon dioxide
Juice factory|Total mass = sugar mass + water mass|12 kg + 88 kg
Crystal shop|Solid left = added mass − dissolved mass|48 g − 35 g
Island desalination|Water left = starting water − recovered water|80 L − 55 L
Jewelry workshop|Final protons = starting protons + change|79 + 0
Helium supplier|Mass number = protons + neutrons|2 + 1
Air analyzer|Atomic number = number of protons|Use the proton count, even for a charged atom.
Archaeology lab|Neutrons = mass number − protons|14 − 6
Battery research|Charge = protons − electrons|3 − 2
Materials catalog|Mean mass = total mass ÷ number of atoms|(2 × 10 u + 3 × 12 u) ÷ (2 + 3)
Semiconductor model|Outer electrons = total − inner electrons|5 − 2
Water analysis|Chlorides needed = positive charge ÷ size of each negative charge|2 ÷ 1
Gas sensor model|Shared electrons = bond order × 2|3 × 2
Molecule kit|Lone pairs = (valence electrons − bonding electrons) ÷ 2|(8 − 4) ÷ 2
Mineral analysis|O atoms = copies × O atoms per copy|3 × 2
Precision scale|a × 10⁻ⁿ = a ÷ 10ⁿ|3.2 ÷ 1,000
Cable order|Centimeters = meters × 100|2.75 m × 100 cm/m
Storage tank|Cubic centimeters = cubic meters × 100³|2 × 100 × 100 × 100
Quality report|Density = mass ÷ volume|9.00 g ÷ 4.0 mL, then round to two significant figures.
Carbon capture|Product mass = total mass of reactants consumed|24 g + 64 g
Fuel cell|O₂ molecules = water molecules ÷ 2|6 ÷ 2
Fertilizer accounting|Moles of H = moles of NH₃ × H atoms per molecule|4 mol × 3
Beverage carbonation|Moles = mass ÷ molar mass|132 g ÷ (44 g/mol)
Spacecraft water supply|Water yield = oxygen amount × coefficient ratio|4 mol × (2 ÷ 1)
Fuel cell endurance|Water yield = 2 × smaller batch count|Compare 6 ÷ 2 with 5 ÷ 1. Double the smaller result.
Underwater camera|V₂ = P₁V₁ ÷ P₂|(1 atm × 6 L) ÷ 3 atm
Environmental chamber|P₂ = P₁ × (T₂ ÷ T₁)|2 atm × (375 K ÷ 250 K)
Weather balloon|V = nRT ÷ P|(2 × 0.08206 × 300) ÷ 1. Round to tenths.
Dye mixer|Molarity = moles ÷ liters|0.75 mol ÷ (250 ÷ 1,000) L
Greenhouse nutrients|Final volume = initial concentration × initial volume ÷ final concentration|(2 M × 200 mL) ÷ 0.5 M
Heat recovery|Heat lost by hot fluid = −heat gained by cold fluid|0 J − 450 J
Solar water heater|Heat = mass × specific heat × (final temperature − initial temperature)|50 × 4.18 × (24 − 20)
Reactor cooling|ΔH ≈ energy absorbed − energy released|900 kJ − 1,100 kJ
Production line|Rate = (final concentration − initial concentration) ÷ time|(0.80 M − 0.20 M) ÷ 20 s
Catalyst screening|Barrier = peak − starting energy|90 kJ/mol − 35 kJ/mol
Process planning|Rate factor = concentration factor²|3 × 3
Reversible dye|Net gain = forward rate − reverse rate|12 − 12
Equilibrium monitor|K ≈ [B]² ÷ [A]|(0.50 × 0.50) ÷ 0.25
Batch restart|Q = [B] ÷ [A]|Compare 0.60 ÷ 0.10 with K = 3.
Stream monitoring|Hydronium factor = 10 raised to the pH drop|10^(7 − 5)
Calibration buffer|pH ≈ pKₐ + log₁₀(base ÷ acid)|6.2 + log₁₀(10)
Diffusion simulator|Assignments = 2 raised to the particle count|2 × 2 × 2
Material stability|ΔG = ΔH − TΔS|12 − 400 × (40 ÷ 1,000) in kJ/mol
Product screening|ΔG° = −RT ln K|Compare −ln(100), −ln(1) and −ln(0.01).
Electroplating|Electrons = copper atoms × electrons per ion|5 × 2
Battery tester|Cell voltage = cathode potential − anode potential|0.80 V − (−0.76 V)
Mixing tank|Final mass = starting mass + (inflow − outflow) × time|20 kg + (9 − 6) kg/min × 5 min
Molecular design|Remaining bond units = 4 − used bond units|4 − 3
Fuel catalog|Carbon count = segments + 1|5 + 1
Fuel sample matching|Open alkane hydrogen count = 2 × carbons + 2|Compare 2 × 4 + 2 with the given hydrogen count.
3D model shop|Angle for two opposite directions = full turn ÷ 2|360° ÷ 2
Polymer feedstock|π bonds in a link = bond order − 1|2 − 1
Molecular animation|Staggered rotation = eclipsed spacing ÷ 2|120° ÷ 2
Structure editor|Formal charge = valence electrons − lone electrons − bond order sum|5 − 0 − 4
Acid comparison|Acid strength factor = 10 raised to the pKₐ difference|10^(6 − 4)
Reaction timing|Rate factor = donor factor × substrate factor|2 × 3
Kinetics lab|Rate factor = new substrate concentration ÷ original concentration|2 ÷ 1. Ignore the donor change for this rate law.
Aromaticity screening|n = (π electrons − 2) ÷ 4|(10 − 2) ÷ 4
Molecular geometry check|Final directions = initial directions + new directions|3 + 1
Protein model|Links in an open chain = amino acids − 1|12 − 1
Packaging film|Carbon atoms = repeats × carbon atoms per repeat|75 × 2
Unknown sample|Unsaturation = (2 × carbon count + 2 − hydrogen count) ÷ 2|(2 × 5 + 2 − 8) ÷ 2
NMR screening|Environments = methyl groups − duplicate groups|Count the two matching methyl groups only once.
Signal assignment|Lines = equivalent neighbors + 1|3 + 1
Mass spectrometer|Nominal m/z = total nominal mass ÷ charge magnitude|(3 × 12 + 6 × 1 + 16) ÷ 1
`.trim().split('\n').map(line=>{const [name,...parts]=line.split('|');return [name,parts]}));
function formulaCard(f,apply=false){
 const pair=formulas.get(f.setting);
 if(!pair)return apply?'':'<div class="reflect say"><strong>How it works</strong><p>'+esc(f.rule)+'</p></div>';
 const thermal=f.setting==='Thermal chamber';
 const note=thermal?'T₁ is the starting temperature and T₂ is the final temperature, both in kelvin (K). The √ sign means square root. Divide first, then find the positive number that multiplies by itself to give that result.':f.rule;
 return '<section class="reflect say formulaCard"><small class="kicker">FORMULA</small><strong>'+esc(pair[0])+'</strong>'+
  (thermal?'<p>For the same gas, the temperature ratio tells you how much the average <b>squared</b> speed changes. Take the square root to get the speed factor.</p>':'')+
  (apply?'<small class="kicker">PLUG IN THE NUMBERS</small><strong>'+esc(pair[1])+'</strong>':'')+
  (thermal||!apply?'<p>'+esc(note)+'</p>':'')+'</section>'
}
return {get,inputs,attach,formulaCard}
})();

