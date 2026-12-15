// Role | mentor | time | location | interests | scene | decision | best response | alternatives | teaching point | second task | impact | pathway | first step
const buildings = [
  "Hospital",
  "Science center",
  "Tech hub",
  "Business center",
  "Creative studio",
  "Chapel",
];
const interests = [
  "Listen to people",
  "Solve puzzles",
  "Use technology",
  "Organize a team",
  "Explain ideas",
  "Work with numbers",
];
const roles =
  `Patient access representative|Marisol|7:00 AM|3|04|Maya, a 20-year-old student, arrives doubled over with abdominal pain. “I left my insurance card at home. Can I still be seen?”|What do you say first?|I’ll alert the nurse now. We can sort out the paperwork later.|Let’s find your policy number first.|I can promise you won’t receive a bill.|Emergency evaluation comes first. Registration staff can help without promising a price.|Once care is underway, Maya privately confirms her birth date is April 9, 2006 and surname is Park. Which entry should you flag for correction?|Park · September 4, 2006|Park · April 9, 2006|Park · 04/09/2006 (US format)|The month and day were reversed. Flag the discrepancy for verification before linking records.|The nurse reaches Maya quickly and the team avoids a record mix-up.|Many roles start with a high school diploma and customer service training.|Practice explaining a complicated school form to a friend.
Emergency nurse|Andre|7:05 AM|0|03|Maya is waiting for an exam when she says, “I suddenly feel like I might pass out.” You’re shadowing me today.|What should you do as a visitor?|Tell me immediately and stay nearby if safe.|Ask her to walk to the desk.|Wait until I finish entering notes.|A sudden change needs prompt attention from the nurse. A student observer should get help.|The nurse asks what you heard. Choose a precise handoff.|Maya just said she felt faint while waiting.|Maya must be dehydrated.|She looked nervous earlier.|Her own words and timing tell the team what changed without guessing a diagnosis.|I reassess Maya right away and update the emergency clinician.|Complete an approved nursing program, pass the NCLEX-RN and meet state licensing requirements.|Ask a school counselor about anatomy courses and supervised hospital volunteering.
IT support specialist|Anika|7:10 AM|2|21|A nurse can’t print a wristband at desk 4. Desk 3 printed one a minute ago. Nobody should share passwords or send you patient details.|Which ticket gets us moving fastest?|Desk 4 wristband printer offline. Nearby printer works.|All hospital computers are down.|Ask the nurse for a screenshot of Maya’s chart.|Identify the affected device and scope. Keep patient details out of the ticket.|Desk 4 is assigned printer P4. Choose the device to check in our inventory.|P4 · Desk 4 · Offline|P3 · Desk 3 · Ready|P7 · Lab · Offline|Match the location and asset ID. Another offline device may be unrelated.|I restore the printer and verify it with a test label. The nurse can keep working at the bedside.|Entry routes include support certifications, community college and IT degrees. Requirements vary.|Volunteer with your school help desk and practice writing clear issue reports.
Diagnostic medical sonographer|Mei|7:45 AM|0|24|The clinician requests an ultrasound. Maya asks whether the machine uses X-rays.|Which explanation would help?|It uses sound waves and their echoes to make pictures.|It uses a small dose of X-rays.|It uses a camera that sees through skin.|A transducer sends and receives sound. The computer converts the returning echoes into an image.|In this simplified echo display, which return traveled the farthest in uniform tissue?|C   • ━━━━━━━━━  90 μs|A   • ━━━  30 μs|B   • ━━━━━━  60 μs|At the same sound speed, the longest round trip corresponds to the deepest reflector.|I capture the requested views for the interpreting clinician. Maya knows what to expect.|A sonography degree or appropriate certificate with clinical training is common. Employers often require certification.|Explore physics and ask a sonography program about its clinical placements.
Medical laboratory scientist|Eli|8:10 AM|1|15|I work behind the scenes. Two similar order numbers arrived together. Maya’s order is MP-4072, collection time 08:02.|Which label matches both printed fields?|MP-4072 · 08:02|MP-4027 · 08:02|MP-4072 · 07:02|Careful comparison catches transposed digits. In real practice, follow the laboratory’s full identification procedure.|The computer shows a second record with conflicting identifiers. What should we do?|Pause and notify the responsible team for resolution.|Choose the most recent record automatically.|Change the label to match the order.|Conflicts require formal verification. Guessing could send a result to the wrong person.|We resolve the mismatch before the clinical team receives Maya’s report.|A bachelor’s degree with clinical laboratory training is typical. California requires applicable state licensure.|Try chemistry and ask a laboratory science program about career visits.
Supply chain coordinator|Denise|8:40 AM|3|35|Imaging needs 18 unopened supply packs for today’s schedule. Six are on hand. Each carton holds four.|How many cartons cover the exact shortfall?|3 cartons|2 cartons|5 cartons|18 minus 6 leaves 12 packs. Divide by four.|The first appointment after Maya is at 9:15. Which delivery meets the need?|12 packs at 9:05|16 packs at 9:30|8 packs at 9:00|The team needs all 12 before the next appointment. Both quantity and timing matter.|The imaging team stays on schedule without ordering excess inventory.|Some inventory roles offer on-the-job training. Logistics analysts often earn a bachelor’s degree.|Organize supplies for an event and compare estimates to actual use.
Hospital chaplain|Luis|9:10 AM|5|04|Maya’s sister says, “I’m scared. I don’t really go to church.” I support people of many beliefs.|How would you make space for her?|Would you like company or some quiet time?|I know exactly what you’re feeling.|I’ll start a prayer for you now.|Ask permission and let her choose what support means.|She asks you to stay. “I can’t stop thinking about what might happen.” What would you say?|What feels hardest about waiting right now?|Everything will turn out fine.|Let’s avoid thinking about that.|An open question gives her control. Reassurance cannot guarantee an outcome.|She tells us she wants help reaching a relative. We make space for a private call.|Many hospital chaplains complete graduate theological or spiritual care study and supervised clinical pastoral education. Certification requirements vary.|Interview a chaplain about supporting people with beliefs different from their own.
Health communication designer|Nia|10:00 AM|4|42|Maya’s family got lost between the lobby and imaging. I’m redesigning the signs. The elevator is on the right and imaging is on floor 2.|Pick the clearest sign.|Imaging · Floor 2 · Elevators →|Diagnostic modalities · Upper level|→|Combine a destination, floor and directional cue. A symbol alone can be ambiguous.|How could we help visitors who cannot distinguish red from green?|Add text and distinct shapes to each colored route.|Use two more shades of green.|Print the color key in smaller type.|Use multiple cues and test them with visitors.|Our prototype gives families a route they can follow without relying on color alone.|Graphic design programs and portfolios are common routes. Accessibility and health literacy skills matter.|Redesign a confusing school sign and test it with someone unfamiliar with the building.
Patient financial counselor|Erin|11:30 AM|3|05|Maya says, “I work part time. I’m worried I’ll have to drop a class to pay for this visit.”|How would you begin?|Can we talk privately about assistance options and what matters to you?|I guarantee the hospital will waive the bill.|Ask your sister to pay before we discuss it.|Create privacy, acknowledge the concern and explain options without promising eligibility.|A fictional estimate lists $600 allowed and $450 expected from insurance. What amount might remain before assistance?|$150 estimate|$450 final bill|$600 guaranteed balance|Subtract the expected payment from the allowed amount. The actual balance depends on claim processing and assistance.|Maya leaves with a contact and an application instead of a promise nobody can keep.|Employers may accept a high school diploma with billing experience. Some prefer college coursework or certification.|Practice explaining a sample budget in plain language.
Revenue cycle analyst|Ben|1:15 PM|3|51|I review claim records after care is documented. In our practice ledger Maya has one imaging visit. Each line should have a unique service ID.|Which pair deserves a duplicate check?|IMG-71 · IMG-71|IMG-71 · LAB-71|IMG-71 · IMG-17|Matching service IDs warrant investigation. Similar amounts alone do not establish a duplicate.|One $240 charge was exported twice. The current total is $620. What would the total be after a verified correction?|$380|$480|$860|Subtract just the extra line. A charge total is different from what the patient will owe.|I send the verified discrepancy for correction before a claim goes out.|Health information, finance and business analytics are common routes. Billing experience can lead to analyst roles.|Learn spreadsheet filters and find duplicates in a mock event budget.
HR recruiter|Tasha|2:30 PM|3|30|This morning’s rush exposed a gap at registration. We need an evening teammate who can explain forms and protect privacy.|What should we include in the hiring exercise?|Give every applicant the same fictional form and scoring guide.|Score candidates on whether they know someone here.|Give each applicant a different task and compare speed.|A consistent job-related task helps the team evaluate relevant skills fairly.|The rubric awards two points for clarity and two for privacy. Which candidate scores highest?|C · Clarity 2 · Privacy 2|A · Clarity 2 · Privacy 1|B · Clarity 0 · Privacy 2|C scores four. Apply the same criteria and offer appropriate accommodations.|The team has comparable evidence for the next hiring step. Future patients may spend less time waiting.|A bachelor’s degree in HR, business or a related field is typical for HR specialists.|Help a club create fair criteria for choosing volunteers.
Public health analyst|Gabriel|4:00 PM|1|54|Maya needed help finding imaging. I study anonymous visitor surveys to see whether other people had the same problem.|Which group reported the highest rate of trouble finding care?|North · 8 of 20|East · 12 of 60|West · 15 of 100|North is 40%, East 20% and West 15%. Compare proportions instead of counts.|Only 20 people answered in North. How should we share the finding?|Report the small sample and invite more feedback.|Say all North residents struggle with directions.|Conclude that signs caused every delay.|A small survey is a starting point. It cannot prove the cause of delays.|Nia tests a new sign with more visitors. Maya’s experience helps shape the next design.|Public health, statistics or related bachelor’s programs can lead to entry roles. Some analyst roles require graduate training.|Take statistics and compare survey results using both counts and percentages.`
    .split("\n")
    .map((row, i) => {
      const [
        name,
        mentor,
        time,
        place,
        tags,
        scene,
        q,
        a,
        b,
        c,
        why,
        q2,
        d,
        e,
        f,
        why2,
        impact,
        path,
        tryIt,
      ] = row.split("|");
      return {
        i,
        name,
        mentor,
        time,
        place: +place,
        tags,
        scene,
        tasks: [
          [q, a, b, c, why],
          [q2, d, e, f, why2],
        ],
        impact,
        path,
        tryIt,
      };
    });
