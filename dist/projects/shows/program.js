// Editorial program notes. IDs refer to existing listings in the published snapshot.
// Keep these separate from automated imports so the next refresh retains the reviews.
(() => {
  const listingTags = typeof module !== "undefined" && module.exports ? require("./listing-tags") : window.SHOWS_TAGS;
  const frost = "auto-roseland-2026-12-06-a591690035b5";
  const formerFrost = "auto-wonder-ballroom-2026-12-06-8f2936b90f3e";
  const mel = "auto-jack-london-revue-2026-12-10-eac29624fe87";
  const yob = "auto-revolution-hall-2026-12-17-30c067f000a2";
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
  const featuredExclusions = new Set(["auto-the-off-beat-2026-12-12-ccaeaa88a3da"]); // #288: unresolved status
  const featuredOverrides = [
    "auto-black-water-2026-12-18-b020152f227a",
    "auto-twilight-2026-12-17-0e8fa286da6f",
    yob,
    "auto-mississippi-polaris-2026-12-18-2e5d18953a3c"
  ];
  const featuredRank = new Map(featuredOverrides.map((id, index) => [id, index]));
  const overrideRank = id => featuredRank.get(id) ?? featuredOverrides.length;
  const localDay = d => {
    const parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(d);
    const p=t=>parts.find(x=>x.type===t).value;
    return p("year")+"-"+p("month")+"-"+p("day");
  };
  const shiftDay=(day,n)=>{const d=new Date(day+"T12:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
  const weekBounds=now=>{const day=localDay(now),dow=new Date(day+"T12:00:00Z").getUTCDay(),start=shiftDay(day,-(dow+6)%7);return [start,shiftDay(start,6)];};
  const core=/^(metal|punk|hardcore|metalcore|death metal|black metal|doom metal|thrash metal|crust|grindcore|post-hardcore|crossover|goth|darkwave|goth & darkwave|deathrock|coldwave|industrial|industrial & ebm|ebm|post-punk)$/i;
  const adjacent=/^(noise|noise & experimental|experimental|experimental & avant-garde)$/i;
  const tier=e=>e.musicStyles.some(t=>core.test(t))?0:e.musicStyles.some(t=>adjacent.test(t))?1:2;
  const billKey=e=>String(e.title||"").toLowerCase().replace(/\s*[—–-]\s*\d{1,2}:\d{2}\s*(?:am|pm)\s*show\s*$/i,"").trim();
  const hash=s=>{let n=2166136261;for(const c of s)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0;};
  function selectFeatured(records,now=new Date()) {
    const [start,end]=weekBounds(now),today=localDay(now),cutoff=shiftDay(today,-14);
    const candidates=records.filter(e=>{
      const time=Date.parse(e.startsAt);
      if(!Number.isFinite(time))return false;
      const day=localDay(new Date(time)),finish=e.endsAt?Date.parse(e.endsAt):time;
      return day>=start&&day<=end&&day>=today&&
        (e.startTimeKind==="date-only"||finish>now.getTime())&&listingTags.eligible(e)&&
        !featuredExclusions.has(e.id)&&!e.statusReview&&
        !/(cancel|postpon|reschedul|unconfirmed|withdrawn)/i.test(String(e.status||e.eventStatus||""))&&
        !/\b(cancelled|canceled|postponed)\b/i.test(e.title||"")&&
        e.sourceCheckedAt>=cutoff&&e.sourceCheckedAt<=today&&
        /^https:\/\//i.test(e.url||"")&&(e.sources||[]).some(s=>s.kind==="organizer"&&s.url===e.url)&&
        (e.musicStyles||[]).length>0&&e.eventFormat!=="dj"&&
        !(e.eventTypes||[]).some(t=>/DJ sets|Karaoke/i.test(t))&&
        (e.eventFormat==="live"||(e.eventTypes||[]).includes("Live music")||!!e.tagReview)&&
        e.artwork&&e.artwork.usageApproved!==false&&
        (e.artwork.usageApproved===true||["official-event-page","official-venue-calendar"].includes(e.artwork.origin))&&
        /^https:\/\//i.test(e.artwork.sourceUrl||"")&&
        (/^https:\/\//i.test(e.artwork.url||"")||/^\.\/flyers\/[a-z0-9-]+\.png$/i.test(e.artwork.url||""));
    }).sort((a,b)=>tier(a)-tier(b)||overrideRank(a.id)-overrideRank(b.id)||
      Number(!!b.tagReview)-Number(!!a.tagReview)||hash(start+a.id)-hash(start+b.id)||a.id.localeCompare(b.id));
    const chosen=[],bills=new Set(),venues=new Set();
    function add(pool,target){
      for(const distinct of [true,false])for(const e of pool){
        if(chosen.length>=target)return;
        const key=billKey(e);
        if(bills.has(key)||(distinct&&venues.has(e.venue)))continue;
        chosen.push(e);bills.add(key);venues.add(e.venue);
      }
    }
    add(candidates.filter(e=>tier(e)===0),3);
    add(candidates,5);
    return chosen;
  }
  // These release references were checked on the artists' or labels' Bandcamp
  // pages. The IDs come from Bandcamp's published player URLs.
  const recordingCheckedAt = "2026-12-12";
  const bandcampRecordings = {
    "spirit-possession": {
      name: "Spirit Possession", genre: "Metal", release: "Cathedral Speech", albumId: "675822096",
      url: "https://spiritpossession.bandcamp.com/album/cathedral-speech",
      links: [{label: "Label profile", url: "https://profoundlorerecords.com/spirit-possession/"}]
    },
    "nightfell-pdx": {
      name: "Nightfell", genre: "Metal", release: "Never Comes the Storm", albumId: "1011665258",
      url: "https://nightfell.bandcamp.com/album/never-comes-the-storm"
    },
    "puerta-negra": {
      name: "Puerta Negra", genre: "Industrial & EBM", release: "Metafísica", albumId: "3604646518",
      url: "https://puertanegramusica.bandcamp.com/album/metaf-sica"
    },
    "nasalrod": {
      name: "Nasalrod", genre: "Punk", release: "The “Friends” 45", albumId: "1016580102",
      url: "https://nasalrod.bandcamp.com/album/the-friends-45",
      links: [{label: "Artist website", url: "https://nasalrod.com/"}]
    },
    "gaytheist": {
      name: "Gaytheist", genre: "Hardcore", release: "The Mustache Stays", albumId: "352746245",
      url: "https://hexrecords.bandcamp.com/album/gaytheist-the-mustache-stays"
    },
    "wizzerd": {
      name: "Wizzerd", genre: "Metal", release: "Wizzerd", albumId: "11605405",
      url: "https://wizzerd.bandcamp.com/album/wizzerd",
      links: [{label: "Artist links", url: "https://linktr.ee/wizzerdrocks"}]
    },
    "lagoon-pdx": {
      name: "LáGoon", genre: "Metal", release: "Forget What You Heard", albumId: "1559637656",
      url: "https://lagoonpdx.bandcamp.com/album/forget-what-you-heard"
    },
    "mount-saturn-pnw": {
      name: "Mount Saturn", genre: "Metal", release: "O, Great Moon", albumId: "652606480",
      url: "https://mountsaturn.bandcamp.com/album/o-great-moon"
    },
    "larry-yes-pdx": {
      name: "Larry Yes", genre: "Singer-songwriter", release: "Everyone on This Planet Is Family", albumId: "717681830",
      url: "https://larryyes.bandcamp.com/album/everyone-on-this-planet-is-family"
    },
    "cool-nutz-portland": {
      name: "Cool Nutz", genre: "Hip-hop & rap", release: "Harsh Game For The People", albumId: "936904358",
      url: "https://coolnutz.bandcamp.com/album/harsh-game-for-the-people"
    },
    "creature-party": {
      name: "Creature Party", genre: "Post-punk", release: "The Meaning of Being", albumId: "1459806709",
      url: "https://creatureparty.bandcamp.com/album/the-meaning-of-being",
      links: [{label: "Artist links", url: "https://linktr.ee/Creatureparty"}]
    },
    "yob-eugene": {
      name: "YOB", genre: "Metal", release: "Our Raw Heart", albumId: "3416817803", checkedAt: "2026-12-14",
      url: "https://yobislove.bandcamp.com/album/our-raw-heart",
      links: [{label: "Artist website", url: "https://www.yobislove.com/"}]
    },
    "wayfarer-denver": {
      name: "Wayfarer", genre: "Metal", release: "American Gothic", albumId: "4154533619", checkedAt: "2026-12-14",
      url: "https://wayfarercolorado.bandcamp.com/album/american-gothic",
      links: [{label: "Label profile", url: "https://profoundlorerecords.com/wayfarer-complete-work-on-new-album-american-gothic/"}]
    }
  };
  function musicLineup(...artistIds) {
    return artistIds.filter(id => Object.hasOwn(bandcampRecordings, id)).map(artistId => ({
      artistId, provider: "bandcamp", checkedAt: recordingCheckedAt, ...bandcampRecordings[artistId]
    }));
  }
  // Owner-requested Dec 18 feature. Original flyer resolves the UTC calendar ambiguity.
  // Remote reference only; no image is copied or mirrored. Rights remain unknown.
  function reviewedBlackWater(e) {
    if(e.id!=="auto-black-water-2026-12-18-b020152f227a"||
      e.venue!=="Black Water"||e.startsAt.slice(0,10)!=="2026-12-18")return e;
    const source="https://subvert.blackwaterpdx.com/";
    const image="https://res.cloudinary.com/gksbz5nt/image/upload/v1795236334/subvert/fg9vm5yq9yrm3ywau4lj.jpg";
    return {...e,title:"Spirit Possession (record release) / Nightfell / Puerta Negra",
      musicLineup:musicLineup("spirit-possession", "nightfell-pdx", "puerta-negra"),
      subtitle:"Spirit Possession record release",startsAt:"2026-12-18T19:00:00-08:00",startTimeKind:"listed",
      category:"Music",eventFormat:"live",age:"All ages",price:"$15",free:false,url:source,
      description:"Spirit Possession celebrates its Cathedral Speech release with Portland death/doom metal band Nightfell and industrial/EBM duo Puerta Negra. The original flyer lists 7 PM without distinguishing doors from showtime.",
      musicStyles:[...new Set([...(e.musicStyles||[]),"Metal","Industrial","Electronic & dance"])],
      sourceCheckedAt:"2026-12-09",verificationMethod:"Black Water-linked PDX Subvert lineup and original event flyer; artist/label genre evidence",
      sources:[...(e.sources||[]),{name:"PDX Subvert — Black Water event and original flyer",url:source,kind:"organizer",checkedAt:"2026-12-09"},
        {name:"Original December 18 flyer",url:image,kind:"organizer",checkedAt:"2026-12-09"},
        {name:"Spirit Possession / Profound Lore — black metal",url:"https://spiritpossession.bandcamp.com/album/cathedral-speech",kind:"artist",checkedAt:"2026-12-09"},
        {name:"Nightfell — death/doom metal",url:"https://nightfell.bandcamp.com/album/never-comes-the-storm",kind:"artist",checkedAt:"2026-12-09"},
        {name:"Puerta Negra — industrial / EBM",url:"https://puertanegramusica.bandcamp.com/album/metaf-sica",kind:"artist",checkedAt:"2026-12-09"}],
      artwork:{url:image,sourceUrl:source,origin:"official-venue-calendar",credit:"Original event flyer via PDX Subvert / Black Water; artist credit not published",usageApproved:null}
    };
  }
  function reviewedNasalrod(e) {
    if(e.id!=="auto-mississippi-polaris-2026-12-18-2e5d18953a3c"||e.venue!=="Mississippi Studios"||e.startsAt.slice(0,10)!=="2026-12-18")return e;
    return {...e,title:"Nasalrod (7-Inch Release) / Gaytheist / Creature Party",
      musicLineup:musicLineup("nasalrod", "gaytheist", "creature-party"),
      subtitle:"Alternative Tentacles 7-inch release celebration",
      eventFormat:"live",startTimeKind:"show",age:"21+",sourceCheckedAt:"2026-12-09",
      description:"Portland art-punk band Nasalrod celebrates its 7-inch release with Gaytheist and Creature Party. Doors 7 PM; show 8 PM.",
      musicStyles:[...new Set([...(e.musicStyles||[]),"Punk","Metal","Hardcore"])],
      verificationMethod:"Original Mississippi Studios calendar and Nasalrod's artist calendar; artist and label genre evidence",
      sources:[...(e.sources||[]),
        {name:"Mississippi Studios — original calendar",url:"https://mississippistudios.com/calendar",kind:"organizer",checkedAt:"2026-12-09"},
        {name:"Nasalrod — artist calendar",url:"https://nasalrod.com/calendar",kind:"artist",checkedAt:"2026-12-09"},
        {name:"Nasalrod — art-punk",url:"https://nasalrod.bandcamp.com/album/the-friends-45",kind:"artist",checkedAt:"2026-12-09"},
        {name:"Gaytheist / Hex Records — metallic hardcore, punk and noise rock",url:"https://hexrecords.bandcamp.com/album/gaytheist-the-mustache-stays",kind:"artist",checkedAt:"2026-12-09"}]};
  }
  function reviewedYob(e) {
    const checkedAt = "2026-12-14";
    if (e.id !== yob || e.title !== "YOB" || e.venue !== "Revolution Hall" ||
        e.startsAt.slice(0,10) !== "2026-12-17" || e.sourceCheckedAt > checkedAt ||
        e.url !== "https://www.etix.com/ticket/p/50454498/yob-portland-revolution-hall") return e;
    return {...e, category:"Music", eventFormat:"live", subtitle:"With Wayfarer",
      tags:(e.tags || []).filter(tag=>!["Category needs review","Time needs confirmation","Format needs confirmation"].includes(tag)),
      startTimeKind:"show", startsAt:"2026-12-17T20:00:00-08:00", doorsAt:"2026-12-17T19:00:00-08:00", age:"All ages",
      description:"Oregon doom metal band YOB plays Revolution Hall with Wayfarer. Doors at 7 PM, show at 8 PM.",
      classificationEvidence:"Original venue bill and artist/label genre evidence",
      sourceCheckedAt:checkedAt, verificationMethod:"Original Revolution Hall calendar with its event-specific ticket link",
      sources:[...(e.sources || []),{name:"Revolution Hall — original calendar",url:"https://www.revolutionhall.com/",kind:"organizer",checkedAt}]};
  }
  function statusNote(e) {
    if(e.id==="auto-holocene-2026-12-10-fe011809e484" && e.title==="daine – w/ Eilish Constance – All Ages" && e.venue==="Holocene" && e.startsAt.slice(0,10)==="2026-12-10" && e.url==="https://www.holocene.org/event/daine-w-eilish-constance-all-ages/holocene/portland/") {
      const source="https://www.holocene.org/events/2026-12-10-postponed-daine-w-eilish-constance";
      return {...e,eventStatus:"postponed",statusReview:"Postponed — Holocene confirms illness; new date not announced. Original tickets will be honored.",sources:[...(e.sources||[]),{kind:"organizer",url:source,title:"Official postponement notice",checkedAt:"2026-12-10"}]};
    }
    // The original listing is inaccessible; absence from other calendars is not cancellation evidence.
    // Match the dated occurrence so an organizer correction or reschedule cannot inherit this warning.
    if(e.id!=="auto-the-off-beat-2026-12-12-ccaeaa88a3da" || e.title!=="12/12 Bleakfest" || e.venue!=="The Off Beat" || String(e.startsAt||"").slice(0,10)!=="2026-12-12" || e.url!=="https://calendar.friendsofnoise.org/shows/12-12-bleakfest-december-12-2026-756862")return e;
    if(e.sourceCheckedAt>="2026-12-10" || /(?:cancel|postpon|reschedul|withdrawn)/i.test(String(e.eventStatus||e.status||"")))return e;
    return {...e,statusReview:"Status unconfirmed — original listing could not be reverified December 10. Check with The Off Beat before making plans."};
  }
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
    if (e.id==="indie-no-softgaze-greyhound-go-support-tba-2026-12-12" && e.title==="Softgaze • Greyhound Go • support TBA" &&
        e.venue==="No Fun" && e.startsAt.slice(0,10)==="2026-12-12" &&
        e.url==="https://www.nofunportland.com/events/softgaze-tba-tba" && (e.sourceCheckedAt||"")<="2026-12-10") {
      const url="https://www.nofunportland.com/events/softgaze-greyhound-go";
      return {...e,title:"Softgaze • Greyhound Go",description:"Live music with Softgaze and Greyhound Go. $10 cash at the door, 21+; doors 7 PM, music 8 PM.",url,
        startsAt:"2026-12-12T20:00:00-08:00",startTimeKind:"show",doorsAt:"2026-12-12T19:00:00-08:00",endsAt:"2026-12-12T23:00:00-08:00",age:"21+",price:"$10 at door (cash only)",
        sourceCheckedAt:"2026-12-10",sources:[...(e.sources||[]),{name:"No Fun official updated lineup",url,kind:"organizer",checkedAt:"2026-12-10"}]};
    }
    if (e.id==="auto-turn-turn-turn-2026-12-15-4d1cdfcd848e" && e.title==="Tracey Nelson + friends" &&
        e.venue==="Turn! Turn! Turn!" && e.startsAt.slice(0,10)==="2026-12-15" &&
        e.url==="https://app.opendate.io/e/tracey-nelson-friends-december-15-2026-779468" && (e.sourceCheckedAt||"")<="2026-12-10") {
      const url="https://app.opendate.io/e/tracey-nelson-joe-glass-december-15-2026-779468";
      return {...e,title:"Tracey Nelson + Joe Glass",description:"Tracey Nelson and Joe Glass; doors 7:30 PM, show 8 PM, 21+.",url,
        startsAt:"2026-12-15T20:00:00-08:00",startTimeKind:"show",doorsAt:"2026-12-15T19:30:00-08:00",age:"21+",
        sourceCheckedAt:"2026-12-10",sources:[...(e.sources||[]),{name:"Turn! Turn! Turn! official updated OpenDate listing",url,kind:"organizer",checkedAt:"2026-12-10"}]};
    }
    if (e.id==="auto-no-fun-2026-12-19-3b12f0ac9099" && e.title==="You, The Audience • TBA • TBA" &&
        e.venue==="No Fun" && e.startsAt.slice(0,10)==="2026-12-19" &&
        e.url==="https://www.nofunportland.com/events/you-the-audience-tba-tba" && (e.sourceCheckedAt||"")<="2026-12-10") {
      const url="https://www.nofunportland.com/events/baseball-methodist-you-the-audience-speckle";
      return {...e,title:"Baseball Methodist • You, The Audience • Speckle",description:"Live music with Baseball Methodist, You, The Audience and Speckle. $10 cash at door, 21+; doors 7 PM, music 8 PM.",url,
        startsAt:"2026-12-19T20:00:00-08:00",startTimeKind:"show",doorsAt:"2026-12-19T19:00:00-08:00",endsAt:"2026-12-19T23:00:00-08:00",age:"21+",price:"$10 at door (cash only)",
        sourceCheckedAt:"2026-12-10",sources:[...(e.sources||[]),{name:"No Fun official updated lineup",url,kind:"organizer",checkedAt:"2026-12-10"}]};
    }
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
    }).map(reviewedBlackWater).map(reviewedNasalrod).map(reviewedYob).map(listingTags.apply).map(currentLineup).map(statusNote).map(e => {
      if (e.musicLineup) return e;
      const bill = listingTags.reviewedArtistBill(e);
      const lineup = bill ? musicLineup(...bill.artists) : [];
      return lineup.length ? {...e, musicLineup: lineup} : e;
    });
  }
  function resolveId(id, records) {
    return id === formerFrost && records.some(e => e.id === frost) ? frost : id;
  }
  const program = {prepare, resolveId, selectFeatured, weekBounds, venues};
  if (typeof module !== "undefined" && module.exports) module.exports = program;
  else window.SHOWS_PROGRAM = program;
})();
