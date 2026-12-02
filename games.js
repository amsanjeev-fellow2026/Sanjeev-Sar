/* =====================================================================
   AMSanjeev Games: the list of games. This is the ONLY file you edit
   to add a game. The page sorts itself by class, subject and unit.

   To add a game, copy this block, paste it inside GAMES = [ ... ]
   (before the closing ]), and change the words:

   {
     id: "place-value-park",          // short, unique, no spaces
     title: "Place Value Park",
     cls: "4",                        // "4", "5" or "all"
     subject: "maths",                // maths, science, sst, english, reading, culture
     unit: "Unit 1 · Name from the textbook",
     url: "https://amsanjeev-fellow2026.github.io/your-repo/",
     color: "#2563eb",                // button colour
     mode: "Team game",
     line: "One short line about the game.",
     about: "Two or three sentences about how it is played.",
     features: ["4 levels", "Teacher menu"]
   },

   "art" (a drawing) is optional. Without it the card gets a coloured cover.
   Units appear in the order their first game appears in this list,
   so keep textbook order.
   ===================================================================== */
const CLASSES = [{"id": "4", "name": "Grade 4", "note": "Following the Grade 4 textbooks"}, {"id": "5", "name": "Grade 5", "note": "In textbook unit order"}, {"id": "all", "name": "Every class", "note": "Use with any grade"}];
const SUBJECTS = [{"id": "maths", "name": "Maths", "icon": "📐", "color": "#2563eb"}, {"id": "science", "name": "Science", "icon": "🔬", "color": "#15803d"}, {"id": "sst", "name": "Social Science", "icon": "🌍", "color": "#b45309"}, {"id": "english", "name": "English", "icon": "📖", "color": "#7c3aed"}, {"id": "reading", "name": "Reading Fluency", "icon": "🗣️", "color": "#be185d"}, {"id": "culture", "name": "Class Culture", "icon": "🤝", "color": "#0f766e"}];
const UNIT_NOTES = {"Unit 1 · Geometry": "Angles and fractals.", "Unit 2 · Numbers": "Square numbers and Chapter 2 practice.", "Roman numerals": "Two games: first break the code, then discover the rules.", "Five-frame number sense": "Two games for seeing a number at a glance.", "Unit 1 · Food": "Nutrition, spoilage, preservation and healthy habits.", "Unit 1 · Ancient Excavation": "Dig sites, artefacts and early civilisations.", "Unit 2 · Hydrosphere": "Earth’s water, and how to protect it.", "Unit 3 · Continents of the World": "A journey across all seven."};

