const rows = (s) =>
  s
    .trim()
    .split("\n")
    .map((r) => r.split("|"));
const bank = [];
let opts;
for (const [stem, key, why, ...rest] of rows(`
Ferritin|Transferrin|Haptoglobin|Indirect bilirubin|Methylmalonate
A runner with heavy menses has normal hemoglobin and no inflammation. Which serum marker typically falls earliest as iron stores empty?|0|Storage iron declines before hemoglobin or cell size changes.
A patient with chronic uterine bleeding has low serum iron but rising total iron binding capacity. Which circulating protein increases?|1|Liver production of the iron carrier increases during absolute deficiency.
A patient with microcytosis develops pneumonia. Which iron storage marker can rise and mask a deficiency?|0|Ferritin is a positive acute phase reactant. Interpret it with inflammation and saturation.
Dark urine appears during a transfusion in an iron deficient patient. Which plasma protein is consumed by binding released hemoglobin?|2|Free hemoglobin binds haptoglobin and the complex is cleared rapidly.
Which protein delivers oral iron to marrow precursors after it exits the enterocyte and is oxidized?|1|Transferrin carries ferric iron in plasma to transferrin receptors.
Duodenum|Terminal ileum|Gastric fundus|Splenic red pulp|Renal cortex
After a bypass, a patient develops pica and low ferritin. Exclusion of which main absorption site explains this?|0|The proximal small intestine absorbs most dietary iron.
A vegan runner has paresthesia and large oval cells. Where is the intrinsic factor complex absorbed?|1|Cobalamin absorption requires intact distal ileal receptors.
Iron loss lowers oxygen delivery. Which region contains interstitial cells responsible for most adult erythropoietin release?|4|Renal oxygen sensing drives the marrow response to hypoxia.
Autoimmune destruction of parietal cells reduces acid and iron availability. Where are these cells abundant?|2|Oxyntic glands in the body and fundus produce acid and intrinsic factor.
Which tissue normally recovers much of the iron in aged red cells by filtering them from blood?|3|Red pulp macrophages recycle heme iron from senescent cells.
Hepcidin|Ferroportin|Erythropoietin|Intrinsic factor|Spectrin
A patient with active rheumatoid arthritis has low iron despite full stores. Which liver peptide increases in response to IL-6?|0|Hepcidin promotes degradation of the iron exporter on macrophages and enterocytes.
Which macrophage membrane protein is directly internalized during inflammatory iron restriction?|1|Ferroportin normally exports iron to plasma.
A patient with advanced kidney disease has normocytic anemia and very few reticulocytes. Which hormone is relatively deficient?|2|Diseased kidneys fail to mount the expected erythropoietin response.
After control of inflammation, which surface exporter becomes more available to release stored iron?|1|As hepcidin falls, ferroportin persists on the membrane.
Strong erythropoietic demand increases erythroferrone. Which hepatic regulator does this suppress to improve iron availability?|0|Erythroferrone lowers hepcidin, freeing iron for erythropoiesis.
Lower TIBC|Higher TIBC|Very low ferritin|Higher hepcidin|Increased iron export
Both inflammation and menstrual loss lower serum iron. Which binding capacity change supports inflammation?|0|Transferrin falls during the acute phase response.
A patient with lupus has low saturation. Which ferritin finding strongly suggests coexisting absolute deficiency?|2|Inflammation can elevate ferritin, so a markedly low level is especially informative.
An IL-6 signal rises during a flare. What direct change in hepatic iron regulation follows?|3|IL-6 induces hepcidin transcription and traps iron in stores.
If macrophage ferroportin becomes resistant to its inhibitory ligand, what happens to iron movement into plasma?|4|Persistent surface transport allows iron release despite circulating hepcidin.
In isolated iron depletion without inflammation, what change in binding capacity accompanies hepatic transferrin synthesis?|1|More transferrin creates more available binding sites.
Methylmalonate|Homocysteine|Intrinsic factor|Gastrin|Haptoglobin
Which metabolite distinguishes untreated B12 deficiency from folate deficiency in a patient with normal kidneys?|0|B12 is needed for methylmalonyl-CoA mutase. Both deficiencies can raise homocysteine.
A patient with glossitis has antibodies blocking gastric binding of cobalamin. What secreted protein is targeted?|2|Intrinsic factor enables terminal ileal uptake.
Which sulfur-containing amino acid accumulates when B12-dependent remethylation fails?|1|Methionine synthase normally converts homocysteine to methionine.
In autoimmune atrophic gastritis, loss of acid feedback increases secretion of which G cell hormone?|3|Reduced acidity removes inhibition of antral gastrin release.
After ileal resection a urine organic acid profile is abnormal. Which dicarboxylic acid reflects impaired conversion toward succinyl-CoA?|0|Methylmalonate rises with impaired adenosylcobalamin function.
Posterior columns|Anterior horn|Cerebellar vermis|Optic chiasm|Lateral corticospinal tract
A patient with macrocytosis loses vibration sense at the toes. Which ascending pathway is injured?|0|Dorsal columns carry vibration and conscious proprioception.
The same nutritional syndrome produces spastic weakness and extensor plantar responses. Which descending tract is involved?|4|Subacute combined degeneration also affects lateral corticospinal fibers.
A patient sways only when the eyes close and has impaired joint position sense. Which spinal region is most implicated?|0|Visual compensation can conceal impaired proprioception until eye closure.
Which motor neuron location would instead explain fasciculations and segmental flaccid weakness without sensory loss?|1|Anterior horn injury produces lower motor neuron findings unlike typical combined degeneration.
With intact joint position sense, truncal ataxia even with eyes open suggests which midline structure?|2|The vermis coordinates axial balance. Sensory ataxia worsens disproportionately without vision.
Thymidylate synthase|Dihydrofolate reductase|Methionine synthase|Methylmalonyl-CoA mutase|ALA synthase
Methotrexate limits regeneration of tetrahydrofolate by inhibiting which enzyme?|1|DHFR reduces dihydrofolate back to tetrahydrofolate.
Which enzyme uses a folate derivative to convert dUMP to dTMP during erythroblast replication?|0|Thymidylate synthase uses methylene-THF for thymidine nucleotide production.
Which B12-dependent enzyme remains functional in isolated folate depletion and explains normal methylmalonate?|3|The mutase reaction requires B12 but no folate.
Which enzyme transfers a methyl group from methyl-THF to homocysteine using cobalamin?|2|Methionine synthase also releases THF for reuse.
A chemotherapy metabolite of 5-FU traps a folate-dependent enzyme in a complex with FdUMP. Which enzyme?|0|Inhibition of thymidylate synthase limits DNA synthesis.
Proximal jejunum|Terminal ileum|Folate|Cobalamin|Pyridoxine
Where is dietary folate primarily absorbed after deconjugation?|0|The proximal small bowel is important for folate uptake.
Pregnancy increases nucleotide demand. Which vitamin deficiency produces high homocysteine with normal methylmalonate and macrocytosis?|2|Folate supports one-carbon transfers needed for DNA replication.
A patient given folic acid alone has improving counts but progressive loss of position sense. Which deficiency may persist?|3|Folate may correct blood findings while B12-related neurologic injury continues.
Which vitamin is a cofactor for ALA synthase and can cause sideroblastic microcytosis when deficient?|4|B6 supports the first step of heme synthesis, distinct from folate-dependent DNA synthesis.
Several months of very poor intake cause megaloblastosis. Which vitamin supporting dTMP synthesis has smaller reserves than B12?|2|Folate stores last months whereas cobalamin reserves usually last years.
Glutamate to valine|Valine to glutamate|Glutamate to lysine|Beta chain deletion|Alpha chain deletion
Which substitution in mature beta globin creates the hydrophobic patch in HbS?|0|Valine replaces charged glutamate at beta 6, favoring deoxy-HbS polymerization.
Which beta 6 substitution produces HbC in a patient with compound HbSC disease?|2|Lysine replaces glutamate in HbC, whereas HbS has valine.
What amino acid correction at beta 6 would restore the normal sequence in an HbS chain?|1|Replacing valine with glutamate restores the normal charged residue.
A newborn has excess gamma tetramers. Which common gene lesion reduces their normal binding partner?|4|Alpha gene loss leaves excess gamma chains that form Hb Bart’s.
A missense variant changes coding DNA GAG to GTG at the sickle locus. What peptide change follows?|0|GAG encodes glutamate and GUG in mRNA encodes valine.
Higher HbF|Lower oxygen tension|Higher cellular HbS concentration|Loss of splenic function|Transient erythroid arrest
Why do many infants with HbSS remain well during their earliest months?|0|Fetal hemoglobin interferes with HbS polymer formation.
Which change during high-altitude exposure increases the fraction of polymer-prone hemoglobin?|1|Low oxygen favors deoxy-HbS.
Which intracellular change during dehydration shortens the delay before sickling even at similar oxygen tension?|2|Water loss concentrates HbS and accelerates polymer formation.
Nuclear remnants appear years after repeated splenic infarcts. What do these indicate?|3|Loss of splenic filtering allows Howell–Jolly bodies to remain.
A child with HbSS develops profound anemia with near-zero reticulocytes after parvovirus B19 infection. What explains the abrupt fall?|4|Loss of erythroid precursors stops replacement of short-lived red cells.
HbA|HbA2|HbF|HbH|Hb Bart’s
Microcytosis with normal ferritin and a high RBC count suggests beta trait. Which minor adult fraction is typically elevated?|1|HbA2 contains delta chains and often exceeds 3.5 percent in beta trait.
Which gamma-chain tetramer can be seen at birth with severe alpha deficiency?|4|Excess fetal gamma chains form Hb Bart’s.
Which beta-chain tetramer forms after infancy in three-gene alpha deletion disease?|3|Excess beta chains form unstable HbH.
Which normal adult fraction is absent in untreated, never-transfused beta-zero homozygosity?|0|HbA requires two beta chains and two alpha chains.
Which alpha-gamma fraction predominates in severe untransfused beta-zero thalassemia after infancy?|2|Persistent gamma production supplies HbF when beta chains are absent.
One alpha gene lost|Two alpha genes lost|Three alpha genes lost|Four alpha genes lost|Reduced beta synthesis
A silent alpha deletion carrier has three functional copies. Which lesion fits?|0|A single deletion usually has minimal hematologic effect.
Alpha trait with two functional genes in trans reflects what total loss?|1|One deletion on each chromosome leaves two active genes.
Chronic hemolysis with beta tetramers in an adult suggests which classic deletion pattern?|2|One working alpha gene is typical of deletional HbH disease.
Hydrops with almost entirely gamma tetramers suggests which deletion pattern?|3|Complete absence of alpha production prevents normal fetal hemoglobin assembly.
Which defect causes unpaired alpha chains to precipitate in erythroblasts in classic beta thalassemia?|4|Alpha chain excess damages precursors, causing ineffective erythropoiesis.
Ankyrin|G6PD|Pyruvate kinase|Beta globin|Glycoprotein Ib
A parent and child have DAT-negative spherocytes. Which protein connects band 3 to spectrin?|0|Ankyrin stabilizes vertical membrane attachments.
Which antioxidant pathway enzyme defect would instead produce bite cells after oxidant stress?|1|Low G6PD reduces NADPH and impairs glutathione recycling.
Which glycolytic enzyme deficiency causes ATP depletion and hereditary nonspherocytic hemolysis?|2|Red cells rely on glycolysis for ATP. Deficiency can produce echinocytes.
Which chain is affected in a qualitative hemoglobin disorder producing crescents instead of spheres?|3|A beta globin missense change produces HbS.
An autosomal dominant membrane disorder causes vesicle shedding. Which spectrin adaptor is a likely candidate?|0|Ankyrin defects weaken cytoskeleton attachment and reduce membrane area.
Increased osmotic fragility|Decreased osmotic fragility|Increased MCHC|Low reticulocyte count|Reduced EMA fluorescence
Compared with biconcave cells, spheres lyse in less dilute saline. What does this indicate?|0|Reduced spare membrane area limits swelling.
Which cytometric finding supports hereditary spherocytosis when a membrane dye binds less band 3 complex?|4|Eosin-5-maleimide binding is often reduced in this disorder.
Which red cell concentration index often rises with dense hereditary spherocytes?|2|Hemoglobin concentration per packed cell volume can rise with cellular dehydration.
A patient with stable hereditary hemolysis develops aplastic crisis. Which marrow response contrasts with baseline?|3|A temporary production failure removes the usual reticulocytosis.
Target cells in thalassemia tolerate more swelling than spheres. Which saline test change is expected?|1|Greater relative membrane area permits more swelling before rupture.
IgG|IgM|C3d|IgE|IgA
Which immunoglobulin usually coats red cells in warm autoimmune hemolysis at body temperature?|0|Splenic macrophages recognize Fc on bound IgG.
Which pentamer typically initiates cold agglutinin disease in cooler circulation?|1|IgM bridges cells and activates classical complement.
After cold antibody dissociates on warming, which complement fragment often remains detectable by DAT?|2|Complement coating can persist after IgM leaves.
A newborn has hemolysis from maternal antibody crossing the placenta. Which class mediates this transfer?|0|Placental Fc receptors transport IgG.
Which antibody class efficiently agglutinates red cells through its high valency in classic cold disease?|1|Pentameric IgM can crosslink many red cells.
Direct antiglobulin test|Indirect antiglobulin test|EMA binding|Hemoglobin fractionation|Serum ferritin
Which test detects immunoglobulin already bound to a patient’s circulating red cells?|0|DAT uses antihuman globulin on washed patient cells.
Which test screens plasma for antibodies that bind reagent red cells before transfusion?|1|The indirect method first incubates patient plasma with test cells.
Which test helps distinguish immune coating from a familial membrane defect when both films show spheres?|0|Positive DAT in the setting of hemolysis supports an immune mechanism.
A child has familial spherocytes and repeatedly negative immune testing. Which membrane study is useful next?|2|EMA binding evaluates membrane protein abnormalities.
Target cells and lifelong microcytosis prompt measurement of HbA2. Which study supplies this information?|3|Fractionation separates hemoglobin species and can support beta trait.
1 percent|2 percent|3 percent|4 percent|6 percent
Reticulocytes are 6 percent and hematocrit is 22.5 percent. Using 45 percent as normal, what is the corrected percentage before maturation adjustment?|2|Multiply 6 by 22.5 divided by 45.
Reticulocytes are 3 percent with hematocrit 30 percent. What corrected percentage uses a 45 percent reference?|1|The circulating red cell fraction is two thirds of reference, so 3 becomes 2.
Reticulocytes are 8 percent and hematocrit is half of reference. What is the corrected percentage?|3|Halving 8 gives 4 before accounting for early release.
A maturation factor of 2 gives a production index of 0.5. What was the corrected reticulocyte percentage?|0|Corrected percentage equals index times maturation factor, here 0.5 × 2 = 1%.
Reticulocytes measure 9 percent at a hematocrit of 30 percent. Correct to a reference of 45 percent.|4|Nine times two thirds gives six.
Marrow underproduction|Peripheral destruction|Recent acute bleeding|Recovery after iron replacement|Plasma volume expansion
Pancytopenia, low reticulocytes and a hypocellular marrow suggest which process?|0|Failure of precursor production depresses multiple lineages.
High LDH, indirect bilirubin and reticulocytes with low haptoglobin suggest what process?|1|Red cell breakdown releases LDH and hemoglobin while marrow compensates.
After a witnessed large hemorrhage, reticulocytes remain normal at two hours. Which event best explains anemia after fluid equilibration?|2|The marrow takes days to mount a response to acute blood loss.
A week after starting iron for low ferritin, reticulocytes rise as hemoglobin begins improving. What explains this?|3|Restoring substrate permits a burst of new red cell production.
Hemoglobin concentration falls after large crystalloid volumes without red cell loss. What explains this?|4|Dilution lowers concentration while total red cell mass remains unchanged.
Arterial oxygen content|Arterial oxygen tension|Oxygen saturation|Cardiac output|Oxygen extraction fraction
At unchanged saturation and PaO₂, which arterial measurement falls directly when hemoglobin halves?|0|Most arterial oxygen is bound to hemoglobin, so carrying capacity falls.
Which variable describes dissolved oxygen partial pressure measured by a blood gas electrode?|1|PaO₂ reflects dissolved oxygen tension independently of binding capacity.
Which variable estimates the fraction of available binding sites occupied by oxygen by routine pulse oximetry in uncomplicated anemia?|2|A high saturation can coexist with very low total oxygen content.
At fixed arterial content, increasing which flow variable increases systemic oxygen delivery?|3|Delivery is cardiac output times oxygen content with appropriate unit conversion.
If oxygen consumption stays constant while delivery falls, what ratio must rise?|4|Extraction equals consumption divided by delivery.
Right shift|Left shift|No affinity change|Lower PaO₂|Higher oxygen capacity
What hemoglobin dissociation curve shift occurs when 2,3-BPG increases during chronic anemia?|0|Stabilizing deoxyhemoglobin lowers affinity and promotes unloading.
Compared with adult hemoglobin, weaker binding of 2,3-BPG by fetal hemoglobin produces which shift?|1|Higher oxygen affinity favors uptake across the placenta.
If only hemoglobin concentration falls with pH, temperature and 2,3-BPG fixed, what happens to oxygen affinity?|2|Changing the number of carriers alone does not alter P50.
What shift results from increased local CO₂ and acidity in exercising muscle?|0|The Bohr effect facilitates release in acidic tissues.
What shift occurs at remaining available sites when carbon monoxide binds other heme sites?|1|CO stabilizes high affinity hemoglobin and impairs unloading in addition to occupying sites.
`)) {
  if (rest.length) {
    opts = [stem, key, why, ...rest];
    continue;
  }
  const id = bank.length,
    order = [0, 1, 2, 3, 4].sort(
      (a, b) => Math.sin(id * 7 + a * 31.7) - Math.sin(id * 7 + b * 31.7),
    );
  bank.push({
    id,
    t: Math.floor(id / 10),
    stem,
    why,
    options: order.map((i) => opts[i]),
    answer: order.indexOf(+key),
  });
}
const lessons = rows(`
Iron deficiency|Blood loss|Stores fall|Less heme|Small pale cells|Iron stores buffer ongoing losses. As supply dwindles, transferrin rises but fewer binding sites hold iron. New cells carry less hemoglobin. A broad size distribution reflects successive cohorts of cells.|Which binding pattern fits?|High TIBC, low saturation|Low TIBC, high saturation|High TIBC, high saturation
Anemia of inflammation|IL-6 rises|Hepcidin rises|Export falls|Iron trapped|Macrophages retain recycled iron and enterocytes release less. Inflammatory signals also blunt marrow output. Ferritin can rise even when precursors lack iron.|Which change frees stored iron?|More surface ferroportin|More hepcidin|Less surface ferroportin
Vitamin B12 deficiency|Poor uptake|Folate trapped|DNA slows|Large oval cells|Impaired methionine synthase limits usable folate. Impaired methylmalonyl-CoA mutase raises methylmalonate. Look for loss of vibration sense or gait changes even without anemia.|Which result favors B12 over folate deficiency with normal renal function?|High methylmalonate|High homocysteine alone|Large oval cells alone
Folate deficiency|Poor intake|Low THF pool|Less dTMP|Delayed nuclei|Low available folate disrupts thymidine synthesis. Cytoplasm matures ahead of nuclei. Poor intake, increased demand or antifolate medications can contribute. Check B12 before relying on folate alone.|Which finding fits isolated deficiency?|Normal methylmalonate|High methylmalonate|Loss of intrinsic factor
Sickle cell disease|Low oxygen|HbS polymers|Rigid cells|Flow impaired|Deoxygenated HbS aggregates through hydrophobic contacts. Repeated cycles damage membranes and shorten cell survival. Vascular obstruction contributes to pain. HbF interferes with polymer formation.|Which change delays polymer formation?|More HbF|More intracellular HbS|Less oxygen
Thalassemia|Chain deficit|Excess partners|Precursor loss|Microcytosis|Reduced globin production limits hemoglobin. Excess unmatched chains injure precursors. In beta trait the red cell count can be relatively high for the hemoglobin level and HbA2 often rises.|Which fraction contains delta chains?|HbA2|HbF|HbA
Hereditary spherocytosis|Weak anchors|Surface loss|Sphere forms|Splenic loss|Vertical protein connections hold the membrane against the cytoskeleton. Surface loss reduces deformability and limits swelling. Dense cells lack central pallor. Family history and a negative DAT support an inherited cause.|Which test signal often falls?|EMA binding|Osmotic fragility|MCHC
Warm autoimmune hemolysis|IgG coating|Fc recognition|Surface loss|Splenic loss|Macrophages remove portions of membrane or entire coated cells. Spheres can mimic a membrane disorder. Evidence of hemolysis together with a positive direct antiglobulin test supports an immune cause.|Which evidence best separates this from an inherited membrane defect?|IgG on red cells|Splenomegaly|High reticulocytes
Marrow response|Low delivery|Renal signal|Marrow output|Reticulocytes|Correct the reticulocyte percentage for anemia by multiplying by patient hematocrit divided by reference hematocrit. Divide again by a maturation factor for early release. A low index after sufficient time suggests an inadequate response.|Which factor reduces the calculated index?|Longer maturation time|Higher raw count|Higher patient hematocrit
Oxygen transport|Less Hb|Fewer sites|Less O₂ per dL|Less delivery*|Saturation describes occupancy. Content counts oxygen per volume. Delivery also depends on flow. *This pathway assumes fixed cardiac output, saturation and arterial oxygen tension.|What can remain normal in isolated severe anemia?|Pulse oximetry|Oxygen capacity|Hemoglobin concentration
Reading cell size|Small cohort|Large cohort|Mean near 90|Wide spread|MCV is an average in femtoliters. A high RDW signals size variation. Mixed deficiencies can hide behind a normal mean, so compare the film and nutrient studies.|Which index reflects dispersion?|RDW|MCV|MCHC
Heme breakdown|Heme|Biliverdin|Bilirubin|Liver uptake|Macrophages break down heme. Unconjugated bilirubin circulates on albumin before hepatic conjugation. Accelerated turnover can cause jaundice and pigment gallstones. Free intravascular hemoglobin consumes haptoglobin.|Which fraction rises with excess heme breakdown before conjugation?|Indirect bilirubin|Direct bilirubin only|Urinary conjugated bilirubin only
`);
const cases = rows(`
Maya Park · 20|“I used to run five miles. Now the library stairs wear me out.”|Her periods last eight days with heavy flow. She chews ice while studying. No family history of chronic anemia.|Hb 9.4 g/dL · MCV 70 fL · RDW 18% · ferritin 6 ng/mL · platelets 305 ×10⁹/L|Severely depleted stores and heavy bleeding fit. Ask about other sources of loss as well. Thalassemia alone would not explain ferritin of 6.
Daniel Reed · 58|“My hands are stiff again and I’m exhausted.”|Inflammatory arthritis has flared for three months. No reported bleeding. His sister has arthritis. Kidney function is preserved.|Hb 10.2 · MCV 84 · CRP elevated · serum iron 27 µg/dL · TIBC 190 µg/dL · ferritin 280 ng/mL|Low binding capacity and inflammation favor sequestration. Concurrent deficiency is still possible. Ferritin rises during inflammation.
June Bell · 63|“My feet feel padded. I’ve started leaving the hall light on.”|She has autoimmune thyroiditis and eats a varied diet. Her mother had vitiligo. Vibration sensation is reduced at both ankles.|Hb 8.9 · MCV 116 · low B12 · methylmalonate elevated · anti-intrinsic factor positive|Autoimmune loss of intrinsic factor impairs uptake. Neurologic findings and elevated methylmalonate distinguish this from isolated folate deficiency.
Ari Lane · 29|“I’m pregnant and even cooking makes me nauseated.”|Months of vomiting and inconsistent access to groceries. No prenatal supplementation or family anemia history. Normal vibration sense.|Hb 9.8 · MCV 108 · low folate · normal B12 and methylmalonate · high homocysteine|Increased demand plus limited intake has depleted folate. Homocysteine alone cannot distinguish the two megaloblastic deficiencies.
Micah Cole · 17|“My back and legs hurt like last time.”|Pain started after a long hot tournament. Prior episodes began in childhood. Both parents carry an abnormal beta globin allele.|Hb 8.1 · MCV 88 · reticulocytes 12% · indirect bilirubin high · HbS predominant, HbA absent, HbF present|Recurrent pain with hemolysis and predominant HbS supports sickle cell disease. Fractionation alone here cannot separate HbSS from every compound genotype.
Lea Tran · 23|“They keep telling me my cells are small. I feel fine.”|Repeated low MCV since adolescence. Her father has similar results. No heavy bleeding or dietary restriction.|Hb 11.1 · MCV 63 · RBC 5.9 ×10¹²/L · ferritin 90 ng/mL · HbA2 5.3%|Marked microcytosis with preserved stores, relatively high cell count and elevated HbA2 favors beta thalassemia trait.
Sam Ellis · 12|“My eyes go yellow when I get sick.”|His father had pigment stones at 19. Sam has a palpable spleen and intermittent jaundice since early childhood.|Hb 10 · MCV 83 · MCHC 37 g/dL · reticulocytes 9% · spherocytes · DAT negative · low EMA binding|Familial hemolysis and reduced membrane dye binding favor a membrane defect. Spheres alone cannot exclude immune hemolysis.
Nora Shah · 42|“I’m suddenly so tired. My partner noticed my eyes looked yellow.”|She has lupus and previously normal blood counts. No family history of jaundice or recent transfusion.|Hb 8.3 · MCV 99 · reticulocytes 11% · high LDH · low haptoglobin · spherocytes · DAT positive for IgG|Acquired hemolysis with IgG coating favors warm autoimmune disease. Reticulocytosis can increase the MCV.
`);
const photos = rows(`
blood|Iron_deficiency_anemia.jpg|Ed Uthman|by-sa/2.0|0|Which feature suggests low hemoglobin per cell?|Wide central pallor|Absent central pallor|Sickle forms|Pale centers occupying much of a red cell suggest hypochromia. Iron studies help establish the cause.
7|Microcytosis.jpg|Prof. Osaro Erhabor|CC0|1|Compare red cells with the white cell nucleus. Which pattern predominates?|Small red cells|Macro-ovalocytes|Sickling|Microcytosis can occur with iron restriction or impaired globin synthesis. The film alone cannot identify the cause.
0|Hypersegmented_Neutrophils_(36831145373).jpg|Ed Uthman|by/2.0|2|Which white cell clue accompanies the oval red cells?|Excess nuclear lobes|Auer rods|Smudge cells|Hypersegmented neutrophils suggest megaloblastic maturation. Test B12 and folate.
2|Hypersegmented_neutrophil.png|Paul Weisz Carrington, MD|PD|3|What process most likely explains the arrowed nuclear pattern in nutritional macrocytosis?|Impaired DNA synthesis|Globin precipitation|Antibody coating|Multiple linked lobes are a clue to disturbed nuclear maturation.
5|Sickle_cells.jpg|Dr Graham Beards|by-sa/3.0|4|What explains the curved, pointed cells?|Deoxy-HbS polymers|IgG coating|Low iron stores|Elongated crescents reflect sickling. Confirm the hemoglobin pattern by fractionation.
6|Delta_Beta_Thalassemia.jpg|Prof. Osaro Erhabor|by-sa/4.0|5|Which shape has central staining surrounded by a pale ring and outer rim?|Target cell|Spherocyte|Schistocyte|Target forms reflect relatively abundant membrane for the cell volume. They can occur in thalassemias and liver disease.
1|Hereditary_Spherocytosis_smear_2010-03-17.JPG|Paulo Henrique Orlandi Mourao|by-sa/3.0|6|Which morphology fits the small dense round cells?|Spherocytes|Target cells|Sickle cells|Surface loss creates spheres with little central pallor. Compare DAT and family history.
3|Target_cells_and_spherocytes.jpg|Dr Graham Beards|by-sa/3.0|7|Alongside the bull’s-eye forms, what are the compact red cells without a pale center?|Spherocytes|Teardrops|Fragments|Spherocytes can arise from immune or inherited mechanisms. Mixed shapes alone do not establish etiology.
8|Howell-Jolly_body.png|Paulo Henrique Orlandi Mourao and Mikael Häggström|by-sa/3.0|4|What is the single round inclusion indicated by the arrow?|Residual nuclear DNA|Diffuse ribosomal stippling|An entire leukocyte|A Howell–Jolly body is a nuclear remnant normally removed by the spleen.
9|Howell-Jolly_smear_2010-11-17.JPG|Paulo Henrique Orlandi Mourao|by-sa/3.0|6|After splenectomy, which lost function explains the small dark dots inside occasional red cells?|Pitting of nuclear remnants|Iron absorption|Erythropoietin secretion|Impaired filtering permits Howell–Jolly bodies to circulate.
`);
const plots = rows(`
Ferritin • ng/mL|6|20|150|TIBC • µg/dL|470|250|450|Which explanation fits?|Depleted stores|Iron sequestration alone|Iron overload|Low ferritin and high binding capacity indicate absolute deficiency.
Iron • µg/dL|24|60|170|TIBC • µg/dL|190|250|450|Which pattern fits an arthritis flare?|Inflammatory restriction|Pure iron depletion|Iron loading|Both iron and its binding capacity are low.
MCV • fL|116|80|100|MMA • µmol/L|1.2|0.08|0.4|Assuming normal kidney function, which nutrient is suspect?|B12|Iron|Folate alone|Macrocytosis with elevated methylmalonate favors B12 deficiency.
MCV • fL|108|80|100|Folate • ng/mL|1.4|4|20|Which process is most directly limited?|Thymidylate synthesis|Heme iron oxidation|Splenic filtration|Low folate and macrocytosis support impaired DNA synthesis.
HbS • %|88|0|0|HbF • %|10|0|2|In a symptomatic teenager which fraction can limit polymer formation?|HbF|HbS|Neither|Fetal hemoglobin reduces sickling despite predominant HbS.
MCV • fL|63|80|100|HbA2 • %|5.3|2|3.5|Which trait is favored with normal ferritin?|Beta thalassemia|Alpha trait alone|Sickle trait alone|Elevated HbA2 supports reduced beta synthesis.
MCHC • g/dL|37|32|36|Reticulocytes • %|9|0.5|2.5|Which film finding would fit familial hemolysis here?|Dense spheres|Hypersegmentation|Sickle forms|High MCHC with brisk replacement suggests checking for spherocytes.
LDH • U/L|750|120|250|Haptoglobin • mg/dL|8|30|200|What could explain both findings?|Hemolysis|Isolated folate sufficiency|Simple hemodilution|Released LDH rises while free hemoglobin consumes haptoglobin. Confirm with other markers.
Hematocrit • %|22.5|36|46|Reticulocytes • %|2|0.5|2.5|Correct the percentage to a hematocrit of 45%.|1%|2%|4%|The raw count looks normal but correction halves it.
Hb • g/dL|7|12|16|SaO₂ • %|99|95|100|With normal PaO₂, what has fallen?|Oxygen content|Binding affinity necessarily|Saturation|Nearly full occupancy cannot compensate for fewer carriers.
`);
