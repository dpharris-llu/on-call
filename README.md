# On Call

[Choose a shift](https://dpharris-llu.github.io/on-call/)
[Inside the lab](https://dpharris-llu.github.io/on-call/laboratory/) includes a simulated slide viewer, blood count and quality review, surgical pathology and a laboratory management activity. See laboratory/#sources for image licenses. Run tests/laboratory.py against a local server via GAME_URL.

[Behavioral health career discovery](https://dpharris-llu.github.io/on-call/careers/behavioral/) has seven mentor activities, a comparison tool and a local passport. Use #host for group demonstrations. The QR code in scan.png points to this GitHub Pages URL.

[After the rain](https://dpharris-llu.github.io/on-call/home-visit/) follows a public health nurse through Elena’s apartment and a neighborhood walk. Four follow-ups illustrate decisions. All plans use the same fictional ED and inpatient counts. Run `GAME_URL=http://localhost:8093/ python3 tests/home_visit.py` with the server running.

[A Day in the Life of…](https://dpharris-llu.github.io/on-call/careers/) is a standalone career discovery game. The careers directory can be published at any static web root.

[Public Health Practice](https://dpharris-llu.github.io/on-call/public-health/) starts The Missing Inhalers, a fictional community assessment. Model assumptions appear in the debrief.

[Clinical Training Center](https://dpharris-llu.github.io/on-call/training/) is independent of clinical shifts. The first module includes 12 medical terminology lessons. Progress is local to the browser. Run `python3 tests/training.py` with the server running.


Fictional teaching simulations for discussion. Clinical and local faculty review is pending. The cases and feedback are public. Do not enter patient or student records.

| Link | Profession | Encounter |
| --- | --- | --- |
| [Behavioral health](https://dpharris-llu.github.io/on-call/?unit=behavioral) | Social work, clinical psychology or marriage and family therapy | Elena · Before the next rain |
| [ER triage](https://dpharris-llu.github.io/on-call/?unit=triage) | Triage nurse | 12 adults in three groups with two reassessments |
| [Emergency](https://dpharris-llu.github.io/on-call/?unit=ed) | Registered nurse | Maria Alvarez |
| [Medical ward](https://dpharris-llu.github.io/on-call/?unit=ward) | Registered nurse | Leon Brooks |
| [Emergency ophthalmology](https://dpharris-llu.github.io/on-call/?unit=eye) | Ophthalmologist | Daniel Reed |
| [Cardiology](https://dpharris-llu.github.io/on-call/?unit=cardio) | Cardiologist | Emi Tanaka |
| [Medical ward consult](https://dpharris-llu.github.io/on-call/?unit=rt) | Respiratory therapist | Leon Brooks |
| [Blantyre ward](https://dpharris-llu.github.io/on-call/?unit=blantyre) | Registered nurse | Thandiwe Banda |

Each link starts a separate browser session. The two Leon perspectives share the same patient background. Their decisions are independent.

The triage exercise adapts the adult [Interagency Integrated Triage Tool](https://www.who.int/tools/triage) for three priority levels. It does not teach ESI. Run `python3 tests/triage.py` alongside the existing browser tests.

## Run locally

From the repository root run `python3 -m http.server 8093 --bind 127.0.0.1` and visit http://127.0.0.1:8093/. The browser fetches JSON and JPEG files over HTTP. Opening index.html from the filesystem will not work.

With Python Playwright and Chromium installed, run `python3 tests/play.py` while the local server is running. Set GAME_URL to test another host with a trailing slash. The test plays every assignment at two viewport widths and checks the image decoders.

## Edit and deploy

GitHub Pages serves the root of main. No bundler, API or secrets are required. Serve the same static directory tree on another host to migrate.

- index.html contains the page structure. CSS lives in css/game.css.
- js/start.js resolves unit names, loads the selected JSON and installs the shared navigation and safety scripts. js/emergency.js and js/inpatient.js handle different encounter types. js/respiratory.js supplies additional choices and feedback for respiratory therapy.
- environments/ contains regional scenes. Each scene has a destination, coordinates in image percentages, and optional observations. scenarios/ contains patient scenes and dialogue. respiratory.json overlays Leon’s case for the consult.
- assets/ holds individual JPEGs. To change one picture, replace its file and check the hotspot coordinates. Image paths resolve relative to the site root via js/start.js.

Keep sequential changes to scripts and their JSON in one release. After deployment confirm the Pages build succeeded and use the public links above. To roll back, revert the release commit on main and verify the Pages build again.

## Ophthalmology teaching references

- [National Eye Institute, Retinal Detachment](https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/retinal-detachment) covers symptoms, urgent evaluation and dilated examination.
- [American Society of Retina Specialists, Retinal Detachment](https://www.asrs.org/patients/retinal-diseases/6/retinal-detachment) covers retinal tears, risk factors, OCT and repair.
- [American Family Physician, Eye Emergencies](https://www.aafp.org/pubs/afp/issues/2020/1101/p539.html) discusses assessment and referral.

The patient, exam results, interaction sequence and handoff criteria are fictional teaching choices. The portrait is illustrative. This scenario awaits ophthalmology faculty review.

## Ophthalmology image credits

The photographs are independent teaching examples from different individuals. They are not images of the fictional patient. Both JPEGs are redistributed unchanged. Viewer overlays and contrast are rendered separately. The teaching annotation is ungraded and awaits specialist review.

- Study A, [Distacco di retina](https://commons.wikimedia.org/wiki/File:Distacco_di_retina.jpg) by Rocco1963, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The study A overlay is also offered under CC BY-SA 4.0.
- Study B, [Fundus photograph of normal left eye](https://commons.wikimedia.org/wiki/File:Fundus_photograph_of_normal_left_eye.jpg) by Mikael Häggström, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
- The symptom illustration and central OCT diagram are original educational schematics. Neither is a diagnostic test result.
