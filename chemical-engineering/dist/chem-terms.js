// Each row follows its six lessons. These cards also extend the in-app dictionary.
const courseCards=`
Air|A mixture of gases around us. You can feel it when you wave your hand.
Matter|Anything that takes up space and has mass. The air in a balloon counts.
Property|A clue you can observe or measure, such as shape or mass.
Classify|Sort things into groups by a rule. Say which clue you used.
Physical change|A change in shape, size or state that keeps the same kinds of substances.
Fair test|Change just one thing you want to study. Keep other important things alike.
Unit|An agreed amount used to measure. On a ruler, count the spaces between marks.
Mass|A measure of how much matter is in something. A balance can compare two masses.
Area|The number of unit squares needed to cover a flat surface, counting parts too.
Volume|The amount of space a body fills. Count unit cubes to measure it.
Per|For each. With 8 bags per 4 boxes, divide to find 2 bags for each box on average.
Density|Mass in each unit of volume on average. The same mass spread farther has a lower average density.
State of matter|The form matter takes, such as solid, liquid or gas.
Particle|One tiny piece in a model. It could represent an atom, a molecule or an ion.
Temperature|A measure of how hot or cold something is. Heat moves naturally from hotter to colder objects.
Melting|When a solid becomes liquid. The particles can move past one another.
Evaporation|Particles escaping from a liquid surface into the gas around it.
Condensation|Gas changing into liquid. Water drops on a cold glass are a clue.
Mixture|Substances together in amounts that can vary. Some mixtures look uniform.
Solution|A mixture whose parts are spread evenly at the particle level.
Solubility|How much of a substance can dissolve in a given amount of solvent under given conditions.
Filtration|Separating pieces by whether they can pass through tiny openings.
Distillation|Separating substances using differences in how readily they enter the vapor.
Chemical reaction|A change that forms new substances by rearranging atoms and their electrons.
Element|A type of atom defined by how many protons it has. Pure copper contains copper atoms.
Nucleus|The small positive center of an atom. Nearly all the atom’s mass is here.
Atomic number|The number of protons in a nucleus. Changing it changes the element.
Isotope|One version of an element with a particular number of neutrons.
Ion|An atom or group with unequal numbers of protons and electrons.
Weighted average|An average that counts common values more often. Multiply each value by its fraction and add.
Valence electrons|Electrons involved in bonding. For main-group atoms start with the outer shell.
Group|A vertical column of the periodic table. A horizontal row is called a period.
Ionic bond|Attraction between opposite electric charges on ions.
Covalent bond|A bond in which atoms share electron density.
Lone pair|Two outer electrons assigned to one atom and not used in a bond in a Lewis drawing.
Electronegativity|How strongly a bonded atom pulls shared electrons toward itself.
Subscript|The small low number after a symbol or group. It counts what is immediately before it.
Coefficient|The number in front of a chemical formula. It multiplies the entire formula.
Scientific notation|A number written using a factor and a power of ten. Six thousand becomes 6 × 10³.
Conversion factor|Equal amounts written as a fraction. One meter over 100 centimeters equals one.
Cubic meter|A cube one meter along every edge. It holds 1,000 liters.
Precision|How closely repeated readings agree. Accuracy asks how close a result is to the correct value.
Conservation|Keeping a total unchanged. Count the same system before and after, including any gases.
Balanced equation|A reaction statement with the same atom counts for each element and equal total charge on both sides.
Mole|A counting unit for exactly 6.02214076 × 10²³ specified items.
Molar mass|The mass of one mole of a substance. Dividing grams by grams per mole gives moles.
Stoichiometry|Using a balanced equation as a recipe for the numbers of particles or moles that react.
Limiting reactant|The starting substance that sets the maximum amount of product possible.
Pressure|Force spread over area. More collisions with a wall per second can increase gas pressure.
Kelvin|The temperature unit used for absolute temperature. A change of one kelvin is the same size as one Celsius degree.
Ideal gas|A model of tiny particles that do not attract one another and collide without losing total kinetic energy.
Intermolecular force|An attraction or repulsion between separate molecules. It can affect boiling temperature.
Molarity|Moles of a dissolved substance per liter of the finished solution.
Dilution|Reducing concentration by adding solvent. The amount of solute stays fixed.
Heat|Energy transferred because two things have different temperatures.
Specific heat|Energy needed to raise a unit mass of material by one degree under specified conditions.
Enthalpy|An energy quantity equal to internal energy plus pressure times volume. Its change is especially useful at constant pressure.
Reaction rate|How fast reactants disappear or products appear. Compare the change with the time taken.
Activation barrier|The energy rise required to reach a transition state along a reaction pathway.
Catalyst|Something that speeds up a reaction through a different pathway and is renewed overall.
Dynamic equilibrium|Opposing processes keep happening at equal rates. The measured amounts stay constant.
Activity|An effective amount relative to a standard state. In dilute solutions use concentration divided by 1 M as an approximation.
Reaction quotient|The current product-to-reactant activity ratio with powers taken from the balanced equation.
Conjugate pair|Two forms that differ by one proton. Water and hydronium are an example.
Logarithm|The power needed to produce a number from a given base. Since 10² is 100, log₁₀(100) is 2.
Buffer|A mixture that resists small pH changes by accepting or giving up protons.
Entropy|A measure related to the number of microscopic ways to arrange matter and energy for a given large-scale state.
Gibbs energy|A quantity whose change predicts the favorable direction at fixed temperature and pressure.
Standard state|A chosen reference for chemical measurements. The small circle does not mean the temperature must be zero.
Oxidation|Loss of electrons in electron bookkeeping. Reduction is the corresponding gain.
Reduction potential|A voltage relative to a reference that measures the tendency to accept electrons under stated conditions.
Steady state|Amounts inside a chosen boundary stay constant over time even when material flows.
Hydrocarbon|A compound containing only carbon and hydrogen.
Line-angle drawing|A short way to show carbon links. Unlabeled ends and corners represent carbons with their hydrogens implied.
Constitutional isomers|Molecules with identical formulas but different atom connections.
Saturated hydrocarbon|A hydrocarbon with only carbon–carbon single bonds. A branch is a side chain.
Functional group|A recognizable arrangement of atoms that helps predict chemical behavior.
Locant|A number telling where a group, branch or multiple bond appears in a chemical name.
Tetrahedral|Four directions pointing toward the corners of a triangular pyramid from its center.
Pi bond|Sideways overlap of orbitals. In an ordinary double bond the extra overlap restricts rotation.
Conformation|A three-dimensional pose reached without breaking the molecule’s ordinary bonds.
Chirality|The property of not fitting exactly onto a mirror image, like left and right hands.
Priority|A ranking for comparing groups at a stereocenter. Compare the directly attached atoms first.
Geometric isomers|Different spatial arrangements caused by restricted rotation, such as groups on different sides of a double bond.
Formal charge|The charge assigned if each bond’s electrons are divided equally between the bonded atoms.
Resonance|Several valid electron drawings describe one arrangement of nuclei. Together they represent electrons spread across atoms.
Nucleophile|An electron-pair donor that forms a bond to an electron-poor site.
Curved arrow|A drawing convention for electron movement. The tail shows the source and the head shows the destination.
Conjugate base|The particle left when an acid loses one proton. Its stability affects acid strength.
Leaving group|A group that departs with a bonding electron pair in the substitutions studied here.
Carbocation|A positively charged carbon center. A simple three-bond carbocation has an empty orbital that can accept a pair.
Elimination|A reaction that removes groups and often creates a double bond.
Steric hindrance|Crowding that makes it difficult for one reactant to approach a site on another.
Addition|A reaction where new groups attach across a multiple bond and the bond order decreases.
Aromaticity|Special stability from electrons shared around a cyclic, continuously overlapping orbital system.
Electrophile|A site that accepts an electron pair when forming a bond.
Carbonyl|A carbon double-bonded to oxygen. Inspect its other two bonds to identify the family.
Dipole|A separation of positive and negative charge. In C=O the oxygen end is partly negative.
Hydrolysis|Breaking a bond through reaction with water.
Primary alcohol|An alcohol whose OH-bearing carbon is attached to one other carbon. Methanol is a special unbranched case.
Peptide bond|The amide connection between neighboring amino acid units in a peptide or protein.
Polymer|A large molecule made by linking many smaller units. Starch is a natural example.
Degree of unsaturation|A count of rings plus pi bonds. A triple bond contributes two.
Spectrum|A display of how large a signal is at different energies, frequencies or other measured values.
Chemical shift|Where an NMR signal appears relative to a reference, usually expressed in parts per million.
Integration|In proton NMR, comparing the areas of entire signal groups to estimate relative hydrogen counts.
Molecular ion|An ion made from an intact molecule by adding or removing electrons without breaking it into fragments.
Independent evidence|Different measurements testing different features of the same idea. Mass, bonds and symmetry each constrain a possible structure.
`.trim().split('\n').map(row=>row.split('|'));
courseCards.forEach(([term,definition],k)=>{
  const lesson=chemistryUnits[Math.floor(k/6)].lessons[k%6];
  lesson.card={term,definition};
  words[term.toLowerCase()] ||= [definition,lesson.example,lesson.title,'atom',lesson.why]
});
