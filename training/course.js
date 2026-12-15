// Unit | teaching point | note with target bracketed | plain-language interpretation
// Term segments paired with their meanings | definition
const course =
  `Word anatomy|Start with the ending. A suffix often describes the condition. A root names the structure and a prefix can change the meaning. A joining vowel like o links parts and is often dropped before a vowel.|Exam shows [dermatitis] on both hands.|The skin on both hands is inflamed.
dermat:skin itis:inflammation|inflammation of the skin
arthr:joint algia:pain|joint pain
cardi/o:heart logy:study|study of the heart
nephr:kidney itis:inflammation|inflammation of the kidney
hepat/o:liver megaly:enlargement|enlargement of the liver
my:muscle algia:pain|muscle pain

Location & direction|Use the patient’s own left and right. Proximal means closer to a point of attachment and distal means farther away. Compare the prefixes below.|Swelling is [unilateral].|Only one side is swollen.
uni:one lateral:side|on one side
bi:two lateral:side|on both sides
sub:under cutaneous:skin|beneath the skin
intra:within venous:vein|within a vein
inter:between costal:ribs|between the ribs
peri:around orbital:eye-socket|around the eye socket

Heart & vessels|Rate and pressure are different measurements. Tachy- and brady- describe speed. Hyper- and hypo- indicate above and below a reference level.|Telemetry captured [bradycardia] overnight.|The monitor recorded a slow heart rate.
brady:slow cardia:heart-rate|a slow heart rate
tachy:fast cardia:heart-rate|a rapid heart rate
hyper:high tension:pressure|high blood pressure
hypo:low tension:pressure|low blood pressure
phleb:vein itis:inflammation|inflammation of a vein
cardi/o:heart megaly:enlargement|enlargement of the heart

Breathing|The ending -pnea concerns breathing. Separate what a person feels from what you count. Dyspnea describes discomfort and tachypnea describes rate.|Reports [dyspnea] while climbing stairs.|Climbing stairs makes breathing feel difficult.
dys:difficult pnea:breathing|shortness of breath
tachy:fast pnea:breathing|rapid breathing
brady:slow pnea:breathing|slow breathing
a:without pnea:breathing|a pause in breathing
bronch:bronchial-tube itis:inflammation|inflammation of the bronchial tubes
laryng:voice-box itis:inflammation|inflammation of the voice box

Digestion|Gastr- names the stomach and enter- refers to the intestine. When two roots appear together, read both before deciding which organs are involved.|History of [gastroenteritis] last week.|Last week the stomach and intestines were inflamed.
gastr:stomach itis:inflammation|inflammation of the stomach
gastr/o:stomach enter:intestine itis:inflammation|inflammation of the stomach and intestines
hepat:liver itis:inflammation|inflammation of the liver
dys:difficult phagia:swallowing|difficulty swallowing
col:colon itis:inflammation|inflammation of the colon
cholecyst:gallbladder itis:inflammation|inflammation of the gallbladder

Kidneys & bladder|The ending -uria concerns urine or urination. Volume, frequency, discomfort and urine contents are distinct observations.|Patient reports [dysuria] since yesterday.|Passing urine has hurt or been difficult since yesterday.
dys:painful-or-difficult uria:urination|painful or difficult urination
hemat:blood uria:urine|blood in urine
olig:little uria:urine|low urine output
poly:much uria:urine|excessive urine volume
protein:protein uria:urine|protein in urine
cyst:bladder itis:inflammation|inflammation of the bladder

Blood & metabolism|Read paired terms side by side. The middle part identifies what was measured. The prefix tells you which way the result moved.|Repeat testing confirmed [hypoglycemia].|The repeat test showed low blood sugar.
hypo:low glyc:glucose emia:blood-condition|low blood glucose
hyper:high glyc:glucose emia:blood-condition|high blood glucose
hypo:low kal:potassium emia:blood-condition|low blood potassium
hyper:high kal:potassium emia:blood-condition|high blood potassium
hypo:low natr:sodium emia:blood-condition|low blood sodium
hyper:high natr:sodium emia:blood-condition|high blood sodium

Nervous system|The suffix -pathy means disease or dysfunction. Distinguish weakness from paralysis and a symptom from a diagnosis.|Exam documents left [hemiparesis].|The left side of the body is weak.
hemi:half paresis:weakness|weakness on one side of the body
hemi:half plegia:paralysis|paralysis on one side of the body
neur:nerve algia:pain|pain along a nerve
neur/o:nerve pathy:disorder|a nerve disorder
encephal:brain itis:inflammation|inflammation of the brain
mening:protective-membranes itis:inflammation|inflammation of the membranes around the brain and spinal cord

Bones & muscles|Compare -algia for pain with -itis for inflammation. Pain alone does not establish inflammation. The suffix -plasty describes surgical repair or reconstruction.|Prior right knee [arthroplasty].|The right knee joint was surgically reconstructed or replaced.
arthr/o:joint plasty:repair|surgical reconstruction or replacement of a joint
arthr:joint itis:inflammation|inflammation of a joint
tendin:tendon itis:inflammation|inflammation of a tendon
my/o:muscle pathy:disorder|a muscle disorder
oste/o:bone penia:deficiency|lower than normal bone density
burs:fluid-sac itis:inflammation|inflammation of a cushioning sac near a joint

Eyes & ears|Ot- refers to the ear. In eye terms, distinguish the eyelid, conjunctiva, cornea and retina. An anatomic label alone cannot tell you the cause.|Assessment mentions [blepharitis].|The eyelids are inflamed.
blephar:eyelid itis:inflammation|inflammation of the eyelids
kerat:cornea itis:inflammation|inflammation of the cornea
conjunctiv:conjunctiva itis:inflammation|inflammation of the membrane covering the eye white and inner eyelids
retin/o:retina pathy:disorder|a disorder of the retina
ot:ear algia:pain|ear pain
ot:ear itis:inflammation|inflammation of the ear

Reproductive health|Ante- and post- describe timing relative to an event. Gravida counts pregnancies including the current one, regardless of outcome.|First visit for a [primigravida].|This is the patient’s first pregnancy.
primi:first gravida:pregnant-person|a person in their first pregnancy
multi:many gravida:pregnant-person|a person who has been pregnant more than once
ante:before partum:childbirth|before childbirth during pregnancy
post:after partum:childbirth|after childbirth
a:absent men:menstruation orrhea:flow|absence of menstrual periods
dys:painful men:menstruation orrhea:flow|painful menstrual periods

Procedures & records|Distinguish making an incision (-otomy), creating an opening (-ostomy) and removing a structure (-ectomy). A -gram is a recording. A -scope is an instrument.|Consent obtained for [gastroscopy].|The patient agreed to an examination inside the stomach with a scope.
gastr/o:stomach scopy:visual-exam|visual examination inside the stomach with a scope
gastr:stomach ectomy:removal|removal of part or all of the stomach
gastr/o:stomach tomy:incision|an incision into the stomach
gastr/o:stomach stomy:opening|creation of an opening into the stomach through the abdomen
electr/o:electric cardi/o:heart gram:record|a recording of the heart’s electrical activity
end/o:inside scope:instrument|an instrument for looking inside the body`
    .split("\n\n")
    .map((block, i) => {
      const [header, ...rows] = block.split("\n"),
        [title, lesson, note, translation] = header.split("|");
      const terms = rows.map((row) => {
        const [raw, meaning] = row.split("|"),
          parts = raw.split(" ").map((s) => s.split(":"));
        return {
          word: parts
            .map((p) => p[0])
            .join("")
            .replaceAll("/", ""),
          parts,
          meaning,
          i,
        };
      });
      return { title, lesson, note, translation, terms };
    });
