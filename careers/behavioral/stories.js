const depts = [
  "Counseling and Family Sciences",
  "Psychology",
  "Social Work and Social Ecology",
];
const cfs = "counseling-and-family-sciences/";
const stories = [
  {
    job: "Child life specialist",
    mentor: "Sofía",
    dept: 0,
    place: "Pediatric clinic",
    hook: "Help a child feel ready",
    skill: "Play & teaching",
    peer: 1,
    programs: [["Child Life Specialist MS", cfs + "ms-child-life-specialist"]],
    work: "I use play to help children understand what is happening in a hospital. Between visits I plan activities with nurses and document what helped.",
    client: "Mateo, 8",
    line: "Will the breathing test hurt? Can Bear do it first?",
    scene:
      "The clinician has explained a breathing test. Mateo keeps his bear close. Sofía invites you to help him prepare.",
    choices: [
      [
        "Let Bear go first in a pretend test.",
        "He sits Bear upright. “I’ll be the coach!”",
        "His idea gives him a role in a situation he can’t control.",
      ],
      [
        "Ask Mateo what he remembers from last time.",
        "“Everybody watched me. I didn’t know when to start.”",
        "His concern is about being watched. You can ask who he wants nearby.",
      ],
      [
        "Tell him brave kids go first.",
        "He hides Bear behind his back. “What if I can’t?”",
        "He may hear that fear is a failure. Try giving him a choice.",
      ],
    ],
    task: "Build a practice routine",
    hint: "Choose two cards in order. Start by learning what Mateo wants, then let him participate.",
    cards: [
      "Ask if he wants to watch or coach",
      "Promise it will be easy",
      "Let him give Bear the start signal",
      "Choose for him to save time",
    ],
    answer: [0, 2],
    tip: "Permission comes first. A real choice lets Mateo practice safely with a toy.",
    effect:
      "Mateo teaches Bear the signal. Sofía tells the team that Mateo wants a countdown before his turn.",
    route:
      "After a bachelor’s degree, explore child development coursework and supervised experience. LLU’s MS includes a practicum and internship. Check separate child life certification requirements.",
    action:
      "Create a three-picture guide to a first day at school. Ask a younger student which step is confusing.",
    ask: "What experiences with children help students prepare for a child life internship?",
  },
  {
    job: "Clinical counselor",
    mentor: "Malik",
    dept: 0,
    place: "Community counseling office",
    hook: "Listen when life feels heavy",
    skill: "Listening & coping",
    peer: 3,
    programs: [["Counseling MS", cfs + "counseling-ms-online"]],
    work: "I help people name what is hard and choose changes that matter to them. I also write notes, consult colleagues and check progress over time.",
    client: "Elena",
    line: "I lie down and my mind starts listing everything that could go wrong.",
    scene:
      "Elena has just finished work. She has ten minutes before her bus and wants to talk about nighttime worry.",
    choices: [
      [
        "“You’re exhausted, and it’s hard to switch off.”",
        "“Exactly. Everyone tells me to relax.”",
        "Reflecting the feeling made room for Elena to explain.",
      ],
      [
        "“What would a better evening look like?”",
        "“I’d like to enjoy reading with Mateo again.”",
        "You helped Elena choose a goal in her own words.",
      ],
      [
        "“Have you tried going to bed earlier?”",
        "“I already do. That’s when it starts.”",
        "Advice came before understanding. Ask what she has tried.",
      ],
    ],
    task: "Turn a wish into a shared goal",
    hint: "Elena says she misses reading with Mateo. Choose two steps that keep the decision with her.",
    cards: [
      "Set a bedtime for her",
      "Ask which evening feels manageable",
      "Promise the worry will disappear",
      "Ask how she wants to check back",
    ],
    answer: [1, 3],
    tip: "A shared goal starts with her priorities and leaves room to review the experience.",
    effect:
      "Elena picks a short story for Thursday evening. Malik asks what she wants to talk about next visit.",
    route:
      "A bachelor’s degree comes before graduate counseling training. LLU offers an online MS. California clinical licensure also requires supervised experience and exams.",
    action:
      "In a club meeting, summarize someone’s idea and ask if you understood correctly before offering a suggestion.",
    ask: "How do students learn to listen before offering solutions?",
  },
  {
    job: "Marriage & family therapist",
    mentor: "Grace",
    dept: 0,
    place: "Family services clinic",
    hook: "Understand both sides of an argument",
    skill: "Relationships & patterns",
    peer: 5,
    programs: [
      ["Marital and Family Therapy MS", cfs + "ms-marital-and-family-therapy"],
      ["Advanced DMFT", cfs + "dmft-marital-and-family-therapy"],
    ],
    work: "I help people notice how they respond to one another. I prepare for sessions, listen to different viewpoints and practice new conversations with families.",
    client: "Elena and her sister",
    line: "Elena says, “I text because I worry.” Her sister replies, “Every text feels like a test.”",
    scene:
      "Both sisters agreed to meet. Elena leaves early for work. Her sister helps Mateo get ready for school.",
    choices: [
      [
        "Ask the sister what she does when the phone buzzes.",
        "“I wait to reply because I’m frustrated. Then she texts again.”",
        "You found a repeating pattern. Each response makes sense from one point of view.",
      ],
      [
        "Ask what both sisters want for Mateo.",
        "“We both want him to feel safe getting to school.”",
        "A shared goal can give them a place to start.",
      ],
      [
        "Decide which sister is being unreasonable.",
        "They turn toward Grace. “Whose side are you on?”",
        "Choosing sides can make it harder to understand the relationship.",
      ],
    ],
    task: "Map the morning loop",
    hint: "Start after Elena sends a worried message. Arrange the next three moments. Her sister feels mistrusted and takes longer to answer.",
    cards: [
      "Elena sends another text",
      "Her sister feels checked up on",
      "Her sister delays replying",
      "The school changes its hours",
    ],
    answer: [1, 2, 0],
    tip: "A feeling leads to a delayed reply. The silence increases Elena’s worry and the loop repeats.",
    effect:
      "Grace draws the loop. The sisters agree to try one message after breakfast and check how it feels for both.",
    route:
      "Explore a bachelor’s degree followed by a qualifying master’s program, supervised practice and state licensing exams. The DMFT is an advanced option.",
    action:
      "Draw the sequence of events in a fictional disagreement. Describe each person’s perspective without choosing a winner.",
    ask: "How do students practice working with more than one person in the room?",
  },
  {
    job: "Clinical psychologist",
    mentor: "Rafael",
    dept: 1,
    place: "Behavioral assessment clinic",
    hook: "Investigate a pattern carefully",
    skill: "Assessment & evidence",
    peer: 1,
    programs: [
      ["Clinical Psychology PsyD", "psychology/clinical-psychology-psyd"],
      ["Clinical Psychology PhD", "psychology/clinical-psychology-phd"],
    ],
    work: "I combine interviews, assessment tools and research to understand problems and provide therapy. Writing reports and explaining uncertainty are important parts of my week.",
    client: "Elena",
    line: "I’m losing my place at work. Maybe I’m just bad at my job.",
    scene:
      "Elena has been checking on Mateo during the night. Rafael wants to understand when her concentration changed.",
    choices: [
      [
        "“When did it get harder to focus?”",
        "“Around the second emergency visit. I started waking up a lot.”",
        "Timing gives us a hypothesis to explore.",
      ],
      [
        "“What happens after a night with more sleep?”",
        "“I can usually finish the morning orders.”",
        "Comparing different days can help us ask a better question.",
      ],
      [
        "“We already know what’s causing this.”",
        "“But some nights I sleep fine and still feel foggy.”",
        "Closing the question too early can hide exceptions.",
      ],
    ],
    task: "Read a three-day diary",
    hint: "Monday · 4 hours of sleep, 3 missed details. Tuesday · 7 hours, 1 missed detail. Wednesday · 5 hours, 2 missed details. Select the supported observation, then the next question.",
    cards: [
      "The diary proves a disorder",
      "Fewer hours went with more misses here",
      "What else differed across shifts?",
      "Sleep explains every error",
    ],
    answer: [1, 2],
    tip: "A short diary can suggest a pattern. Workload, health and other factors still need exploration.",
    effect:
      "Rafael explains the pattern without labeling Elena. They agree to look at work demands and sleep together.",
    route:
      "Explore undergraduate psychology, statistics and research, followed by doctoral clinical training. LLU offers a PsyD and a PhD. Practice also requires licensing steps.",
    action:
      "Compare two headlines about the same study. Highlight which claims the evidence actually supports.",
    ask: "How do research, clinical placements and assessment training differ between the PsyD and PhD?",
  },
  {
    job: "Social worker",
    mentor: "Aisha",
    dept: 2,
    place: "Community resource office",
    hook: "Make help easier to reach",
    skill: "Advocacy & access",
    peer: 2,
    programs: [
      [
        "Social Work MSW",
        "social-work-and-social-ecology/master-social-work-msw",
      ],
      [
        "Social Work with Criminal Justice",
        "social-work-and-social-ecology/combined-degrees/msw-and-ms-criminal-justice",
      ],
      [
        "Advanced DSW",
        "social-work-and-social-ecology/doctor-social-work-dsw-online",
      ],
    ],
    work: "I help people navigate care, support families and advocate for changes to services. I spend time coordinating with agencies and checking that referrals actually worked.",
    client: "Elena",
    line: "The refill was ready for nine days. By the time I got off work the pharmacy was closed.",
    scene:
      "Elena shares a car with her sister. She worries a housing complaint could put their apartment at risk.",
    choices: [
      [
        "“Which problem would you like help with today?”",
        "“The refill. I need a way to pick it up after work.”",
        "She sets the priority. Other concerns can stay on the agenda.",
      ],
      [
        "“May we discuss delivery costs together?”",
        "“Yes, as long as I decide whether to sign up.”",
        "Asking permission keeps Elena in charge of the next step.",
      ],
      [
        "Offer to call the landlord immediately.",
        "“Please don’t. I’m worried about losing the apartment.”",
        "Her concern matters. Ask what feels safe before contacting anyone.",
      ],
    ],
    task: "Find a workable pickup plan",
    hint: "Elena leaves work at 6 PM. She has no spare money this week and wants to approve any arrangement. Choose a feasible option, then confirm consent.",
    cards: [
      "Desk pickup by 5 PM",
      "Authorize delivery without asking",
      "Free evening drop-off at 7 PM",
      "Confirm the time and ask before booking",
    ],
    answer: [2, 3],
    tip: "A service only helps if it fits the family’s hours, budget and preferences.",
    effect:
      "Elena chooses evening delivery. Aisha schedules a check-in to see whether the medication arrived.",
    route:
      "Many social work roles begin with a bachelor’s degree. LLU offers an MSW and advanced study. Clinical social work licensure requires additional supervised experience and exams.",
    action:
      "Map how a student without a car could reach a community resource after school. Check hours and the return trip.",
    ask: "What kinds of field placements let students work with families and communities?",
  },
  {
    job: "Family researcher",
    mentor: "Priya",
    dept: 0,
    place: "University research team",
    hook: "Ask questions that change services",
    skill: "Research & design",
    peer: 3,
    programs: [
      [
        "Systems, Families, and Couples PhD",
        cfs + "phd-systems-families-and-couples",
      ],
    ],
    work: "I work with families to design studies, analyze patterns and share findings. Much of the job involves revising questions and checking whose voices are missing.",
    client: "Community advisory group",
    line: "If you only ask people who make it to the clinic, how will you hear from people who can’t?",
    scene:
      "Families like Elena’s helped inspire a study of clinic hours. You see only simulated group totals. No private family records are shared.",
    choices: [
      [
        "Invite feedback through community partners at different times.",
        "“Evening options would include more parents who work.”",
        "How people are invited affects who gets represented.",
      ],
      [
        "Ask parents to help write the questions.",
        "“Can we ask about transport too?”",
        "Families bring knowledge that improves the study design.",
      ],
      [
        "Interview only the first people in the waiting room.",
        "“You’d miss people who couldn’t get there.”",
        "Convenience can introduce selection bias.",
      ],
    ],
    task: "Compare appointment patterns",
    hint: "Morning · 8 missed visits out of 40. Evening · 6 out of 15. Choose the larger proportion, then a responsible conclusion.",
    cards: [
      "Morning · 20%",
      "Evening · 40%",
      "Evening hours cause missed visits",
      "Ask how the two groups differed",
    ],
    answer: [1, 3],
    tip: "Six of fifteen is a larger share than eight of forty. The groups may face different barriers.",
    effect:
      "Priya takes the finding back to families before recommending any schedule change.",
    route:
      "Start with undergraduate research and statistics. Explore graduate study and LLU’s research doctorate in family systems. Research training and clinical licensure have different requirements.",
    action:
      "Design a three-question survey about library hours. Identify one group your survey might miss.",
    ask: "Can students help a faculty member with a community-based research project?",
  },
  {
    job: "Substance use counselor",
    mentor: "Daniel",
    dept: 0,
    place: "Recovery support program",
    hook: "Support someone considering change",
    skill: "Motivation & autonomy",
    peer: 1,
    programs: [
      [
        "Drug and Alcohol Counseling Certificate",
        cfs + "certificate-programs/drug-and-alcohol-counseling-certificate",
      ],
    ],
    work: "I help adults explore what they want to change and connect them with a care team. I also coordinate referrals, run groups and review progress.",
    client: "Jordan · a separate adult client",
    line: "I miss playing music with my friends. I’m worried about my drinking, but I don’t want a lecture.",
    scene:
      "Jordan chose to visit a community program. Daniel invites you to listen for what matters to Jordan.",
    choices: [
      [
        "“What do you miss about playing music?”",
        "“Having something to look forward to. I want that again.”",
        "You heard a personal reason for change.",
      ],
      [
        "“Would you like to talk through what worries you?”",
        "“Yes. I keep missing rehearsals.”",
        "Asking permission lets Jordan set the pace.",
      ],
      [
        "“I can tell you exactly what you have to do.”",
        "“That’s the lecture I was worried about.”",
        "An invitation leaves more room for honest conversation.",
      ],
    ],
    task: "Practice a reflection",
    hint: "Jordan would like to reconnect with friends. Choose a reflection, then a question that leaves the decision with Jordan.",
    cards: [
      "“Being part of the band matters to you.”",
      "“Why can’t you just show up?”",
      "“What support would you like to explore?”",
      "“I’ll decide what you need.”",
    ],
    answer: [0, 2],
    tip: "Reflect what you heard, then invite Jordan to choose a next step with professional support.",
    effect:
      "Jordan asks Daniel about a follow-up conversation with the care team.",
    route:
      "LLU’s certificate is for advanced learners. It requires a relevant bachelor’s degree plus qualifying professional licensure or enrollment in an eligible graduate licensure program. Other training routes vary.",
    action:
      "Practice reflecting a fictional character’s reasons for change. Leave treatment planning to qualified professionals.",
    ask: "Which graduate programs qualify for this certificate and how does supervised fieldwork work?",
  },
];
