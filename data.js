export const keyTerms = [
  { en: "Enzyme", zh: "酵素", meaning: "A biological catalyst, usually a protein, that speeds up a reaction." },
  { en: "Catalyst", zh: "催化劑", meaning: "A substance that increases reaction rate without being used up." },
  { en: "Substrate", zh: "受質", meaning: "The reactant that binds to an enzyme and is changed into product." },
  { en: "Active site", zh: "活性部位", meaning: "The region of an enzyme where substrate binds and catalysis occurs." },
  { en: "Metabolism", zh: "新陳代謝", meaning: "The interacting network of chemical reactions in a living organism." },
  { en: "Anabolism", zh: "合成代謝", meaning: "Reactions that build larger molecules from smaller units." },
  { en: "Catabolism", zh: "分解代謝", meaning: "Reactions that break larger molecules into smaller units." },
  { en: "Activation energy", zh: "活化能", meaning: "The minimum energy needed for a reaction to proceed." },
  { en: "Denaturation", zh: "變性", meaning: "A structural change that alters a protein’s shape and function." },
  { en: "Allosteric site", zh: "變構位點", meaning: "A regulatory binding site distinct from an enzyme’s active site." },
  { en: "Competitive inhibitor", zh: "競爭性抑制劑", meaning: "A molecule that competes with substrate for the active site." },
  { en: "Feedback inhibition", zh: "回饋抑制", meaning: "A pathway’s end product reduces activity of an earlier enzyme." }
];