const GAMES = [
{
  id: "geometry-showdown",
  title: "Geometry Showdown",
  cls: "5",
  subject: "maths",
  unit: "Unit 1 · Geometry",
  url: "https://amsanjeev-fellow2026.github.io/geometry_showdown/",
  color: "#5a2bb8",
  mode: "Solo or class game",
  line: "Save the Shape Kingdom.",
  about: "Rebuild the kingdom through lines and rays, building angles, complementary and supplementary pairs and a fractal forest. Students drag, sort and turn an angle arm, then take the Royal Geometry Test. Play solo, or load a class so students take turns.",
  features: ["5 places and a final test", "Complementary and supplementary angles", "Fractals", "Solo or class mode", "Points, gems and badges"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A right angle split into two angles, a fractal triangle and a ray\"><rect width=\"640\" height=\"360\" fill=\"#2b1a6e\"/><circle cx=\"50\" cy=\"40\" r=\"3\" fill=\"#fff\"/><circle cx=\"190\" cy=\"70\" r=\"3\" fill=\"#fff\"/><circle cx=\"300\" cy=\"30\" r=\"3\" fill=\"#fff\"/><circle cx=\"430\" cy=\"60\" r=\"3\" fill=\"#fff\"/><circle cx=\"600\" cy=\"40\" r=\"3\" fill=\"#fff\"/><circle cx=\"570\" cy=\"200\" r=\"3\" fill=\"#fff\"/><circle cx=\"300\" cy=\"170\" r=\"3\" fill=\"#fff\"/><path d=\"M70 250V90A160 160 0 0 1 208.6 170Z\" fill=\"#38e8ff\"/><path d=\"M70 250L208.6 170A160 160 0 0 1 230 250Z\" fill=\"#ff4f9a\"/><path d=\"M70 60V250H265M70 250L226 160\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M70 228h22v22\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\"/><path d=\"M470 60L590 268H350Z\" fill=\"#ffd23f\"/><path d=\"M410 164H530L470 268Z\" fill=\"#2b1a6e\"/><path d=\"M440 112h60l-30 52z\" fill=\"#2b1a6e\"/><path d=\"M380 216h60l-30 52z\" fill=\"#2b1a6e\"/><path d=\"M500 216h60l-30 52z\" fill=\"#2b1a6e\"/><circle cx=\"360\" cy=\"320\" r=\"7\" fill=\"#2ee6a6\"/><path d=\"M360 320H590l-16-10m16 10-16 10\" fill=\"none\" stroke=\"#2ee6a6\" stroke-width=\"6\" stroke-linecap=\"round\"/><g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\"><rect x=\"30\" y=\"298\" width=\"180\" height=\"42\" rx=\"21\" fill=\"#ffd23f\" stroke=\"#12202f\" stroke-width=\"4\"/><text x=\"120.0\" y=\"326\" font-size=\"20\" fill=\"#12202f\">Shape Rescue</text></g></svg>"
},

{
  id: "slice-rush",
  title: "Slice Rush",
  cls: "5",
  subject: "maths",
  unit: "Unit 1 · Geometry",
  url: "https://amsanjeev-fellow2026.github.io/Slice-Rush/",
  color: "#0e7c86",
  mode: "Solo game",
  line: "Fill the tray with exactly the right slices.",
  about: "Customers order trays of exactly 90° or 180°. Tap angle slices to fill the tray with no gap and no overflow. Some customers ask for a particular kind of slice, such as an acute or an obtuse one. Every served order shows the angle sum, and you have three lives to get through ten orders.",
  features: ["Acute, right, obtuse, straight", "Corner tray 90° and straight tray 180°", "10 orders, 3 lives", "Chill mode with no timer", "Teacher controls"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A semicircular tray filled with a 50 degree and a 90 degree slice, leaving a gap marked with a question mark\"><rect width=\"640\" height=\"360\" fill=\"#e9eef4\"/><path d=\"M96 318A224 224 0 0 1 544 318Z\" fill=\"#12263f\"/><path d=\"M320 318L530.0 318.0A210 210 0 0 0 455.0 157.1Z\" fill=\"#1fd1b9\" stroke=\"#12263f\" stroke-width=\"4\"/><path d=\"M320 318L455.0 157.1A210 210 0 0 0 159.1 183.0Z\" fill=\"#ff4d8d\" stroke=\"#12263f\" stroke-width=\"4\"/><path d=\"M320 318L159.1 183.0A210 210 0 0 0 110.0 318.0Z\" fill=\"#fff\" fill-opacity=\".12\" stroke=\"#9fb3d1\" stroke-width=\"4\" stroke-dasharray=\"10 8\"/><g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#0b1530\"><text x=\"438\" y=\"271\" font-size=\"34\">50°</text><text x=\"309\" y=\"196\" font-size=\"34\">90°</text><text x=\"198\" y=\"289\" font-size=\"52\" fill=\"#e8f0ff\">?</text></g><circle cx=\"320\" cy=\"318\" r=\"12\" fill=\"#ffc533\" stroke=\"#0b1530\" stroke-width=\"3\"/><rect x=\"24\" y=\"22\" width=\"168\" height=\"44\" rx=\"22\" fill=\"#fff\" stroke=\"#c5d0dd\" stroke-width=\"2\"/><text x=\"108\" y=\"52\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"22\" fill=\"#12263f\">Order 3 of 10</text><g transform=\"translate(552 44)\"><path d=\"M0 14S-22 -2 -22 -16a11 11 0 0 1 22 -7a11 11 0 0 1 22 7C22 -2 0 14 0 14z\" fill=\"#ff4d5e\"/></g></svg>"
},

{
  id: "angle-factory",
  title: "Angle Factory",
  cls: "5",
  subject: "maths",
  unit: "Unit 1 · Geometry",
  url: "https://amsanjeev-fellow2026.github.io/Angle-Factory/",
  color: "#c2410c",
  mode: "Solo game",
  line: "Fix the factory with four angle games.",
  about: "Aim the laser cannon at the right robot, bank a shot off the mirror, find the missing angle against the clock, or spot the point, line, line segment and ray. Each game runs ten rounds with three lives, and the last rounds go blind with no angle readout.",
  features: ["4 game modes", "Drag or tap to aim", "Missing angles on 90° and 180°", "Point, line, segment, ray", "Teacher controls"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A laser cannon aiming at a robot along a ruler of angle marks\"><rect width=\"640\" height=\"360\" fill=\"#0b1b30\"/><line x1=\"40\" y1=\"310\" x2=\"600\" y2=\"310\" stroke=\"#4a6a9e\" stroke-width=\"4\"/><line x1=\"420\" y1=\"310\" x2=\"436\" y2=\"310\" stroke=\"#7f9cc8\" stroke-width=\"3\"/><text x=\"460\" y=\"316\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"16\" fill=\"#9fb3d1\">0°</text><line x1=\"412\" y1=\"250\" x2=\"428\" y2=\"246\" stroke=\"#7f9cc8\" stroke-width=\"3\"/><text x=\"451\" y=\"246\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"16\" fill=\"#9fb3d1\">15°</text><line x1=\"389\" y1=\"195\" x2=\"403\" y2=\"187\" stroke=\"#7f9cc8\" stroke-width=\"3\"/><text x=\"424\" y=\"181\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"16\" fill=\"#9fb3d1\">30°</text><line x1=\"353\" y1=\"147\" x2=\"364\" y2=\"136\" stroke=\"#7f9cc8\" stroke-width=\"3\"/><text x=\"381\" y=\"125\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"16\" fill=\"#9fb3d1\">45°</text><line x1=\"305\" y1=\"111\" x2=\"313\" y2=\"97\" stroke=\"#7f9cc8\" stroke-width=\"3\"/><text x=\"325\" y=\"82\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"16\" fill=\"#9fb3d1\">60°</text><line x1=\"250\" y1=\"88\" x2=\"254\" y2=\"72\" stroke=\"#7f9cc8\" stroke-width=\"3\"/><text x=\"260\" y=\"55\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"16\" fill=\"#9fb3d1\">75°</text><line x1=\"190\" y1=\"80\" x2=\"190\" y2=\"64\" stroke=\"#7f9cc8\" stroke-width=\"3\"/><text x=\"190\" y=\"46\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"16\" fill=\"#9fb3d1\">90°</text><line x1=\"190\" y1=\"310\" x2=\"435\" y2=\"104\" stroke=\"#ff3b6b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"190\" y1=\"310\" x2=\"435\" y2=\"104\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"190\" y1=\"310\" x2=\"236\" y2=\"271\" stroke=\"#ffc533\" stroke-width=\"20\" stroke-linecap=\"round\"/><circle cx=\"190\" cy=\"310\" r=\"32\" fill=\"#ff7a2f\"/><g transform=\"translate(471 96)\"><rect x=\"-34\" y=\"-28\" width=\"68\" height=\"56\" rx=\"14\" fill=\"#9fb8d9\" stroke=\"#e8f0ff\" stroke-width=\"3\"/><rect x=\"-3\" y=\"-46\" width=\"6\" height=\"18\" fill=\"#e8f0ff\"/><circle cy=\"-48\" r=\"7\" fill=\"#ff4d5e\"/><circle cx=\"-14\" cy=\"-2\" r=\"8\" fill=\"#0b1530\"/><circle cx=\"14\" cy=\"-2\" r=\"8\" fill=\"#0b1530\"/><circle cx=\"-14\" cy=\"-2\" r=\"3\" fill=\"#4be08a\"/><circle cx=\"14\" cy=\"-2\" r=\"3\" fill=\"#4be08a\"/></g><text x=\"550\" y=\"190\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"56\" fill=\"#ffc533\">40°</text><text x=\"550\" y=\"222\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"18\" fill=\"#9fb3d1\">Hit the robot!</text></svg>"
},

{
  id: "square-quest",
  title: "Square Quest",
  cls: "5",
  subject: "maths",
  unit: "Unit 2 · Numbers",
  url: "https://amsanjeev-fellow2026.github.io/Square-Quest/",
  color: "#c2570a",
  mode: "Class game",
  line: "Build it. Discover it. Square it!",
  about: "Explore Number City across six zones: match arrays to equations, recall square facts, find the missing number, spot square patterns, solve real-world missions and build a square tile by tile on a grid. Every answer comes with an explanation, hints are there when needed, and each zone earns up to three stars. Play solo, in pairs or in teams.",
  features: ["Grades 4 to 6", "6 zones", "Solo, pair or team", "Learn-first mode and hints", "Practise your mistakes", "Class setup and teacher controls"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A four by four square of orange tiles on grid paper beside the equation 4 squared equals 16\">\n<defs><pattern id=\"sq-grid\" width=\"32\" height=\"32\" patternUnits=\"userSpaceOnUse\"><rect width=\"32\" height=\"32\" fill=\"#f4f8ff\"/><path d=\"M32 0H0V32\" fill=\"none\" stroke=\"#cfe0ff\" stroke-width=\"1.5\"/></pattern></defs>\n<rect width=\"640\" height=\"360\" fill=\"url(#sq-grid)\"/>\n<g fill=\"#ff8a00\" stroke=\"#10233f\" stroke-width=\"3\">\n<rect x=\"60\" y=\"76\" width=\"52\" height=\"52\" rx=\"6\"/><rect x=\"118\" y=\"76\" width=\"52\" height=\"52\" rx=\"6\"/><rect x=\"176\" y=\"76\" width=\"52\" height=\"52\" rx=\"6\"/><rect x=\"234\" y=\"76\" width=\"52\" height=\"52\" rx=\"6\"/>\n<rect x=\"60\" y=\"134\" width=\"52\" height=\"52\" rx=\"6\"/><rect x=\"118\" y=\"134\" width=\"52\" height=\"52\" rx=\"6\"/><rect x=\"176\" y=\"134\" width=\"52\" height=\"52\" rx=\"6\"/><rect x=\"234\" y=\"134\" width=\"52\" height=\"52\" rx=\"6\"/>\n<rect x=\"60\" y=\"192\" width=\"52\" height=\"52\" rx=\"6\"/><rect x=\"118\" y=\"192\" width=\"52\" height=\"52\" rx=\"6\"/><rect x=\"176\" y=\"192\" width=\"52\" height=\"52\" rx=\"6\"/><rect x=\"234\" y=\"192\" width=\"52\" height=\"52\" rx=\"6\"/>\n<rect x=\"60\" y=\"250\" width=\"52\" height=\"52\" rx=\"6\"/><rect x=\"118\" y=\"250\" width=\"52\" height=\"52\" rx=\"6\"/><rect x=\"176\" y=\"250\" width=\"52\" height=\"52\" rx=\"6\"/><rect x=\"234\" y=\"250\" width=\"52\" height=\"52\" rx=\"6\"/>\n</g>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#10233f\">\n<rect x=\"340\" y=\"84\" width=\"250\" height=\"64\" rx=\"32\" fill=\"#1d4ed8\"/><text x=\"465\" y=\"128\" font-size=\"30\" fill=\"#fff\">4 × 4</text>\n<text x=\"465\" y=\"226\" font-size=\"78\">4² = 16</text>\n<text x=\"465\" y=\"282\" font-size=\"22\" fill=\"#1d4ed8\">4 rows, 4 columns</text>\n</g></svg>"
},

{
  id: "square-kolam",
  title: "Square Kolam",
  cls: "5",
  subject: "maths",
  unit: "Unit 2 · Numbers",
  url: "https://amsanjeev-fellow2026.github.io/SQUARE-KOLAM/",
  color: "#b8321f",
  mode: "Team game",
  line: "Draw a number. Fill the kolam. Square it!",
  about: "A smartboard game for square numbers. Students are called at random from the class, draw a card from the bowl and work out its square or its root. Every right answer adds rice-flour dots to a growing kolam, and the brass thali keeps each team's score. Choose a bowl of 9 or 12, or go on a root hunt to work backwards from the square.",
  features: ["Grades 4 to 6", "3 games: Bowl of 9, Bowl of 12, Root hunt", "2 to 4 teams", "Teams load from your class code", "Every student plays equally"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A kolam of rice-flour dots forming a square of 16 beside the equation 4 squared equals 16, on a dark floor\">\n<rect width=\"640\" height=\"360\" fill=\"#171329\"/>\n<g fill=\"#f6efdd\" opacity=\".35\"><circle cx=\"40\" cy=\"40\" r=\"3\"/><circle cx=\"120\" cy=\"320\" r=\"3\"/><circle cx=\"600\" cy=\"50\" r=\"3\"/><circle cx=\"560\" cy=\"310\" r=\"3\"/></g>\n<g fill=\"#f6efdd\">\n<circle cx=\"80\" cy=\"88\" r=\"9\"/><circle cx=\"130\" cy=\"88\" r=\"9\"/><circle cx=\"180\" cy=\"88\" r=\"9\"/><circle cx=\"230\" cy=\"88\" r=\"9\"/>\n<circle cx=\"80\" cy=\"138\" r=\"9\"/><circle cx=\"130\" cy=\"138\" r=\"9\"/><circle cx=\"180\" cy=\"138\" r=\"9\"/><circle cx=\"230\" cy=\"138\" r=\"9\"/>\n<circle cx=\"80\" cy=\"188\" r=\"9\"/><circle cx=\"130\" cy=\"188\" r=\"9\"/><circle cx=\"180\" cy=\"188\" r=\"9\"/><circle cx=\"230\" cy=\"188\" r=\"9\"/>\n<circle cx=\"80\" cy=\"238\" r=\"9\"/><circle cx=\"130\" cy=\"238\" r=\"9\"/><circle cx=\"180\" cy=\"238\" r=\"9\"/><circle cx=\"230\" cy=\"238\" r=\"9\"/>\n</g>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\">\n<rect x=\"330\" y=\"70\" width=\"250\" height=\"56\" rx=\"28\" fill=\"#f2b01e\"/><text x=\"455\" y=\"108\" font-size=\"28\" fill=\"#2b1a12\">Bowl of 9</text>\n<text x=\"455\" y=\"218\" font-size=\"72\" fill=\"#f2b01e\">4² = 16</text>\n<text x=\"455\" y=\"266\" font-size=\"22\" fill=\"#f6efdd\">draw a number, make its square</text>\n</g></svg>"
},

{
  id: "playwise",
  title: "PLAYWISE",
  cls: "5",
  subject: "maths",
  unit: "Unit 2 · Numbers",
  url: "https://amsanjeev-fellow2026.github.io/playwise/",
  color: "#7566D9",
  mode: "Student practice",
  line: "Learn, play, improve.",
  about: "Grade 5 Maths, Chapter 2 \"Numbers\", made for phones. Students sign in with their name and roll number, take an adaptive 5-question quiz and play the Tile Factory game. They earn XP and badges, build a learning profile and can follow a live leaderboard. Teachers get a dashboard, homework and a points tracker.",
  features: ["Grade 5, Chapter 2 Numbers", "Adaptive 5-question quiz", "Tile Factory game", "XP and badges", "Learning profile", "Teacher dashboard and homework", "Points tracker", "Live leaderboard"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A phone-style quiz card with five progress dots, a grid of number tiles, an XP bar and a gold star badge\">\n<rect width=\"640\" height=\"360\" fill=\"#7566D9\"/>\n<rect x=\"60\" y=\"40\" width=\"250\" height=\"280\" rx=\"24\" fill=\"#fff\"/>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\"><text x=\"185\" y=\"96\" font-size=\"22\" fill=\"#3b2f7a\">Question 3 of 5</text><text x=\"185\" y=\"170\" font-size=\"54\" fill=\"#12202f\">48 &#247; 6</text></g>\n<g fill=\"#e3defa\"><circle cx=\"125\" cy=\"116\" r=\"8\"/><circle cx=\"155\" cy=\"116\" r=\"8\"/><circle cx=\"185\" cy=\"116\" r=\"8\"/><circle cx=\"215\" cy=\"116\" r=\"8\"/><circle cx=\"245\" cy=\"116\" r=\"8\"/></g>\n<g fill=\"#ffc83d\"><circle cx=\"125\" cy=\"116\" r=\"8\"/><circle cx=\"155\" cy=\"116\" r=\"8\"/><circle cx=\"185\" cy=\"116\" r=\"8\"/></g>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"24\" text-anchor=\"middle\"><rect x=\"84\" y=\"200\" width=\"94\" height=\"44\" rx=\"14\" fill=\"#f1eefc\"/><text x=\"131\" y=\"231\" fill=\"#3b2f7a\">6</text><rect x=\"192\" y=\"200\" width=\"94\" height=\"44\" rx=\"14\" fill=\"#3b2f7a\"/><text x=\"239\" y=\"231\" fill=\"#fff\">8</text><rect x=\"84\" y=\"256\" width=\"94\" height=\"44\" rx=\"14\" fill=\"#f1eefc\"/><text x=\"131\" y=\"287\" fill=\"#3b2f7a\">7</text><rect x=\"192\" y=\"256\" width=\"94\" height=\"44\" rx=\"14\" fill=\"#f1eefc\"/><text x=\"239\" y=\"287\" fill=\"#3b2f7a\">9</text></g>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"26\" text-anchor=\"middle\" fill=\"#12202f\"><rect x=\"350\" y=\"52\" width=\"68\" height=\"68\" rx=\"14\" fill=\"#ffc83d\"/><text x=\"384\" y=\"97\">12</text><rect x=\"430\" y=\"52\" width=\"68\" height=\"68\" rx=\"14\" fill=\"#fff\"/><text x=\"464\" y=\"97\">24</text><rect x=\"510\" y=\"52\" width=\"68\" height=\"68\" rx=\"14\" fill=\"#fff\"/><text x=\"544\" y=\"97\">36</text><rect x=\"350\" y=\"132\" width=\"68\" height=\"68\" rx=\"14\" fill=\"#fff\"/><text x=\"384\" y=\"177\">8</text><rect x=\"430\" y=\"132\" width=\"68\" height=\"68\" rx=\"14\" fill=\"#d94452\"/><text x=\"464\" y=\"177\" fill=\"#fff\">48</text><rect x=\"510\" y=\"132\" width=\"68\" height=\"68\" rx=\"14\" fill=\"#fff\"/><text x=\"544\" y=\"177\">60</text></g>\n<rect x=\"350\" y=\"232\" width=\"228\" height=\"16\" rx=\"8\" fill=\"#5a4cc0\"/><rect x=\"350\" y=\"232\" width=\"150\" height=\"16\" rx=\"8\" fill=\"#ffc83d\"/>\n<text x=\"350\" y=\"276\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"20\" fill=\"#fff\">120 XP</text>\n<path d=\"M544 262l9 18 20 3-14 14 3 20-18-10-18 10 3-20-14-14 20-3z\" fill=\"#ffc83d\" stroke=\"#12202f\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n</svg>"
},

{
  id: "zor-lagake",
  title: "Zor Lagake Maths",
  cls: "all",
  subject: "maths",
  unit: "Practice and revision",
  url: "https://amsanjeev-fellow2026.github.io/Zor-Lagake-Maths/",
  color: "#0b7bc9",
  mode: "Team game",
  line: "A tug of war for the four operations.",
  about: "Two teams, one rope, and a separate question for each side. Pick the operations and difficulty, name your teams and shout a chant before the countdown. A right answer pulls the rope your way. A wrong answer hands the point to the other team. Get ahead by six to win.",
  features: ["Addition, subtraction, multiplication, division", "Easy, medium, hard", "Two teams", "5 music tracks"],
  art: "<svg viewBox=\"95 55 450 270\" role=\"img\" aria-label=\"Two teams, blue and red, pulling a rope with a flag at the centre line\">\n          <defs>\n            <g id=\"tug-person\">\n              <ellipse cx=\"10\" cy=\"56\" rx=\"48\" ry=\"5\" fill=\"#12202f\" opacity=\".08\"/>\n              <line x1=\"-8\" y1=\"-4\" x2=\"-34\" y2=\"52\" stroke=\"#111\" stroke-width=\"15\" stroke-linecap=\"round\"/>\n              <line x1=\"-8\" y1=\"-4\" x2=\"30\" y2=\"52\" stroke=\"#111\" stroke-width=\"15\" stroke-linecap=\"round\"/>\n              <ellipse cx=\"-38\" cy=\"55\" rx=\"12\" ry=\"6\" fill=\"#12202f\"/>\n              <ellipse cx=\"36\" cy=\"55\" rx=\"12\" ry=\"6\" fill=\"#12202f\"/>\n              <line x1=\"22\" y1=\"-62\" x2=\"-8\" y2=\"-2\" stroke=\"currentColor\" stroke-width=\"34\" stroke-linecap=\"round\"/>\n              <line x1=\"24\" y1=\"-56\" x2=\"58\" y2=\"-2\" stroke=\"currentColor\" stroke-width=\"11\" stroke-linecap=\"round\"/>\n              <circle cx=\"58\" cy=\"-1\" r=\"6\" fill=\"#f0b27a\"/>\n              <circle cx=\"34\" cy=\"-92\" r=\"15\" fill=\"#f0b27a\"/>\n              <path d=\"M18 -96 a16 16 0 0 1 32 0 z\" fill=\"#1b1b1b\"/>\n              <path d=\"M20 -98 h28\" stroke=\"#fff\" stroke-width=\"2.5\" stroke-dasharray=\"4 3\"/>\n            </g>\n          </defs>\n          <rect width=\"320\" height=\"360\" fill=\"#dcefff\"/>\n          <rect x=\"320\" width=\"320\" height=\"360\" fill=\"#fde3e3\"/>\n          <rect y=\"274\" width=\"640\" height=\"86\" fill=\"#fff\" opacity=\".6\"/>\n          <line x1=\"320\" y1=\"24\" x2=\"320\" y2=\"336\" stroke=\"#12202f\" stroke-width=\"3\" stroke-dasharray=\"12 10\" opacity=\".5\"/>\n          <line x1=\"170\" y1=\"215\" x2=\"470\" y2=\"215\" stroke=\"#12202f\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n          <g style=\"color:#1d6fd8\">\n            <use href=\"#tug-person\" transform=\"translate(150 215)\"/>\n            <use href=\"#tug-person\" transform=\"translate(250 215)\"/>\n          </g>\n          <g style=\"color:#e03a2a\">\n            <use href=\"#tug-person\" transform=\"translate(490 215) scale(-1 1)\"/>\n            <use href=\"#tug-person\" transform=\"translate(390 215) scale(-1 1)\"/>\n          </g>\n          <path d=\"M320 218 l-9 32 l9 -7 l9 7 z\" fill=\"#d62f2f\"/>\n        </svg>"
},

{
  id: "penalty-shootout",
  title: "Dream Team Penalty Shootout",
  cls: "all",
  subject: "maths",
  unit: "Practice and revision",
  url: "https://amsanjeev-fellow2026.github.io/Dream-Team-Penalty-Shootout/",
  color: "#0b6b2e",
  mode: "Team game",
  line: "A penalty shootout for maths revision.",
  about: "Teams take turns choosing a spot in the goal. Behind every square is a question, and the harder squares are worth more points. A right answer scores a goal. A wrong answer is saved or goes off target. Hidden cards, lifelines, music and crowd sounds keep the whole class cheering.",
  features: ["Numbers, measurement, time, mixed", "Easy, medium, hard", "2 to 4 teams", "4 music tracks", "Rules page and lifelines"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A football goal with a numbered grid, a goalkeeper diving and a ball on the penalty spot\">\n          <defs>\n            <g id=\"pen-keeper\">\n              <line x1=\"-8\" y1=\"20\" x2=\"-22\" y2=\"62\" stroke=\"#111\" stroke-width=\"12\" stroke-linecap=\"round\"/>\n              <line x1=\"8\" y1=\"20\" x2=\"26\" y2=\"58\" stroke=\"#111\" stroke-width=\"12\" stroke-linecap=\"round\"/>\n              <rect x=\"-18\" y=\"-30\" width=\"36\" height=\"56\" rx=\"10\" fill=\"#ff7a00\"/>\n              <line x1=\"-14\" y1=\"-22\" x2=\"-52\" y2=\"-52\" stroke=\"#ff7a00\" stroke-width=\"11\" stroke-linecap=\"round\"/>\n              <line x1=\"14\" y1=\"-22\" x2=\"50\" y2=\"-56\" stroke=\"#ff7a00\" stroke-width=\"11\" stroke-linecap=\"round\"/>\n              <circle cx=\"-54\" cy=\"-54\" r=\"9\" fill=\"#22d3ee\"/>\n              <circle cx=\"52\" cy=\"-58\" r=\"9\" fill=\"#22d3ee\"/>\n              <circle cx=\"0\" cy=\"-48\" r=\"14\" fill=\"#f0b27a\"/>\n            </g>\n          </defs>\n          <rect width=\"640\" height=\"360\" fill=\"#0f8a3c\"/>\n          <g fill=\"#0b6b2e\"><rect x=\"80\" width=\"80\" height=\"360\"/><rect x=\"240\" width=\"80\" height=\"360\"/><rect x=\"400\" width=\"80\" height=\"360\"/><rect x=\"560\" width=\"80\" height=\"360\"/></g>\n          <rect x=\"140\" y=\"44\" width=\"360\" height=\"200\" fill=\"#0a2e18\" opacity=\".55\"/>\n          <g stroke=\"#fff\" stroke-opacity=\".35\" stroke-width=\"1.5\">\n            <line x1=\"260\" y1=\"44\" x2=\"260\" y2=\"244\"/><line x1=\"380\" y1=\"44\" x2=\"380\" y2=\"244\"/>\n            <line x1=\"140\" y1=\"110\" x2=\"500\" y2=\"110\"/><line x1=\"140\" y1=\"177\" x2=\"500\" y2=\"177\"/>\n          </g>\n          <g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"34\" fill=\"#ffc83d\" text-anchor=\"middle\" opacity=\".9\">\n            <text x=\"200\" y=\"90\">1</text><text x=\"320\" y=\"90\">2</text><text x=\"440\" y=\"90\">3</text>\n            <text x=\"200\" y=\"157\">4</text><text x=\"440\" y=\"157\">6</text>\n            <text x=\"200\" y=\"224\">7</text><text x=\"320\" y=\"224\">8</text><text x=\"440\" y=\"224\">9</text>\n          </g>\n          <rect x=\"140\" y=\"44\" width=\"360\" height=\"200\" fill=\"none\" stroke=\"#fff\" stroke-width=\"9\"/>\n          <use href=\"#pen-keeper\" transform=\"translate(300 190) rotate(-28)\"/>\n          <ellipse cx=\"320\" cy=\"318\" rx=\"44\" ry=\"9\" fill=\"#12202f\" opacity=\".25\"/>\n          <circle cx=\"320\" cy=\"296\" r=\"24\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"3\"/>\n          <polygon points=\"320,282 333,291 328,306 312,306 307,291\" fill=\"#12202f\"/>\n        </svg>"
},

{
  id: "math-champion",
  title: "Who Wants to Be a Math Champion?",
  cls: "all",
  subject: "maths",
  unit: "Practice and revision",
  url: "https://amsanjeev-fellow2026.github.io/Who-Wants-to-Be-a-Math-Champion-/",
  color: "#2a2491",
  mode: "Solo game",
  line: "A quiz-show climb through 15 questions.",
  about: "One player takes the hot seat and climbs five levels, from easy Rookie questions to tough Champion word problems. Finish a level to earn a badge and unlock a reward: bonus time, double points, refilled lifelines, and unlimited time in the final level. Stuck? Use 50:50, Ask a Friend or Flip the Question.",
  features: ["15 questions, 5 levels", "Numbers, patterns, measurement, time, geometry, data", "A reward after every level", "3 lifelines", "Timer on or off"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A quiz question in a gold hexagon with four answer choices and three lifelines\">\n<defs>\n<radialGradient id=\"mc-bg\" cx=\"50%\" cy=\"38%\" r=\"78%\"><stop offset=\"0\" stop-color=\"#3a34b8\"/><stop offset=\".55\" stop-color=\"#1d1873\"/><stop offset=\"1\" stop-color=\"#0b0840\"/></radialGradient>\n<linearGradient id=\"mc-gold\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffe9a8\"/><stop offset=\".5\" stop-color=\"#e0a526\"/><stop offset=\"1\" stop-color=\"#8f5f0c\"/></linearGradient>\n<linearGradient id=\"mc-ok\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3fdc78\"/><stop offset=\"1\" stop-color=\"#128a3c\"/></linearGradient>\n</defs>\n<rect width=\"640\" height=\"360\" fill=\"url(#mc-bg)\"/>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\">\n<polygon points=\"136.0,48 504.0,48 544,88.0 504.0,128 136.0,128 96,88.0\" fill=\"url(#mc-gold)\"/>\n<polygon points=\"136.0,52 504.0,52 540,88.0 504.0,124 136.0,124 100,88.0\" fill=\"#14107a\"/>\n<text x=\"320\" y=\"103\" text-anchor=\"middle\" font-size=\"42\" font-weight=\"800\" fill=\"#fff\">7 &#215; 8 = ?</text>\n<polygon points=\"92.0,150 290.0,150 316,176.0 290.0,202 92.0,202 66,176.0\" fill=\"url(#mc-gold)\"/><polygon points=\"92.0,153 290.0,153 313,176.0 290.0,199 92.0,199 69,176.0\" fill=\"#14107a\"/><text x=\"100\" y=\"184\" font-size=\"24\" font-weight=\"800\" fill=\"#fff\"><tspan fill=\"#f97316\">A:</tspan> 54</text><polygon points=\"350.0,150 548.0,150 574,176.0 548.0,202 350.0,202 324,176.0\" fill=\"url(#mc-gold)\"/><polygon points=\"350.0,153 548.0,153 571,176.0 548.0,199 350.0,199 327,176.0\" fill=\"url(#mc-ok)\"/><text x=\"358\" y=\"184\" font-size=\"24\" font-weight=\"800\" fill=\"#04200e\"><tspan fill=\"#04200e\">B:</tspan> 56</text>\n<polygon points=\"92.0,218 290.0,218 316,244.0 290.0,270 92.0,270 66,244.0\" fill=\"url(#mc-gold)\"/><polygon points=\"92.0,221 290.0,221 313,244.0 290.0,267 92.0,267 69,244.0\" fill=\"#14107a\"/><text x=\"100\" y=\"252\" font-size=\"24\" font-weight=\"800\" fill=\"#fff\"><tspan fill=\"#f97316\">C:</tspan> 58</text><polygon points=\"350.0,218 548.0,218 574,244.0 548.0,270 350.0,270 324,244.0\" fill=\"url(#mc-gold)\"/><polygon points=\"350.0,221 548.0,221 571,244.0 548.0,267 350.0,267 327,244.0\" fill=\"#14107a\"/><text x=\"358\" y=\"252\" font-size=\"24\" font-weight=\"800\" fill=\"#fff\"><tspan fill=\"#f97316\">D:</tspan> 64</text>\n<g fill=\"#150f5e\" stroke=\"#f6c343\" stroke-width=\"3\">\n<ellipse cx=\"214\" cy=\"318\" rx=\"46\" ry=\"22\"/><ellipse cx=\"320\" cy=\"318\" rx=\"46\" ry=\"22\"/><ellipse cx=\"426\" cy=\"318\" rx=\"46\" ry=\"22\"/>\n</g>\n<g fill=\"#f6c343\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\">\n<text x=\"214\" y=\"324\">50:50</text><text x=\"320\" y=\"324\">Ask</text><text x=\"426\" y=\"324\">Flip</text>\n</g>\n</g>\n</svg>"
},

{
  id: "maths-penalty-cup",
  title: "Maths Penalty Cup",
  cls: "all",
  subject: "maths",
  unit: "Practice and revision",
  url: "https://amsanjeev-fellow2026.github.io/maths-penalty-cup/",
  color: "#5b2bb8",
  mode: "Team game",
  line: "A penalty shootout with a question for every team.",
  about: "Set up two to five teams, give each its own level and paste in the student names. Every round each team gets its own question and a shooter steps up. A right answer scores a goal, a wrong one is saved or goes wide, and three goals in a row make every goal after that worth double. Fair play mode gives everyone an equal turn, and the top scorer wins the Golden Boot.",
  features: ["2 to 5 teams", "4 levels, Rookie to Legend", "12 maths topics to choose from", "Timer or chill mode", "Saved classes"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A goal with a yellow goalkeeper diving, a football on the spot and three team score cards\">\n<rect width=\"640\" height=\"360\" fill=\"#2a1660\"/>\n<rect y=\"196\" width=\"640\" height=\"164\" fill=\"#0c7a56\"/><rect y=\"236\" width=\"640\" height=\"26\" fill=\"#12966a\"/>\n<rect x=\"170\" y=\"44\" width=\"300\" height=\"152\" fill=\"#fff\" opacity=\".08\"/>\n<g stroke=\"#fff\" stroke-opacity=\".3\" stroke-width=\"1.5\"><line x1=\"230\" y1=\"44\" x2=\"230\" y2=\"196\"/><line x1=\"290\" y1=\"44\" x2=\"290\" y2=\"196\"/><line x1=\"350\" y1=\"44\" x2=\"350\" y2=\"196\"/><line x1=\"410\" y1=\"44\" x2=\"410\" y2=\"196\"/><line x1=\"170\" y1=\"82\" x2=\"470\" y2=\"82\"/><line x1=\"170\" y1=\"120\" x2=\"470\" y2=\"120\"/><line x1=\"170\" y1=\"158\" x2=\"470\" y2=\"158\"/></g>\n<path d=\"M170 196V44H470V196\" fill=\"none\" stroke=\"#fff\" stroke-width=\"9\" stroke-linejoin=\"round\"/>\n<g transform=\"translate(262 134) rotate(-24)\">\n<line x1=\"-8\" y1=\"22\" x2=\"-20\" y2=\"60\" stroke=\"#1b2a5a\" stroke-width=\"11\" stroke-linecap=\"round\"/><line x1=\"8\" y1=\"22\" x2=\"22\" y2=\"58\" stroke=\"#1b2a5a\" stroke-width=\"11\" stroke-linecap=\"round\"/>\n<rect x=\"-18\" y=\"-30\" width=\"36\" height=\"56\" rx=\"10\" fill=\"#ffd23f\" stroke=\"#0b1530\" stroke-width=\"3\"/>\n<line x1=\"-14\" y1=\"-22\" x2=\"-52\" y2=\"-52\" stroke=\"#ffd23f\" stroke-width=\"11\" stroke-linecap=\"round\"/><line x1=\"14\" y1=\"-22\" x2=\"50\" y2=\"-56\" stroke=\"#ffd23f\" stroke-width=\"11\" stroke-linecap=\"round\"/>\n<circle cx=\"-54\" cy=\"-54\" r=\"9\" fill=\"#ff4fa3\"/><circle cx=\"52\" cy=\"-58\" r=\"9\" fill=\"#ff4fa3\"/><circle cy=\"-46\" r=\"14\" fill=\"#ffd9b0\"/></g>\n<path d=\"M322 270 Q392 210 420 118\" fill=\"none\" stroke=\"#ffd23f\" stroke-width=\"4\" stroke-dasharray=\"3 10\" stroke-linecap=\"round\"/>\n<g transform=\"translate(424 108)\"><circle r=\"19\" fill=\"#fff\" stroke=\"#0b1530\" stroke-width=\"2.4\"/><polygon points=\"0,-9 8,-3 5,7 -5,7 -8,-3\" fill=\"#0b1530\"/></g>\n<ellipse cx=\"320\" cy=\"310\" rx=\"30\" ry=\"6\" fill=\"#0b1530\" opacity=\".25\"/>\n<circle cx=\"320\" cy=\"290\" r=\"20\" fill=\"#fff\" stroke=\"#0b1530\" stroke-width=\"2.4\"/><polygon points=\"320,279 330,286 326,298 314,298 310,286\" fill=\"#0b1530\"/>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"20\" text-anchor=\"middle\" fill=\"#0b1530\">\n<rect x=\"60\" y=\"312\" width=\"150\" height=\"34\" rx=\"17\" fill=\"#ff6b35\"/><text x=\"135\" y=\"336\">Team 1: 3</text>\n<rect x=\"430\" y=\"312\" width=\"150\" height=\"34\" rx=\"17\" fill=\"#22d3ee\"/><text x=\"505\" y=\"336\">Team 2: 2</text></g>\n</svg>"
},

{
  id: "number-battle",
  title: "Number Battle",
  cls: "all",
  subject: "maths",
  unit: "Practice and revision",
  url: "https://amsanjeev-fellow2026.github.io/Number-Battle/",
  color: "#2563eb",
  mode: "Solo or team game",
  line: "Every number has a challenge.",
  about: "Thirty quick challenges for number sense: compare and order numbers, fill a missing number, find place value, round, read a number line, solve clue puzzles and more. Play a ten-question Quick Battle, mix every type, pick your own challenges or run a 20-question Marathon that gets harder. Students can play one by one or in class teams.",
  features: ["Grades 2 to 5", "30 challenge types", "Solo, class or team battle", "20-question Marathon", "Teacher Zone and class codes"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"Two number cards, 4,208 and 4,280, with a question mark between them asking which is greater, above a progress bar\">\n<rect width=\"640\" height=\"360\" fill=\"#e8f4ff\"/>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\">\n<rect x=\"150\" y=\"30\" width=\"340\" height=\"44\" rx=\"22\" fill=\"#2563eb\"/><text x=\"320\" y=\"61\" font-size=\"24\" fill=\"#fff\">Which is GREATER?</text>\n<rect x=\"50\" y=\"110\" width=\"230\" height=\"140\" rx=\"26\" fill=\"#fff\" stroke=\"#9dbbea\" stroke-width=\"5\"/><text x=\"165\" y=\"195\" font-size=\"56\" fill=\"#14213d\">4,208</text>\n<rect x=\"360\" y=\"110\" width=\"230\" height=\"140\" rx=\"26\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"5\"/><text x=\"475\" y=\"195\" font-size=\"56\" fill=\"#14213d\">4,280</text>\n<circle cx=\"320\" cy=\"180\" r=\"30\" fill=\"#facc15\" stroke=\"#14213d\" stroke-width=\"4\"/><text x=\"320\" y=\"194\" font-size=\"38\" fill=\"#14213d\">?</text>\n<rect x=\"110\" y=\"288\" width=\"420\" height=\"16\" rx=\"8\" fill=\"#9dbbea\"/><rect x=\"110\" y=\"288\" width=\"260\" height=\"16\" rx=\"8\" fill=\"#16a34a\"/>\n<text x=\"320\" y=\"334\" font-size=\"20\" fill=\"#2c3e66\">Question 6 of 10</text>\n</g></svg>"
},

{
  id: "kings-secret-code",
  title: "The King's Secret Code",
  cls: "all",
  subject: "maths",
  unit: "Roman numerals",
  url: "https://amsanjeev-fellow2026.github.io/TheKingsSecretCode/",
  color: "#3b2f7a",
  mode: "Part 1",
  line: "A story, a king and a target number.",
  about: "Help an explorer reach the king's number using three magical stones worth 1, 5 and 10 steps. Each stone has limited uses, so students plan before they jump. Land on the number exactly and the ancient symbols I, V and X are revealed.",
  features: ["Story intro", "Symbols I, V, X", "Planning and number sense"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A king in a crown beside a scroll showing the symbols I, V and X under a night sky\">\n<rect width=\"640\" height=\"360\" fill=\"#251c5e\"/>\n<g fill=\"#ffe9a8\"><circle cx=\"70\" cy=\"50\" r=\"3\"/><circle cx=\"150\" cy=\"90\" r=\"2.5\"/><circle cx=\"260\" cy=\"40\" r=\"3\"/><circle cx=\"360\" cy=\"76\" r=\"2.5\"/><circle cx=\"560\" cy=\"40\" r=\"3\"/><circle cx=\"600\" cy=\"130\" r=\"2.5\"/></g>\n<circle cx=\"500\" cy=\"64\" r=\"30\" fill=\"#ffe9a8\"/><circle cx=\"512\" cy=\"56\" r=\"26\" fill=\"#251c5e\"/>\n<g transform=\"translate(40 0)\">\n<path d=\"M120 176L220 176L252 316L88 316Z\" fill=\"#7a5ad8\" stroke=\"#0f0d2e\" stroke-width=\"4\" stroke-linejoin=\"round\"/>\n<path d=\"M120 176Q170 204 220 176L210 160Q170 182 130 160Z\" fill=\"#fff\" stroke=\"#0f0d2e\" stroke-width=\"3\"/>\n<circle cx=\"170\" cy=\"130\" r=\"30\" fill=\"#f0b27a\" stroke=\"#0f0d2e\" stroke-width=\"3\"/>\n<path d=\"M144 142Q170 190 196 142Q170 160 144 142Z\" fill=\"#e9e3d6\"/>\n<circle cx=\"159\" cy=\"126\" r=\"3.5\" fill=\"#0f0d2e\"/><circle cx=\"181\" cy=\"126\" r=\"3.5\" fill=\"#0f0d2e\"/>\n<path d=\"M138 108L134 70L154 90L170 62L186 90L206 70L202 108Z\" fill=\"#ffc83d\" stroke=\"#0f0d2e\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<circle cx=\"134\" cy=\"68\" r=\"5\" fill=\"#ff6b6b\"/><circle cx=\"170\" cy=\"60\" r=\"5\" fill=\"#2fb8ae\"/><circle cx=\"206\" cy=\"68\" r=\"5\" fill=\"#ff6b6b\"/>\n</g>\n<g transform=\"rotate(-4 430 150)\"><rect x=\"300\" y=\"86\" width=\"260\" height=\"130\" rx=\"18\" fill=\"#f4e3b2\" stroke=\"#8f5f0c\" stroke-width=\"5\"/>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"58\" fill=\"#3b2f7a\" text-anchor=\"middle\"><text x=\"360\" y=\"176\">I</text><text x=\"430\" y=\"176\">V</text><text x=\"500\" y=\"176\">X</text></g></g>\n<path d=\"M0 304 Q160 272 320 304 T640 292 V360 H0 z\" fill=\"#0f0d2e\"/>\n</svg>"
},

{
  id: "roman-quest",
  title: "Roman Quest",
  cls: "all",
  subject: "maths",
  unit: "Roman numerals",
  url: "https://amsanjeev-fellow2026.github.io/roman_quest/",
  color: "#d94452",
  mode: "Part 2",
  line: "Discover the rules by moving.",
  about: "Move along a number road with the I, V and X stones and watch the Roman numeral build as you go. Along the way students find the rules for adding, repeating and subtracting, and collect them in a Rule Book. Earn coins and stars, or roll the dice for a new target.",
  features: ["14 rules to discover", "Coins and stars", "Rule Book"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"Three stones marked I, V and X above a numbered road\">\n            <rect width=\"640\" height=\"360\" fill=\"#fff1ef\"/>\n            <g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\">\n              <rect x=\"130\" y=\"46\" width=\"120\" height=\"120\" rx=\"26\" fill=\"#ff6b6b\"/>\n              <text x=\"190\" y=\"128\" font-size=\"80\" fill=\"#fff\">I</text>\n              <rect x=\"260\" y=\"46\" width=\"120\" height=\"120\" rx=\"26\" fill=\"#2fb8ae\"/>\n              <text x=\"320\" y=\"128\" font-size=\"80\" fill=\"#fff\">V</text>\n              <rect x=\"390\" y=\"46\" width=\"120\" height=\"120\" rx=\"26\" fill=\"#3fbf8a\"/>\n              <text x=\"450\" y=\"128\" font-size=\"80\" fill=\"#fff\">X</text>\n            </g>\n            <rect y=\"214\" width=\"640\" height=\"106\" fill=\"#2b2d31\"/>\n            <line x1=\"0\" y1=\"290\" x2=\"640\" y2=\"290\" stroke=\"#fff\" stroke-width=\"5\" stroke-dasharray=\"34 26\"/>\n            <g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"40\" fill=\"#ffc83d\" text-anchor=\"middle\">\n              <text x=\"170\" y=\"266\">1</text><text x=\"250\" y=\"266\">2</text><text x=\"330\" y=\"266\">3</text>\n              <text x=\"410\" y=\"266\">4</text><text x=\"490\" y=\"266\">5</text><text x=\"570\" y=\"266\">6</text>\n            </g>\n            <circle cx=\"72\" cy=\"188\" r=\"12\" fill=\"#f08a4b\"/>\n            <rect x=\"63\" y=\"198\" width=\"18\" height=\"30\" rx=\"7\" fill=\"#4d6ee0\"/>\n          </svg>"
},

{
  id: "flash-frame",
  title: "Flash Frame",
  cls: "all",
  subject: "maths",
  unit: "Five-frame number sense",
  url: "https://amsanjeev-fellow2026.github.io/Flash-Frame_-The-One-Second-Challenge/",
  color: "#3b5bdb",
  mode: "Solo or team game",
  line: "See it. Remember it. Know it!",
  about: "A five-frame flashes on screen for a fraction of a second. Remember how many dots you saw, then tap the number. Four levels shrink the flash from half a second to a tenth, and varied dot patterns arrive at the top level. Play alone or race two or three teams.",
  features: ["4 levels", "0.5 to 0.1 second flash", "Numbers 1 to 5", "Team race", "Missed numbers for the teacher"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A five-frame with three dots and a lightning bolt, marked 0.3 seconds\"><rect width=\"640\" height=\"360\" fill=\"#eef2fb\"/><rect x=\"45\" y=\"120\" width=\"100\" height=\"100\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"5\"/><circle cx=\"95\" cy=\"170\" r=\"16\" fill=\"#12202f\"/><rect x=\"155\" y=\"120\" width=\"100\" height=\"100\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"5\"/><circle cx=\"205\" cy=\"170\" r=\"16\" fill=\"#12202f\"/><rect x=\"265\" y=\"120\" width=\"100\" height=\"100\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"5\"/><rect x=\"375\" y=\"120\" width=\"100\" height=\"100\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"5\"/><circle cx=\"425\" cy=\"170\" r=\"16\" fill=\"#12202f\"/><rect x=\"485\" y=\"120\" width=\"100\" height=\"100\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"5\"/><polygon points=\"332,18 304,70 328,70 316,108 362,54 336,54 350,18\" fill=\"#ffc83d\" stroke=\"#12202f\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\"><rect x=\"40\" y=\"40\" width=\"110\" height=\"44\" rx=\"22\" fill=\"#3b5bdb\"/><text x=\"95\" y=\"71\" font-size=\"24\" fill=\"#fff\">0.3 s</text><text x=\"320\" y=\"296\" font-size=\"46\" fill=\"#12202f\">How many?</text></g></svg>"
},

{
  id: "frame-detective",
  title: "Frame Detective",
  cls: "all",
  subject: "maths",
  unit: "Five-frame number sense",
  url: "https://amsanjeev-fellow2026.github.io/frame-detective/",
  color: "#b45309",
  mode: "Class game",
  line: "One glance. One mystery.",
  about: "A five-frame appears and vanishes. Detectives solve one of four mysteries: how many dots, what changed, what is missing, or a memory match. Choose Rookie to Master, with the frame showing for 3 seconds down to 0.75 seconds. Play as a class or in up to four teams.",
  features: ["4 kinds of mystery", "Rookie to Master", "Up to 4 teams", "Hints and retry", "Teacher setup"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A five-frame with four dots seen through a magnifying glass\"><rect width=\"640\" height=\"360\" fill=\"#fff1d6\"/><rect x=\"45\" y=\"110\" width=\"100\" height=\"100\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"5\"/><circle cx=\"95\" cy=\"160\" r=\"16\" fill=\"#12202f\"/><rect x=\"155\" y=\"110\" width=\"100\" height=\"100\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"5\"/><rect x=\"265\" y=\"110\" width=\"100\" height=\"100\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"5\"/><circle cx=\"315\" cy=\"160\" r=\"16\" fill=\"#12202f\"/><rect x=\"375\" y=\"110\" width=\"100\" height=\"100\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"5\"/><circle cx=\"425\" cy=\"160\" r=\"16\" fill=\"#12202f\"/><rect x=\"485\" y=\"110\" width=\"100\" height=\"100\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"5\"/><circle cx=\"535\" cy=\"160\" r=\"16\" fill=\"#12202f\"/><circle cx=\"320\" cy=\"160\" r=\"86\" fill=\"#fff\" fill-opacity=\".25\" stroke=\"#12202f\" stroke-width=\"12\"/><line x1=\"384\" y1=\"224\" x2=\"450\" y2=\"300\" stroke=\"#12202f\" stroke-width=\"20\" stroke-linecap=\"round\"/><g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\"><text x=\"95\" y=\"76\" font-size=\"44\" fill=\"#b45309\">?</text><text x=\"320\" y=\"46\" font-size=\"26\" fill=\"#12202f\">One glance. One mystery.</text></g></svg>"
},

{
  id: "biocity",
  title: "BioCity",
  cls: "5",
  subject: "science",
  unit: "Unit 1 · Food",
  url: "https://amsanjeev-fellow2026.github.io/BioCity/",
  color: "#1b7f4c",
  mode: "Class game",
  line: "Build a healthy world, one district at a time.",
  about: "Students run a growing town and make science decisions in four districts: Nutrition, Food Security, Well-being and Safety. Missions include stocking a market, building a balanced meal, choosing how to preserve food and inspecting a kitchen. Finish a district to earn its badge, then take the Healthy City Certification.",
  features: ["4 districts and a final certification", "10, 20 or 30 minute sessions", "Whole class, teams or individual", "Smart-board mode", "Teacher panel with review items"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A small city with four coloured district buildings, a tree and a sun\"><rect width=\"640\" height=\"360\" fill=\"#e6f6ec\"/><circle cx=\"560\" cy=\"64\" r=\"34\" fill=\"#ffc83d\"/><rect y=\"286\" width=\"640\" height=\"74\" fill=\"#bfe5c9\"/><rect x=\"40\" y=\"156\" width=\"120\" height=\"130\" fill=\"#F28C28\" stroke=\"#12202f\" stroke-width=\"3\"/><polygon points=\"32,156 100,108 168,156\" fill=\"#9A4607\" stroke=\"#12202f\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"56\" y=\"180\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#fff\" opacity=\".85\"/><rect x=\"114\" y=\"180\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#fff\" opacity=\".85\"/><rect x=\"86\" y=\"236\" width=\"28\" height=\"50\" rx=\"4\" fill=\"#12202f\"/><rect x=\"180\" y=\"156\" width=\"120\" height=\"130\" fill=\"#14A6A0\" stroke=\"#12202f\" stroke-width=\"3\"/><polygon points=\"172,156 240,108 308,156\" fill=\"#0A6460\" stroke=\"#12202f\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"196\" y=\"180\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#fff\" opacity=\".85\"/><rect x=\"254\" y=\"180\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#fff\" opacity=\".85\"/><rect x=\"226\" y=\"236\" width=\"28\" height=\"50\" rx=\"4\" fill=\"#12202f\"/><rect x=\"320\" y=\"156\" width=\"120\" height=\"130\" fill=\"#3E7BDB\" stroke=\"#12202f\" stroke-width=\"3\"/><polygon points=\"312,156 380,108 448,156\" fill=\"#1F4A96\" stroke=\"#12202f\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"336\" y=\"180\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#fff\" opacity=\".85\"/><rect x=\"394\" y=\"180\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#fff\" opacity=\".85\"/><rect x=\"366\" y=\"236\" width=\"28\" height=\"50\" rx=\"4\" fill=\"#12202f\"/><rect x=\"460\" y=\"156\" width=\"120\" height=\"130\" fill=\"#E4493B\" stroke=\"#12202f\" stroke-width=\"3\"/><polygon points=\"452,156 520,108 588,156\" fill=\"#9b2a20\" stroke=\"#12202f\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"476\" y=\"180\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#fff\" opacity=\".85\"/><rect x=\"534\" y=\"180\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#fff\" opacity=\".85\"/><rect x=\"506\" y=\"236\" width=\"28\" height=\"50\" rx=\"4\" fill=\"#12202f\"/><rect x=\"606\" y=\"226\" width=\"10\" height=\"60\" fill=\"#8b5a2b\"/><circle cx=\"611\" cy=\"210\" r=\"30\" fill=\"#3fbf8a\" stroke=\"#12202f\" stroke-width=\"3\"/><g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\" font-size=\"40\" fill=\"#12202f\"><text x=\"320\" y=\"64\">BioCity</text></g></svg>"
},

{
  id: "food-forensics",
  title: "Food Forensics",
  cls: "5",
  subject: "science",
  unit: "Unit 1 · Food",
  url: "https://amsanjeev-fellow2026.github.io/Food-Forensics/",
  color: "#14507a",
  mode: "Mission game",
  line: "Crack the case of the spoiled food.",
  about: "Open a case file and work through four rooms. Inspect spoiled samples, match clues to the factors that spoil food, choose the right preservation method, then crack the final code to open the vault. Every answer comes with an explanation, and each mission earns a stamp.",
  features: ["4 missions", "Signs of spoilage, causes, preservation", "Explanation for every answer", "A stamp for each mission", "Case report"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A slice of mouldy bread under a magnifying glass with yellow evidence tape\"><rect width=\"640\" height=\"360\" fill=\"#0b1e2d\"/><g stroke=\"#7cc8ff\" stroke-opacity=\".12\" stroke-width=\"1\"><line x1=\"0\" y1=\"90\" x2=\"640\" y2=\"90\"/><line x1=\"0\" y1=\"180\" x2=\"640\" y2=\"180\"/><line x1=\"0\" y1=\"270\" x2=\"640\" y2=\"270\"/><line x1=\"160\" y1=\"0\" x2=\"160\" y2=\"360\"/><line x1=\"320\" y1=\"0\" x2=\"320\" y2=\"360\"/><line x1=\"480\" y1=\"0\" x2=\"480\" y2=\"360\"/></g><rect x=\"110\" y=\"104\" width=\"250\" height=\"196\" rx=\"46\" fill=\"#e6b76e\" stroke=\"#8a5a1c\" stroke-width=\"6\"/><rect x=\"132\" y=\"126\" width=\"206\" height=\"152\" rx=\"32\" fill=\"#f4d9a2\"/><circle cx=\"190\" cy=\"180\" r=\"20\" fill=\"#5aa33a\"/><circle cx=\"224\" cy=\"214\" r=\"14\" fill=\"#8fbf6a\"/><circle cx=\"270\" cy=\"170\" r=\"17\" fill=\"#7a8a8a\"/><circle cx=\"290\" cy=\"228\" r=\"22\" fill=\"#5aa33a\"/><circle cx=\"170\" cy=\"240\" r=\"11\" fill=\"#8fbf6a\"/><circle cx=\"300\" cy=\"190\" r=\"88\" fill=\"#7cc8ff\" fill-opacity=\".18\" stroke=\"#7cc8ff\" stroke-width=\"11\"/><line x1=\"362\" y1=\"254\" x2=\"430\" y2=\"324\" stroke=\"#7cc8ff\" stroke-width=\"20\" stroke-linecap=\"round\"/><g transform=\"rotate(8 520 170)\"><rect x=\"450\" y=\"110\" width=\"130\" height=\"110\" rx=\"10\" fill=\"#f5f8fb\"/><circle cx=\"470\" cy=\"130\" r=\"6\" fill=\"#0b1e2d\"/><text x=\"515\" y=\"196\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"64\" fill=\"#0b1e2d\">B</text></g><g transform=\"rotate(-4 320 44)\"><rect x=\"-20\" y=\"26\" width=\"680\" height=\"40\" fill=\"#ffd23f\"/><text x=\"320\" y=\"54\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"22\" letter-spacing=\"5\" fill=\"#241a00\">CASE FILE · DO NOT TASTE · CASE FILE</text></g></svg>"
},

{
  id: "bmi-experience",
  title: "The BMI Experience",
  cls: "5",
  subject: "science",
  unit: "Unit 1 · Food",
  url: "https://amsanjeev-fellow2026.github.io/bmi-game3/",
  color: "#b8265c",
  mode: "Solo game",
  line: "Measure like a health scientist.",
  about: "Pick a character, then measure like a scientist. In the Height Lab choose the right tool, strike the right pose and read the ruler. In the Weight Lab steady the scale and read the dial. In the BMI Lab build the formula and work out the answer. Hints are there when needed, and the game ends with a Health Scientist certificate.",
  features: ["3 labs", "6 characters", "7 steps, 1 star each", "Hints", "Certificate out of 100"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A student standing on a scale beside a height ruler, with a dial and the words BMI 20\"><rect width=\"640\" height=\"360\" fill=\"#fff2c9\"/><rect x=\"70\" y=\"40\" width=\"44\" height=\"290\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"4\"/><line x1=\"70\" y1=\"60\" x2=\"100\" y2=\"60\" stroke=\"#12202f\" stroke-width=\"3\"/><line x1=\"70\" y1=\"86\" x2=\"90\" y2=\"86\" stroke=\"#12202f\" stroke-width=\"3\"/><line x1=\"70\" y1=\"112\" x2=\"100\" y2=\"112\" stroke=\"#12202f\" stroke-width=\"3\"/><line x1=\"70\" y1=\"138\" x2=\"90\" y2=\"138\" stroke=\"#12202f\" stroke-width=\"3\"/><line x1=\"70\" y1=\"164\" x2=\"100\" y2=\"164\" stroke=\"#12202f\" stroke-width=\"3\"/><line x1=\"70\" y1=\"190\" x2=\"90\" y2=\"190\" stroke=\"#12202f\" stroke-width=\"3\"/><line x1=\"70\" y1=\"216\" x2=\"100\" y2=\"216\" stroke=\"#12202f\" stroke-width=\"3\"/><line x1=\"70\" y1=\"242\" x2=\"90\" y2=\"242\" stroke=\"#12202f\" stroke-width=\"3\"/><line x1=\"70\" y1=\"268\" x2=\"100\" y2=\"268\" stroke=\"#12202f\" stroke-width=\"3\"/><line x1=\"70\" y1=\"294\" x2=\"90\" y2=\"294\" stroke=\"#12202f\" stroke-width=\"3\"/><line x1=\"70\" y1=\"320\" x2=\"100\" y2=\"320\" stroke=\"#12202f\" stroke-width=\"3\"/><line x1=\"114\" y1=\"86\" x2=\"296\" y2=\"86\" stroke=\"#d62f2f\" stroke-width=\"5\"/><line x1=\"236\" y1=\"228\" x2=\"236\" y2=\"298\" stroke=\"#34406b\" stroke-width=\"15\" stroke-linecap=\"round\"/><line x1=\"264\" y1=\"228\" x2=\"264\" y2=\"298\" stroke=\"#34406b\" stroke-width=\"15\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"150\" x2=\"202\" y2=\"214\" stroke=\"#f0b27a\" stroke-width=\"11\" stroke-linecap=\"round\"/><line x1=\"282\" y1=\"150\" x2=\"298\" y2=\"214\" stroke=\"#f0b27a\" stroke-width=\"11\" stroke-linecap=\"round\"/><rect x=\"220\" y=\"136\" width=\"60\" height=\"96\" rx=\"16\" fill=\"#2a9d8f\" stroke=\"#12202f\" stroke-width=\"3\"/><circle cx=\"250\" cy=\"110\" r=\"27\" fill=\"#f0b27a\" stroke=\"#12202f\" stroke-width=\"3\"/><path d=\"M224 104a26 26 0 0 1 52 0q-26-12-52 0z\" fill=\"#3b2a1a\"/><circle cx=\"240\" cy=\"112\" r=\"3.5\" fill=\"#12202f\"/><circle cx=\"260\" cy=\"112\" r=\"3.5\" fill=\"#12202f\"/><path d=\"M243 122q7 6 14 0\" fill=\"none\" stroke=\"#12202f\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"170\" y=\"298\" width=\"160\" height=\"30\" rx=\"12\" fill=\"#cfd8e6\" stroke=\"#12202f\" stroke-width=\"3\"/><circle cx=\"480\" cy=\"234\" r=\"78\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"6\"/><path d=\"M416 270A78 78 0 0 1 544 270\" fill=\"none\" stroke=\"#b8265c\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-dasharray=\"2 18\"/><line x1=\"480\" y1=\"234\" x2=\"520\" y2=\"190\" stroke=\"#d62f2f\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"480\" cy=\"234\" r=\"9\" fill=\"#12202f\"/><g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\"><text x=\"480\" y=\"112\" font-size=\"62\" fill=\"#b8265c\">BMI 20</text></g></svg>"
},

{
  id: "feed-pip",
  title: "Feed Pip",
  cls: "5",
  subject: "science",
  unit: "Unit 1 · Food",
  url: "https://amsanjeev-fellow2026.github.io/Feed-Pip_-The-Healthy-Habits-Game/",
  color: "#e8590c",
  mode: "Solo game",
  line: "Feed Pip, move Pip, and watch the choices show.",
  about: "Pick from 16 foods and watch Pip eat them. Healthy meals keep Pip light and happy, while too much fast food makes Pip heavy, tired and out of breath. Then let Pip run, play football, skip rope or cycle, and see what a mobile game does instead. A live BMI bar and an energy see-saw show what is happening, and a 5-day mission ends with a star report.",
  features: ["16 foods and 5 activities", "Pip eats, runs, kicks, skips and cycles", "Live BMI bar and energy see-saw", "A fact after every choice", "5-day mission with a star report"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A cartoon character named Pip standing between healthy foods and fast food, with a BMI bar above and a football\"><defs><linearGradient id=\"pip-g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#60a5fa\"/><stop offset=\".2\" stop-color=\"#60a5fa\"/><stop offset=\".2\" stop-color=\"#22c55e\"/><stop offset=\".5\" stop-color=\"#22c55e\"/><stop offset=\".5\" stop-color=\"#f59e0b\"/><stop offset=\".73\" stop-color=\"#f59e0b\"/><stop offset=\".73\" stop-color=\"#ef4444\"/><stop offset=\"1\" stop-color=\"#ef4444\"/></linearGradient></defs><rect width=\"640\" height=\"360\" fill=\"#fff3e0\"/><rect y=\"300\" width=\"640\" height=\"60\" fill=\"#bfe5c9\"/><rect x=\"160\" y=\"28\" width=\"320\" height=\"22\" rx=\"11\" fill=\"url(#pip-g)\"/><rect x=\"318\" y=\"20\" width=\"6\" height=\"38\" rx=\"3\" fill=\"#12202f\"/><text x=\"320\" y=\"86\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"26\" fill=\"#b45309\">BMI 20</text><g transform=\"translate(320 300)\"><ellipse cy=\"2\" rx=\"70\" ry=\"8\" fill=\"#12202f\" opacity=\".12\"/><line x1=\"-18\" y1=\"-62\" x2=\"-18\" y2=\"-10\" stroke=\"#3b82f6\" stroke-width=\"26\" stroke-linecap=\"round\"/><line x1=\"18\" y1=\"-62\" x2=\"18\" y2=\"-10\" stroke=\"#3b82f6\" stroke-width=\"26\" stroke-linecap=\"round\"/><ellipse cx=\"-14\" cy=\"-3\" rx=\"19\" ry=\"8\" fill=\"#374151\"/><ellipse cx=\"22\" cy=\"-3\" rx=\"19\" ry=\"8\" fill=\"#374151\"/><line x1=\"-38\" y1=\"-140\" x2=\"-74\" y2=\"-96\" stroke=\"#f6c28b\" stroke-width=\"15\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"-140\" x2=\"74\" y2=\"-96\" stroke=\"#f6c28b\" stroke-width=\"15\" stroke-linecap=\"round\"/><ellipse cy=\"-108\" rx=\"46\" ry=\"62\" fill=\"#14b8a6\"/><circle cy=\"-196\" r=\"34\" fill=\"#f6c28b\"/><path d=\"M-34 -204a34 34 0 0 1 68 0q-34-18-68 0z\" fill=\"#3b2f2f\"/><circle cx=\"-12\" cy=\"-194\" r=\"4.5\" fill=\"#222\"/><circle cx=\"12\" cy=\"-194\" r=\"4.5\" fill=\"#222\"/><path d=\"M-14 -180q14 14 28 0\" fill=\"none\" stroke=\"#7c2d12\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><text x=\"110\" y=\"214\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"20\" fill=\"#14592f\">Healthy</text><circle cx=\"86\" cy=\"262\" r=\"30\" fill=\"#e03a2a\"/><path d=\"M86 232q4-16 16-18q-2 14-16 18z\" fill=\"#3fbf8a\"/><polygon points=\"132,240 172,246 150,304\" fill=\"#f08a4b\"/><text x=\"532\" y=\"204\" text-anchor=\"middle\" font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"20\" fill=\"#9b2a20\">Fast food</text><ellipse cx=\"520\" cy=\"246\" rx=\"46\" ry=\"24\" fill=\"#e0a526\"/><rect x=\"474\" y=\"258\" width=\"92\" height=\"14\" rx=\"6\" fill=\"#6b3f1d\"/><rect x=\"478\" y=\"274\" width=\"84\" height=\"16\" rx=\"8\" fill=\"#e0a526\"/><circle cx=\"574\" cy=\"318\" r=\"18\" fill=\"#fff\" stroke=\"#12202f\" stroke-width=\"3\"/><polygon points=\"574,308 582,314 579,324 569,324 566,314\" fill=\"#12202f\"/></svg>"
},

{
  id: "timekeepers",
  title: "The Timekeepers",
  cls: "5",
  subject: "sst",
  unit: "Unit 1 · Ancient Excavation",
  url: "https://amsanjeev-fellow2026.github.io/the_timekeepers/",
  color: "#0e4f55",
  mode: "Solo or class game",
  line: "Secrets beneath the soil.",
  about: "Brush away the soil, sort the clues and answer questions to learn how people lived long ago. The journey covers excavation and archaeologists, Egypt’s pyramids, the Indus city, Adichanallur, Arikamedu and Keeladi. Finds open galleries in a museum.",
  features: ["7 missions and a final expedition", "Dig, sort and quiz", "Museum with 5 galleries", "Solo or class turns", "Hints"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"An archaeological dig with a burial urn, an ivory die, beads, a pyramid and a brush\"><rect width=\"640\" height=\"360\" fill=\"#0e4f55\"/><circle cx=\"535\" cy=\"68\" r=\"34\" fill=\"#ffd23f\"/><path d=\"M30 170l100-100 100 100z\" fill=\"#e9a94f\"/><path d=\"M130 70l100 100h-100z\" fill=\"#c98a36\"/><rect y=\"165\" width=\"640\" height=\"195\" fill=\"#e9c98f\"/><rect y=\"235\" width=\"640\" height=\"125\" fill=\"#b07a45\"/><rect y=\"295\" width=\"640\" height=\"65\" fill=\"#7d4e2a\"/><g stroke=\"#12202f\" stroke-width=\"4\" stroke-linejoin=\"round\"><path d=\"M300 118h66l-8 20c40 20 48 62 24 100l-34 44h-30l-34-44c-24-38-16-80 24-100z\" fill=\"#b5532f\"/><rect x=\"292\" y=\"104\" width=\"82\" height=\"18\" rx=\"8\" fill=\"#d06a42\"/><path d=\"M276 190h114M282 212h102\" fill=\"none\" stroke=\"#fbf1d9\"/><rect x=\"440\" y=\"208\" width=\"62\" height=\"62\" rx=\"10\" transform=\"rotate(12 471 239)\" fill=\"#fbf1d9\"/><path d=\"M565 128l-44 74\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M527 190l-34 30 16 14 28-36z\" fill=\"#c9961a\"/></g><circle cx=\"457\" cy=\"224\" r=\"5\" fill=\"#12202f\"/><circle cx=\"471\" cy=\"239\" r=\"5\" fill=\"#12202f\"/><circle cx=\"485\" cy=\"254\" r=\"5\" fill=\"#12202f\"/><circle cx=\"170\" cy=\"258\" r=\"11\" fill=\"#ffd23f\" stroke=\"#12202f\" stroke-width=\"3\"/><circle cx=\"192\" cy=\"267\" r=\"11\" fill=\"#c0392b\" stroke=\"#12202f\" stroke-width=\"3\"/><circle cx=\"214\" cy=\"258\" r=\"11\" fill=\"#ffd23f\" stroke=\"#12202f\" stroke-width=\"3\"/><circle cx=\"236\" cy=\"267\" r=\"11\" fill=\"#c0392b\" stroke=\"#12202f\" stroke-width=\"3\"/><circle cx=\"258\" cy=\"258\" r=\"11\" fill=\"#ffd23f\" stroke=\"#12202f\" stroke-width=\"3\"/><g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\"><rect x=\"30\" y=\"298\" width=\"210\" height=\"42\" rx=\"21\" fill=\"#ffd23f\" stroke=\"#12202f\" stroke-width=\"4\"/><text x=\"135.0\" y=\"326\" font-size=\"20\" fill=\"#12202f\">Dig and Discover</text></g></svg>"
},

{
  id: "dig-it",
  title: "Dig It! Excavation Explorers",
  cls: "5",
  subject: "sst",
  unit: "Unit 1 · Ancient Excavation",
  url: "https://amsanjeev-fellow2026.github.io/dig-it-excavation-game/",
  color: "#6a3df0",
  mode: "Class game",
  line: "Pick a dig site and uncover the past.",
  about: "Explorers choose a dig site and work through the layers with a shovel, pickaxe, brush and gloves to lift out each find. Every artefact comes with a fact: pyramids in Egypt, Harappan bricks and the Great Bath, Adichanallur urns, Roman lamps at Arikamedu, Keeladi pottery and, in a bonus site, dinosaur eggs at Senthurai. Play alone or in teams, and fill your museum.",
  features: ["6 dig sites", "4 digging tools", "Solo or up to 5 teams", "My museum and scoreboard", "Teacher settings", "Sound on or off"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A dig site with layers of soil, a clay pot being uncovered, and a shovel, pickaxe and brush\">\n<rect width=\"640\" height=\"360\" fill=\"#6ed3ff\"/>\n<rect y=\"150\" width=\"640\" height=\"210\" fill=\"#f0cf7a\"/><rect y=\"215\" width=\"640\" height=\"145\" fill=\"#d9a94e\"/><rect y=\"280\" width=\"640\" height=\"80\" fill=\"#a8613a\"/>\n<path d=\"M0 150Q80 128 160 150T320 150T480 150T640 150V170H0z\" fill=\"#f0cf7a\"/>\n<circle cx=\"540\" cy=\"70\" r=\"34\" fill=\"#ffd23f\" stroke=\"#2b1a4a\" stroke-width=\"4\"/>\n<g stroke=\"#2b1a4a\" stroke-width=\"4\" stroke-linejoin=\"round\">\n<path d=\"M250 250c-26 0-34 30-24 52 8 18 22 22 38 22s32-4 38-22c10-24 0-52-26-52z\" fill=\"#c4582a\"/>\n<rect x=\"238\" y=\"236\" width=\"52\" height=\"16\" rx=\"6\" fill=\"#e07a3f\"/>\n<path d=\"M232 276h64M230 296h68\" fill=\"none\" stroke=\"#7c4224\"/></g>\n<g stroke=\"#2b1a4a\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path d=\"M110 80l60 90\" fill=\"none\" stroke-width=\"9\"/><path d=\"M160 150l30 26-18 18-28-30z\" fill=\"#9aa5b1\"/>\n<path d=\"M430 100l-40 90\" fill=\"none\" stroke-width=\"9\"/><path d=\"M366 186c14-22 52-26 66-8-26-4-48 4-66 8z\" fill=\"#9aa5b1\"/></g>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\"><rect x=\"44\" y=\"300\" width=\"170\" height=\"40\" rx=\"20\" fill=\"#ffd23f\" stroke=\"#2b1a4a\" stroke-width=\"4\"/><text x=\"129\" y=\"327\" font-size=\"20\" fill=\"#2b1a4a\">Dig it up!</text></g>\n</svg>"
},

{
  id: "hydrosphere",
  title: "Hydrosphere: The Great Water Rescue",
  cls: "5",
  subject: "sst",
  unit: "Unit 2 · Hydrosphere",
  url: "https://amsanjeev-fellow2026.github.io/hydrosphere/",
  color: "#0b6f78",
  mode: "Solo or class game",
  line: "Explore, discover and save our water.",
  about: "Seven missions travel from planet Earth to the oceans, water bodies and the rivers of India, then on to cleaning up pollution, saving water at school and the water cycle. Students drag, tap and sort their way through. Play solo, or load a class so students take turns.",
  features: ["7 missions", "Oceans, water bodies, Indian rivers", "Water saving and water cycle", "Solo or class turns", "Points, gems and badges"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A smiling water drop above ocean waves with a rain cloud, mountains and a fish\"><rect width=\"640\" height=\"360\" fill=\"#c4f5e4\"/><path d=\"M0 220L110 80l70 90 55-55 105 105z\" fill=\"#2f8f6b\"/><path d=\"M82 116l28-36 28 36-15-6-13 11-13-11z\" fill=\"#fff\"/><g fill=\"#fff\"><circle cx=\"500\" cy=\"82\" r=\"34\"/><circle cx=\"538\" cy=\"70\" r=\"42\"/><circle cx=\"578\" cy=\"88\" r=\"30\"/><rect x=\"480\" y=\"84\" width=\"118\" height=\"34\" rx=\"17\"/></g><path d=\"M505 135l-10 24M540 135l-10 24M575 135l-10 24\" stroke=\"#0b7f86\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M0 220q40-22 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V360H0z\" fill=\"#12a594\"/><path d=\"M0 266q40-22 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V360H0z\" fill=\"#0b6f86\"/><path d=\"M350 62C350 62 286 148 286 190a64 64 0 0 0 128 0C414 148 350 62 350 62Z\" fill=\"#3fc4ff\" stroke=\"#12202f\" stroke-width=\"5\"/><circle cx=\"328\" cy=\"188\" r=\"8\" fill=\"#12202f\"/><circle cx=\"372\" cy=\"188\" r=\"8\" fill=\"#12202f\"/><path d=\"M326 214q24 22 48 0\" fill=\"none\" stroke=\"#12202f\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M470 312q34-30 70 0q-36 30-70 0zm68 0l30-20v40z\" fill=\"#ff6f61\" stroke=\"#12202f\" stroke-width=\"4\" stroke-linejoin=\"round\"/><circle cx=\"490\" cy=\"307\" r=\"4\" fill=\"#12202f\"/><g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\"><rect x=\"30\" y=\"298\" width=\"200\" height=\"42\" rx=\"21\" fill=\"#ffd23f\" stroke=\"#12202f\" stroke-width=\"4\"/><text x=\"130.0\" y=\"326\" font-size=\"20\" fill=\"#12202f\">Save Our Water</text></g></svg>"
},

{
  id: "world-quest",
  title: "World Quest: The Seven Continents Expedition",
  cls: "5",
  subject: "sst",
  unit: "Unit 3 · Continents of the World",
  url: "https://amsanjeev-fellow2026.github.io/world_quest/",
  color: "#1262a0",
  mode: "Solo or class game",
  line: "Explore the world and discover its wonders.",
  about: "Start by rebuilding the world map, then travel through all seven continents, with a special India heritage expedition to six famous monuments. Students drag names and tap places on maps. Play solo, or load a class so students take turns.",
  features: ["9 missions", "All 7 continents", "India heritage expedition", "Map tapping and dragging", "Solo or class turns"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A globe circled by a dotted flight path, with a plane, a compass and map pins\"><rect width=\"640\" height=\"360\" fill=\"#0e4a7a\"/><circle cx=\"320\" cy=\"165\" r=\"118\" fill=\"#35b6e8\" stroke=\"#fff\" stroke-width=\"5\"/><path d=\"M240 100q35-34 70-14l-8 30-32 10-6 30-26-14zM292 178l34 12 6 26-22 40-16-30zM350 90l50 6 24 40-30 8-10 28-30-22 8-26-22-14zM390 206l30-4 6 22-26 8z\" fill=\"#5fcf6f\"/><ellipse cx=\"320\" cy=\"165\" rx=\"188\" ry=\"62\" transform=\"rotate(-18 320 165)\" fill=\"none\" stroke=\"#ffd23f\" stroke-width=\"4\" stroke-dasharray=\"3 13\" stroke-linecap=\"round\"/><path d=\"M492 100l42-20q12-4 14 3t-9 12l-17 9-2 32-9 5-8-28-18 10-1 13-7 3-3-20-14-13 7-4 14 4 17-10-26-18 9-5z\" fill=\"#fff\"/><circle cx=\"104\" cy=\"96\" r=\"50\" fill=\"#fbf1d9\"/><path d=\"M104 58l13 38h-26z\" fill=\"#ff6f61\"/><path d=\"M104 134L91 96h26z\" fill=\"#0e4a7a\"/><path d=\"M262 128c-24-28-20-48 0-48s24 20 0 48z\" fill=\"#ff6f61\"/><circle cx=\"262\" cy=\"95\" r=\"7\" fill=\"#fff\"/><path d=\"M392 138c-24-28-20-48 0-48s24 20 0 48z\" fill=\"#ff6f61\"/><circle cx=\"392\" cy=\"105\" r=\"7\" fill=\"#fff\"/><path d=\"M318 230c-24-28-20-48 0-48s24 20 0 48z\" fill=\"#ff6f61\"/><circle cx=\"318\" cy=\"197\" r=\"7\" fill=\"#fff\"/><g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\"><rect x=\"30\" y=\"298\" width=\"180\" height=\"42\" rx=\"21\" fill=\"#ffd23f\" stroke=\"#12202f\" stroke-width=\"4\"/><text x=\"120.0\" y=\"326\" font-size=\"20\" fill=\"#12202f\">7 Continents</text></g></svg>"
},

{
  id: "rf-word-finder",
  title: "RF Word Finder",
  cls: "all",
  subject: "reading",
  unit: "Reading aloud",
  url: "https://amsanjeev-fellow2026.github.io/Word-Finder/",
  color: "#4f63d8",
  mode: "Solo game",
  line: "Find it. Read it. Score it!",
  about: "Hunt for hidden words in a letter grid, then read each one aloud while the teacher confirms. Pick a reading pattern such as short vowels, blends or digraphs, or switch to a text hunt that finds phrases, sentences or letter patterns in a short passage. Hints and retries help, and no points are ever taken away.",
  features: ["10 RF progressions", "Easy, standard, challenge", "Tap or drag to select", "Running record for the teacher"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A letter grid with the words ship and fish highlighted\">\n<rect width=\"640\" height=\"360\" fill=\"#eff2fb\"/>\n<rect x=\"70\" y=\"24\" width=\"500\" height=\"312\" rx=\"24\" fill=\"#fff\" stroke=\"#dde4ec\" stroke-width=\"2\"/>\n<rect x=\"82\" y=\"32\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"142\" y=\"32\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"202\" y=\"32\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"262\" y=\"32\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f0b45a\"/><rect x=\"322\" y=\"32\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"382\" y=\"32\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"442\" y=\"32\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"502\" y=\"32\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"82\" y=\"92\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"142\" y=\"92\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#4f63d8\"/><rect x=\"202\" y=\"92\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#4f63d8\"/><rect x=\"262\" y=\"92\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#4f63d8\"/><rect x=\"322\" y=\"92\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#4f63d8\"/><rect x=\"382\" y=\"92\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"442\" y=\"92\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"502\" y=\"92\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"82\" y=\"152\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"142\" y=\"152\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"202\" y=\"152\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"262\" y=\"152\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f0b45a\"/><rect x=\"322\" y=\"152\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"382\" y=\"152\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"442\" y=\"152\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"502\" y=\"152\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"82\" y=\"212\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"142\" y=\"212\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"202\" y=\"212\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"262\" y=\"212\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f0b45a\"/><rect x=\"322\" y=\"212\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"382\" y=\"212\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"442\" y=\"212\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"502\" y=\"212\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"82\" y=\"272\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"142\" y=\"272\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"202\" y=\"272\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"262\" y=\"272\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"322\" y=\"272\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"382\" y=\"272\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"442\" y=\"272\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/><rect x=\"502\" y=\"272\" width=\"56\" height=\"56\" rx=\"11\" fill=\"#f3f5fc\"/>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"700\" font-size=\"32\" text-anchor=\"middle\"><text x=\"110\" y=\"70\" fill=\"#334155\">m</text><text x=\"170\" y=\"70\" fill=\"#334155\">a</text><text x=\"230\" y=\"70\" fill=\"#334155\">t</text><text x=\"290\" y=\"70\" fill=\"#12202f\">f</text><text x=\"350\" y=\"70\" fill=\"#334155\">e</text><text x=\"410\" y=\"70\" fill=\"#334155\">o</text><text x=\"470\" y=\"70\" fill=\"#334155\">n</text><text x=\"530\" y=\"70\" fill=\"#334155\">l</text><text x=\"110\" y=\"130\" fill=\"#334155\">b</text><text x=\"170\" y=\"130\" fill=\"#ffffff\">s</text><text x=\"230\" y=\"130\" fill=\"#ffffff\">h</text><text x=\"290\" y=\"130\" fill=\"#ffffff\">i</text><text x=\"350\" y=\"130\" fill=\"#ffffff\">p</text><text x=\"410\" y=\"130\" fill=\"#334155\">d</text><text x=\"470\" y=\"130\" fill=\"#334155\">r</text><text x=\"530\" y=\"130\" fill=\"#334155\">u</text><text x=\"110\" y=\"190\" fill=\"#334155\">k</text><text x=\"170\" y=\"190\" fill=\"#334155\">u</text><text x=\"230\" y=\"190\" fill=\"#334155\">o</text><text x=\"290\" y=\"190\" fill=\"#12202f\">s</text><text x=\"350\" y=\"190\" fill=\"#334155\">g</text><text x=\"410\" y=\"190\" fill=\"#334155\">w</text><text x=\"470\" y=\"190\" fill=\"#334155\">e</text><text x=\"530\" y=\"190\" fill=\"#334155\">a</text><text x=\"110\" y=\"250\" fill=\"#334155\">n</text><text x=\"170\" y=\"250\" fill=\"#334155\">p</text><text x=\"230\" y=\"250\" fill=\"#334155\">l</text><text x=\"290\" y=\"250\" fill=\"#12202f\">h</text><text x=\"350\" y=\"250\" fill=\"#334155\">c</text><text x=\"410\" y=\"250\" fill=\"#334155\">y</text><text x=\"470\" y=\"250\" fill=\"#334155\">b</text><text x=\"530\" y=\"250\" fill=\"#334155\">t</text><text x=\"110\" y=\"310\" fill=\"#334155\">r</text><text x=\"170\" y=\"310\" fill=\"#334155\">e</text><text x=\"230\" y=\"310\" fill=\"#334155\">d</text><text x=\"290\" y=\"310\" fill=\"#334155\">o</text><text x=\"350\" y=\"310\" fill=\"#334155\">m</text><text x=\"410\" y=\"310\" fill=\"#334155\">i</text><text x=\"470\" y=\"310\" fill=\"#334155\">s</text><text x=\"530\" y=\"310\" fill=\"#334155\">f</text></g>\n</svg>"
},

{
  id: "word-striker",
  title: "Dream Team Word Striker",
  cls: "all",
  subject: "reading",
  unit: "Reading aloud",
  url: "https://amsanjeev-fellow2026.github.io/Word-Striker/",
  color: "#1f7a57",
  mode: "Solo game",
  line: "Reading fluency, one shot at a time.",
  about: "A penalty shootout for reading aloud. The student reads a word, phrase, sentence or passage, the teacher says how it went, and the ball flies in: a goal for a clean read or self-correction, an assist after a prompt, and a training assist when the word needs modelling. Harder words arrive as the match moves from Warm-up to Championship.",
  features: ["9 RF progressions", "Supported, practice, challenge", "5, 10 or 15 shots", "3 music tracks", "Running record for the teacher"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A goalkeeper diving as a ball hits the net, with the word ship on a card below\">\n<rect width=\"640\" height=\"360\" fill=\"#e9f2ec\"/>\n<rect x=\"0.0\" width=\"45.7\" height=\"360\" fill=\"#e2eee7\"/><rect x=\"91.4\" width=\"45.7\" height=\"360\" fill=\"#e2eee7\"/><rect x=\"182.9\" width=\"45.7\" height=\"360\" fill=\"#e2eee7\"/><rect x=\"274.3\" width=\"45.7\" height=\"360\" fill=\"#e2eee7\"/><rect x=\"365.7\" width=\"45.7\" height=\"360\" fill=\"#e2eee7\"/><rect x=\"457.2\" width=\"45.7\" height=\"360\" fill=\"#e2eee7\"/><rect x=\"548.6\" width=\"45.7\" height=\"360\" fill=\"#e2eee7\"/>\n<rect x=\"170\" y=\"36\" width=\"300\" height=\"156\" fill=\"#fff\" opacity=\".7\"/>\n<g stroke=\"#17261f\" stroke-opacity=\".12\" stroke-width=\"2\">\n<line x1=\"230\" y1=\"36\" x2=\"230\" y2=\"192\"/><line x1=\"290\" y1=\"36\" x2=\"290\" y2=\"192\"/><line x1=\"350\" y1=\"36\" x2=\"350\" y2=\"192\"/><line x1=\"410\" y1=\"36\" x2=\"410\" y2=\"192\"/>\n<line x1=\"170\" y1=\"75\" x2=\"470\" y2=\"75\"/><line x1=\"170\" y1=\"114\" x2=\"470\" y2=\"114\"/><line x1=\"170\" y1=\"153\" x2=\"470\" y2=\"153\"/>\n</g>\n<path d=\"M170 192 V36 H470 V192\" fill=\"none\" stroke=\"#2b3b34\" stroke-width=\"7\" stroke-linejoin=\"round\"/>\n<g transform=\"translate(262 142) rotate(-62) scale(1.05) translate(-30 -60)\" stroke-linecap=\"round\">\n<line x1=\"25\" y1=\"56\" x2=\"22\" y2=\"92\" stroke=\"#2b3b34\" stroke-width=\"8\"/><line x1=\"35\" y1=\"56\" x2=\"38\" y2=\"92\" stroke=\"#2b3b34\" stroke-width=\"8\"/>\n<rect x=\"19\" y=\"22\" width=\"22\" height=\"36\" rx=\"6\" fill=\"#2b3b34\"/>\n<line x1=\"21\" y1=\"27\" x2=\"6\" y2=\"8\" stroke=\"#2b3b34\" stroke-width=\"7\"/><line x1=\"39\" y1=\"27\" x2=\"54\" y2=\"8\" stroke=\"#2b3b34\" stroke-width=\"7\"/>\n<circle cx=\"6\" cy=\"8\" r=\"6\" fill=\"#e0a030\"/><circle cx=\"54\" cy=\"8\" r=\"6\" fill=\"#e0a030\"/><circle cx=\"30\" cy=\"13\" r=\"9\" fill=\"#2b3b34\"/>\n</g>\n<path d=\"M322 250 Q392 182 420 104\" fill=\"none\" stroke=\"#1f7a57\" stroke-width=\"4\" stroke-dasharray=\"3 10\" stroke-linecap=\"round\"/>\n<g transform=\"translate(424 96)\"><circle r=\"19\" fill=\"#fff\" stroke=\"#2b3b34\" stroke-width=\"2.4\"/><polygon points=\"0,-9 8,-3 5,7 -5,7 -8,-3\" fill=\"#2b3b34\"/></g>\n<rect x=\"212\" y=\"236\" width=\"216\" height=\"94\" rx=\"22\" fill=\"#fff\" stroke=\"#e4e2da\" stroke-width=\"2\"/>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"58\">\n<text x=\"327\" y=\"298\" fill=\"#1f7a57\" text-anchor=\"end\">sh</text><text x=\"327\" y=\"298\" fill=\"#17261f\" text-anchor=\"start\">ip</text>\n</g>\n</svg>"
},

{
  id: "class-culture-hub",
  title: "Class Culture Hub",
  cls: "all",
  subject: "culture",
  unit: "Classroom tools and team games",
  url: "https://amsanjeev-fellow2026.github.io/Class-Culture-Hub/",
  color: "#3b2f7a",
  mode: "Teacher tool",
  line: "A points board that turns good days into games.",
  about: "Three teams collect points all day, and the board shows who is leading, each team's level from Rookie to Champion, and how far they are from the next unlock. Enter the points at the end of the day and track daily streaks. Games unlock as teams reach their targets, and a random student picker calls the next players up.",
  features: ["3 teams", "Levels from Rookie to Champion", "End-of-day points and streaks", "Games that unlock at set points", "Random student picker", "Teacher PIN and backup"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"Three team score cards in red, blue and gold, with a crown on the leader and a progress bar toward an unlocked game\">\n<rect width=\"640\" height=\"360\" fill=\"#0b1030\"/>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\">\n<rect x=\"40\" y=\"70\" width=\"170\" height=\"200\" rx=\"18\" fill=\"#141c4a\" stroke=\"#2a3470\" stroke-width=\"3\"/><rect x=\"40\" y=\"70\" width=\"170\" height=\"14\" rx=\"7\" fill=\"#ff3b4e\"/>\n<text x=\"125\" y=\"130\" font-size=\"20\" fill=\"#ff8a96\">Red Rockets</text><text x=\"125\" y=\"205\" font-size=\"68\" fill=\"#fff\">34</text>\n<rect x=\"62\" y=\"232\" width=\"126\" height=\"12\" rx=\"6\" fill=\"#2a3470\"/><rect x=\"62\" y=\"232\" width=\"84\" height=\"12\" rx=\"6\" fill=\"#ff3b4e\"/>\n<rect x=\"235\" y=\"50\" width=\"170\" height=\"220\" rx=\"18\" fill=\"#141c4a\" stroke=\"#ffc928\" stroke-width=\"4\"/><rect x=\"235\" y=\"50\" width=\"170\" height=\"14\" rx=\"7\" fill=\"#2f8cff\"/>\n<text x=\"320\" y=\"124\" font-size=\"20\" fill=\"#7db4ff\">Blue Thunder</text><text x=\"320\" y=\"204\" font-size=\"76\" fill=\"#fff\">52</text>\n<rect x=\"257\" y=\"232\" width=\"126\" height=\"12\" rx=\"6\" fill=\"#2a3470\"/><rect x=\"257\" y=\"232\" width=\"110\" height=\"12\" rx=\"6\" fill=\"#2f8cff\"/>\n<path d=\"M290 40l8-26 14 14 8-18 8 18 14-14 8 26z\" fill=\"#ffc928\" stroke=\"#0b1030\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<rect x=\"430\" y=\"70\" width=\"170\" height=\"200\" rx=\"18\" fill=\"#141c4a\" stroke=\"#2a3470\" stroke-width=\"3\"/><rect x=\"430\" y=\"70\" width=\"170\" height=\"14\" rx=\"7\" fill=\"#ffc928\"/>\n<text x=\"515\" y=\"130\" font-size=\"20\" fill=\"#ffe08a\">Gold Strikers</text><text x=\"515\" y=\"205\" font-size=\"68\" fill=\"#fff\">41</text>\n<rect x=\"452\" y=\"232\" width=\"126\" height=\"12\" rx=\"6\" fill=\"#2a3470\"/><rect x=\"452\" y=\"232\" width=\"96\" height=\"12\" rx=\"6\" fill=\"#ffc928\"/>\n<rect x=\"150\" y=\"296\" width=\"340\" height=\"40\" rx=\"20\" fill=\"#ffc928\"/><text x=\"320\" y=\"323\" font-size=\"21\" fill=\"#14100a\">Class Cup unlocked</text>\n</g></svg>"
},

{
  id: "class-cup",
  title: "Class Cup",
  cls: "all",
  subject: "culture",
  unit: "Classroom tools and team games",
  url: "https://amsanjeev-fellow2026.github.io/Class_Cup/",
  color: "#0c3b8a",
  mode: "Team game",
  line: "Matchday for the whole class: every student gets a kick.",
  about: "Add the teams, paste in the student names and kick off. Choose a penalty kick, a free kick over the wall or a target blitz with no keeper. Every team gets the same number of kicks, so smaller teams simply kick more often. An absent student can be swapped for a teammate, and a saved match can be resumed later.",
  features: ["Penalty kick, free kick, target blitz", "Every student gets a kick", "Fair turns for every team", "Absent? Call a teammate", "Resume a saved match", "Sound on or off"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A pitch with a goal, a football on the spot and a wall of players, with a gold trophy\">\n<rect width=\"640\" height=\"360\" fill=\"#0c3b8a\"/>\n<rect y=\"190\" width=\"640\" height=\"170\" fill=\"#13a35a\"/><rect y=\"236\" width=\"640\" height=\"26\" fill=\"#1bb866\"/><rect y=\"296\" width=\"640\" height=\"26\" fill=\"#1bb866\"/>\n<rect x=\"190\" y=\"40\" width=\"260\" height=\"150\" fill=\"#fff\" opacity=\".1\"/>\n<g stroke=\"#fff\" stroke-opacity=\".3\" stroke-width=\"1.5\"><line x1=\"255\" y1=\"40\" x2=\"255\" y2=\"190\"/><line x1=\"320\" y1=\"40\" x2=\"320\" y2=\"190\"/><line x1=\"385\" y1=\"40\" x2=\"385\" y2=\"190\"/><line x1=\"190\" y1=\"90\" x2=\"450\" y2=\"90\"/><line x1=\"190\" y1=\"140\" x2=\"450\" y2=\"140\"/></g>\n<path d=\"M190 190V40H450V190\" fill=\"none\" stroke=\"#fff\" stroke-width=\"9\" stroke-linejoin=\"round\"/>\n<g fill=\"#e4493b\"><circle cx=\"268\" cy=\"222\" r=\"11\"/><rect x=\"258\" y=\"232\" width=\"20\" height=\"34\" rx=\"8\"/><circle cx=\"310\" cy=\"222\" r=\"11\"/><rect x=\"300\" y=\"232\" width=\"20\" height=\"34\" rx=\"8\"/><circle cx=\"352\" cy=\"222\" r=\"11\"/><rect x=\"342\" y=\"232\" width=\"20\" height=\"34\" rx=\"8\"/></g>\n<g fill=\"#ffc928\" stroke=\"#0b1530\" stroke-width=\"2.4\"><circle cx=\"150\" cy=\"118\" r=\"14\" fill=\"#fff\"/></g>\n<g transform=\"translate(540 84)\"><path d=\"M-30 -34h60v26a30 30 0 0 1 -60 0z\" fill=\"#ffc928\" stroke=\"#0b1530\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M-30 -26h-14a14 14 0 0 0 14 24M30 -26h14a14 14 0 0 1 -14 24\" fill=\"none\" stroke=\"#ffc928\" stroke-width=\"6\"/><rect x=\"-8\" y=\"22\" width=\"16\" height=\"22\" fill=\"#e0a526\"/><rect x=\"-24\" y=\"44\" width=\"48\" height=\"12\" rx=\"4\" fill=\"#0b1530\" stroke=\"#ffc928\" stroke-width=\"3\"/></g>\n<ellipse cx=\"320\" cy=\"326\" rx=\"30\" ry=\"6\" fill=\"#0b1530\" opacity=\".25\"/>\n<circle cx=\"320\" cy=\"304\" r=\"22\" fill=\"#fff\" stroke=\"#0b1530\" stroke-width=\"2.6\"/><polygon points=\"320,292 331,300 327,313 313,313 309,300\" fill=\"#0b1530\"/>\n<path d=\"M326 282 Q372 230 418 128\" fill=\"none\" stroke=\"#ffc928\" stroke-width=\"4\" stroke-dasharray=\"3 10\" stroke-linecap=\"round\"/>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"20\" text-anchor=\"middle\"><rect x=\"40\" y=\"300\" width=\"130\" height=\"34\" rx=\"17\" fill=\"#ffc928\"/><text x=\"105\" y=\"323\" fill=\"#0b1530\">Every kick counts</text></g>\n</svg>"
},

{
  id: "what-was-said",
  title: "What Was Said?",
  cls: "all",
  subject: "culture",
  unit: "Classroom tools and team games",
  url: "https://amsanjeev-fellow2026.github.io/What-Was-Said/",
  color: "#b45309",
  mode: "Team game",
  line: "Six levels, six memory games.",
  about: "Teams take turns at six memory challenges, and clearing a level unlocks the next: Story Recall, Emoji Flip, Word Hunt, Memory Blocks, What Changed? and a final Number Boss. Pick the difficulty, choose which games to include and turn on double points for the last level. If a student is absent, call another teammate.",
  features: ["6 levels, each a different memory game", "Easy, normal, hard", "Teams and student names", "Double points on the last level", "Teacher settings", "Background music"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A grid of face-down cards with two flipped to show a dog and a cat, above a row of six level stars\">\n<rect width=\"640\" height=\"360\" fill=\"#070a1f\"/>\n<g fill=\"#141c4a\" stroke=\"#2a3470\" stroke-width=\"3\">\n<rect x=\"150\" y=\"40\" width=\"80\" height=\"100\" rx=\"14\"/><rect x=\"250\" y=\"40\" width=\"80\" height=\"100\" rx=\"14\"/><rect x=\"350\" y=\"40\" width=\"80\" height=\"100\" rx=\"14\"/><rect x=\"450\" y=\"40\" width=\"80\" height=\"100\" rx=\"14\"/>\n<rect x=\"150\" y=\"160\" width=\"80\" height=\"100\" rx=\"14\"/><rect x=\"350\" y=\"160\" width=\"80\" height=\"100\" rx=\"14\"/><rect x=\"450\" y=\"160\" width=\"80\" height=\"100\" rx=\"14\"/></g>\n<rect x=\"250\" y=\"160\" width=\"80\" height=\"100\" rx=\"14\" fill=\"#fff\" stroke=\"#ffc928\" stroke-width=\"5\"/>\n<text x=\"290\" y=\"226\" font-size=\"48\" text-anchor=\"middle\">&#128054;</text>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"44\" text-anchor=\"middle\" fill=\"#ffc928\" opacity=\".8\"><text x=\"190\" y=\"104\">?</text><text x=\"290\" y=\"104\">?</text><text x=\"390\" y=\"104\">?</text><text x=\"490\" y=\"104\">?</text><text x=\"190\" y=\"224\">?</text><text x=\"390\" y=\"224\">?</text><text x=\"490\" y=\"224\">?</text></g>\n<g transform=\"translate(40 210) rotate(-8)\"><rect x=\"-6\" y=\"-70\" width=\"82\" height=\"100\" rx=\"14\" fill=\"#fff\" stroke=\"#ffc928\" stroke-width=\"5\"/><text x=\"35\" y=\"-4\" font-size=\"48\" text-anchor=\"middle\">&#128049;</text></g>\n<g>\n<circle cx=\"150\" cy=\"312\" r=\"20\" fill=\"#ffc928\"/><circle cx=\"210\" cy=\"312\" r=\"20\" fill=\"#ffc928\"/><circle cx=\"270\" cy=\"312\" r=\"20\" fill=\"#ffc928\"/><circle cx=\"330\" cy=\"312\" r=\"20\" fill=\"#2f8cff\"/><circle cx=\"390\" cy=\"312\" r=\"20\" fill=\"#2a3470\"/><circle cx=\"450\" cy=\"312\" r=\"20\" fill=\"#2a3470\"/>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"20\" text-anchor=\"middle\" fill=\"#14100a\"><text x=\"150\" y=\"319\">1</text><text x=\"210\" y=\"319\">2</text><text x=\"270\" y=\"319\">3</text></g>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"20\" text-anchor=\"middle\" fill=\"#fff\"><text x=\"330\" y=\"319\">4</text></g>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" font-size=\"20\" text-anchor=\"middle\" fill=\"#7480b0\"><text x=\"390\" y=\"319\">5</text><text x=\"450\" y=\"319\">6</text></g>\n</g></svg>"
},

{
  id: "quiet-balloon",
  title: "Quiet Balloon",
  cls: "all",
  subject: "culture",
  unit: "Classroom tools and team games",
  url: "https://amsanjeev-fellow2026.github.io/QUIET-BALLOON/",
  color: "#d94452",
  mode: "Teacher tool",
  line: "Calm and focus earn class points and stars.",
  about: "A noise-meter game for the whole class. The mic listens to the loudness of the room, not to who is talking or what is said, and the balloon rises while the class stays at the voice level you set, from Silent to Presentation. Pick a game, start a Focus session with calm music, and use a phone as the class mic by scanning a QR code.",
  features: ["6 games", "4 voice levels, Silent to Presentation", "Activity presets", "Focus mode with timer", "Phone as mic (QR code)", "Calibrate and settings"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A red balloon floating in a calm sky beside a noise meter showing a quiet level\">\n<rect width=\"640\" height=\"360\" fill=\"#7fd4ff\"/><rect y=\"250\" width=\"640\" height=\"110\" fill=\"#e4f7ff\"/>\n<circle cx=\"86\" cy=\"76\" r=\"34\" fill=\"#ffd23f\" stroke=\"#2a1b4d\" stroke-width=\"4\"/>\n<g fill=\"#fff\" stroke=\"#2a1b4d\" stroke-width=\"4\"><rect x=\"410\" y=\"52\" width=\"150\" height=\"50\" rx=\"25\"/><rect x=\"40\" y=\"250\" width=\"130\" height=\"44\" rx=\"22\"/></g>\n<path d=\"M250 296q-16-20 0-44t0-36\" fill=\"none\" stroke=\"#2a1b4d\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n<ellipse cx=\"250\" cy=\"130\" rx=\"76\" ry=\"92\" fill=\"#ff6b9d\" stroke=\"#2a1b4d\" stroke-width=\"5\"/>\n<path d=\"M250 222l-12 16h24z\" fill=\"#ff6b9d\" stroke=\"#2a1b4d\" stroke-width=\"4\" stroke-linejoin=\"round\"/>\n<ellipse cx=\"222\" cy=\"92\" rx=\"14\" ry=\"26\" fill=\"#fff\" opacity=\".45\" transform=\"rotate(20 222 92)\"/>\n<rect x=\"430\" y=\"130\" width=\"130\" height=\"190\" rx=\"22\" fill=\"#fff\" stroke=\"#2a1b4d\" stroke-width=\"5\"/>\n<g stroke=\"#2a1b4d\" stroke-width=\"3\"><rect x=\"452\" y=\"260\" width=\"86\" height=\"22\" rx=\"8\" fill=\"#3dbb7e\"/><rect x=\"452\" y=\"230\" width=\"86\" height=\"22\" rx=\"8\" fill=\"#3dbb7e\"/><rect x=\"452\" y=\"200\" width=\"86\" height=\"22\" rx=\"8\" fill=\"#eef3f8\"/><rect x=\"452\" y=\"170\" width=\"86\" height=\"22\" rx=\"8\" fill=\"#eef3f8\"/><rect x=\"452\" y=\"145\" width=\"86\" height=\"18\" rx=\"8\" fill=\"#eef3f8\"/></g>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\"><rect x=\"420\" y=\"334\" width=\"150\" height=\"0\" fill=\"none\"/></g>\n<g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\"><rect x=\"190\" y=\"300\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#ffd23f\" stroke=\"#2a1b4d\" stroke-width=\"3\"/><text x=\"250\" y=\"323\" font-size=\"18\" fill=\"#2a1b4d\">Level 1 &#183; Whisper</text></g>\n</svg>"
},

{
  id: "grammar-kingdom",
  title: "The Grammar Kingdom",
  cls: "5",
  subject: "english",
  unit: "Grammar",
  url: "https://amsanjeev-fellow2026.github.io/grammar-kingdom/",
  color: "#6d28a8",
  mode: "Solo, class or team",
  line: "Restore the lost language.",
  about: "The Mischief Monster has stolen the magic suffixes and scrambled the verbs. Students become Grammar Guardians and travel through four worlds: the Suffix Forest, the Word Factory, the Time Traveller's Portal and the Final Grammar Battle. They tap answers, get a hint after a wrong one, and earn stars and badges. Play solo, or load a class so students take turns or compete in teams.",
  features: ["Suffixes -less and -ful", "Suffixes -er and -ment", "Has and have", "4 worlds", "Solo, class or team mode", "Stars, XP and badges"],
  art: "<svg viewBox=\"0 0 640 360\" role=\"img\" aria-label=\"A castle built from letters under a starry sky\"><rect width=\"640\" height=\"360\" fill=\"#241552\"/><g fill=\"#fff\"><circle cx=\"60\" cy=\"50\" r=\"3\"/><circle cx=\"180\" cy=\"30\" r=\"3\"/><circle cx=\"470\" cy=\"44\" r=\"3\"/><circle cx=\"590\" cy=\"90\" r=\"3\"/><circle cx=\"90\" cy=\"150\" r=\"3\"/></g><circle cx=\"548\" cy=\"62\" r=\"26\" fill=\"#ffe08a\"/><path d=\"M0 300q160-50 320-20t320-10v90H0z\" fill=\"#1f7a57\"/><g fill=\"#f5c451\"><path d=\"M190 280V150h22v18h22v-18h22v130zM384 280V150h22v18h22v-18h22v130zM256 280V190h128v90z\"/></g><path d=\"M184 150l39-62 39 62zM378 150l39-62 39 62z\" fill=\"#ff6fa5\"/><path d=\"M296 280v-36a24 24 0 0 1 48 0v36z\" fill=\"#241552\"/><g font-family=\"Bricolage Grotesque, Segoe UI, sans-serif\" font-weight=\"800\" text-anchor=\"middle\"><text x=\"320\" y=\"224\" font-size=\"30\" fill=\"#241552\">ABC</text><g transform=\"rotate(-12 100 238)\"><rect x=\"52\" y=\"214\" width=\"96\" height=\"48\" rx=\"12\" fill=\"#7ee0ff\"/><text x=\"100\" y=\"248\" font-size=\"28\" fill=\"#12202f\">-ful</text></g><g transform=\"rotate(10 536 220)\"><rect x=\"480\" y=\"196\" width=\"112\" height=\"48\" rx=\"12\" fill=\"#b9f27c\"/><text x=\"536\" y=\"230\" font-size=\"28\" fill=\"#12202f\">-less</text></g><rect x=\"222\" y=\"308\" width=\"196\" height=\"38\" rx=\"19\" fill=\"#fff\"/><text x=\"320\" y=\"334\" font-size=\"19\" fill=\"#12202f\">has or have?</text></g></svg>"
},

];
