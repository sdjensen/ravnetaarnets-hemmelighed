// ============================================================
//  Brugerfladens tekster på dansk og engelsk.
//  Historiens egne tekster ligger i story.js (dansk) og story-en.js (engelsk).
// ============================================================
window.UI = {
  da: {
    sprogknap: "🇬🇧 English",
    sprogTitel: "Switch to English",
    stat: { evne: "Evne", udholdenhed: "Udholdenhed", held: "Held", karisma: "Karisma", guld: "Guld" },
    ark: "Eventyrark",
    oppakning: "Oppakning",
    foelge: "Følge",
    tom: "Tom",
    kort: "🗺️ Kort",
    opdagelser: "📜 Opdagelser",
    forfra: "Start forfra",
    lydTil: "Slå lyd til", lydFra: "Slå lyd fra", lydStatusTil: "Lyd: til", lydStatusFra: "Lyd: fra",

    // forside
    gemt: (afsnit, udh) => `Du har et gemt eventyr i afsnit ${afsnit} med ${udh} Udholdenhed.`,
    fortsaetEventyr: "Fortsæt eventyret",
    dineEvner: "Dine evner",
    evneRegel:
      "Evne = 1 terning + 6 · Udholdenhed = 2 terninger + 12 · Held = 1 terning + 6 · Karisma = 1 terning + 6. " +
      "Karisma afgør, hvordan folk tager imod dig – men ikke alle kan lide en sølvtunge. " +
      "Falder din Udholdenhed til 0, er dit eventyr forbi.",
    slaaIgen: "🎲 Slå igen",
    begynd: "Begynd eventyret",
    begyndNyt: "Begynd et nyt eventyr",
    bekraeftNyt: "Vil du starte et nyt eventyr? Dit gemte eventyr bliver overskrevet.",
    senereKapitel: "Start i et senere kapitel",
    kapitelRegel:
      "Du starter med dine slåede evner, lidt ekstra styrke og et standard-udstyr. " +
      "Ting, du ellers ville have fundet i de tidligere kapitler, har du ikke med.",

    // effekter
    permanent: "(permanent)",
    gaarSinVej: (n) => `👋 ${n} går sin egen vej`,
    foelgerMed: (n) => `🤝 ${n} følger med dig`,

    // ting
    duBruger: (ikon, n) => `${ikon} Du bruger ${n}`,
    intetSker: "Intet sker.",
    enTing: "En ting, du har med dig.",
    brug: (n) => `Brug ${n.toLowerCase()}`,
    brugMaerke: "brug",
    tingTitelBrug: "Klik for at læse om tingen eller bruge den",
    tingTitel: "Klik for at læse om tingen",
    heler: (n) => `Heler dig ${n} Udholdenhed`,
    skade: (n) => `Gør ${n} skade`,
    iKamp: (evne, pct) => `I kamp: ${evne} i ${pct} % af runderne.`,
    dinFoelgesvend: "Din følgesvend.",
    luk: "Luk",

    // valg
    kraeverGuld: (n) => `kræver ${n} guld`,
    kraeverKarisma: (n) => `kræver Karisma ${n}`,
    hoejstKarisma: (n) => `kun med Karisma højst ${n}`,
    proevLykken: "🍀 Prøv lykken",
    karismaproeve: "🗣️ Karismaprøve",
    gaaTil: (n) => `Gå til ${n}`,
    fejlTitel: "Fejl i historien",
    fejlTekst: (n) => `Afsnit ${n} findes ikke.`,
    heldBesked: (a, b, sum, held, ok) => `🍀 ${a}+${b} = ${sum} mod Held ${held}: ${ok ? "Heldig!" : "Uheldig!"} (−1 Held)`,
    karismaBesked: (a, b, sum, k, ok) => `🗣️ ${a}+${b} = ${sum} mod Karisma ${k}: ${ok ? "Det lykkes!" : "Det mislykkes."}`,

    // slut
    kapitelSlut: "✦ Kapitlet er slut! ✦",
    naesteKapitel: "Fortsæt til næste kapitel",
    sejrSkilt: "✦ Du har klaret det! ✦",
    doedSkilt: "Dit eventyr ender her",
    udmattet: "Dine kræfter slipper op. Du segner om, og mørket lukker sig om dig.",
    spilIgen: "Spil igen",
    udmattetNavn: "Kræfterne slap op",
    slutning: (n) => `Slutning ${n}`,

    // kamp
    kampTitel: "⚔ Kamp",
    angrib: (n) => `⚔ Angrib ${n}`,
    flygt: "Flygt",
    flygtPris: "(−2 Udholdenhed)",
    lykkeTitel: "Slå 2 terninger. Er resultatet højst din Held, er du heldig. Koster 1 Held.",
    fEvne: (n) => `Evne ${n}`,
    fUdh: (a, b) => `Udholdenhed ${a} / ${b}`,
    runde: (r, tal) => `Runde ${r}: ${tal}.`,
    duRammer: "Du rammer! (−2)",
    duRamt: "Du bliver ramt! (−2)",
    parerer: "I parerer begge.",
    du: "Du",
    falder: (n) => `${n} falder til jorden!`,
    alleBesejret: "Du har besejret alle dine fjender.",
    besejret: (n) => `Du har besejret ${n}.`,
    hjaelper: (n) => `${n} hjælper`,
    mister: (n, s) => `${n} mister ${s}.`,
    lykkeIntro: (ds, sum, held) => `Prøv lykken: ${ds} = ${sum} mod Held ${held}. `,
    lykkeRamte: "Heldig! Et dybt sår (−2 ekstra).",
    uheldRamte: "Uheldig, kun en skramme (+1 tilbage).",
    lykkeRamt: "Heldig! Slaget strejfer dig kun (+1).",
    uheldRamt: "Uheldig, slaget sidder hårdt (−1 ekstra).",
    flygtRamt: "Du får et hug i ryggen, da du vender dig for at flygte.",

    // opdagelser
    opdTitel: "📜 Opdagelser",
    opdSamlet: (n, i, p) => `Du har set ${n} af ${i} afsnit (${p} %)`,
    slutninger: (n, i) => `Slutninger · ${n} af ${i}`,
    praestationer: (n, i) => `Præstationer · ${n} af ${i}`,
    opdKnap: (n, i) => `📜 Opdagelser · ${n} af ${i} præstationer`,
    doede: (n) => (n ? `Du er død ${n} ${n === 1 ? "gang" : "gange"} indtil videre.` : "Du er ikke død endnu. Godt gået!"),
    nulstil: "Nulstil opdagelser",
    bekraeftNulstil: "Vil du nulstille alle opdagelser og præstationer? Det kan ikke fortrydes.",
    nySlutSejr: "✦ Ny slutning", nySlutDoed: "☠ Ny slutning", praestation: "🏆 Præstation",

    // kort
    kortTitel: "🗺️ Kortet",
    kortSamlet: (n, i, her) => `Du har udforsket ${n} af ${i} steder${her ? ` · Du er i ${her}` : ""}`,
    kortRegel: "Steder dukker op, når du har været der – i dette eller et tidligere eventyr.",
    kortAria: "Kort over eventyrets verden",

    bekraeftForfra: "Vil du starte forfra? Dit nuværende eventyr går tabt.",
  },

  en: {
    sprogknap: "🇩🇰 Dansk",
    sprogTitel: "Skift til dansk",
    stat: { evne: "Skill", udholdenhed: "Stamina", held: "Luck", karisma: "Charisma", guld: "Gold" },
    ark: "Adventure Sheet",
    oppakning: "Knapsack",
    foelge: "Companions",
    tom: "Empty",
    kort: "🗺️ Map",
    opdagelser: "📜 Discoveries",
    forfra: "Start over",
    lydTil: "Turn sound on", lydFra: "Turn sound off", lydStatusTil: "Sound: on", lydStatusFra: "Sound: off",

    gemt: (afsnit, udh) => `You have a saved adventure at section ${afsnit} with ${udh} Stamina.`,
    fortsaetEventyr: "Continue the adventure",
    dineEvner: "Your abilities",
    evneRegel:
      "Skill = 1 die + 6 · Stamina = 2 dice + 12 · Luck = 1 die + 6 · Charisma = 1 die + 6. " +
      "Charisma decides how people receive you – but not everyone likes a silver tongue. " +
      "If your Stamina drops to 0, your adventure is over.",
    slaaIgen: "🎲 Roll again",
    begynd: "Begin the adventure",
    begyndNyt: "Begin a new adventure",
    bekraeftNyt: "Do you want to start a new adventure? Your saved adventure will be overwritten.",
    senereKapitel: "Start in a later chapter",
    kapitelRegel:
      "You start with the abilities you rolled, a little extra strength and standard equipment. " +
      "Things you would otherwise have found in the earlier chapters are not with you.",

    permanent: "(permanent)",
    gaarSinVej: (n) => `👋 ${n} goes their own way`,
    foelgerMed: (n) => `🤝 ${n} comes with you`,

    duBruger: (ikon, n) => `${ikon} You use: ${n}`,
    intetSker: "Nothing happens.",
    enTing: "Something you carry with you.",
    brug: (n) => `Use: ${n.toLowerCase()}`,
    brugMaerke: "use",
    tingTitelBrug: "Click to read about the item or use it",
    tingTitel: "Click to read about the item",
    heler: (n) => `Heals you ${n} Stamina`,
    skade: (n) => `Deals ${n} damage`,
    iKamp: (evne, pct) => `In combat: ${evne} in ${pct} % of the rounds.`,
    dinFoelgesvend: "Your companion.",
    luk: "Close",

    kraeverGuld: (n) => `needs ${n} gold`,
    kraeverKarisma: (n) => `needs Charisma ${n}`,
    hoejstKarisma: (n) => `only with Charisma ${n} or less`,
    proevLykken: "🍀 Test your luck",
    karismaproeve: "🗣️ Charisma test",
    gaaTil: (n) => `Turn to ${n}`,
    fejlTitel: "Error in the story",
    fejlTekst: (n) => `Section ${n} does not exist.`,
    heldBesked: (a, b, sum, held, ok) => `🍀 ${a}+${b} = ${sum} against Luck ${held}: ${ok ? "Lucky!" : "Unlucky!"} (−1 Luck)`,
    karismaBesked: (a, b, sum, k, ok) => `🗣️ ${a}+${b} = ${sum} against Charisma ${k}: ${ok ? "It works!" : "It fails."}`,

    kapitelSlut: "✦ The chapter is over! ✦",
    naesteKapitel: "Continue to the next chapter",
    sejrSkilt: "✦ You did it! ✦",
    doedSkilt: "Your adventure ends here",
    udmattet: "Your strength gives out. You collapse, and the darkness closes around you.",
    spilIgen: "Play again",
    udmattetNavn: "Strength gave out",
    slutning: (n) => `Ending ${n}`,

    kampTitel: "⚔ Combat",
    angrib: (n) => `⚔ Attack: ${n}`,
    flygt: "Flee",
    flygtPris: "(−2 Stamina)",
    lykkeTitel: "Roll 2 dice. If the result is no more than your Luck, you are lucky. Costs 1 Luck.",
    fEvne: (n) => `Skill ${n}`,
    fUdh: (a, b) => `Stamina ${a} / ${b}`,
    runde: (r, tal) => `Round ${r}: ${tal}.`,
    duRammer: "You hit! (−2)",
    duRamt: "You are hit! (−2)",
    parerer: "You both parry.",
    du: "You",
    falder: (n) => `${n} falls to the ground!`,
    alleBesejret: "You have defeated all your enemies.",
    besejret: (n) => `You have defeated ${n}.`,
    hjaelper: (n) => `${n} helps`,
    mister: (n, s) => `${n} loses ${s}.`,
    lykkeIntro: (ds, sum, held) => `Test your luck: ${ds} = ${sum} against Luck ${held}. `,
    lykkeRamte: "Lucky! A deep wound (−2 extra).",
    uheldRamte: "Unlucky, just a scratch (+1 back).",
    lykkeRamt: "Lucky! The blow only grazes you (+1).",
    uheldRamt: "Unlucky, the blow lands hard (−1 extra).",
    flygtRamt: "You take a blow in the back as you turn to flee.",

    opdTitel: "📜 Discoveries",
    opdSamlet: (n, i, p) => `You have seen ${n} of ${i} sections (${p} %)`,
    slutninger: (n, i) => `Endings · ${n} of ${i}`,
    praestationer: (n, i) => `Achievements · ${n} of ${i}`,
    opdKnap: (n, i) => `📜 Discoveries · ${n} of ${i} achievements`,
    doede: (n) => (n ? `You have died ${n} ${n === 1 ? "time" : "times"} so far.` : "You haven't died yet. Well done!"),
    nulstil: "Reset discoveries",
    bekraeftNulstil: "Do you want to reset all discoveries and achievements? This cannot be undone.",
    nySlutSejr: "✦ New ending", nySlutDoed: "☠ New ending", praestation: "🏆 Achievement",

    kortTitel: "🗺️ The Map",
    kortSamlet: (n, i, her) => `You have explored ${n} of ${i} places${her ? ` · You are at ${her}` : ""}`,
    kortRegel: "Places appear once you have been there – in this or an earlier adventure.",
    kortAria: "Map of the adventure’s world",

    bekraeftForfra: "Do you want to start over? Your current adventure will be lost.",
  },
};