export const parts = [
  {
    id: "part-one",
    short: "Part 1",
    title: "Enzymes & metabolism",
    range: "C1.1.1–C1.1.10 · SL + HL core",
    objectives: {
      what: "Explain enzyme catalysis, metabolism, protein structure, kinetics, reaction-rate measurement and activation energy.",
      why: "Enzymes let cells run linked reactions fast enough to sustain life at ordinary temperatures.",
      how: "Interpret enzyme graphs, explain experimental variables and justify answers with structure–function links."
    },
    starter: {
      prompt: "At 37 °C, uncatalysed reactions can be far too slow to support life. How can cells speed them up without heating themselves until proteins lose their shape?",
      answer: "Enzymes provide an alternative reaction pathway with lower activation energy. They increase rate without being consumed, while keeping conditions compatible with cell structures."
    },
    plenary: {
      prompt: "Exit check: describe one enzyme-rate graph and explain what an enzyme changes in an energy-profile graph.",
      answer: "Temperature and pH graphs usually rise to an optimum then fall; substrate concentration rises toward a plateau as active sites become saturated. An enzyme lowers activation energy, but does not change the overall energy difference between reactants and products."
    },
    videos: [
      { title: "Enzymes and activation energy", id: "j00Ep0Byu0Y", caption: "Use the energy-barrier analogy to see how enzymes speed reactions without changing the reactants or products." }
    ],
    points: [
      {
        code: "C1.1.1", level: "SL + HL", title: "Enzymes as catalysts",
        text: "Enzymes are biological catalysts. They increase the rate of cell reactions and are not permanently changed or used up, so they can be reused.",
        focus: "Connect faster reaction rates to the need for life processes to occur on a useful timescale.",
        detail: "An enzyme forms a temporary enzyme–substrate complex. Products then leave, making the active site available for another reaction.",
        image: { src: "/assets/enzyme-catalysis.png", alt: "Enzyme and substrate shown approaching a complementary active site", caption: "Catalysts bind reactants and release products without being consumed" },
        questions: [
          { prompt: "Which statement best describes an enzyme?", options: ["It is used up as product forms", "It speeds a reaction and can be reused", "It raises the reaction’s activation energy", "It changes the final products into different substances"], correct: 1, explain: "A catalyst increases rate without being consumed by the reaction." },
          { prompt: "Why are enzymes important in cells?", options: ["They make reactions happen fast enough for life", "They supply all energy for reactions", "They permanently change equilibrium", "They prevent all molecular collisions"], correct: 0, explain: "Enzymes increase rates so cellular reactions can occur quickly enough." }
        ]
      },
      {
        code: "C1.1.2", level: "SL + HL", title: "Role of enzymes in metabolism",
        text: "Metabolism is the interacting network of chemical reactions in living organisms. Enzyme specificity means many enzymes are needed, and enzyme activity helps control pathway rates.",
        focus: "A product from one reaction may become the substrate for another: pathways are interdependent.",
        detail: "Changing the amount or activity of one enzyme can shift metabolic flux through the wider network, affecting the supply of intermediates and products.",
        image: { src: "/assets/metabolism-network.png", alt: "Human body illustration with organelles and tissues illuminated to represent ongoing metabolism", caption: "Enzyme-catalysed reactions sustain metabolism throughout the organism" },
        questions: [
          { prompt: "What is metabolism?", options: ["Only reactions that release heat", "The network of chemical reactions in an organism", "Only digestion outside cells", "The movement of molecules across membranes"], correct: 1, explain: "Metabolism includes the interacting chemical reactions of living organisms." },
          { prompt: "How can enzymes help regulate metabolism?", options: ["By controlling the rate of specific reactions", "By turning every reaction into diffusion", "By making all substrates identical", "By removing every pathway intermediate"], correct: 0, explain: "Specific enzymes control the rates of particular steps in metabolic pathways." }
        ]
      },
      {
        code: "C1.1.3", level: "SL + HL", title: "Anabolic and catabolic reactions",
        text: "Anabolism builds larger molecules from smaller units, often by condensation. Examples include protein synthesis, glycogen formation and photosynthesis. Catabolism breaks molecules down, including hydrolysis in digestion and oxidation in respiration.",
        focus: "Protein synthesis, glycogen formation and photosynthesis are anabolic; digestion and respiration are catabolic.",
        detail: "Condensation removes water as a bond forms; hydrolysis adds water to split a bond. Anabolic pathways often require an energy input, while catabolic pathways transfer energy to ATP and heat.",
        images: [
          { src: "/assets/condensation-tight.png", alt: "Molecular diagram of amino acids joining by condensation to form a peptide bond and water", caption: "Anabolism builds molecules by condensation", size: "large", tight: "condensation" },
          { src: "/assets/hydrolysis.png", alt: "A polymer breaking into smaller subunits through hydrolysis", caption: "Catabolism can split polymers by hydrolysis", size: "large" }
        ],
        questions: [
          { prompt: "Which process is anabolic?", options: ["Hydrolysis of starch in digestion", "Oxidation of glucose in respiration", "Formation of a protein from amino acids", "Breakdown of glycogen to glucose"], correct: 2, explain: "Protein synthesis builds a larger molecule from smaller monomers." },
          { prompt: "Which statement contrasts catabolism with anabolism?", options: ["Catabolism builds polymers; anabolism breaks them", "Catabolism breaks down molecules; anabolism builds them", "Both only occur outside cells", "Both always use hydrolysis"], correct: 1, explain: "Catabolic reactions break down; anabolic reactions build up." }
        ]
      },
      {
        code: "C1.1.4", level: "SL + HL", title: "Globular enzymes and the active site",
        text: "Enzymes are globular proteins. Their three-dimensional folding positions a small number of amino acids to form an active site with the right shape and chemical properties.",
        focus: "The whole protein helps maintain the active site’s shape; only some amino acids take part directly in catalysis.",
        detail: "Hydrogen bonds, ionic interactions, hydrophobic effects and disulfide bridges help stabilise tertiary structure. A small group of residues contributes directly to catalysis.",
        image: { src: "/assets/hero-enzyme.png", alt: "Globular protein folded around a distinct active-site pocket", caption: "Protein folding brings catalytic residues together" },
        questions: [
          { prompt: "What forms an enzyme’s active site?", options: ["A short section of DNA", "A small number of amino acids arranged by protein folding", "Every amino acid in a straight chain", "A phospholipid bilayer"], correct: 1, explain: "A few amino acids make the site, while the folded protein positions them." },
          { prompt: "Why does the enzyme’s overall shape matter?", options: ["It keeps active-site residues in the right arrangement", "It makes the enzyme a carbohydrate", "It removes the need for substrate binding", "It fixes the cell’s temperature"], correct: 0, explain: "Interactions across the globular protein maintain active-site structure." }
        ]
      },
      {
        code: "C1.1.5", level: "SL + HL", title: "Induced-fit binding",
        text: "Substrate binding causes a small shape change in both the enzyme and substrate. This induced fit helps position reacting groups and supports catalysis.",
        focus: "Unlike a rigid lock-and-key model, induced fit allows enzyme and substrate to adjust during binding.",
        detail: "Induced fit can align reacting groups and strain substrate bonds. Stabilising the transition state helps lower the activation-energy barrier.",
        images: [
          { src: "/assets/lock-key-model.png", alt: "Lock-and-key model showing a matching substrate binding a fixed active site", caption: "Lock and key: a static model of substrate fit", size: "large" },
          { src: "/assets/induced-fit-model.png", alt: "Induced-fit model showing both enzyme and substrate changing shape as they bind", caption: "Induced fit: both shapes adjust during binding", size: "large" }
        ],
        questions: [
          { prompt: "What happens during induced-fit binding?", options: ["Only the enzyme changes shape", "Both enzyme and substrate change shape as they bind", "The enzyme is permanently consumed", "The substrate becomes an active site"], correct: 1, explain: "The enzyme and substrate both adjust shape during binding." },
          { prompt: "How does induced fit support catalysis?", options: ["It positions groups to help the reaction proceed", "It changes the enzyme into DNA", "It prevents products from leaving", "It raises the activation energy"], correct: 0, explain: "Binding-induced changes can align reactants and strain bonds." }
        ]
      },
      {
        code: "C1.1.6", level: "SL + HL", title: "Molecular motion and collisions",
        text: "Random molecular motion brings substrate and active site together. A successful collision needs contact, suitable orientation and enough energy; membrane-embedded enzymes such as ATP synthase remain in place while substrates reach them.",
        focus: "For an immobilized enzyme, substrates must diffuse to its active site.",
        detail: "At a fixed temperature, higher substrate concentration increases encounter frequency. Immobilisation confines the catalyst, so substrates must diffuse to its active site.",
        image: { src: "/assets/membrane-enzyme.png", alt: "Enzyme embedded in a membrane with dissolved substrates approaching its active site", caption: "Membranes position enzymes; molecules reach them by diffusion" },
        questions: [
          { prompt: "Why is molecular motion needed for enzyme catalysis?", options: ["It brings substrate and active site together", "It changes the enzyme’s amino-acid sequence", "It makes all collisions successful", "It removes the active site"], correct: 0, explain: "Movement allows substrate and active site to meet by collision." },
          { prompt: "If a large substrate is immobilized, what must happen?", options: ["The enzyme or active site must move to it", "The reaction stops by definition", "The substrate must become a protein", "The enzyme must leave the cell"], correct: 0, explain: "The mobile reaction partner must reach the immobilized molecule." }
        ]
      },
      {
        code: "C1.1.7", level: "SL + HL", title: "Specificity and denaturation",
        text: "Specificity depends on active-site shape and chemistry. Heat or extreme pH can disrupt interactions that maintain protein structure; the altered active site may no longer bind substrate or catalyse the reaction.",
        focus: "Denaturation changes protein structure; it does not normally break the peptide bonds of the primary sequence.",
        detail: "A small change in active-site shape can reduce activity before the whole protein is fully denatured. Extreme conditions can disrupt the interactions that maintain its functional conformation.",
        image: { src: "/assets/specificity-denaturation.png", alt: "Enzyme active-site pocket and an unfolded polypeptide chain", caption: "A changed conformation disrupts the active-site fit" },
        questions: [
          { prompt: "Why can denaturation reduce enzyme activity?", options: ["It alters the active site’s shape", "It turns substrate into enzyme", "It increases the enzyme’s primary sequence length", "It creates more active sites"], correct: 0, explain: "A changed active site may no longer bind substrate effectively." },
          { prompt: "What is usually disrupted during enzyme denaturation?", options: ["Peptide bonds in every case", "Interactions maintaining the protein’s three-dimensional shape", "The substrate’s genetic code", "All covalent bonds in the cell"], correct: 1, explain: "Denaturation disrupts structure-maintaining interactions, not usually peptide bonds." }
        ]
      },
      {
        code: "C1.1.8", level: "SL + HL", title: "Temperature, pH and substrate concentration",
        text: "Warming first increases molecular motion and collision frequency; above the optimum, denaturation lowers rate. pH shifts can change amino-acid charges and active-site shape, with extremes causing denaturation. More substrate raises rate until active sites saturate.",
        focus: "Sketch graphs are models: temperature and pH often peak, while substrate concentration approaches a plateau.",
        detail: "Change one factor at a time and hold the others constant. A temperature or pH curve has an optimum; the substrate curve approaches Vmax when active sites are saturated.",
        images: [
          { src: "/assets/temperature-rate.png", alt: "Graph showing enzyme rate rising to an optimum temperature and then falling with denaturation", caption: "Temperature: more collisions, then denaturation" },
          { src: "/assets/ph-rate.png", alt: "Bell-shaped enzyme activity graph with an optimum pH", caption: "pH: each enzyme has an optimum" },
          { src: "/assets/substrate-saturation.png", alt: "Graph showing enzyme rate rising and reaching a maximum as substrate concentration increases", caption: "Substrate: rate plateaus at saturation" }
        ],
        questions: [
          { prompt: "Why does enzyme rate often fall sharply above the temperature optimum?", options: ["Substrate concentration becomes infinite", "The enzyme’s structure and active site are disrupted", "The enzyme gains more active sites", "The reaction’s products vanish"], correct: 1, explain: "High temperature can denature the enzyme and alter its active site." },
          { prompt: "Why does the substrate-concentration curve level off?", options: ["All enzyme active sites are occupied", "The enzyme has become substrate", "The reaction stops being catalysed", "The pH has reached its optimum"], correct: 0, explain: "At saturation, adding more substrate cannot occupy additional active sites." },
          { prompt: "How can extreme pH lower enzyme activity?", options: ["It changes charges and interactions that maintain active-site shape", "It permanently increases substrate concentration", "It converts the enzyme into a carbohydrate", "It removes activation energy from every reaction"], correct: 0, explain: "pH changes can alter amino-acid charges and protein interactions, changing the active site." }
        ]
      },
      {
        code: "C1.1.9", level: "SL + HL", title: "Measuring enzyme-catalysed reactions",
        text: "Rate is product formed or substrate used per unit time. For catalase, the initial oxygen-production rate is the graph’s gradient near time zero. Example: 18.6 cm³ in 30 s gives 0.62 cm³ s⁻¹.",
        focus: "Name the measured variable, control key conditions, use a tangent at t = 0, and include rate units.",
        detail: "Initial rate is measured before much substrate is depleted or product accumulates, making it useful for comparing enzyme activity. State the measured change and its units per unit time.",
        image: { src: "/assets/initial-rate.png", alt: "Graph showing an initial tangent used to calculate reaction rate", caption: "Initial rate = gradient at the start" },
        questions: [
          { prompt: "How can initial rate be estimated from product volume against time?", options: ["Measure the final volume only", "Calculate the gradient near time zero", "Read the x-axis intercept only", "Count the enzyme molecules"], correct: 1, explain: "The initial rate is the gradient of the product-versus-time curve near the start." },
          { prompt: "In a catalase experiment measuring oxygen volume, what is the dependent variable?", options: ["Oxygen volume produced over time", "The chosen pH setting", "The room number", "The mass of the ruler"], correct: 0, explain: "Oxygen volume is the measured response; pH may be controlled or manipulated." },
          { prompt: "Catalase produces 18.6 cm³ of oxygen in the first 30 s. What is the mean initial rate?", options: ["0.62 cm³ s⁻¹", "1.62 cm³ s⁻¹", "18.6 cm³ s⁻¹", "558 cm³ s⁻¹"], correct: 0, explain: "Rate = change in volume ÷ time = 18.6 ÷ 30 = 0.62 cm³ s⁻¹." }
        ]
      },
      {
        code: "C1.1.10", level: "SL + HL", title: "Enzymes and activation energy",
        text: "Activation energy is the minimum energy needed to reach a reaction’s transition state. Enzymes lower this energy barrier; they do not change the overall energy difference between reactants and products.",
        focus: "Breaking or weakening bonds requires energy; making product bonds releases energy.",
        detail: "On an energy profile, measure Ea vertically from the reactants to the transition-state peak. The catalysed peak is lower, but reactant/product energies and ΔG remain unchanged.",
        image: { src: "/assets/activation-energy.png", alt: "Energy profile comparing higher uncatalysed and lower enzyme-catalysed activation-energy pathways", caption: "Lower activation energy; same reactants, products and ΔG" },
        questions: [
          { prompt: "What does an enzyme do to activation energy?", options: ["Lowers the activation energy", "Raises the activation energy", "Changes the products", "Changes the overall ΔG"], correct: 0, explain: "The enzyme offers a pathway with a lower activation-energy barrier." },
          { prompt: "Which feature stays the same when an enzyme catalyses a reaction?", options: ["The activation-energy peak", "The overall energy difference between reactants and products", "The reaction rate", "The number of successful collisions per second"], correct: 1, explain: "A catalyst changes reaction kinetics, not the overall energy change." }
        ]
      }
    ]
  },
  {
    id: "part-two",
    short: "Part 2",
    title: "Pathways & regulation",
    range: "C1.1.11–C1.1.17 · Additional higher level",
    objectives: {
      what: "Compare enzyme locations and pathways, explain metabolic heat, and distinguish four forms of enzyme inhibition.",
      why: "Regulation matches pathway output to cell needs and avoids wasting energy and raw materials.",
      how: "Use examples, pathway diagrams and substrate–rate graphs to explain reversible and irreversible control."
    },
    starter: {
      prompt: "A cell already has plenty of isoleucine. Why might it be better to switch off the first step of the pathway than to keep making excess product?",
      answer: "End-product feedback can reversibly inhibit an early enzyme, reducing unnecessary synthesis and conserving energy and starting materials."
    },
    plenary: {
      prompt: "Exam-style synthesis: compare competitive, non-competitive, feedback and mechanism-based inhibition by binding site, reversibility and effect of extra substrate.",
      answer: "Competitive inhibitors reversibly occupy the active site and can be outcompeted by high substrate. Non-competitive inhibitors bind elsewhere and reduce activity, so extra substrate does not restore the rate. Feedback is a reversible end-product control of an earlier pathway step. Mechanism-based inhibitors are converted into a reactive form and irreversibly inactivate the enzyme."
    },
    videos: [
      { title: "Allosteric regulation and feedback loops", id: "UWrJssS76XE", caption: "See how allosteric regulators and end-product feedback control pathways such as glycolysis." }
    ],
    points: [
      {
        code: "C1.1.11", level: "AHL", title: "Intracellular and extracellular reactions",
        text: "Intracellular enzymes act within cells, such as glycolysis enzymes in cytoplasm. Secreted enzymes, including amylase, trypsin and lipase, act outside cells in the gut lumen.",
        focus: "Secreted enzymes follow the rough ER–Golgi pathway; intracellular enzymes remain in the cell or an organelle.",
        detail: "Location controls which molecules an enzyme can reach. Cytosolic and organelle-bound enzymes work inside cells; secreted digestive enzymes act beyond the plasma membrane.",
        images: [
          { src: "/assets/digestive-system.jpg", alt: "Large labelled diagram of the digestive tract where secreted enzymes act in the gut lumen", caption: "Extracellular digestion in the alimentary tract" },
          { src: "/assets/membrane-enzyme.png", alt: "Membrane-bound enzyme positioned within a phospholipid bilayer", caption: "Enzymes can also be fixed within cell membranes" }
        ],
        questions: [
          { prompt: "Which is an intracellular enzyme-catalysed pathway?", options: ["Chemical digestion in the gut lumen", "Glycolysis in the cytoplasm", "Salivary amylase in the mouth", "Protein digestion in the stomach lumen"], correct: 1, explain: "Glycolysis occurs inside the cell, in the cytoplasm." },
          { prompt: "Which is an extracellular reaction?", options: ["Krebs cycle in a mitochondrion", "DNA replication in a nucleus", "Chemical digestion in the gut", "Glycolysis in cytoplasm"], correct: 2, explain: "Digestive enzymes act outside cells in the gut lumen." }
        ]
      },
      {
        code: "C1.1.12", level: "AHL", title: "Heat from metabolic reactions",
        text: "Energy transfers in metabolism are not 100% efficient, so some energy is released as heat. Mammals and birds use metabolic heat to help keep body temperature above that of the environment.",
        focus: "Heat from respiration supports temperature homeostasis in endotherms.",
        detail: "Some transferred energy is dissipated as heat rather than captured in ATP. In birds and mammals, metabolic heat helps offset heat lost to the environment.",
        images: [
          { src: "/assets/metabolic-heat.png", alt: "Diagram showing glucose energy divided between ATP synthesis and heat loss", caption: "Energy transfer is not fully efficient: some energy is released as heat", size: "large" },
          { src: "/assets/thermal-penguins.jpg", alt: "Penguins shown in visible light and thermal images that reveal body heat", caption: "Thermal imaging makes heat transfer visible", size: "large" }
        ],
        questions: [
          { prompt: "Why is heat released during metabolism?", options: ["Energy transfers are not completely efficient", "Enzymes destroy all energy", "Cells stop transferring energy", "Every reaction absorbs heat only"], correct: 0, explain: "Some energy is dissipated as heat during metabolic energy transfers." },
          { prompt: "How can metabolic heat benefit birds and mammals?", options: ["It helps maintain a stable, elevated body temperature", "It prevents all enzyme activity", "It replaces oxygen in respiration", "It stops homeostasis"], correct: 0, explain: "Metabolic heat contributes to body-temperature regulation." }
        ]
      },
      {
        code: "C1.1.13", level: "AHL", title: "Linear and cyclical pathways",
        text: "A linear pathway moves through a sequence of reactions to a final product. A cyclical pathway regenerates a starting compound. Glycolysis is linear; the Krebs and Calvin cycles are cyclical.",
        focus: "Pathways use linked enzyme steps; intermediates connect one reaction to the next.",
        detail: "A cycle continues by regenerating an intermediate; a linear pathway ends in a final product. Pathways may branch or share intermediates, linking cellular processes.",
        image: { src: "/assets/krebs-cycle.png", alt: "Large cycle diagram showing acetyl-CoA entering the Krebs cycle and oxaloacetate being regenerated", caption: "A cycle continues because its starting compound is regenerated" },
        questions: [
          { prompt: "What distinguishes a cyclical pathway?", options: ["It regenerates a starting compound", "It has no enzymes", "It contains only one reaction", "It cannot use intermediates"], correct: 0, explain: "A cycle regenerates a compound that is used again in the pathway." },
          { prompt: "Which pathway is linear?", options: ["Krebs cycle", "Calvin cycle", "Glycolysis", "All three are cyclical"], correct: 2, explain: "Glycolysis is a linear pathway from glucose toward pyruvate." }
        ]
      },
      {
        code: "C1.1.14", level: "AHL", title: "Allosteric sites and non-competitive inhibition",
        text: "An allosteric site is separate from the active site. A specific inhibitor can bind there and change enzyme conformation, altering the active site. Inhibition is reversible and extra substrate cannot displace it.",
        focus: "In a simple non-competitive model, fewer functional enzyme molecules lower maximum rate.",
        detail: "Because the inhibitor binds away from the active site, extra substrate cannot displace it. The changed conformation leaves fewer enzyme molecules able to catalyse the reaction.",
        images: [
          { src: "/assets/allosteric-site-tight.png", alt: "Enzyme diagram showing an inhibitor binding at a regulatory site separate from the active site", caption: "Allosteric binding changes active-site shape", size: "large", tight: "allosteric" },
          { src: "/assets/inhibitor-complex.png", alt: "Molecular illustration of an inhibitor bound within an enzyme", caption: "A bound inhibitor can prevent enzyme turnover", size: "large" }
        ],
        questions: [
          { prompt: "Where does a non-competitive inhibitor bind?", options: ["At the substrate’s binding position", "At a distinct allosteric site", "To the product only", "To the cell membrane only"], correct: 1, explain: "It binds at a site distinct from the active site." },
          { prompt: "Why does more substrate not remove classic non-competitive inhibition?", options: ["The inhibitor binds at a different site", "Substrate destroys the enzyme", "The active site is always empty", "The inhibitor is the product"], correct: 0, explain: "Increasing substrate does not displace inhibitor from the allosteric site." }
        ]
      },
      {
        code: "C1.1.15", level: "AHL", title: "Competitive inhibition and statins",
        text: "A competitive inhibitor binds reversibly at the active site and competes with substrate. More substrate can outcompete it. Statins competitively inhibit HMG-CoA reductase in cholesterol synthesis.",
        focus: "On a rate–substrate graph, competitive inhibition can reach the same Vmax at high substrate, with higher apparent Km; classical non-competitive inhibition lowers Vmax.",
        detail: "In the classical model, competitive inhibition raises apparent Km but leaves Vmax unchanged. At high substrate concentration, substrate can outcompete the reversible inhibitor.",
        images: [
          { src: "/assets/inhibitor-curves.png", alt: "Rate graph comparing competitive inhibition, which reaches the same maximum, with non-competitive inhibition, which lowers the maximum", caption: "Compare the maximum rate as substrate rises" },
          { src: "/assets/competitive-analogue.png", alt: "Substrate and a similarly shaped competitor approaching the same enzyme active site", caption: "A substrate analogue competes for the active site" }
        ],
        questions: [
          { prompt: "Where does a competitive inhibitor bind?", options: ["At the active site", "At a separate allosteric site only", "To DNA", "Only to the product"], correct: 0, explain: "It competes with substrate for the active site." },
          { prompt: "Which is the IB example of a competitive inhibitor?", options: ["Penicillin at transpeptidase", "A statin at HMG-CoA reductase", "Isoleucine at every enzyme in its pathway", "Oxygen at haemoglobin"], correct: 1, explain: "Statins competitively inhibit HMG-CoA reductase." },
          { prompt: "In the classical model, what happens with competitive inhibition at high substrate concentration?", options: ["The same Vmax can be reached; apparent Km increases", "Vmax falls and Km stays fixed", "Both Vmax and Km become zero", "The reaction becomes irreversible"], correct: 0, explain: "More substrate can outcompete inhibitor: Vmax is unchanged, while apparent Km increases." }
        ]
      },
      {
        code: "C1.1.16", level: "AHL", title: "Feedback inhibition",
        text: "When enough end product accumulates, it binds to an early pathway enzyme and reduces its activity. In the isoleucine pathway, isoleucine inhibits threonine deaminase; falling isoleucine lets the pathway resume.",
        focus: "This reversible negative feedback limits unnecessary product synthesis.",
        detail: "This is negative feedback: product accumulation reduces its own synthesis. When product concentration falls, the inhibitor dissociates and the early pathway step recovers.",
        image: { src: "/assets/feedback-pathway-fixed.svg", alt: "Metabolic pathway from initial substrate through Intermediate A and B to final end-product; the dotted left-pointing feedback arrow ends at Enzyme 1, between the starting substrate and Intermediate A", caption: "The pathway’s end product switches down the first enzyme step" },
        questions: [
          { prompt: "Which enzyme is inhibited by isoleucine in the example pathway?", options: ["Threonine deaminase", "Transpeptidase", "HMG-CoA reductase", "Catalase"], correct: 0, explain: "Isoleucine feeds back to inhibit threonine deaminase." },
          { prompt: "What happens as the end-product level falls?", options: ["The inhibitor can dissociate and pathway activity can return", "The enzyme is always destroyed", "The pathway reverses completely", "Every enzyme denatures"], correct: 0, explain: "Lower isoleucine reduces feedback inhibition, allowing synthesis to resume." }
        ]
      },
      {
        code: "C1.1.17", level: "AHL", title: "Mechanism-based inhibition and penicillin",
        text: "A mechanism-based inhibitor is processed at the active site into a reactive form that irreversibly inactivates the enzyme. Penicillin’s beta-lactam ring mimics D-Ala-D-Ala, forming a permanent complex with transpeptidase and blocking cell-wall cross-linking; beta-lactamase can break it down.",
        focus: "The enzyme converts the inhibitor to its reactive form; a changed target enzyme can also reduce penicillin binding.",
        detail: "Beta-lactamase resistance destroys the antibiotic; a changed transpeptidase instead reduces penicillin binding. These are distinct ways to protect bacterial cell-wall synthesis.",
        images: [
          { src: "/assets/penicillin-structure.png", alt: "Chemical structure of penicillin", caption: "The beta-lactam antibiotic structure" },
          { src: "/assets/inhibitor-complex.png", alt: "Molecular inhibitor occupying an enzyme active site", caption: "Mechanism-based inhibitors can permanently inactivate the enzyme" }
        ],
        questions: [
          { prompt: "How does a mechanism-based inhibitor inactivate an enzyme?", options: ["It is converted during catalysis into a reactive inhibitor", "It only changes cell temperature", "It reversibly blocks DNA", "It adds more substrate"], correct: 0, explain: "The enzyme processes the inhibitor into a reactive form that irreversibly binds." },
          { prompt: "How can a bacterium become resistant to penicillin through transpeptidase?", options: ["A changed enzyme binds penicillin less effectively", "It removes every cell wall", "It makes penicillin a substrate", "It converts transpeptidase into a lipid"], correct: 0, explain: "A change in the enzyme can reduce inhibitor binding while retaining function." }
        ]
      }
    ]
  }
];
