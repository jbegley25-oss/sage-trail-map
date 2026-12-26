// Study tab for the Sage trail map. Each card:
// [topic, question, answer, wrong answer, wrong answer, from the ranch notes, the science, id of a place on the map]
{
const CARDS = [
['History','Under what law was this land homesteaded?','The 1862 Homestead Act','The 1877 Desert Land Act','The 1934 Taylor Grazing Act','The law gave citizens 160 acres if they made some improvements. The West was settled because of it.',''],
['History','How big was the ranch by the late 1800s, and who owned it?','800 acres, an old cowboy with no family','160 acres, a young man named Leonhard Horn','5,300 acres, a family from Basque country','It had grown to 800 acres. The notes do not give the cowboy\'s name.',''],
['History','What happened to the ranch in the early 1900s?','The cowboy turned it over to Leonhard Horn','The cowboy sold it to a Vail sheep company','The cowboy split it among his three children','He turned over all of his ranch to young Leonhard Horn. The notes do not say why he chose him.',''],
['History','What animals did the operation run in its heyday?','10,000 sheep, 500 cows, 300 horses','500 sheep, 10,000 cows, 300 horses','3,000 sheep, 500 cows, 1,000 horses','This property was the heart of that ranching operation. The notes do not give exact years.',''],
['History','Where did the ranch\'s labor come from?','Peru and Basque country in Spain','Chile and the Alps in Switzerland','Mexico and the Highlands in Scotland','The shepherds were here long term and left tree carvings across the property.',''],
['History','How far do the shepherds\' tree carvings reach?','Across the property and into Vail','Only around the base lodge area','Across the Flat Tops and into Aspen','They held grazing leases all the way into Vail.','Aspen bark is living tissue. A thin cut heals into a dark raised scar that widens as the trunk grows. Please don\'t add new ones: cuts let disease in.'],
['History','What are the key carving dates?','Oldest 1926; Domingo 1944 to 1979','Oldest 1862; Domingo 1905 to 1926','Oldest 1944; Domingo 1979 to 2012','1926 is the oldest found to date. Domingo\'s carvings on this ranch span 35 years.',''],
['History','What old signs of ranching remain, and what has Sage done with them?','Ditches, ponds, roads; found and reset many','Cabins, barns, mines; moved and rebuilt many','Fences, corrals, wells; tore down and buried many','Many are barely discernible. Sage has found and reset many of these key sites.',''],
['History','What is Sage\'s relationship to the land?','Leasing it since December 2012','Owning it since December 2012','Borrowing it from BLM since 1979','Sage leases from the land owner and runs guide services all year.',''],
['History','What has Sage built, and what does it maintain?','Over 80 miles of trail; over 7 of ditches','Over 7 miles of trail; over 80 of ditches','Over 50 miles of trail; over 30 of ditches','Sage also maintains hay fields, roads, buildings, ponds and dams.','Ditches follow a very slight downhill grade, so gravity alone moves the water.'],
['Geology','What dictates the ecosystems here?','The underlying rock formations','The prevailing westerly winds','The history of sheep grazing','This is the first must-know fact.','Rock controls soil, slope direction and where water surfaces. Those decide which plants can grow.'],
['Geology','Where does the ranch sit on the anticline?','On its western arm','On its eastern arm','On its central axis','The anticline runs north-south with its axis through Wolcott.','An anticline is an upward arch in rock layers. USGS maps the nearby arch a few miles west of Wolcott, trending northeast, so treat the axis as approximate.'],
['Geology','How much is the western arm lifted, and where does it end?','2,400 feet in 7 miles, ending at a fault','7,400 feet in 24 miles, ending at a lake','2,400 feet in 1 mile, ending at a volcano','The fault line is right at the western boundary.','A fault is a break where rock has moved. This rise averages only about 4 degrees, like a long ramp.'],
['Geology','What are the low and high elevations?','7,400 feet and just under 10,000','5,300 feet and just under 7,400','8,000 feet and just over 14,000','That is about 2,600 feet of difference.','Air cools roughly 3 to 5 degrees Fahrenheit per 1,000 feet, so the top can be around 10 degrees colder than the base.'],
['Geology','What is the cap rock, and what does it create?','Dakota sandstone, creating springs','Mancos shale, creating cliffs','Castle Peak basalt, creating caves','It tilts north and is described as impermeable, making many springs on the lower ranch.','Water runs along a tilted layer until it surfaces. Dakota can carry water through cracks, and shale layers are often the true barrier.'],
['Geology','What do the small north-south faults form?','Many lakes','Deep ravines','The main canyon','Small north/south faults form many lakes.','When one side of a fault drops, it leaves a low spot. Crushed rock along the break can also force groundwater up.'],
['Geology','What do the east-west faults on the northern edge create?','Deep ravines and a change in vegetation','Flat meadows and a line of hot springs','Tall cliffs and a chain of small lakes','The change in vegetation is described as complete.','Broken rock erodes faster. An east-west ravine has one shady wall and one sunny wall, which grow different plants.'],
['Geology','What is Mancos Shale known for on the lower ranch?','Being impassable when it is wet','Being the best rock for climbing','Being streaked with visible gold','A famous gray rock loaded with hydrocarbons. When wet it stops all travel, even on foot.','It was sea-floor mud in the age of dinosaurs. Its clay swells when wet and the flat particles slide over each other.'],
['Geology','What is at the southern border?','A 2,400-foot canyon with the Eagle River','A 1,200-foot canyon with the Colorado River','A 7,400-foot canyon with the White River','The most dramatic geology on the ranch. The river still cuts through the large fault that created the canyon.','Rivers often follow faults because crushed rock wears away more easily.'],
['Ecology','Why does snow linger and water stay on the land?','Most of the land faces north','Most of the land faces south','Most of the land is in a canyon','The north aspect retains water for plants and animals.','The sun sits to the south here, so north slopes get weaker, slanted light and melt slowly.'],
['Ecology','What grows on the low part and in the open areas?','Juniper, cedar, sage slopes, grass meadows','Subalpine fir, spruce, moss beds, fern slopes','Ponderosa, willow, cactus flats, reed marshes','Large stands of pinyon pine also exist.','Juniper has tiny scale-like leaves that lose little water. Trees called cedar locally are usually junipers too.'],
['Ecology','Why are there pockets of aspen?','Water is available there','Shepherds planted them there','Bare rock is exposed there','There are numerous pockets due to water availability.','Aspens send up shoots from shared roots, so one pocket may be a single genetic individual.'],
['Ecology','How does winter wind help the water supply?','It piles snow into large collection areas','It turns falling snow into steady rain','It clears snow so the ground can thaw','The prevailing wind is westerly. Some cornices and drifts last into late July.','Deep drifts melt slowly, like a natural reservoir. Stay well back from cornice edges, which can break off.'],
['Ecology','What is the climax forest on top of the ranch?','Subalpine fir, with 300-year-old Douglas fir','Quaking aspen, with 500-year-old juniper','Ponderosa pine, with 100-year-old spruce','Numerous large Douglas firs are over 300 years old.','A climax forest takes over when nothing disturbs the land for a long time. Fir seedlings can grow in shade.'],
['Ecology','What happened to the southwest area?','Logged for spruce, then burned in 1905','Burned in 1926, then logged for aspen','Flooded in 1905, then planted with pine','It was logged for Engelmann spruce before a large fire in 1905. The notes do not give a cause.','After a fire, aspen often returns first because its roots survive underground.'],
['Flora','How old are some of the aspen groves said to be?','200 years','50 years','900 years','There are extensive old groves, some 200 years old.','Aspen trunks commonly decline after about 100 years, though some live much longer. The roots can be far older than the trunks.'],
['Flora','Why do many aspen groves have very large trees?','They are sheltered from strong west winds','They are exposed to strong south sunlight','They are watered by old ranching ditches','They are sheltered from the prevailing west winds.','Wind snaps stems and dries leaves. In calm, moist hollows, trees can grow taller.'],
['Flora','Which berry is very common throughout the land?','Serviceberry','Strawberry','Elderberry','Gooseberry and June berry are listed in the lower plant communities too.','Juneberry is another name for serviceberry. It has white spring flowers and purple summer fruit that birds and bears eat.'],
['Flora','How do the deep ravines compare with the open sage flats?','They host completely different plants','They host exactly the same plants','They host almost no plants at all','Many niche habitats create a diverse biological paradise.','Ravines are cooler and damper. Sagebrush handles the dry flats with deep roots and silvery, water-saving hairs.'],
['Fauna','What draws all wildlife to this land?','Food, protection and yearly water','Salt, warm caves and flat ground','Hay, barn shelter and few people','These 5,300 acres have some of the best combination of these needs.','Where several habitats meet, animals can find food, water and cover close together.'],
['Fauna','Why are breezy ridges useful in summer?','They keep insect pests away','They give a view of predators','They grow the tallest grass','Breezy ridges and secret hiding places are both listed.','Mosquitoes and biting flies struggle in wind. Animals bothered by insects eat less.'],
['Fauna','Which ungulates thrive here, and which visit?','Deer and elk thrive; moose and pronghorn visit','Moose and pronghorn thrive; deer and elk visit','Elk and moose thrive; bighorn and bison visit','Very large ungulates thrive here.','Ungulates are hoofed mammals. These four have multi-chambered stomachs with microbes that break down tough plants.'],
['Fauna','What do the notes say about bears?','Many black bears, with sow and cub groups','A few grizzlies, with one old male nearby','No resident bears, with only fall visitors','Several sow and cub groups live within the boundary.','Black bears are often brown or blond. In fall they eat up to 20,000 calories a day to build fat for winter.'],
['Fauna','What do the notes say about mountain lions?','Over 7 adults at one point; one tom at 240 pounds','Over 20 adults at one point; one tom at 140 pounds','Only 2 adults at any point; one tom at 340 pounds','Local game wardens reported the tom\'s weight, making him one of the largest in the state.','Males more often weigh 120 to 200 pounds. Deer are their main food, about one a week.'],
['Fauna','Which smaller mammals are listed?','Badgers, raccoons, skunks, weasels, a marten','Beavers, otters, marmots, pikas, a wolverine','Foxes, bobcats, rabbits, porcupines, a lynx','Badgers are common on the lower ranch, and a pine marten has been spotted. Numerous coyote packs roam too.','Badgers, weasels and martens all belong to the weasel family.'],
['Fauna','Which eagles nest here?','Both golden and bald eagles','Only golden eagles','Only bald eagles','Both are here, along with many coveys of grouse and songbirds.','Bald eagles favor fish, so rivers suit them. Golden eagles hunt mammals in open country and have feathers down to their toes.'],
['Fauna','Why are there large hawk populations?','Gophers swarm the lower fields','Trout crowd the irrigation ponds','Cliffs line the northern ravines','The lower fields are swarmed by gophers, hence the hawks.','More prey supports more predators. Gopher digging also mixes and loosens the soil.'],
['Weather','What is the normal wind pattern, and the exception?','90% west to northwest; sometimes northeast','90% south to southeast; sometimes northwest','50% north to northeast; sometimes southwest','A south-tracking low can loop around and hit with strong, snow-laden northeasterlies.','Lows spin counterclockwise here. When one passes to the south, the wind on its north side blows from the east.'],
['Weather','Where do the trails have melt-out problems?','Short step-ups that face south','Long traverses that face north','Low crossings beside the lakes','Snow stays quite well on most trails because the slopes face north.','A south slope meets the winter sun more directly, so the same sunlight warms it more.'],
['Weather','Where does the most snow fall, and how does the lower ranch compare?','Upper Girls Loop; lower gets about a quarter','Moonshine Lakes; lower gets about double','The base lodge; upper gets about one half','Strong cells can also snow or rain on just part of the ranch.','Air forced uphill cools and drops moisture, so higher ground usually gets more snow.','girls'],
['Weather','What is the warning about cold spells?','Below zero at base; frostbite on bare skin','Below freezing at base; thin ice on lakes','Below zero at base; rockfall on the trails','Cold snaps are less common now, but frostbite on exposed skin is called a certainty in them.','Wind strips away body heat, and riding makes its own wind. Cover all skin.','s-base'],
['Scenery','What is north, west and south of the ranch?','Castle Peak; Flat Tops; New York Range','New York Range; Castle Peak; Flat Tops','Flat Tops; Gore Range; Castle Peak','Glenwood Canyon is also west. Six ranges show on clear days, and scenery is the number one guest comment.','Castle Peak\'s basalt lava is about 22 to 23 million years old.'],
['Scenery','Which fourteener do you see, and which face?','Mount of the Holy Cross, north face','Mount of the Holy Cross, west face','Capitol Peak, near Aspen, east face','The snow cross is on the east face, seen from Vail. The tip of Capitol Peak shows on occasion.','The cross is a steep gully and a ledge that hold snow after the open rock melts out.'],
['Scenery','What is the Bowl of Tears famous for?','Handkerchiefs dipped in it were said to heal','Coins thrown into it were said to bring luck','Shepherds camped by it to water their flocks','This lake sits at the base of the cross. A yearly pilgrimage goes to Notch Mountain to see the cross.','The notes say 13,000 feet, but maps put the lake near 12,000. The healing is a belief, not a proven fact.'],
['Lakes','How did the Moonshine Lakes form?','Slow landslides, fed by a spring','Glacial melt, fed by a river','Beaver dams, fed by a ditch','They are some of the only natural low-elevation lakes in Colorado.','When wet shale creeps downhill it leaves hollows. Clay can seal the bottom, so a spring keeps them full.'],
['Lakes','Why are they called partially natural?','Their edge was built up for a culvert','Their floor was lined with concrete','Their waters were stocked with trout','The culvert manages the water supply to the lower neighborhood on the property.',''],
['Lakes','What did an ecologist find at Blue Lake?','9,000-year-old pine needles and a layer of ash','5,000-year-old elk bones and a layer of salt','1,000-year-old arrowheads and a layer of coal','They were ponderosa needles. That tree no longer grows in the area, so the climate was once very different. Blue Lake is across the valley on BLM land.','Lake mud builds up in layers with little oxygen, which preserves needles in order of age.'],
['Lakes','Where did the ash come from?','The Dotsero Volcano','The Yellowstone Volcano','The Flat Tops Volcano','The notes say it erupted 5,000 years ago and that Castle Peak is connected to it.','USGS dates the eruption to about 4,150 years ago. Castle Peak\'s lava is millions of years older, and no source was found for a connection.']
];
const el = i => document.getElementById(i), KEY = 'sage-study-1';
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e };
let known = new Set, topic = 'All', quiz = false, pos = 0, open = false, picked = null, right = 0, order = [];
try { const d = JSON.parse(localStorage.getItem(KEY)); known = new Set(d.known); quiz = !!d.quiz } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ known: [...known], quiz })) } catch {} };
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
let choices = [];
function deal() {
  order = CARDS.map((c, i) => i).filter(i => topic == 'All' || (topic == 'Still learning' ? !known.has(i) : CARDS[i][0] == topic));
  if (quiz) order = mix(order);
  pos = right = 0; turn();
}
function turn() { open = false; picked = null; const c = CARDS[order[pos]]; choices = c ? mix(c.slice(2, 5)) : []; render() }
function step(n) { pos = Math.max(0, pos + n); turn() }
function back(c) {
  const b = make('div', 'sb');
  b.append(make('h3', '', 'From the ranch notes'), make('p', '', c[5]));
  if (c[6]) b.append(make('h3', '', 'The science'), make('p', '', c[6]));
  if (c[7]) { const a = make('button', 'back', 'Show on map'); a.onclick = () => { window.__t.see(c[7]) }; b.append(a) }
  return b;
}
const btn = (t, f, cls = '') => { const b = make('button', cls, t); b.onclick = f; return b };
function render() {
  document.querySelectorAll('#sch button').forEach(b => b.ariaPressed = b.textContent == topic);
  el('smf').ariaPressed = !quiz; el('smq').ariaPressed = quiz;
  const box = el('scard'), c = CARDS[order[pos]]; box.replaceChildren();
  el('sprog').textContent = c ? `${pos + 1} of ${order.length} · ${known.size} of ${CARDS.length} learned` : `${known.size} of ${CARDS.length} learned`;
  const row = make('div', 'sr');
  if (!c) {
    box.append(make('h2', '', !order.length ? 'Nothing left to learn here' : quiz ? `You got ${right} of ${order.length}` : 'End of this set'));
    row.append(btn('Play the game', () => window.__t.game(true), 'go'), btn('Start again', deal));
    if (known.size) row.append(btn('Clear learned cards', () => { known.clear(); save(); deal() }));
    return box.append(row);
  }
  box.append(make('small', '', c[0]), make('h2', '', c[1]));
  if (quiz) {
    choices.forEach(t => {
      const b = btn(t, () => { if (picked) return; picked = t; if (t == c[2]) { right++; known.add(order[pos]) } else known.delete(order[pos]); save(); render(); el('snext').focus({ preventScroll: true }) }, 'ch');
      if (picked) { b.disabled = true; if (t == c[2]) { b.classList.add('ok'); b.append(make('b', '', 'Right answer')) } else if (t == picked) { b.classList.add('no'); b.append(make('b', '', 'Your pick')) } }
      box.append(b);
    });
    if (picked) { box.append(back(c)); const n = btn('Next', () => step(1), 'go'); n.id = 'snext'; row.append(n); box.append(row) }
  } else {
    if (open) { box.append(make('p', 'ans', c[2]), back(c)); row.append(btn('Still learning', () => { known.delete(order[pos]); save(); step(1) }), btn('Got it', () => { known.add(order[pos]); save(); step(1) }, 'go')) }
    else { if (pos) row.append(btn('Previous', () => step(-1))); row.append(btn('Show answer', () => { open = true; render() }, 'go')) }
    box.append(row);
  }
}
['All', ...new Set(CARDS.map(c => c[0])), 'Still learning'].forEach(t => el('sch').append(btn(t, e => { topic = t; deal(); e.target.scrollIntoView({ inline: 'center', block: 'nearest' }) })));
el('smf').onclick = () => { quiz = false; save(); deal() };
el('smq').onclick = () => { quiz = true; save(); deal() };
deal();
}
