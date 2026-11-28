// ============================================================
//  THE SECRET OF THE RAVEN TOWER – English text
//  Lægges oven på den danske historie i story.js. Afsnittene har samme
//  form som på dansk: tekst, valg (i samme rækkefølge), kamp (fjendernes
//  navne), varianter og ekstra (i samme rækkefølge), flygt, fortsaet,
//  kapitel, billedtekst og slutnavn. tjekHistorie() finder manglende tekster.
// ============================================================

window.STORY_EN = {
  titel: "The Secret of the Raven Tower",
  undertitel: "An adventure where YOU decide",
  intro: "In the village of Wildmoor, the Moonstone – the ancient amulet that keeps the wolves away from the fields – has been stolen. The tracks lead towards the Raven Tower, where the wizard Morvak lives.\n\nYou are the village’s last hope. Roll your abilities with the dice, and then begin your journey.",
  kapitler: [
    "Chapter 1 · The Secret of the Raven Tower",
    "Chapter 2 · The Shadow King",
    "Chapter 3 · The Song of the Sea",
    "Chapter 4 · The Dragon’s Winter",
  ],

  // Ting: id (det danske navn) → engelsk navn og beskrivelse
  genstande: {
    "Sværd": { navn: "Sword", tekst: "A good old sword from the village smith." },
    "Lædervest": { navn: "Leather jerkin", tekst: "Thick leather that has saved you from many a scratch." },
    "Fakkel": { navn: "Torch", tekst: "Gives light in dark places – and frightens what lives there." },
    "Månestenen": { navn: "The Moonstone", tekst: "The ancient amulet that keeps the wolves away from Wildmoor. It glows a faint blue." },
    "Runesværd": { navn: "Rune sword", tekst: "A sword from the stone circle. The runes along the blade glow when danger is near." },
    "Elverbue": { navn: "Elven bow", tekst: "Liriel’s bow. It always hits what it is aimed at." },
    "Sølvnøgle": { navn: "Silver key", tekst: "Opens every lock Morvak has made." },
    "Sølvspejl": { navn: "Silver mirror", tekst: "Morvak’s old mirror. Whoever sees themselves in it while casting a curse is struck by it." },
    "Ringbrynje": { navn: "Mail shirt", tekst: "A heavy mail shirt from the wolves’ den." },
    "Dragehudsskjold": { navn: "Dragon-hide shield", tekst: "Light as a leaf, but no sword can cut through it." },
    "Dværgestålsværd": { navn: "Dwarf-steel sword", tekst: "Reforged by Thrain in Iron Mountain. The blade is blue as ice." },
    "Havfolkets trefork": { navn: "Trident of the sea folk", tekst: "Forged by the sea folk to fight the Sea Witch." },
    "Frostskjold": { navn: "Frost shield", tekst: "A shield of white metal from a frozen warrior in the glacier." },
    "Frostkrone": { navn: "Frost crown", tekst: "A crown of blue ice that never melts. It makes your thoughts clear." },
    "Isbrodder": { navn: "Ice cleats", tekst: "Dwarf steel under your boots. Now sheer ice is like a parlour floor." },
    "Kort over tårnet": { navn: "Map of the tower", tekst: "Grimbold’s drawing of the Raven Tower with a cross by the treasure chamber." },
    "Grimbolds kort": { navn: "Grimbold’s plans", tekst: "Drawings of the Frost Jarl’s ice castle with a hidden door on the east side." },
    "Ordet »Korvus«": { navn: "The word “Korvus”", tekst: "The raven’s true name. It obeys when you call it by it." },
    "Ordet »Sten, sov«": { navn: "The words “Stone, sleep”", tekst: "The words that put Morvak’s stone golem to sleep." },
    "Rygte om sumpstien": { navn: "Rumour of the marsh path", tekst: "Follow the dead birch trees – never the blue lights." },
    "Syn af tronen": { navn: "Vision of the throne", tekst: "You know that Vardrak’s crystal sits behind his throne." },
    "Sporet efter ægget": { navn: "The trail of the egg", tekst: "Grimbold stole the dragon’s egg and sold it to the Frost Jarl." },
    "Koboldens løfte": { navn: "The kobold’s promise", tekst: "Call for the kobold Pip when you need him. Once." },
    "Nereas skæl": { navn: "Nerea’s scale", tekst: "With it on your tongue you can breathe under water. Once." },
    "Hvalbensfløjte": { navn: "Whalebone whistle", tekst: "Hedda’s whistle. Blow it over the reef, and the whales will come." },
    "Bivoks": { navn: "Beeswax", tekst: "Two little balls of wax for your ears – against the sirens’ song." },
    "Dragens æg": { navn: "The dragon’s egg", tekst: "As big as a chest and cold as ice. Something is moving inside." },
    "Uglefjer": { navn: "Owl feather", tekst: "Show it to Icewing, and she will know that you come as a friend." },
    "Tom eliksirflaske": { navn: "Empty potion bottle", tekst: "Once there was a potion of giant strength in here." },
    "Dværgerune": { navn: "Dwarf rune", tekst: "A stone tablet with a rune. For friends of Iron Mountain." },
    "Konens hilsen": { navn: "The old woman’s greeting", tekst: "Grimhild owes the old woman from Wildmoor a favour." },
    "Sølvpulver": { navn: "Silver powder", tekst: "Throw it at the shadows, and they burn like paper. Once." },
    "Ylvas løfte": { navn: "Ylva’s promise", tekst: "The ghost princess Ylva asked you to remember her." },
    "Rusten nøgle": { navn: "Rusty key", tekst: "A rusty key bearing Vardrak’s mark." },
    "Fangernes hjælp": { navn: "The prisoners’ help", tekst: "The freed prisoners will storm in when you give the signal." },
    "Skarres aftale": { navn: "Skarre’s bargain", tekst: "Half of the gold you find belongs to the smuggler Skarre." },
    "Havfolkets løfte": { navn: "The sea folk’s promise", tekst: "When you fight Morga, the sea folk fight with you." },
    "Havets Hjerte": { navn: "The Heart of the Sea", tekst: "A pearl as big as an apple that shines in all the colours of the sea." },
    "Helbredende urter": { navn: "Healing herbs", tekst: "Rub them into a wound, and it will close as if by magic." },
    "Tørret fisk": { navn: "Dried fish", tekst: "Marna’s smoked fish. Salty and filling." },
    "Heksesalve": { navn: "Witch’s salve", tekst: "Grimhild’s green salve. It smells of bog, but it works." },
    "Livseliksir": { navn: "Elixir of life", tekst: "A glowing red elixir from Morvak’s chest." },
    "Dværgemjød": { navn: "Dwarf mead", tekst: "Brokk’s best mead. It warms you right down to your toes." },
    "Havets perle": { navn: "Pearl of the sea", tekst: "A small pearl from the sea folk. Crush it, and the sea gives you strength." },
  },

  foelgesvende: {
    "Ilsa": { navn: "Ilsa", tekst: "The smith’s daughter from Wildmoor. She fights with her old chain.", handling: "Ilsa lashes out with her chain" },
    "Liriel": { navn: "Liriel", tekst: "The elf from the ravine. She gave you her bow, but her elven daggers are just as quick.", handling: "Liriel throws an elven dagger" },
    "Nerea": { navn: "Nerea", tekst: "The mermaid who saved you. Her song heals wounds.", handling: "Nerea sings, and your wounds close" },
    "Brokk": { navn: "Brokk", tekst: "The dwarf from Iron Mountain. Broad as a door and strong as an ox.", handling: "Brokk swings his axe" },
  },

  steder: {
    vildmose: "Wildmoor", graaskoven: "Greywood", soelvaa: "Silver River", marna: "Marna’s cottage",
    trolbroen: "Troll Bridge", ravnetaarnet: "Raven Tower", ravnesumpen: "Raven Marsh", heden: "The Heath",
    heksehytten: "Witch’s Hut", jernbjerget: "Iron Mountain", askeborg: "Ashkeep", skyggeborgen: "Shadowhold",
    saltvig: "Saltwick", havet: "The Sea", fyrtaarnet: "Lighthouse Isle", ulmar: "Ulmar", frostby: "Frostby",
    gletsjeren: "The Glacier", nordlys: "Northern Lights Valley", isslottet: "Ice Castle",
  },

  praestationer: {
    runesvaerd: { titel: "The sword in the stone", tekst: "Pulled the rune sword out of the altar in the stone circle." },
    pip: { titel: "A kobold in debt", tekst: "Let the kobold Pip out of his cage." },
    ilsa: { titel: "The liberator", tekst: "Set Ilsa free in the tower cellar." },
    spejl: { titel: "Mirror, mirror", tekst: "Let Morvak’s own curse strike him." },
    korvus: { titel: "The raven’s name", tekst: "Called the raven Korvus by name and made it turn back." },
    tudse: { titel: "Ribbit!", tekst: "Gave the wrong answer to the witch’s riddle." },
    dvaerg: { titel: "Dwarf-friend", tekst: "Had your sword reforged in Iron Mountain." },
    ylva: { titel: "The Lightbringer", tekst: "Set Princess Ylva free and saw her crowned." },
    havfrue: { titel: "Saved by the sea", tekst: "Fell overboard and was saved by the mermaid Nerea." },
    havfolk: { titel: "Friend of the sea folk", tekst: "Freed the sea folk in the sunken city." },
    skarre: { titel: "A deal’s a deal", tekst: "Kept your bargain with the smuggler Skarre." },
    morga: { titel: "The Heart of the Sea", tekst: "Brought the Heart of the Sea back from Ulmar." },
    isvinge: { titel: "Friend of the dragon", tekst: "Gave Icewing her egg back." },
    dragedraeber: { titel: "The bitter victory", tekst: "Killed the last dragon." },
    saga: { titel: "The whole saga", tekst: "Completed all four chapters." },
    opdager: { titel: "Explorer", tekst: "Have seen half of all sections." },
    kortlaegger: { titel: "Cartographer", tekst: "Have seen every section of the adventure." },
    slutninger5: { titel: "Many roads", tekst: "Have found 5 different endings." },
    soelvtunge: { titel: "Silver tongue", tekst: "Talked your way into something others must pay or fight for." },
    grov: { titel: "Rude but honest", tekst: "Made a troll or a giant laugh at your insults." },
    "gamle-venner": { titel: "Old friends", tekst: "Someone you helped in an earlier chapter helped you again." },
    doed5: { titel: "Nine lives? Not quite", tekst: "Have died 5 times." },
  },

  afsnit: {
    1: {tekst: "The village elder squeezes your hand by the last cottage and looks up at the full moon. “Bring back the Moonstone before the moon is full again,” she whispers. “Or the wolves will come.”\n\nAhead of you the road splits. To the left, a muddy track leads down to the Silver River. To the right, a path disappears into the dark Greywood.", billedtekst: "The village of Wildmoor by moonlight", valg: ["Follow the track down to the river", "Take the path through the Greywood", "Look in at the inn, the Black Cauldron, first"]},

    2: {tekst: "You tell the ferryman about Wildmoor, about the stolen Moonstone and about the wolves that come at full moon. For a long time he says nothing. Then he pushes back his hood, and you see an old, weather-beaten face.\n\n“I grew up in Wildmoor,” he says. “Hop aboard. This one’s free.” In the middle of the river he leans towards you. “Morvak’s raven guards the door. Call it by its true name, Korvus, and it will let you in.”", valg: ["Head for the tower"]},

    3: {tekst: "The ferryman spits in the river and turns away. “Everyone has a sad story. Three gold, or you can swim.”", valg: ["Pay the ferryman", "Swim across the river", "Follow the bank north and look for a bridge"]},

    4: {tekst: "You call the troll a weed-covered lump of bog with breath worse than a dead herring, and you tell him his bridge looks like it was built by a goat.\n\nThere is a dead silence. Then the troll slaps his thighs and roars with laughter until the bridge shakes. “Ha! Finally someone with a proper mouth on them! All the others say ‘dear Mr Troll’ and ‘sorry, Mr Troll’.” He wipes away a tear. “Go on across, you. You’ve made my day.”", valg: ["Cross the bridge and head for the tower"]},

    5: {tekst: "You praise the troll for his fine bridge, his impressive beard and his beautiful voice. The troll blushes under the seaweed. “Do you really think so?” He peers down into the water at his own reflection.\n\n“Go on across,” he mumbles shyly. “And take this. I found it in the river.” He hands you a few shiny coins.", valg: ["Cross the bridge and head for the tower"]},

    6: {tekst: "You praise Grimbold’s drawing skills, tell him Morvak was a fool to throw out such a clever man, and laugh at his bad jokes. Grimbold melts like butter. “Yes, he was! A fool!” He pushes the map across the table. “One gold. Because it’s you.”", valg: ["Go back to the taproom"]},

    7: {tekst: "Grimbold gives you a cold look with his yellow eyes. “Three gold. Not a copper less. And spare me the smile.”", valg: ["Buy the map", "Go back to the taproom"]},

    8: {tekst: "You bow deeply and praise her hut, her cauldron and her fine pointy hat. Grimhild giggles like a young girl. “It’s been a hundred years since anyone said a polite good day to me!” She climbs down the ladder and takes your arm. “Come. Of course you shall have help.”", valg: ["Go with the witch"]},

    9: {tekst: "The Silver River is wide and fast-flowing. A flat barge lies by the bank, and a hooded ferryman leans on his pole.\n\n“Three gold pieces for the crossing,” he says without looking up. “Or you can swim. The water is cold today.”", billedtekst: "The ferryman on the Silver River", valg: ["Pay the ferryman", "Swim across the river", "Follow the bank north and look for a bridge", "Tell the ferryman about Wildmoor and ask for a free crossing"]},

    10: {tekst: "You tell Bram about the Heart of the Sea and that you might find his son out there. The old skipper gazes out over the sea for a long time. Then he lays a rough hand on your shoulder. “Keep your money. If you can bring my boy home, I’m the one who owes you.”", valg: ["Board the Gull"]},

    11: {tekst: "Bram shakes his head. “Sweet words don’t fill my crew’s bellies. Pay, or grab a scrubbing brush.”", valg: ["Pay three gold", "Work for your passage"]},

    12: {tekst: "“Such a beautiful pearl,” you say, stepping closer. “And such a beautiful queen to wear it. No one in all the sea can compare with you.” Morga smiles and leans forward, and for a moment she holds the pearl loosely. You reach for it. She shrieks with rage, but she is off balance.", kamp: ["Morga the Sea Witch (caught off guard)"], valg: ["Seize the Heart of the Sea"]},

    13: {tekst: "Your sword strikes the golem’s arm, but the blade snaps as if it were made of glass. The giant seizes you, and the last thing you hear is the raven’s hoarse laughter.", slutnavn: "The golem’s grip"},

    14: {tekst: "You sit down by the reeve’s fire and talk with him about the cold, about the cattle and about his children, who have not seen a summer this year. At last he sighs. “You’re a decent sort. Take my own sled and my dogs. They know the way across the glacier. Just bring the summer back.”", valg: ["Drive north towards the glacier"]},

    15: {tekst: "You plant yourself in front of the giant and call him an overgrown icicle with snot in his beard. The giant stares at you. Then he starts to laugh so hard that snow falls off the mountainside. “Ha! Nobody has spoken to me like that in a thousand years! Everyone else shakes in their boots.” He steps aside. “Go on, little cheeky one. And tell the Jarl his guard has the day off.”", valg: ["Go through the pass"]},

    16: {tekst: "The dice roll across the table, and you win. The stranger curses under his breath and pushes the coins over to you.", valg: ["Look around the inn again"]},

    17: {tekst: "The stranger smiles crookedly as the dice land. You have lost, and he sweeps your coins into his purse.", valg: ["Look around the inn again"]},

    18: {tekst: "The water is ice-cold and takes your breath away. The current drags you far downstream before you finally catch hold of a root and haul yourself up onto the bank.\n\nYou are shaking all over, and your torch is soaked through.", valg: ["Head for the tower", "Follow the smoke from a cottage further down the river"]},

    19: {tekst: "The cottage is low and smells of smoked fish. A broad-shouldered woman opens the door before you can knock. She looks at your dripping clothes and pulls you in to the fire without a word.\n\nWhile you eat her soup, she tells you her name is Marna, and that her husband cut the stones for the Raven Tower many years ago. “Morvak never paid him,” she says bitterly. “But he heard how the wizard controls his stone golem. If you shout ‘Stone, sleep!’, it stands as still as a rock.” As you leave, she presses a bundle of smoked fish into your hands. “For the journey,” she says.", billedtekst: "Marna’s cottage by the river", valg: ["Thank Marna and head for the tower"]},

    20: {tekst: "“Pip!” you call into the darkness. With a little pop the kobold is sitting on your shoulder, greener and cheekier than ever. “You again! I still owe you a favour, says my mum.”\n\nHe hisses something into the dark, and the yellow eyes vanish. “My cousins, the cave kobolds. Proper hooligans.” Pip leads you safely through the tunnels and points to an old stone tablet with a rune on it. “You’ll need that.” Then he is gone again.", valg: ["Go up to the gate"]},

    21: {tekst: "An hour further up the river, an old stone bridge spans the water. As you set foot on it, a troll climbs up over the edge. It is grey as a rock, and seaweed hangs from its beard.\n\n“Nobody crosses MY bridge without paying!” it roars. “Five gold, or I’ll have your hide!”", billedtekst: "The troll on the stone bridge", valg: ["Pay the troll five gold", "Flatter the troll", "Insult the troll rudely", "Draw your weapon and fight", "Go back to the ferry crossing"]},

    22: {tekst: "“My cousin?” The giant bends down and sniffs at you. “You smell of seaweed and river. Yes, he’s written about you! A human who isn’t afraid of a troll.”\n\nHe holds out a finger as big as a tree trunk, and you shake it. “Go on through. And give him my regards.”", valg: ["Go through the pass"]},

    23: {tekst: "The laughter in the hall dies. Hrimgar puts down his goblet. “Ylva? The Queen of Ashkeep?” He knows full well that her knights in silver could march north. He rises and forces a smile. “Then we are friends, you and I. Come, let me show you my little egg.”", valg: ["Follow him to the egg chamber"]},

    24: {tekst: "The trees stand so close together that the daylight turns grey. After an hour’s walk you hear a faint cough. An old man sits leaning against an oak trunk. He is thin as a stick, and his lips are cracked.\n\n“Water…” he whispers. “Just a mouthful of water, stranger.”", billedtekst: "The Greywood", valg: ["Give him water from your flask", "Walk on. It could be a trap", "Follow an old, overgrown path deeper into the forest"]},

    25: {tekst: "The troll bites every coin to see if it is real. Then it grunts and steps aside. “Go, then. And never come back.”", valg: ["Cross the bridge and head for the tower"]},

    26: {tekst: "The old woman grips your hand with a dry, cold hand. “You are going to the Raven Tower,” she says. It is not a question.\n\n“Behind the tower lies the Raven Marsh. Never follow the blue lights, for they only lead down into the deep. Keep to the dead birch trees, and you will find a forgotten cellar door.”\n\nShe lets go of your hand and stares into the fire again.", valg: ["Look around the inn again"]},

    27: {tekst: "The troll roars and swings a knobbly club as thick as your thigh.", kamp: ["Bridge Troll"], flygt: "Leap down the bank and run", valg: ["Search the troll’s lair under the bridge"]},

    28: {tekst: "Under the bridge it smells of fish and old rotten seaweed. Among bones and broken pottery you find a leather purse that must have belonged to a less fortunate traveller.", valg: ["Cross the bridge and head for the tower"]},

    29: {tekst: "At the very top you enter a round chamber full of books and glass. The wizard Morvak sits asleep in an armchair with his chin on his chest.\n\nOn the table in front of him lies the Moonstone, glowing blue in the darkness.", billedtekst: "Morvak’s chamber", valg: ["Hold the silver mirror up in front of the wizard’s face", "Attack the wizard with the rune sword", "Call for the kobold Pip", "Sneak over and take the amulet", "Wake the wizard and bargain with him", "Attack the wizard while he sleeps"]},

    30: {tekst: "The path ends in a clearing where seven mossy stones stand in a circle. In the middle stands an altar, and in the altar a sword is buried halfway up its blade. Runes run down the steel.\n\nThere is whispering in the treetops, although there is no wind.", billedtekst: "The sword in the stone circle", valg: ["Grasp the sword and pull", "Kneel and pray at the altar", "Leave the place alone and walk on"]},

    31: {tekst: "The golem freezes in mid-movement. The glow in its eyes flickers and goes out, and with a deep sigh it sinks down into a motionless block of stone in the doorway.\n\nThere is just enough room for you to squeeze past.", valg: ["Squeeze past the golem and go in"]},

    32: {tekst: "The ravine is so narrow that you can touch both rock walls at once. Webs hang between the stones like grey curtains, and everything is silent.\n\nThen you see eight red eyes above you. A spider as big as a calf lowers itself on a silver thread. Behind it hangs a white cocoon, and it is moving.", billedtekst: "The Spider Ravine", kamp: ["Giant Spider"], flygt: "Run back out of the ravine", valg: ["Cut the cocoon open", "Hurry on through the ravine"]},

    33: {tekst: "You throw yourself aside, and the golem’s fist strikes the ground so the stones fly about your ears. It is strong, but slow. You reach safety behind a large boulder.\n\nThe golem lumbers back, and the iron door closes again. A stone has struck you on the shoulder.", valg: ["Go back to the foot of the tower"]},

    34: {tekst: "You carefully cut into the web. Out comes a slender figure with pointed ears and silver hair. It is an elf who has been hanging there for three days.\n\n“My name is Liriel,” she says, rubbing life back into her arms. “I was hunting Morvak’s raven when the spider took me. Take my bow. It always hits what it is aimed at, and you need it more than I do right now.”\n\n“And I’ll go with you to the tower,” she adds, drawing two long elven daggers. “The raven owes me a feather.”", valg: ["Follow the ravine to the foot of the tower"]},

    35: {tekst: "The sword slides out of the stone as if it had been oiled. The runes glow white for a moment, and a power surges up through your arm.\n\nThe whispering in the trees becomes a soft song and then fades away.", valg: ["Walk on through the forest"]},

    36: {tekst: "You nock an arrow to the bow, aim and let fly. The arrow sings through the air and strikes the raven in the wing. It tumbles screeching into a thorn thicket and does not come out again.\n\nFar away you think you hear an elf laugh.", valg: ["Head home towards Wildmoor"]},

    37: {tekst: "The old man drinks greedily. Then he smiles, and his eyes suddenly twinkle with wisdom.\n\n“You have a good heart. You will need it.” He presses a small silver key into your hand. “Morvak’s door is locked with sorcery, but this key opens every lock he has made.”\n\nWhen you look up, he is gone. Only a raven’s feather lies where he sat.", valg: ["Continue towards the tower"]},

    38: {tekst: "You blow on your hands and give the signal you agreed on in Ashkeep. From the snow behind you a band of dwarves rises up. They are the ones you freed from Vardrak’s dungeon, and they have followed you all the way north.\n\n“We owe you,” says the biggest one. With a roar they storm the gate. The guards flee, and the way into the castle is open.", valg: ["Enter the castle"]},

    39: {tekst: "The sword is stuck fast, as if it had grown into the stone. An ice-cold voice booms inside your head: “UNWORTHY!”\n\nA blast throws you backwards across the grass.", valg: ["Kneel and ask for forgiveness", "Hurry away from the place"]},

    41: {tekst: "The inn is warm and smells of smoke and stew. The innkeeper wipes mugs and nods towards a shelf of dried herbs. “Healing herbs, two gold pieces a bundle. You’ll need them where you’re going.”\n\nIn a corner a dark stranger shakes a dice cup. By the fire sits an old woman with a shawl over her head, watching you as if she has been waiting for you.", billedtekst: "The inn, the Black Cauldron", valg: ["Buy healing herbs", "Play dice with the stranger for 2 gold", "Sit down with the old woman", "Go over to the dark stranger in the corner", "Leave the inn and take the path through the Greywood", "Leave the inn and go down to the river"]},

    42: {tekst: "The stranger looks up as you sit down. Two yellow eyes shine under his hood, and he smiles crookedly. “My name is Grimbold,” he says. “I served Morvak for twenty years, until he threw me out for dropping one of his flasks.”\n\nHe puts a hand on a rolled-up piece of parchment. “I drew a map of the tower before I left. There’s a treasure chamber behind a loose stone in the spiral staircase. Three gold, and it’s yours.”", billedtekst: "The dark stranger", valg: ["Buy the map", "Haggle over the price", "Go back to the taproom"]},

    43: {tekst: "You kneel at the altar and close your eyes. A deep calm comes over you, and for the first time since you left the village you are not afraid.", valg: ["Walk on through the forest"]},

    44: {tekst: "You find small cracks for your fingers and begin to climb. Halfway up, the raven screeches and pecks at your hands.\n\nYou lose your grip and land in the wet grass with a thud.", valg: ["Try climbing again", "Give up and knock on the door instead"]},

    45: {tekst: "Grimbold unrolls the map. In neat lines it shows the tower’s stairs and a small cross by the seventh landing. “Press the stone with the raven mark,” he whispers. “And don’t touch the chest unless luck is on your side.”", valg: ["Go back to the taproom"]},

    46: {tekst: "You swing yourself over the windowsill and land in a workshop full of bubbles and steam. Glass flasks sizzle over little blue flames, and on a shelf stands a red potion with a label: GIANT STRENGTH.\n\nIn a birdcage under the ceiling sits a small green kobold with horns, pointed ears and a long tail. It looks at you with big golden eyes. “Psst! You there!” it whispers. “Let me out, and I’ll owe you a favour. A kobold always keeps its word!”", billedtekst: "The wizard’s workshop", varianter: ["The workshop bubbles and sizzles as before, and the little blue flames flicker under the glass flasks. The birdcage under the ceiling stands open and empty, and on the shelf there is only the empty bottle where the red potion was.\n\nThere is nothing more to find here.", "The workshop bubbles and sizzles as before, and the little blue flames flicker under the glass flasks. The birdcage under the ceiling stands open and empty. Pip is gone, but you still think you can smell a faint whiff of green smoke.\n\nOn the shelf stands the red potion with the label GIANT STRENGTH.", "The workshop bubbles and sizzles as before. The red potion has been drunk, and the empty bottle is left on the shelf.\n\nThe kobold in the birdcage presses its face against the bars. “Psst! Now you’ve got your strength,” it whispers. “Now let me out! A kobold always keeps its word!”"], valg: ["Open the kobold’s cage", "Drink the red potion", "Go out through the door to the stairs"]},

    47: {tekst: "At the edge of the forest the land opens up. On a hill rises the Raven Tower, black and smooth. Behind it spreads a steaming marsh, where dead birch trees stick up out of the mist like white bones.", valg: ["Walk up the hill to the tower gate", "Go down into the marsh behind the tower", "Take the shortcut through the narrow ravine"]},

    48: {tekst: "The kobold leaps out of the cage, swings by its tail from a chain and turns a somersault in the air. “Free! Free!” Then it bows deeply to you.\n\n“My name is Pip. When you need me, call for me. Once, and only once.” With a little pop it vanishes in a cloud of green smoke.", valg: ["Look around the workshop again"]},

    49: {tekst: "The potion burns like pepper in your throat. Your muscles tense and swell, and for a moment you are sure you could lift a horse. But your head is buzzing too, as if your luck has drained out of you.", valg: ["Look around the workshop again"]},

    50: {tekst: "The liquid tastes of mint and thunderstorms. A warmth spreads through your body, and your wounds stop hurting.", valg: ["Go up the stairs"]},

    52: {tekst: "You hurry past. The old man does not call after you.\n\nA little later the path turns into a tangle of thorn bushes. When you finally fight your way out on the other side, your arms are covered in bleeding scratches.\n\nThe smell of blood has woken something. Two lean wolves glide out from between the trees with bared teeth. You must fight!", billedtekst: "Eyes in the dark", kamp: ["Grey Wolf", "She-Wolf"], valg: ["Put the healing herbs on your wounds", "Follow the wolves’ tracks back to their den", "Continue towards the tower"]},

    53: {tekst: "The door leads out to the great spiral staircase. From below you hear bones clattering against stone. From above comes a faint snoring and a blue glow.", valg: ["Go up towards the blue glow", "Go down the stairs", "Follow the map to the stone with the raven mark"]},

    54: {tekst: "“Pip!” you whisper. With a little pop the kobold is sitting on your shoulder. It looks at the sleeping wizard and grins from ear to ear.\n\nPip tiptoes across the table, snatches the Moonstone and in the same movement ties Morvak’s beard to the chair. “Now we’re square!” it giggles, tosses the amulet to you and vanishes for ever.", valg: ["Hurry down the stairs"]},

    55: {tekst: "Behind the tower the ground becomes soft and sucking. The mist lies thick, and dead birch trees stand white and bare in it. Out over the black water small blue lights are dancing, as if they are beckoning you.", billedtekst: "The Raven Marsh", valg: ["Keep to the dead birch trees", "Follow the blue lights", "Wade straight across the marsh towards the back of the tower", "Go back to the tower gate"]},

    56: {tekst: "The tracks lead to a den under the roots of a fallen tree. Inside, three small wolf cubs are whimpering, huddled together in a corner. They are hungry and frightened.\n\nBehind them lie the remains of a traveller who was not as lucky as you. He is still wearing a mail shirt, and a leather purse hangs from his belt.", billedtekst: "The wolves’ den", valg: ["Take the mail shirt and the purse", "Leave the den in peace and head for the tower"]},

    57: {tekst: "The lights draw away every time you get closer. Suddenly the ground vanishes beneath you, and you sink to your waist in ice-cold mud. The lights gather above you and giggle in thin voices.", valg: ["Fight your way free"]},

    58: {tekst: "The innkeeper wraps the herbs in a piece of linen. “Rub them into a wound, and it will close as if by magic,” he says.", valg: ["Look around the inn again"]},

    59: {tekst: "You rub the herbs into the bites. It stings like fire, but then the wounds close and become thin pink scars.", valg: ["Continue towards the tower"]},

    60: {tekst: "The mail shirt is heavy, but it fits. The cubs growl as bravely as they can as you leave. You lay a piece of dried meat in front of them, and they stop.", valg: ["Head for the tower"]},

    61: {tekst: "The Raven Tower rises black against the sky. It is built of smooth stone without a single joint. The only door is made of iron and has no handle.\n\nHigh up on a windowsill sits a large black raven, looking down at you with one red eye.", billedtekst: "The Raven Tower", valg: ["Unlock the door with the silver key", "Call the raven by name: “Korvus!”", "Climb up the wall to the window", "Knock hard on the iron door", "Go round the tower and down towards the marsh"]},

    62: {tekst: "At the foot of the back of the tower, half hidden by roots and moss, you find a low wooden door. It is not locked. It has probably been forgotten for a hundred years.", valg: ["Crawl in through the low door"]},

    63: {tekst: "You wade out into the stinking water. Halfway across, a lump of mud and roots rises up in front of you. It has two small yellow eyes and a mouth full of black teeth. It is a bog troll!", billedtekst: "The bog troll rises", kamp: ["Bog Troll"], flygt: "Wade back towards the tower gate", valg: ["Wade on towards the back of the tower"]},

    64: {tekst: "Your fingers catch hold of a birch root. With the last of your strength you pull yourself up out of the mud. The lights go out in disappointment, one by one.", valg: ["Go back to the edge of the marsh"]},

    65: {tekst: "The more you struggle, the faster you sink. The mud reaches your shoulders, then your chin. The last thing you see is the blue lights dancing on over the water.", slutnavn: "Swallowed by the marsh"},

    66: {tekst: "Halfway up the spiral staircase something clatters above you. A skeleton in rusty mail comes down the steps with a curved knife in its bony hand. Morvak has posted a guard.", billedtekst: "The skeleton guard on the stairs", kamp: ["Skeleton Guard"], flygt: "Run down the stairs and out of the tower", valg: ["Continue up the stairs"]},

    68: {tekst: "You are standing in a damp cellar where water drips from the ceiling. In the faint light from a grating you see a young woman chained to the wall. It is Ilsa, the smith’s daughter from Wildmoor, who disappeared last winter.\n\n“Free me,” she whispers. “And I will help you. I know Morvak’s secret.”", billedtekst: "The prisoner in the cellar", valg: ["Unlock the chains with the silver key", "Hack through the chains with your sword", "Leave her and find the stairs up"]},

    70: {tekst: "Ilsa rubs her wrists. “Thank you. Now listen carefully: Morvak got his power from a mirror, and his own gaze is his weakness. If he sees himself while casting a curse, it strikes him instead.”\n\nShe pulls a small silver mirror out from her dress. “I stole it from him. And there is a hidden staircase from here that leads straight up to his chamber.”\n\n“And I’m coming with you,” says Ilsa, wrapping the broken chain around her hand. “I have a score to settle with Morvak.”", valg: ["Go up the hidden staircase"]},

    72: {tekst: "Clang! Clang! It takes many blows before the chain snaps. The noise has woken something. Out of the holes in the wall pours a pack of big grey rats with red eyes.", kamp: ["Rat Pack"], valg: ["Help Ilsa to her feet"]},

    73: {tekst: "The ferryman pockets the coins and pushes the barge off. In the middle of the river he says quietly:\n\n“Going to the tower? Then remember: Morvak’s raven guards the door. Call it by its true name, Korvus, and it will let you in.”\n\nThe barge scrapes against the far bank.", valg: ["Head for the tower"]},

    74: {tekst: "You turn your back on her pleas and find a narrow staircase up to the tower’s main stairs. Her weeping follows you some of the way up.", valg: ["Continue up the main stairs"]},

    76: {tekst: "You fill your pockets until they sag. But as you step out of the chamber, you feel an icy chill. Morvak has laid a curse on his gold, and it will follow you as long as you carry it.", valg: ["Go on up the stairs"]},

    77: {tekst: "You creep across the floor. A board creaks, and the wizard mumbles in his sleep, but he does not wake. Your fingers close around the Moonstone. It is cold as ice.\n\nOutside, the raven suddenly screeches. Morvak stirs.", valg: ["Run down the stairs and out"]},

    80: {tekst: "You stand in front of the armchair with the mirror raised and clear your throat. Morvak’s eyes snap open. He stretches out his hand and shouts a curse, but his gaze meets his own reflection.\n\nThe curse rebounds on him. From his feet upwards he turns grey, hard and silent. A moment later there is only a statue in the chair. You take the Moonstone from the table.", valg: ["Leave the tower"]},

    81: {tekst: "You are only halfway down the stairs when Morvak’s voice rings out behind you. A bolt of lightning strikes the wall beside you, and stones and sparks rain down on you.", valg: ["Run for your life"]},

    84: {tekst: "The runes on the sword blaze up as you raise it. Morvak wakes with a scream and hurls a ball of lightning at you, but the blade cuts it in two. Now you must fight the wizard himself!", kamp: ["Morvak"], valg: ["Take the Moonstone and leave the tower"]},

    85: {tekst: "The door slides open without a sound, and the raven takes off from the sill in silence. Inside, a spiral staircase winds upwards in the half-dark.\n\nOn a small table at the foot of the stairs stands a bottle of green liquid that glows faintly.", valg: ["Drink the green liquid", "Leave the bottle and go up the stairs", "Examine the low door behind the stairs", "Follow the map to the stone with the raven mark"]},

    86: {tekst: "Morvak crumbles into a heap of grey ash and an empty cloak. The raven flies screeching out of the window and never returns. You take the Moonstone from the table.", valg: ["Go home to Wildmoor"]},

    87: {tekst: "You press the stone with the raven mark, and part of the wall slides aside. Behind it lies a vaulted chamber where gold lies in heaps on the floor.\n\nOn the wall hangs a round shield of green dragon hide. In the middle of the room stands an iron-bound chest, and its lid is ajar.", billedtekst: "Morvak’s treasure chamber", valg: ["Take the dragon-hide shield down from the wall", "Open the chest", "Fill your pockets with coins from the heaps", "Leave the treasure and go on up the stairs"]},

    88: {tekst: "The shield is light as a leaf, but when you knock on it, it rings like steel. Dragon hide cannot burn, and no sword can cut through it.", valg: ["Look around the treasure chamber again"]},

    89: {tekst: "You carefully lift the lid with the tip of your sword. Click! A small needle shoots out of the lock into the air where your hand would have been. In the chest lies a purse of gemstones. Beside it lies a small bottle of glowing red potion.", valg: ["Hurry on up the stairs"]},

    90: {tekst: "You raise your sword, but Morvak’s eyes snap open before you can strike. He whispers a single word, and your body becomes heavy as stone.\n\nFrom now on you stand as a statue in his chamber, one more trophy among many.", slutnavn: "A statue in the chamber"},

    91: {tekst: "You lift the lid, and a small needle pricks your finger. It stings, and a sickly warmth spreads up your arm. The poison is weak, but it saps your strength. Still, there is a purse of gemstones in the chest.", valg: ["Stagger on up the stairs"]},

    92: {tekst: "You are out of the tower and running down the hill. Then you hear wingbeats behind you. The raven from the windowsill is diving after you, and now it is as big as an eagle. Its red eyes are glowing, and its claws are aimed at the Moonstone.", billedtekst: "The raven attacks", valg: ["Shoot the raven with the elven bow", "Shout: “Korvus! Turn back!”", "Turn and fight the raven"]},

    93: {tekst: "The raven dives screeching at you with claws and beak.", kamp: ["Korvus"], valg: ["Run on home towards Wildmoor"]},

    94: {tekst: "The raven stops dead in the air as if it had flown into a wall. It looks at you in confusion, croaks once and then flies away to the north. It does not fly back to the tower. Perhaps it has waited a long time to be called by its name by someone other than Morvak.", valg: ["Head home towards Wildmoor"]},

    95: {tekst: "You clear your throat loudly. Morvak slowly opens his eyes. He seems neither surprised nor afraid.\n\n“A hero from Wildmoor,” he says with a thin smile. “How dull. Let me make you an offer: become my apprentice. I will teach you to command storms and stars. You only have to forget that little village.”", valg: ["Accept the offer", "Refuse him and grab for the amulet"]},

    96: {tekst: "The sound of your blows echoes through the tower. Then the iron door slowly slides open.\n\nIn the doorway stands a giant of clay and stone, twice as tall as a man. Its eyes glow like coals. It is a golem, and it raises its fists.", valg: ["Shout: “Stone, sleep!”", "Draw your sword and fight", "Run back before it reaches you"]},

    97: {tekst: "You give him your hand. Morvak teaches you much, but the first thing he teaches you is to forget. Soon you remember neither your name nor why you came.\n\nThat winter the wolves come to Wildmoor, and no hero comes to save it.", slutnavn: "Morvak’s apprentice"},

    98: {tekst: "The Raven Tower stands empty behind you, and Morvak can never harm anyone again. All of Wildmoor meets you at the village gate with torches and song.\n\nThe elder hangs the Moonstone back in its place. From that day on, your story is told at every fireside in the land: the hero who not only brought the amulet home, but also put an end to the wizard.", billedtekst: "The great victory", fortsaet: "Continue to Chapter 2: The Shadow King", slutnavn: "The great victory"},

    99: {tekst: "“Never!” You throw yourself across the table. Morvak’s curse strikes the chair behind you, which turns to stone. You have the Moonstone in your hand and are already on your way out of the door.", valg: ["Run down the stairs"]},

    100: {tekst: "Behind you, Morvak’s rage echoes across the land, but you run and run until the tower is just a small black speck on the horizon.\n\nAt full moon you return home to Wildmoor. The elder hangs the Moonstone back in its place, and that night the wolves stay out in the forest.", billedtekst: "The homecoming", fortsaet: "Continue to Chapter 2: The Shadow King", slutnavn: "The Moonstone comes home"},

    101: {kapitel: "Chapter 2 · The Shadow King", tekst: "A month has passed. Your wounds have healed, and Wildmoor has celebrated you until even the innkeeper was tired of singing. But one night you wake to the dogs howling.\n\nThe Moonstone on its post is no longer blue. It is black as coal, and around the houses glide figures of shadow with long fingers. The elder stands in her doorway with a candle in her hand. “Morvak was not alone,” she says. “He served the Shadow King Vardrak in the ruined city of Ashkeep. Now Vardrak is drinking the stone’s light.”\n\n“The dwarves of Iron Mountain forged the stone long ago. Perhaps they can help. But if the shadows are to be gone for ever, someone must shatter Vardrak’s shadow crystal.”", billedtekst: "The Moonstone turns black", ekstra: ["Ilsa stands beside the elder with a hammer in her hand. Since you freed her from Morvak’s cellar, she has become the village smith. “Come back in one piece,” she says.", "The smithy still stands empty. No one has heard from Ilsa since you left her in Morvak’s cellar, and the smith will not look at you when you walk past."], valg: ["Pack your knapsack and set out across the heath", "First seek out the old woman at the inn"]},

    102: {tekst: "The heath is bleak and grey. Crows sit in a dead tree and follow you with their eyes. At an old signpost the road splits in three.\n\nTo the left rises Iron Mountain with snow on its peaks. To the right lie the ruins of Ashkeep in a cloud of dust. And straight ahead a narrow path disappears down into the bog.", billedtekst: "The signpost on the heath", valg: ["Take the narrow path down into the bog", "Head for Iron Mountain and the dwarves", "Go straight to the ruined city of Ashkeep"]},

    103: {tekst: "The old woman sits by the fire as if she had never got up. “I knew you would come,” she says.\n\n“Shadows fear silver and fire. Take the old road past Grimhild’s hut out in the bog. She is a witch, but she owes me a favour. Tell her the woman from Wildmoor sends her greetings.”", valg: ["Set out across the heath"]},

    104: {tekst: "In the middle of the bog stands a hut on tall, crooked stilts. Green light seeps out of the windows, and below it a cauldron bubbles over a fire that no one is tending.\n\nThe door opens, and a small hunched woman in a pointed hat looks down at you. “Who’s tramping about in my bog?” she croaks.", billedtekst: "Grimhild’s hut in the bog", valg: ["Say: “The woman from Wildmoor sends her greetings”", "Ask her for help against the shadows", "Charm the old witch", "Go back to the heath"]},

    105: {tekst: "Grimhild climbs down the ladder with surprising speed. “So the old crone is still alive,” she cackles. “Good. Then you shall have help.”\n\nShe smears an ointment on your scratches and hands you a small pouch. “Silver powder. Throw it at the shadows, and they’ll burn like paper. But there’s only enough for once.” She also gives you a little jar of her green salve. “For later. You’ll be needing it.”", valg: ["Drink from the cauldron, as Grimhild offers", "Say goodbye and head for Iron Mountain", "Say goodbye and head for Ashkeep"]},

    106: {tekst: "“Help?” Grimhild laughs with a creak. “Nothing is free in my bog. Either you pay five gold, or you answer my riddle. Answer wrongly, and I’ll turn you into a toad for a little while.”", valg: ["Pay five gold", "Hear the riddle", "Go back to the heath"]},

    107: {tekst: "The brew tastes of seaweed and thunder. Grimhild chuckles. “Now luck will come your way a little more easily, my friend.” You feel strangely light of heart.", valg: ["Head for Iron Mountain", "Head for Ashkeep"]},

    108: {tekst: "Grimhild leans out over the railing. “What gets bigger the more you take away from it?”", valg: ["“A hole”", "“A shadow”", "“Time”"]},

    109: {tekst: "“Wrong!” Grimhild snaps her fingers. The world becomes enormous, and suddenly you are sitting in the mud, croaking. It takes a whole hour before you are yourself again, and you are both wet and humiliated.", valg: ["Hop back to the heath"]},

    110: {tekst: "The road up into Iron Mountain grows steeper and colder. Snowflakes drift into your face, and the path runs along a precipice.\n\nAhead of you a frozen waterfall blocks the way. To the right yawns an old mine shaft, and a little further up you see a cave where you could shelter from the wind.", billedtekst: "The mountain pass", valg: ["Climb over the icefall", "Go into the old mine shaft", "Shelter in the cave"]},

    111: {tekst: "The cave is not empty. A white, shaggy giant rises from a heap of bones. It is a snow troll, and it is hungry.", kamp: ["Snow Troll"], flygt: "Run out into the snow again", valg: ["Follow the troll’s footprints up to the dwarf gate"]},

    112: {tekst: "You cut steps in the ice with your sword and climb up, hand over hand. At the top you can see into a valley between the peaks, and there, carved into the rock, lies an enormous gate.", valg: ["Go up to the gate"]},

    113: {tekst: "Halfway up, the ice breaks. You slide down and strike your head and shoulders against the rock. When you have got your breath back, you find another way round the waterfall, and it leads to an enormous gate in the rock.", valg: ["Limp over to the gate"]},

    114: {tekst: "The mine shaft was built by dwarves long ago. Old rails lead into the darkness, and an ore cart stands forgotten at the entrance. Far inside, something yellow is blinking. They are eyes.", billedtekst: "The old dwarf mine", valg: ["Call for the kobold Pip", "Light your torch", "Feel your way forward in the dark"]},

    115: {tekst: "The torchlight sends the yellow eyes fleeing. They were only cave kobolds, and they hate fire. On the wall hangs an old stone tablet with a rune carved into it. Beneath it, in dwarvish script, it says: For friends of Iron Mountain.\n\nYou take the tablet with you. The tunnel leads upwards and out into the light close to an enormous gate.", valg: ["Go up to the gate"]},

    116: {tekst: "The gate is as tall as ten men and covered in golden runes. On each side stands a stone dwarf with axe and helmet. There are no handles and no keyholes.", billedtekst: "The dwarf gate", valg: ["Place the dwarf rune against the gate", "Knock with the hilt of your sword"]},

    117: {tekst: "Out of the darkness they come creeping: a band of cave kobolds with rusty knives and yellow eyes. They giggle as they surround you.", kamp: ["Cave Kobold", "Chief of the Cave Kobolds"], valg: ["Follow the tunnel out into the light"]},

    118: {tekst: "Deep inside the mountain burns the dwarves’ forge. The old smith Thrain weighs the Moonstone in his hand and shakes his head. “It is bound to Vardrak’s crystal. I cannot cleanse it while the crystal lives.”\n\nBut he takes your sword and lays it in the fire. For an hour he hammers while the sparks fly. When he gives it back, the blade is blue as ice and sharp as a word.\n\n“Brokk will show you our old tunnel,” says Thrain. “It ends right beneath Vardrak’s castle.”", billedtekst: "The forge in Iron Mountain", valg: ["Follow Brokk into the tunnel"]},

    119: {tekst: "A hatch opens high up, and a bearded face looks down. “Who’s knocking?” it rumbles. “We let no one in since Vardrak sent his shadows.”\n\nYou hold up the Moonstone. The dwarf stares at it, and then the gate opens with a boom. “My great-grandfather forged that stone,” he says. “My name is Brokk. Come in.”", valg: ["Follow Brokk into the mountain"]},

    120: {tekst: "Ashkeep was once a proud city. Now only the ruins remain, and everything is covered in grey ash. Shadows glide between the houses without a sound. Behind the city towers Shadowhold, with purple light in its windows.\n\nYou can go in through the great city gate, crawl down into the sewers, or follow a little girl who is waving to you from a ruin.", billedtekst: "The ruined city of Ashkeep", valg: ["Go in through the great city gate", "Crawl down into the sewers", "Follow the little girl"]},

    121: {tekst: "Inside the gate two figures rise out of the ash. They are shadow hounds with red eyes and teeth like icicles. They growl, and the ash swirls up around them.", valg: ["Throw the silver powder at the hounds", "Fight the shadow hounds"]},

    122: {tekst: "The silver powder glitters in the air. The hounds howl, and where the dust touches them, they burn up like paper. Only two small heaps of ash are left.", valg: ["Go into the square"]},

    123: {tekst: "The shadow hounds leap.", kamp: ["Shadow Hound", "Shadow Hound"], valg: ["Go into the square"]},

    124: {tekst: "In the city square stands a statue of Vardrak with a crown of thorns. Beside it is a well with water as black as ink. The street up to the castle is steep and empty.", valg: ["Look down into the black well", "Examine the statue", "Go up towards Shadowhold"]},

    125: {tekst: "The sewer stinks, and the water comes up to your knees. Rats dart along the edge. Then the water heaves, and a giant worm with a mouth full of teeth rises up in front of you.", billedtekst: "The sewers beneath Ashkeep", kamp: ["Sewer Worm"], flygt: "Climb back up out of the sewer", valg: ["Search the worm’s nest"]},

    126: {tekst: "The water becomes a mirror. You see a throne room, a figure with a crown of shadow, and behind the throne a purple crystal pulsing like a heart. Then the cold seizes you, and you pull away with trembling hands.\n\nBut now you know where the crystal is.", valg: ["Go back to the square"]},

    127: {tekst: "Behind the statue’s foot you find a lever. You pull it, and the statue turns with a grating sound. Behind it, a hidden staircase leads up towards the castle. Someone has known this way before you.", valg: ["Go up the hidden staircase"]},

    128: {tekst: "The girl is as transparent as mist, and she wears a little golden crown. “My name is Ylva,” she whispers. “I was a princess here before Vardrak came. Now I cannot move on.”\n\nShe leads you through the ruins by ways the shadows do not know. “If you defeat him,” she says, “remember me.”", billedtekst: "Ylva", valg: ["Follow Ylva up to the castle"]},

    129: {tekst: "In the worm’s nest, among bones and rubbish, you find a rusty key bearing Vardrak’s mark. The sewer leads you up through a grating right beneath the castle wall.", valg: ["Climb up to Shadowhold"]},

    130: {tekst: "Shadowhold is black, and its towers are as sharp as spears. The sky above it turns slowly, as if the castle were drawing all the light into itself. A broad staircase leads up to the main gate. By the wall there is a low side door, and high up a window stands open.", billedtekst: "Shadowhold", valg: ["Go up the main staircase", "Unlock the side door with the rusty key", "Climb up to the open window"]},

    131: {tekst: "The stones are slippery with ash. You slip and fall down onto the stairs with a crash. Luckily no one heard it.", valg: ["Get up and look around again"]},

    132: {tekst: "At the top of the stairs stands a knight in armour of black ash. Where his face should be, two coals glow. “No one passes the Ash Knight,” he says, raising his sword.", kamp: ["The Ash Knight"], flygt: "Run down to the square", valg: ["Enter the throne room"]},

    133: {tekst: "The window leads onto a narrow gallery high above the throne room. Right below you, Vardrak sits on his throne, and behind it the purple crystal pulses. No one has seen you.", valg: ["Leap down and smash the crystal", "Climb carefully down a pillar"]},

    134: {tekst: "The rusty key fits, but it snaps in the lock as you turn it. The door opens all the same, and behind it lies a dungeon. Behind the bars sit a score of prisoners: farmers, merchants and a couple of dwarves. They look at you with wide eyes. “Help us,” one of them whispers. “And we will help you.”", valg: ["Take the jailer’s bunch of keys from the hook and unlock the cells", "Hurry on towards the throne room"]},

    135: {tekst: "The jailer’s keys fit every lock. The prisoners grab sticks, chains and whatever else they can find. “When you give the signal,” says the biggest dwarf, “we’ll storm in and keep his shadows busy.”", valg: ["Go up towards the throne room"]},

    136: {tekst: "The throne room is so vast that the ceiling disappears into darkness. At the far end Vardrak sits on a throne of black stone. He is tall and gaunt, and his crown is made of living shadow. Behind the throne the crystal pulses with purple light.\n\n“Bearer of the Moonstone,” he says calmly. “Thank you for bringing it all the way to me.” The shadows along the walls rise up.", billedtekst: "Vardrak the Shadow King", valg: ["Throw the silver powder at the shadows", "Give the signal to the prisoners", "Shoot an arrow at the crystal with the elven bow", "Run round the throne to the crystal", "Attack Vardrak with the dwarf steel", "Charge at Vardrak"]},

    137: {tekst: "The hall fills with noise and light. The shadows are busy, and for a moment Vardrak stands alone without his servants. He rises from the throne and draws a sword of darkness.", kamp: ["Vardrak (weakened)"], valg: ["Smash the crystal"]},

    138: {tekst: "Vardrak laughs as you raise the bow. “No arrow can strike me.” But you are not aiming at him. The elven arrow sings past his ear and strikes the crystal right in its heart.\n\nThere is a scream, as if the whole castle were screaming at once.", valg: ["Watch the crystal shatter"]},

    139: {tekst: "The dwarf steel glows blue as you draw it. Vardrak’s smile vanishes. “Dwarf work,” he hisses, rising from the throne.", kamp: ["Vardrak"], valg: ["Smash the crystal"]},

    140: {tekst: "The tunnel is long and low. Brokk walks ahead with a lantern and tells stories about his great-grandfather. After many hours he stops. A section of the roof has collapsed, and only a narrow crack is left.\n\n“From here you go alone,” he says. “I’m too broad round the middle. Mind the stones, they’re loose.”", valg: ["Crawl through the crack"]},

    141: {tekst: "You know exactly where the crystal is. As Vardrak rises, you hurl yourself in a long leap round the throne.", valg: ["Strike at the crystal"]},

    142: {tekst: "You land awkwardly, and before you reach the crystal, the shadows have seized you. They are cold as a winter’s night, and they keep on pulling. The last thing you see is the Moonstone slipping out of your hand and vanishing into the darkness.", slutnavn: "Swallowed by the shadows"},

    143: {tekst: "Vardrak is faster than you thought. He stands before you with a sword of pure shadow, and his eyes are burning.", kamp: ["Vardrak"], valg: ["Smash the crystal"]},

    144: {tekst: "The tunnel ends behind a wall of wine barrels. You are in Shadowhold’s wine cellar. Above you, you hear heavy footsteps and a deep, hollow voice giving orders.", valg: ["Sneak up the cellar stairs to the throne room"]},

    145: {tekst: "The crystal bursts into a thousand pieces. A storm of shadows rushes out through the windows and becomes nothing in the morning light. Vardrak stretches a hand towards you, but he crumbles to ash before he can say a word.\n\nIn your knapsack something grows warm. The Moonstone is shining again, clearer and bluer than ever.", valg: ["Call for Ylva", "Head home towards Wildmoor"]},

    146: {tekst: "In the middle of the crack the stones shift. You manage to pull yourself free, but a boulder strikes you across the back.", valg: ["Crawl on"]},

    147: {tekst: "The journey home takes many days, but it feels light. Crows no longer follow you. At Iron Mountain the dwarves wave from their gate, and out in the bog a small woman in a pointed hat waves too.", valg: ["Walk the last stretch home"]},

    148: {tekst: "“Ylva!” you shout. She comes walking through a wall, and this time she is not transparent. The crystal held her captive. Now she is free.\n\nAll the people of Ashkeep come out of the ruins: those who survived, and those who were trapped as shadows. They fall to their knees before their princess. She takes your hand. “Ashkeep will be rebuilt,” she says, “and you will always be welcome here.”", valg: ["Stay for the coronation feast"]},

    149: {tekst: "Ylva is crowned in the rebuilt throne room, and you stand at her side. Afterwards you travel home to Wildmoor with a caravan of dwarves, farmers and merchants.\n\nThat night the Moonstone hangs on its post again, and its silver light reaches all the way to Ashkeep. From that day on you are not just the hero of Wildmoor. You are the Lightbringer.", billedtekst: "The light returns", fortsaet: "Continue to Chapter 3: The Song of the Sea", slutnavn: "The Lightbringer"},

    150: {tekst: "Wildmoor welcomes you with torches, lanterns and song. The elder hangs the Moonstone back on its post, and it shines so brightly that even the shadows under the beds disappear.\n\nThat night the whole village dances in the stone’s light. The Shadow King is gone, and Wildmoor has a hero who has saved it twice.", billedtekst: "The light returns", fortsaet: "Continue to Chapter 3: The Song of the Sea", slutnavn: "The hero of Wildmoor"},

    151: {kapitel: "Chapter 3 · The Song of the Sea", tekst: "Spring comes to Wildmoor, and the Moonstone shines more brightly than ever. But one morning an exhausted messenger from the harbour town of Saltwick stands at the village gate.\n\n“The sea has fallen silent,” he says. “No waves sing, no fish come into the nets, and ships vanish without a trace. At night the sailors hear a song from out by the skerries, and those who follow it never come home.”\n\nThat night the Moonstone shows you a vision: a sunken city of marble deep beneath the water, and a woman with hair like seaweed holding a shining pearl in her hands. The Heart of the Sea. Without it, the sea loses its song.", billedtekst: "The sea has fallen silent", valg: ["Travel to Saltwick"]},

    152: {tekst: "Saltwick lies at the mouth of the Silver River, where the river meets the sea. The nets hang empty to dry, and the gulls are silent. Only two ships in the harbour are ready to sail.\n\nOne is the Gull, an old, patched cog. Her skipper, Bram, is grey-haired and has kind eyes. The other is the Shark, a black, narrow ship with red sails, belonging to the smuggler Skarre. He smiles with a gold tooth.", billedtekst: "The harbour at Saltwick", ekstra: ["At the end of the pier sits a huge, moss-covered figure, fishing. It is the bridge troll! He waves happily with his whole arm."], valg: ["Ask Skipper Bram for a place on the Gull", "Talk to the smuggler Skarre", "Go into the harbour inn and hear the news"]},

    153: {tekst: "Bram scratches his beard. “Out to the skerries? That’s madness. But my son sailed out there a month ago and never came home.” He looks at you. “Three gold for the trip. If you haven’t got it, you can scrub the decks.”", valg: ["Pay three gold", "Work for your passage", "Tell Bram you might be able to find his son"]},

    154: {tekst: "The inn smells of tar and salt water. An old one-legged sailor waves you over to his table. “Going out to the skerries?” he asks. “Then remember this: the sirens’ song makes even the strongest man steer for the rocks. Stuff wax in your ears, or tie yourself to the mast.”\n\nThe innkeeper has a little clay pot of beeswax on the shelf.", billedtekst: "The harbour inn, the Anchor", valg: ["Buy beeswax for your ears (1 gold)", "Go back to the harbour"]},

    155: {tekst: "The innkeeper rolls two small balls of yellow beeswax and gives them to you in a cloth. “For your ears,” he says with a wink. “Not for your bread.”", valg: ["Go back to the harbour"]},

    156: {tekst: "Skarre leans against the rail. “The Heart of the Sea, you say? If that witch has the pearl, she’s also got all the gold from the ships she’s sunk.” He holds out his hand. “I’ll sail you out there for free. In return I get half the gold you find. Deal?”", valg: ["Shake hands on it", "Go back and find another ship"]},

    157: {tekst: "The Gull creaks and groans, but she holds her course. On the second day the sky turns black to the west, and the wind begins to howl in the rigging. Bram clenches his teeth. “Hold on to something that’s nailed down!”", valg: ["The storm breaks"]},

    158: {tekst: "Bram pockets the coins and shakes your hand. His hand is as rough as rope. “We sail at high tide.”", valg: ["Board the Gull"]},

    159: {tekst: "You scrub decks, splice rope and carry barrels until your arms ache. But when the sun goes down, Bram nods approvingly. “You’re tougher than you look.”", valg: ["Sail out on the Gull"]},

    160: {tekst: "The Shark cuts through the waves like a knife. On the first night you wake to find a skinny sailor creeping towards your knapsack with a knife in his hand. His eyes gleam greedily in the moonlight. He wants the Moonstone.", kamp: ["Greedy Sailor"], valg: ["Throw him overboard and go back to sleep"]},

    161: {tekst: "Waves as tall as houses crash over the deck. The mast bends like a reed, and the ropes bite into your hands. Bram shouts something, but the wind tears the words away.", billedtekst: "The storm", valg: ["Fight your way to the sail"]},

    162: {tekst: "Together you manage to take in the sail, and the Gull rides out the storm. At dawn the sea is smooth and still, far too still. Bram slaps you on the shoulder. “Without you we’d have gone down.”", valg: ["Sail on towards the skerries"]},

    163: {tekst: "A wave sweeps you overboard. The black water closes over you, and you sink. Then a cold hand grips your wrist. A face with silver-green hair and eyes like mother-of-pearl looks at you. It is a mermaid.\n\nShe pulls you up to the surface and lifts you to the rail. “My name is Nerea,” she whispers. “The sea is sick. If you want to help us, take this.” She lays a shining scale in your hand. “With it you can breathe under water. But only once.”", valg: ["Hold on tight and sail on"]},

    164: {tekst: "The next morning Skarre looks at the empty bunk and shrugs. “He was no good at splicing rope anyway.” But you notice that he keeps an eye on you now. Around noon the first black skerries appear on the horizon, and the sailors fall silent.", valg: ["Sail towards the skerries"]},

    165: {tekst: "The skerries rise from the sea like black teeth. Then the song begins. It is the most beautiful thing you have ever heard, and it is calling you. The helmsman slowly turns the wheel towards the rocks with a dreamy smile on his lips.", billedtekst: "The sirens’ skerries", valg: ["Stuff beeswax in your ears and take the helm", "Tie yourself to the mast"]},

    166: {tekst: "You wrench the wheel away and steer clear of the black rocks. The song grows fainter and fainter behind you, and the sailors shake their heads as if waking from a long sleep. Ahead of you lies open sea.", valg: ["Sail on"]},

    167: {tekst: "You lash the rope round yourself and the mast as tightly as you can. The song tears at you, and you fight against the rope, but it holds. Now you just have to wake the helmsman.", valg: ["Shout to the helmsman with all your might"]},

    168: {tekst: "Too late! The ship scrapes against the rocks with a scream of splintering wood. You are thrown against the rail. Water gushes in, and you only just manage to launch the dinghy before the ship sinks. You row towards a light on an island on the horizon.", valg: ["Row towards the light"]},

    169: {tekst: "The water in front of the bow begins to bubble. Then a giant sea serpent rises out of the sea. It has scales like green shields and a head as big as a boat, and its eyes glow with the same sickly colour the sea has had since the pearl disappeared.", billedtekst: "The sea serpent", valg: ["Shoot an arrow between its eyes with the elven bow", "Hold the Moonstone up towards the monster", "Draw your weapon and fight"]},

    170: {tekst: "A narrow path winds up to the lighthouse. In the doorway stands an old woman with white hair and a shawl round her shoulders. “My name is Hedda,” she says. “The light went out the night the sea fell silent. Since then I haven’t been able to light it.”", billedtekst: "The lighthouse on the rocky island", valg: ["Climb up and try to light the lamp", "Ask Hedda about the Sea Witch"]},

    171: {tekst: "The monster screams and throws its head back. A moment later it slides beneath the waves again and disappears into the deep. The sailors cheer.", valg: ["Sail on towards the island with the lighthouse"]},

    172: {tekst: "The sea serpent hurls itself at the ship. You stand at the rail with your weapon ready.", kamp: ["Sea Serpent"], valg: ["Sail on towards the island with the lighthouse"]},

    173: {tekst: "At sunset you drop anchor by a small rocky island. At the top of the island stands a lighthouse, but the lamp is dark.", valg: ["Go ashore"]},

    174: {tekst: "You raise the Moonstone high. The blue glow grows and grows as the serpent hisses at you.", valg: ["Let the stone shine with all its power"]},

    175: {tekst: "At the top of the tower stands the great lamp with its polished mirrors. The oil is there, but the wick will not catch, as if something were smothering the flame.", valg: ["Light the wick with your torch", "Strike sparks with your sword against the stone"]},

    176: {tekst: "“Morga,” says Hedda quietly. “She was a mermaid once, but she wanted to rule the whole sea. Now she lives in the sunken city of Ulmar beneath the reef. The city sank a thousand years ago.”\n\n“To get down there you must be able to breathe under water. In the bay lies an old diving bell from the good old days, but I don’t know if it’s still watertight.”", valg: ["Try to light the lamp for her first", "Sail towards the reef"]},

    177: {tekst: "The lamp blazes up, and the mirrors cast a long golden beam out over the sea. Far away you hear a faint sound, like a whale singing.\n\nHedda has tears in her eyes. She gives you a small whalebone whistle. “My husband was a whaler before he became a lighthouse keeper. Blow it when you are over the reef, and the whales will come.”", valg: ["Sail towards the reef above the sunken city"]},

    178: {tekst: "The sparks fly, and suddenly the oil flares up in your face. You burn your hands, but the flame catches.", valg: ["Watch the light spread"]},

    179: {tekst: "Above the reef the water is as clear as glass. Deep below you see spires of white marble and broken domes, all covered in seaweed. It is the sunken city of Ulmar. No fish swim down there.", valg: ["Put Nerea’s scale on your tongue and jump in", "Blow the whalebone whistle", "Dive with the old diving bell"]},

    180: {tekst: "The scale melts on your tongue like ice. You jump in, and instead of water you fill your lungs with something cool and clear. You can breathe! With long strokes you glide down towards the city.", valg: ["Swim down to Ulmar"]},

    181: {tekst: "The diving bell is made of bronze and green with verdigris. You crawl in under it, and the sailors slowly lower it into the deep. Halfway down you hear a hissing sound.", valg: ["Hold your breath and hope"]},

    182: {tekst: "The whistle’s note is so high that you can barely hear it. But a moment later an old, scarred whale breaks the surface. It blows a huge, silvery bubble of air around you and carries you gently down into the deep.", valg: ["Let the whale carry you down"]},

    183: {tekst: "Ulmar is beautiful and sad at the same time. Streets of white marble, statues of the sea folk, and glowing jellyfish floating like lanterns between the pillars. Far inside the city a greenish light gleams from a palace of mother-of-pearl.\n\nTo the left a great shipwreck lies among the rocks. To the right you hear faint, mournful voices behind a wall of coral.", billedtekst: "The sunken city of Ulmar", valg: ["Follow the light towards the palace", "Search the shipwreck", "Follow the mournful voices"]},

    184: {tekst: "A crack! Water sprays in, and the air disappears. You have to leave the bell and swim the last stretch with burning lungs. Just before you black out, you find an air pocket under a sunken dome.", valg: ["Catch your breath and look around"]},

    185: {tekst: "The palace gate is a giant shell standing ajar. In front of it lies something you at first take for a ledge of rock. Then it opens an eye. It is a giant octopus, and its arms are as long as masts.", billedtekst: "The entrance to the Sea Witch’s palace", valg: ["Signal the sea folk to attack", "Sneak past in the shadow of the pillars", "Fight the octopus"]},

    186: {tekst: "The wreck is an old war galley, and in her hold gold glints beside a trident of blue metal. But as you approach, a giant crab rises from the sand. Its claw is bigger than your chest.", billedtekst: "The shipwreck", kamp: ["Giant Crab"], valg: ["Take the treasure from the wreck"]},

    187: {tekst: "Behind the coral wall hang cages of black coral, and in them sit the sea folk: men, women and children with fish tails and sorrowful eyes. Among them you may recognise Nerea. Two giant eels with glowing teeth coil round the cages like guards.", billedtekst: "The captive sea folk", kamp: ["Guard Eel", "Great Guard Eel"], valg: ["Break open the cages"]},

    188: {tekst: "The trident is light in the hand and hums faintly, as if the sea itself lived in it. It was forged by the sea folk to fight Morga, say the old signs along the shaft. You also fill your pockets with gold.", valg: ["Swim towards the palace"]},

    189: {tekst: "You hack through the coral locks one by one. The sea folk stream out, and their elder, an old merman with pearls in his beard, lays his hand on your head. “We are in your debt. When you fight Morga, we fight with you.”\n\nHe gives you a small, glistening pearl, and the mermaid Nerea swims up to your side. “I will go with you to Morga,” she says. “My song can heal your wounds.”", valg: ["Swim towards the palace"]},

    190: {tekst: "The octopus spots you, and its arms come lashing towards you.", kamp: ["Giant Octopus"], valg: ["Swim into the palace"]},

    191: {tekst: "In the palace hall Morga sits on a throne of coral. Her hair waves like seaweed, and her tail is black as ink. In her hands she holds the Heart of the Sea, a pearl as big as an apple that shines in all the colours of the sea.\n\n“Bearer of the Moonstone,” she says in a voice like a wave drawing back. “Let us trade. Give me your stone, and you shall have my pearl. Then your village can have its sea, and I shall have the moon.”", billedtekst: "Morga the Sea Witch", ekstra: ["Behind her smile you sense fear. The rumour that you crushed Morvak has reached all the way down into the sea."], valg: ["Hold the silver mirror up in front of her", "Attack her with the sea folk’s trident", "Flatter Morga and lure her closer", "Accept the trade", "Refuse her and attack"]},

    192: {tekst: "The sea folk surge forward from every side with spears and nets. The octopus squirts black ink and vanishes in a tangle of arms. The way is clear.", valg: ["Swim into the palace"]},

    193: {tekst: "You hand her the Moonstone. Morga smiles, and her smile is the last thing you see before the sea closes over you. She never meant to give you the pearl.\n\nThat night the Moonstone turns black in Wildmoor, and the wolves come.", slutnavn: "The Sea Witch’s bargain"},

    194: {tekst: "“Then you shall sink like all the others,” says Morga, rising from her throne. The water around her turns cold and black.", kamp: ["Morga the Sea Witch"], valg: ["Seize the Heart of the Sea"]},

    195: {tekst: "Morga dissolves into black foam and drifts away with the current. The Heart of the Sea falls into your hands, and at that very moment the sea begins to sing. Fish stream in through the streets, the sea folk dance, and far above you, you hear the whales answer.\n\nThe whales carry you up to the surface, where the ship is waiting.", valg: ["Skarre is waiting at the rail with his hand out", "Sail home towards Saltwick"]},

    196: {tekst: "Morga raises her hand to cast a curse, but at that moment she sees her own reflection in Morvak’s old silver mirror. The curse rebounds on her. She screams, and her grip on the pearl loosens.", kamp: ["Morga the Sea Witch (weakened)"], valg: ["Seize the Heart of the Sea"]},

    197: {tekst: "When Morga sees the trident, she recoils. “It was forged to kill me!” she hisses. But she draws a knife of black shell and attacks.", kamp: ["Morga the Sea Witch"], valg: ["Seize the Heart of the Sea"]},

    198: {tekst: "“A deal’s a deal,” says Skarre, looking at your purse. You keep your word and share the gold with him. He counts it, grins and slaps you on the shoulder. “You’re the first honest person I’ve ever sailed with. I’ll have to get used to that.”", valg: ["Sail home towards Saltwick"]},

    199: {tekst: "As you sail into Saltwick, the whole town is standing on the quay. The Heart of the Sea is set in its place in the old sea church, and that same evening the nets are full of herring. Bram finds his son, who had been held captive in Ulmar along with the sea folk.", valg: ["Celebrate the victory"]},

    200: {tekst: "That night you sit on the quay and watch the sun go down into the sea. Whales blow fountains on the horizon, and the waves sing against the pier. In Wildmoor they now tell the story of the hero who saved both the moon and the sea.", billedtekst: "The sea sings again", fortsaet: "Continue to Chapter 4: The Dragon’s Winter", slutnavn: "The sea sings again"},

    201: {kapitel: "Chapter 4 · The Dragon’s Winter", tekst: "Summer never came to Wildmoor that year. Snow fell in the middle of July, the river froze, and at night a roar was heard from the north, so deep that the ground shook.\n\nNow the elder unfolds an old map on the table. “In the Northern Fells sleeps the ice dragon Icewing,” she says. “She has slept for a thousand years. If she has woken, it is because someone has made her angry. And then winter comes to stay.”", billedtekst: "The winter that will not end", valg: ["Travel north towards Frostby"]},

    202: {tekst: "The road north is covered in knee-deep snow. After three days you reach a crossroads. To the east lies Iron Mountain, where the dwarves live. To the north the road leads straight to Frostby, the last town before the fells.", valg: ["Seek help from the dwarves first", "Continue straight to Frostby"]},

    203: {tekst: "Brokk greets you with a roar of joy and a mug of warm mead. “The Northern Fells? Then you’ll need these.” He gives you a pair of dwarf-steel ice cleats that strap under your boots. “With them you can walk on sheer ice as if it were a parlour floor.”\n\nThen he takes his axe down from the wall. “And I’m coming with you. I’ve always wanted to see a dragon – from a distance, preferably, but you can’t have everything.”", valg: ["Thank Brokk and set off for Frostby"]},

    204: {tekst: "Frostby is a town of timber houses buried in snow. People walk with bowed heads, and only the smoke from the chimneys shows that anyone lives here. Above the town stands the Frost Jarl’s stone hall.\n\nBy the market square you see a figure you know: a man with a hood and yellow eyes. It is Grimbold from the inn in Wildmoor. He slips into a warehouse, glancing nervously over his shoulder.", billedtekst: "Frostby", valg: ["Follow Grimbold", "Go up to the Frost Jarl’s hall", "Buy a dog sled at the market (4 gold)"]},

    205: {tekst: "Inside the warehouse Grimbold stands bent over an empty wooden crate full of straw. In the straw there is a round hollow as big as a cartwheel, and its edge is covered in hoarfrost.\n\n“It was just a stone,” he mutters to himself. “A big, cold stone. How was I supposed to know it was a dragon’s egg?”", valg: ["Step forward and confront him", "Stay hidden and listen"]},

    206: {tekst: "The Frost Jarl’s hall is almost empty. Only his reeve, a thin man with a fur collar, sits by the fire. “The Jarl is out at his ice castle,” he says curtly. “But if you want to earn a dog sled, you can hunt the frost wolves that are attacking our cattle.”", valg: ["Accept the task", "Persuade the reeve to lend you a sled", "Go back to the market"]},

    207: {tekst: "An old woman sells you a sled and six dogs with blue eyes and thick fur. “They know the way across the glacier better than any man,” she says.", valg: ["Drive north towards the glacier"]},

    208: {tekst: "Grimbold jumps and falls over the crate. “You! No, no, I didn’t know!” He throws up his hands. “The Frost Jarl Hrimgar paid me a hundred gold to fetch it from the fells. It’s in his ice castle beyond the glacier now.”\n\nHe rummages in his cloak and gives you a rolled-up parchment. “Here are the plans of the castle. There’s a hidden door on the east side. Just let me go!”", valg: ["Let him run and go back to the market"]},

    209: {tekst: "Grimbold talks to himself as he counts coins. He stole the dragon’s egg from the fells and sold it to the Frost Jarl Hrimgar, who has taken it to his ice castle beyond the glacier. The Jarl means to raise the dragon and use it as a weapon.\n\nYou slip out before he sees you. Now you know why Icewing is so angry.", valg: ["Go back to the market"]},

    210: {tekst: "Outside the town you find the pack in the snow. Two frost wolves with white fur and eyes like blue ice attack.", ekstra: ["The biggest wolf stops and sniffs the air. For a moment it looks as if it recognises the smell of the Greywood. But then it growls again."], kamp: ["Frost Wolf", "Leader of the Frost Wolves"], valg: ["Collect your reward: a dog sled"]},

    211: {tekst: "The dogs pull the sled out across the great glacier. The ice is blue and creaks under the runners, and deep crevasses open on both sides. Ahead of you a narrow bridge of ice spans a chasm so deep that you cannot see the bottom.", billedtekst: "Across the glacier", valg: ["Strap on the ice cleats and lead the dogs across", "Drive across the ice bridge", "Take the long way round the chasm"]},

    212: {tekst: "In the middle of the bridge the ice breaks. The dogs make it across, but you are thrown from the sled and fall into the chasm. You land hard on an icy ledge far below. Beside you opens a cave of blue ice.", valg: ["Crawl into the ice cave"]},

    213: {tekst: "Beyond the glacier lies a quiet valley where the northern lights dance in green and violet across the sky. Far away the ice castle gleams like a crystal. On a stone by the road sits a huge snowy owl, looking at you with golden eyes.\n\nThe road divides. One way goes through a pass where something large is moving in the snow. The other leads into some ice-cold caves.", billedtekst: "The Valley of the Northern Lights", valg: ["Go over to the snowy owl", "Take the pass", "Go through the ice caves"]},

    214: {tekst: "The long way takes two days. The cold bites through your cloak, and at night you have to dig yourself into the snow with the dogs to keep warm.", valg: ["Drive on"]},

    215: {tekst: "In the cave a warrior stands frozen in the ice, as he has stood for hundreds of years. On his arm he carries a shield of white metal engraved with a dragon. The ice around the shield has melted a little, as if it were waiting for you.\n\nYou free the shield. At the back of the cave a tunnel leads upwards, and you can hear your dogs barking.", valg: ["Crawl up to the dogs"]},

    216: {tekst: "In the middle of the pass a giant rises out of the snow. He is three times as tall as a man, his beard is made of icicles, and his eyes are blue as the glacier. “No one passes Hrimgar’s guard,” he booms. “Unless they can answer my riddle.”", billedtekst: "The frost giant in the pass", valg: ["Bring him greetings from his cousin, the bridge troll", "Show him your dwarf-steel sword", "Answer the riddle", "Call him an overgrown icicle", "Draw your weapon and fight"]},

    217: {tekst: "The caves glow with blue crystals. In the middle of the largest hall an ice troll rises from the floor. Its body is hard and transparent as ice.", kamp: ["Ice Troll"], valg: ["Follow the cave out the other side"]},

    218: {tekst: "The giant bends down so that his breath freezes in your hair. “What gets wetter the more it dries?”", valg: ["“A towel”", "“Ice”", "“Snow”"]},

    219: {tekst: "The giant raises a fist as big as a barrel.", kamp: ["Frost Giant"], flygt: "Run back down into the valley", valg: ["Go through the pass"]},

    220: {tekst: "The ice castle rises before you with towers of clear ice that catch the northern lights. At the main gate stand two guards in white armour with long spears.", billedtekst: "The Frost Jarl’s ice castle", valg: ["Signal the dwarves from Ashkeep’s dungeon", "Find the hidden door on the east side", "Attack the guards at the gate", "Climb up the ice wall"]},

    221: {tekst: "The giant looks at the blue dwarf steel and slowly bows his head. “Thrain’s work. His people and my people were friends once.” He steps aside. “Go, dwarf-friend. I never cared much for that Jarl anyway.”", valg: ["Go through the pass"]},

    222: {tekst: "“Wrong!” roars the giant and flings you through the air. You land in a snowdrift down in the valley.", valg: ["Get back on your feet"]},

    223: {tekst: "Grimbold’s map is surprisingly accurate. Behind a block of ice on the east side you find a small door leading into the castle’s cellars.", valg: ["Sneak in"]},

    224: {tekst: "The guards lower their spears and come towards you.", kamp: ["Ice Guard", "Ice Guard"], valg: ["Enter the castle"]},

    225: {tekst: "The castle’s corridors are made of clear ice, and the northern lights shine down through the ceiling in green and violet streams. From a corridor to the left comes a blue glow, pulsing like a heart. From a corridor to the right you hear voices and laughter. Straight ahead a door stands ajar to a chamber full of glittering things.", valg: ["Follow the blue glow", "Follow the voices", "Look into the chamber of glittering things"]},

    226: {tekst: "Halfway up, your fingers slip on the sheer ice. You fall down into the snow with a crash.", valg: ["Get back on your feet"]},

    227: {tekst: "In a hall of blue ice the egg lies in a cradle of frost. It is as big as a chest and covered in scales that shine like stars. In front of it stands an ice golem made of blocks of glacier ice. Its eyes light up as you enter.", billedtekst: "The dragon’s egg", valg: ["Shoot an arrow at the crystal in the golem’s chest", "Fight the ice golem"]},

    228: {tekst: "In the throne room sits the Frost Jarl Hrimgar in a cloak of polar bear skin and a crown of icicles. His courtiers laugh and drink.\n\n“The hero of Wildmoor!” he cries. “I’ve heard of you. Join me! When my dragon grows up, the two of us will rule the whole North.”", billedtekst: "The Frost Jarl Hrimgar", valg: ["Mention that Queen Ylva of Ashkeep is your friend", "Pretend to say yes", "Refuse him and draw your sword"]},

    229: {tekst: "The golem steps forward with thundering strides, and the ice cracks beneath it.", kamp: ["Ice Golem"], valg: ["Lift the egg"]},

    230: {tekst: "The arrow strikes the glowing crystal in the golem’s chest. It cracks with a sound like a bell, and the golem collapses into a heap of ice blocks.", valg: ["Lift the egg"]},

    231: {tekst: "The egg is heavy and cold, but as you lift it, you feel something moving inside. At that moment the door opens. In the doorway stands the Frost Jarl Hrimgar with his sword drawn.\n\n“Thief!” he roars. “That egg is mine!”", valg: ["Set the egg down carefully and fight"]},

    232: {tekst: "Hrimgar throws off his cloak and raises a sword of blue ice. “Then you shall freeze like all the others!”", kamp: ["The Frost Jarl Hrimgar"], valg: ["Watch the Jarl fall"]},

    233: {tekst: "You bow and smile. Hrimgar laughs and wants to show you his treasure.", valg: ["Smile, nod and follow him"]},

    234: {tekst: "Hrimgar’s sword shatters, and he falls to his knees. Outside the castle comes a roar so loud that the ice in the walls cracks. Hrimgar turns white in the face. “She is here,” he whispers. “Icewing has come for her egg.”", valg: ["Run for the egg", "Run outside with the egg"]},

    235: {tekst: "You run through the cracking corridors, find the egg in its cradle and lift it up. Behind you the ceiling collapses.", valg: ["Run outside"]},

    236: {tekst: "The castle crumbles around you. Towers of ice crash into rubble, and you run out through the gate with the egg in your arms as the castle falls behind you in a cloud of frost smoke.", valg: ["Look up at the sky"]},

    237: {tekst: "Icewing lands in front of you, and the ground shakes. She is as big as a church tower, with scales of white crystal and wings that cast a shadow over the whole valley. Her eyes are deep and blue as glacier crevasses, and they are full of rage.", billedtekst: "Icewing the ice dragon", valg: ["Show her the owl’s feather", "Lay the egg in front of her and step back", "Run with the egg", "Attack the dragon"]},

    238: {tekst: "Icewing bends her enormous head and lays her snout against the egg. A deep, gentle sound vibrates in her chest. Then she looks at you, and the anger in her eyes melts like ice in the spring sun.\n\nAround you the snow begins to thaw. The icicles drip, and in the valley the first green shoots break through the snow. Icewing lowers her wing to the ground like a staircase.", valg: ["Climb onto the dragon’s back"]},

    239: {tekst: "You raise your weapon. Icewing roars, and the snow whirls up around you.", kamp: ["Icewing"], valg: ["Watch the dragon fall"]},

    240: {tekst: "Icewing sinks down into the snow. Her eyes find the egg one last time, and then she closes them. Winter ends, and spring comes to the North.\n\nBut as you walk home with the egg in your arms, the victory feels hollow. The last dragon in the world is dead, and she was not the villain. In Wildmoor they celebrate you, but you know you could have chosen differently.", slutnavn: "The Dragonslayer"},

    241: {tekst: "You clutch the egg to you and run down the slope. Behind you comes a roar, and a huge shadow glides across the snow. Icewing takes to the air.", valg: ["Run for your life towards the rocks"]},

    242: {tekst: "You run, but a shadow falls over you, and a claw lands gently in the snow in front of you, blocking your way. Icewing bends her head down towards you. Only now do you understand that she will not harm the egg, and that she will not harm the one who carries it.", valg: ["Give her the egg"]},

    243: {tekst: "You run through the snow, but the dragon’s breath strikes you like a winter storm. You stop in mid-stride, frozen into a statue of ice.\n\nIcewing takes her egg and flies north. Winter stays in the North for a hundred years.", slutnavn: "Frozen solid"},

    244: {tekst: "Icewing flies south with you on her back and the egg in her claws. Beneath you the winter melts away. The rivers break their ice, the forests turn green, and the birds come home. You see Frostby, Iron Mountain, Saltwick and the Raven Tower glide past far below.", billedtekst: "Home on the dragon’s back", valg: ["Land in Wildmoor"]},

    245: {tekst: "Icewing lands in the meadow outside Wildmoor, and the whole village runs out to look. Among them stand friends from all your journeys, and the old woman from the inn smiles as if she had known all along.\n\nIcewing bows her head to you. “When my child has hatched,” she says in a voice like winter storms and spring rain, “it will need a friend. Come north with us, if you wish. Or stay here, where you belong.”", ekstra: ["Ilsa has forged a new, beautiful post for the Moonstone, and she stands proudly beside it.", "Only one is missing. The smith’s daughter, Ilsa, never came home from the Raven Tower, and it still weighs on you.", "Queen Ylva has come from Ashkeep with a retinue of knights in silver. She embraces you like an old friend.", "Even Skarre is there, his gold tooth gleaming in the sun and a barrel of rum on his shoulder.", "Down by the river the sea folk wave from the water, and Nerea sings a song for you.", "Hedda has sent a parcel of smoked fish with a greeting from the lighthouse: “The light is still burning.”", "And up on the roof of the inn sits a little green kobold, grinning so that his tail swings.", "The bridge troll has brought his best fishing rod and promises to teach the dragon to fish.", "Grimhild has sent a gift: a small frog in a glass jar. You have a feeling it is a joke."], valg: ["Stay in Wildmoor", "Fly north with Icewing"]},

    246: {tekst: "You say goodbye to Wildmoor and climb onto the dragon’s back again. The whole village waves until you are a tiny dot against the sky.\n\nIn the Northern Fells the egg hatches one spring morning. The little dragon is white as snow and has eyes like the Moonstone, and the first thing it sees is you.", valg: ["Look towards the future"]},

    247: {tekst: "The chamber is the Frost Jarl’s treasury. Among chests of silver lies a slender crown of blue ice that never melts. When you put it on, your thoughts become clear and calm.", valg: ["Go back to the corridor"]},

    248: {tekst: "The owl turns its head and speaks in a voice like wind in the pines. “Icewing is my old friend. Her anger is grief, not wickedness. Give her back the egg, and the winter will end.”\n\nIt lets a white feather fall into your hand. “Show her this, and she will know that you come as a friend.”", valg: ["Take the pass", "Go through the ice caves"]},

    249: {tekst: "You stay in Wildmoor. That summer is the warmest in living memory. The Moonstone shines over the village, the sea sings in Saltwick, and every spring a white dragon flies past and waves its wings.\n\nIn the evenings the children gather round you by the fire and want to hear about the Raven Tower, the Shadow King, the Sea Witch and the ice dragon. And you tell them, for they are the best stories you know.", billedtekst: "Spring comes home", slutnavn: "At home in Wildmoor"},

    250: {tekst: "Years later two dragons fly over the North, a big one and a small one, and on the small one’s back sits a rider with a shining stone around their neck.\n\nIn Wildmoor they still tell of the hero who began as an ordinary villager and ended as the friend of dragons. And the adventure? It is never really over.", billedtekst: "New adventures await", slutnavn: "Friend of dragons"},
  },
};
