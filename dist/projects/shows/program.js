// Editorial program notes. IDs refer to existing listings in the published snapshot.
// Keep these separate from automated imports so the next refresh retains the reviews.
(() => {
  const listingTags = typeof module !== "undefined" && module.exports ? require("./listing-tags") : window.SHOWS_TAGS;
  const frost = "auto-roseland-2026-12-06-a591690035b5";
  const formerFrost = "auto-wonder-ballroom-2026-12-06-8f2936b90f3e";
  const mel = "auto-jack-london-revue-2026-12-10-eac29624fe87";
  const wonderNotice = "https://wonderballroom.com/event/moved-to-roseland-theater-frost-children/wonder-ballroom/portland-oregon/";
  const notes = {
    "auto-high-water-2026-12-06-7f26094d8c9d": {
      title: "High Water Mark Winter Market",
      subtitle: "20+ artisan vendors and live astrology readings",
      tags: ["HWM Holiday Market!", "Zines", "Punk gear", "Crafts"],
      endsAt: "2026-12-06T19:00:00-08:00", price: "Free", free: true, age: "All ages",
      description: "Shop for zines, hand-pulled prints, stained glass, ceramics, and new and vintage punk gear. The full menu is available. ID is required at the bar.",
      artwork: {
        url: "./flyers/high-water-mark-winter-market-2026.png",
        sourceUrl: "https://www.treetix.com/event/204962/highwatermark",
        origin: "official-event-page", credit: "High Water Mark Lounge via TreeTix", usageApproved: true
      },
      verificationMethod: "High Water Mark's event flyer and TreeTix listing",
      sourceCheckedAt: "2026-12-06"
    },
    [frost]: {
      title: "Frost Children with Kuru", movedFrom: "Wonder Ballroom",
      address: "8 NW 6th Ave, Portland, OR 97209", startTimeKind: "show",
      doorsAt: "2026-12-06T19:00:00-08:00", age: "All ages on the floor · 21+ in the balcony",
      subtitle: "Moved to Roseland Theater",
      description: "Roseland will honor tickets bought for the original show at Wonder Ballroom.",
      sourceCheckedAt: "2026-12-06"
    },
    [mel]: {
      title: "Mel Brown B3 Organ Group", subtitle: "Jazz Titan Thursdays",
      startTimeKind: "show", doorsAt: "2026-12-10T18:00:00-08:00",
      age: "21+", price: "$26.24–$206.49", free: false,
      description: "The group’s Thursday residency began at Jimmy Mak’s in 1997 and continues at Jack London Revue.",
      sourceCheckedAt: "2026-12-06"
    }
  };
  const edition = {
    from: "2026-12-06", through: "2026-12-10", eventId: mel,
    artist: "Mel Brown", bill: "B3 Organ Group", image: "./organ-manuals.png"
  };
  const venues = {
    "jack-london-revue": {
      story: "Beneath downtown’s Alder Building, this jazz club pairs weekly nights for Northwest players with touring artists.",
      source: "https://www.jacklondonrevue.com/about/"
    },
    "alberta-street-pub": {
      story: "Once called the Love Train, this Northeast neighborhood pub has hosted local music for decades.",
      source: "https://www.albertastreetpub.com/"
    },
    "wonder-ballroom": {
      access: "Wonder Ballroom reports steps at the front entrance. Ask staff at security for the alternate entrance and lift to the main floor.",
      accessUrl: "https://wonderballroom.com/ada-accessibility/"
    }
  };
  // Source-confirmed lineup correction on the same provider occurrence. Keep
  // the raw snapshot and stable ID unchanged until canonical data refresh.
  // Apply after tag review so the original exact occurrence binding still works.
  function currentLineup(e) {
    if (e.id !== "twilight-cafe-and-bar-ignite-with-year-of-the-cobra-and-guest-2026-12-10" ||
        e.title !== "Ignite with Year of the Cobra and guest" ||
        e.venue !== "Twilight Cafe and Bar" ||
        e.startsAt.slice(0,10) !== "2026-12-10" ||
        e.url !== "https://twilightcafeandbar.com/event/467469/Ignite-w-Year-of-the-Cobra-Guest") return e;
    const url = "https://www.twilightcafeandbar.com/event/467469/ignite-w-year-of-the-cobra-berzerk-witness-the-end";
    return {...e,title:"Ignite w/ Year of the Cobra, Berzerk, Witness The End",
      description:"West Coast tour opening night with Year of the Cobra, Berzerk and Witness The End. Doors 7:30 PM.",
      url,sourceCheckedAt:"2026-12-08",
      sources:[...(e.sources || []),{name:"Twilight Cafe and Bar — updated lineup",url,kind:"organizer",checkedAt:"2026-12-08"}]};
  }
  function prepare(records) {
    const hasDestination = records.some(e => e.id === frost);
    return records.filter(e => e.id !== formerFrost || !hasDestination).map(e => {
      if (!notes[e.id]) return e;
      const sources = (e.sources || []).map(s => s.url === e.url ? {...s, checkedAt: notes[e.id].sourceCheckedAt} : s);
      if (e.id === frost) sources.push({name: "Wonder Ballroom move notice", url: wonderNotice, kind: "organizer", checkedAt: "2026-12-06"});
      return {...e, ...notes[e.id], sources};
    }).map(listingTags.apply).map(currentLineup);
  }
  function resolveId(id, records) {
    return id === formerFrost && records.some(e => e.id === frost) ? frost : id;
  }
  const program = {prepare, resolveId, edition, venues};
  if (typeof module !== "undefined" && module.exports) module.exports = program;
  else window.SHOWS_PROGRAM = program;
})();
