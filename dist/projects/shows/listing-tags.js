/* Reviewed artist, venue and promoter evidence for browsing SHOWS. */
(() => {
  "use strict";
  const bills = {
  "auto-mississippi-polaris-2026-12-10-1c52a596b20a": {
    "title": "Nori Reed: Nori Is Present LIVE at Mississippi Studios",
    "venue": "Mississippi Studios",
    "date": "2026-12-10",
    "eventUrl": "https://www.etix.com/ticket/p/95870738/nori-reednori-is-present-live-at-mississippi-studios-portland-mississippi-studios",
    "styles": [],
    "types": [
      "Comedy"
    ],
    "url": "https://www.norireed.com/bio",
    "basis": "Artist bio identifies Nori Reed as a comedian; Mississippi Studios calendar confirms Dec 10 Nori Is Present https://mississippistudios.com/calendar."
  },
  "auto-revolution-hall-2026-12-11-b8bf1a34003c": {
    "title": "DESI BANKS: YOUR FAVORITE COUSIN",
    "venue": "Revolution Hall",
    "date": "2026-12-11",
    "eventUrl": "https://www.etix.com/ticket/p/69921224/desi-banksyour-favorite-cousin-portland-revolution-hall",
    "styles": [],
    "types": [
      "Comedy"
    ],
    "url": "https://desibanks.net/",
    "basis": "Artist's site identifies stand-up comedy and the Your Favorite Cousin tour; Revolution Hall calendar confirms December 11 https://www.revolutionhall.com/?calendar_date=2721772800&style=grid."
  },
  "auto-holocene-2026-12-11-27bdd1b7ade6": {
    "title": "Candi Pop Christmas Party: A Girly Pop Dance Party – 21+",
    "venue": "Holocene",
    "date": "2026-12-11",
    "eventUrl": "https://www.holocene.org/event/candi-pop-christmas-party-a-girly-pop-dance-party-21/holocene/portland/",
    "styles": [
      "Pop"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.holocene.org/event/candi-pop-christmas-party-a-girly-pop-dance-party-21/holocene/portland/",
    "basis": "Original December 11 venue listing explicitly identifies bubblegum pop dance programming. Performer identities are not established; this is program repertoire, not a performer claim."
  },
  "auto-45-east-2027-01-09-d702b3735fbf": {
    "title": "REGGAETON RAVE",
    "venue": "45 East",
    "date": "2027-01-09",
    "eventUrl": "https://tixr.com/groups/45east/reggaeton0109",
    "styles": [
      "Electronic & dance"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.reggaetonrave.com/about",
    "basis": "Organizer explicitly describes a reggaeton and EDM festival; Red Cube confirms January 9 Portland at https://www.redcubepresents.com/events/. Individual DJ roster not verified."
  },
  "auto-mississippi-polaris-2026-12-06-43f15c1a85de": {
    "title": "School of Rock Vancouver - Fall 2026 Mid-Season Showcase",
    "styles": ["Rock", "Metal", "Pop"],
    "types": ["Live music"],
    "url": "https://www.eventbrite.com/e/school-of-rock-vancouver-fall-26-mid-season-showcase-tickets-2004049118862",
    "basis": "The school lists modern metal, pop and rock repertoire for this showcase."
  },
  "auto-atlantis-lounge-2026-12-06-7582dc0ab0ee": {
    "title": "Cult Of- The Muppets Holiday Show!",
    "styles": [],
    "types": ["Drag & burlesque"],
    "url": "https://mississippipizza.com/event/cult-of-the-muppets-holiday-show-3/",
    "basis": "The venue describes drag and burlesque performances."
  },
  "auto-dantes-2026-12-06-26195df233d8": {
    "title": "THE NAUGHTY LIST",
    "styles": [],
    "types": ["Dance performances"],
    "url": "https://www.danteslive.com/tm-event/the-naughty-list/",
    "basis": "A Pole Palace student and staff production."
  },
  "auto-starday-tavern-2026-12-06-01e2c47aece3": {
    "title": "DJ Mike Moses",
    "styles": [],
    "types": ["DJ sets"],
    "url": "https://www.google.com/calendar/event?eid=MTAyam81dGliMG5hamdrcHRyYXBsaWs0YTggbTU5dmpodmN2MGlmbHB2Mmlrbm9xbG11cW9AZw",
    "basis": "The original Starday listing bills Mike Moses as the DJ."
  },
  "auto-hawthorne-theatre-2026-12-06-0ca0b038bc2c": {
    "title": "Emo Orchestra with The Spill Canvas – An Evening of Emo",
    "styles": ["Emo"],
    "types": ["Live music"],
    "url": "https://hawthornetheatre.com/event/emo-orchestra-with-the-spill-canvas-an-evening-of-emo/hawthorne-theatre/portland-oregon/",
    "basis": "The venue describes orchestral arrangements of emo songs with The Spill Canvas."
  },
  "auto-no-fun-2026-12-06-e9681a4e4a89": {
    "title": "Joe Goose • TBA • TBA",
    "styles": ["Folk & bluegrass", "Punk"],
    "types": ["Live music"],
    "url": "https://joegoose.bandcamp.com/album/on-the-wing",
    "basis": "Joe Goose describes the sound of On the Wing as punk and folk."
  },
  "auto-star-theater-2026-12-06-d64f778de753": {
    "title": "PIANO QUEEN",
    "styles": [],
    "types": ["Drag & burlesque", "Comedy", "Live music"],
    "url": "https://www.startheaterportland.com/tm-event/piano-queen/",
    "basis": "Star Theater bills a holiday drag show with live music and comedy."
  },
  "auto-crystal-ballroom-2026-12-06-c93362d6f32c": {
    "title": "Buffalo Traffic Jam",
    "styles": ["Folk & bluegrass"],
    "types": ["Live music"],
    "url": "https://mokbpresents.com/artist/buffalo-traffic-jam/",
    "basis": "The promoter identifies Buffalo Traffic Jam as a folk band."
  },
  "auto-revolution-hall-2026-12-06-286f111f6570": {
    "title": "Choir! Choir! Choir!",
    "styles": [],
    "types": ["Singalongs"],
    "url": "https://www.choirchoirchoir.com/about",
    "basis": "The performers invite the audience to sing the show together."
  },
  "auto-roseland-2026-12-06-a591690035b5": {
    "title": "Frost Children with Kuru",
    "styles": ["Electronic & dance"],
    "types": ["Live music"],
    "url": "https://arcadia-live.com/fileadmin/press_downloads/arcadia_live/Press/FROST_CHILDREN/Bio_FROST_CHILDREN_2026_English.pdf",
    "basis": "The tour biography describes the duo’s electronic dance music."
  },
  "auto-holocene-2026-12-06-9acf52dd45db": {
    "title": "Jeremiah Chiu – w/ Omari Jazz, DJ Cuica – 21+",
    "styles": ["Electronic & dance"],
    "types": ["DJ sets", "Live music"],
    "url": "https://www.jeremiahchiu.com/",
    "basis": "Chiu describes his solo electronic music. The venue also bills DJ Cuica."
  },
  "auto-jack-london-revue-2026-12-06-be2761321fb4": {
    "title": "JUNE MCDOOM",
    "styles": ["Folk & bluegrass", "Singer-songwriter"],
    "types": ["Live music"],
    "url": "https://junemcdoom.bandcamp.com/album/june-mcdoom-2",
    "basis": "June McDoom uses indie folk and singer-songwriter tags on her own EP. Eliana Glass is also on the bill."
  },
  "auto-aladdin-theater-2026-12-06-c6b6aec02773": {
    "title": "Pete Yorn solo acoustic - 25th Anniversary of musicforthemorningafter",
    "styles": [],
    "types": ["Acoustic sets"],
    "url": "https://www.etix.com/ticket/p/63972028/pete-yorn-solo-acoustic-25th-anniversary-of-musicforthemorningafter-portland-aladdin-theater",
    "basis": "The original bill specifies a solo acoustic performance."
  },
  "auto-mississippi-polaris-2026-12-06-3d57dc6ea261": {
    "title": "SOLD OUT: WHY?",
    "styles": ["Indie & alternative", "Hip-hop & rap"],
    "types": ["Live music"],
    "url": "https://whywithaquestionmark.bandcamp.com/track/atreyu-2",
    "basis": "WHY? tags its own recordings as alternative hip-hop and indie rock."
  },
  "auto-mississippi-polaris-2026-12-06-36fceb5fe673": {
    "title": "Wishy - Nature's Pill Tour",
    "styles": ["Indie & alternative", "Rock"],
    "types": ["Live music"],
    "url": "https://winspear.biz/store/p/wishy-paradise",
    "basis": "Wishy’s label describes the band’s shoegaze, dream pop and alternative rock."
  },
  "auto-alberta-street-pub-2026-12-06-f2c1f4700a98": {
    "title": "Sundays Featuring - Rose Tinted",
    "styles": ["Funk & disco", "R&B & soul"],
    "types": ["Live music"],
    "url": "https://www.albertastreetpub.com/music/2026/11/15/sundays-featuring-rose-tinted",
    "basis": "Alberta Street Pub lists Rose Tinted on its Sunday soul, funk and R&B program."
  },
  "auto-alberta-street-pub-2026-12-07-4908c8240edc": {
    "title": "Bradley Knudsen",
    "styles": ["Singer-songwriter"],
    "types": [],
    "url": "https://www.soundbetter.com/profiles/510177-bradley-knudsen",
    "basis": "Knudsen describes writing and releasing his own songs under this name."
  },
  "auto-revolution-hall-2026-12-07-3590853340fe": {
    "title": "The Low Bar Chorale",
    "styles": [],
    "types": ["Singalongs"],
    "url": "https://www.lowbarchorale.com/season-pass/spwin2627",
    "basis": "The group lists its participatory December 7 Show Bar meetup."
  },
  "auto-wonder-ballroom-2026-12-07-1f0c1da4baa4": {
    "title": "Tiny Habits",
    "styles": ["Folk & bluegrass", "Pop"],
    "types": ["Live music"],
    "url": "https://tinyhabitsofficial.com/2022/",
    "basis": "The trio shares its management announcement describing acoustic folk-pop."
  },
  "auto-holocene-2026-12-07-971f12ec9afd": {
    "title": "Father Of Peace",
    "styles": ["Rock"],
    "types": ["Live music"],
    "url": "https://music.wmeagency.com/Music/fatherofpeace",
    "basis": "The band’s booking agency describes its rock music."
  },
  "auto-crystal-ballroom-2026-12-07-2fdad6052bf5": {
    "title": "Cannons",
    "styles": ["Pop"],
    "types": ["Live music"],
    "url": "https://www.columbiarecords.com/experience/volume1/",
    "basis": "The band’s label describes its electro-pop sound."
  },
  "auto-black-water-2026-12-12-ecd81bba3fde": {
    "title": "LABRAT / POISE / DRY HEAVE / 22RE / ITS A SET UP",
    "styles": ["Punk", "Hardcore"],
    "types": ["Live music"],
    "url": "https://labratpdx.bandcamp.com/",
    "basis": "Lab Rat identifies its music as Portland hardcore punk."
  },
  "auto-jack-london-revue-2027-01-09-51edc441037e": {
    "title": "Grandifolia",
    "styles": ["Indie & alternative", "Rock"],
    "types": ["Live music"],
    "url": "https://www.jacklondonrevue.com/tm-event/grandifolia/",
    "basis": "The venue describes the billed artist’s music on the event page."
  },
  "auto-jack-london-revue-2027-02-13-94229cdcdbf7": {
    "title": "Mouse Powell",
    "styles": ["Hip-hop & rap"],
    "types": ["Live music"],
    "url": "https://www.jacklondonrevue.com/tm-event/mouse-powell/",
    "basis": "The venue describes the billed artist’s music on the event page."
  },
  "auto-jack-london-revue-2027-01-02-7409fb3ba94a": {
    "title": "Kota Dosa with Special Guests TBA",
    "styles": ["Blues"],
    "types": ["Live music"],
    "url": "https://www.jacklondonrevue.com/tm-event/kota-dosa-with-special-guests-tba/",
    "basis": "The venue describes the billed artist’s music on the event page."
  },
  "auto-jack-london-revue-2027-02-12-cae1998c666d": {
    "title": "VINCEN GARCIA",
    "styles": ["Jazz", "Funk & disco"],
    "types": ["Live music"],
    "url": "https://www.jacklondonrevue.com/tm-event/vincen-garcia/",
    "basis": "The venue describes the billed artist’s music on the event page."
  },
  "auto-jack-london-revue-2027-01-23-75655edf36e8": {
    "title": "LUIS J GOMEZ",
    "styles": [],
    "types": ["Comedy"],
    "url": "https://www.jacklondonrevue.com/tm-event/luis-j-gomez/",
    "basis": "The venue identifies the headliner as a comedian."
  },
  "auto-mission-theater-2026-12-08-31ab04968b44": {
    "title": "Apes of the State Pigeon Pit",
    "styles": ["Folk & bluegrass", "Punk"],
    "types": ["Live music"],
    "url": "https://apesofthestate.bandcamp.com/",
    "basis": "Apes of the State describes its music as folk punk."
  },
  "auto-mission-theater-2026-12-09-831fadcf5451": {
    "title": "Apes of the State Pigeon Pit",
    "styles": ["Folk & bluegrass", "Punk"],
    "types": ["Live music"],
    "url": "https://apesofthestate.bandcamp.com/",
    "basis": "Apes of the State describes its music as folk punk."
  },
  "auto-mississippi-polaris-2026-12-08-3d71d8ffa634": {
    "title": "Alison's Halo",
    "styles": ["Indie & alternative", "Pop"],
    "types": ["Live music"],
    "url": "https://alisonshalo.bandcamp.com/",
    "basis": "The duo describes its own sound as shoegaze and dream pop and lists this Polaris Hall show."
  },
  "auto-mississippi-polaris-2026-12-08-f0c14d75d50c": {
    "title": "Oliver Hazard",
    "styles": ["Folk & bluegrass", "Indie & alternative"],
    "types": ["Live music"],
    "url": "https://www.olihazard.com/about",
    "basis": "The group identifies as an indie-folk band."
  },
  "auto-holocene-2026-12-09-0ca2aea39f38": {
    "title": "Salo // Psychic Guilt // Mourning Service – 21+",
    "styles": ["Goth & darkwave", "Post-punk", "Electronic & dance"],
    "types": ["Live music"],
    "url": "https://psychicguilt.bandcamp.com/album/awake",
    "basis": "Supporting act Psychic Guilt tags its recording darkwave, post-punk and electronica."
  },
  "auto-aladdin-theater-2026-12-09-0a3e4f95680c": {
    "title": "The Bobby Lees",
    "styles": ["Punk"],
    "types": ["Live music"],
    "url": "https://www.ipecac.com/artists/thebobbylees",
    "basis": "Ipecac describes the band’s approach to punk."
  },
  "auto-mississippi-polaris-2026-12-11-0d4700a4704e": {
    "title": "Mason Jennings",
    "styles": ["Folk & bluegrass", "Singer-songwriter"],
    "types": ["Live music"],
    "url": "https://masonjennings.com/",
    "basis": "Jennings’ biography describes his folk songwriting."
  },
  "auto-alberta-street-pub-2026-12-11-9647de2a8da9": {
    "title": "Jonny Cool // Mic Crenshaw",
    "styles": ["Hip-hop & rap"],
    "types": ["Live music"],
    "url": "https://www.miccrenshaw.com/home",
    "basis": "Billed artist Mic Crenshaw identifies his genre as hip-hop."
  },
  "auto-mississippi-polaris-2026-12-12-38b4324db69a": {
    "title": "Robber Robber",
    "styles": ["Indie & alternative", "Rock"],
    "types": ["Live music"],
    "url": "https://firetalkrecs.com/news/robberrobber-talkback",
    "basis": "The group’s record label describes its indie rock recordings."
  },
  "auto-revolution-hall-2026-12-12-fac978d21b9b": {
    "title": "The Pineapple Thief",
    "styles": ["Rock"],
    "types": ["Live music"],
    "url": "https://kscopemusic.com/artists/thepineapplethief/",
    "basis": "Kscope describes the band’s progressive art rock."
  },
  "auto-star-theater-2026-12-13-b4f66b6ee316": {
    "title": "Rahzel, Ras Kass, DJ K-Salaam",
    "styles": ["Hip-hop & rap"],
    "types": ["Live music"],
    "url": "https://www.youtube.com/channel/UCzNg8d6sRmXiWPhyze5MdSw",
    "basis": "Ras Kass identifies as a hip-hop MC on his official artist channel."
  },
  "auto-hawthorne-theatre-2026-12-13-81aa38658a7a": {
    "title": "Save Ferris: Happy Skalidays Tour",
    "styles": ["Reggae & ska", "Punk"],
    "types": ["Live music"],
    "url": "https://saveferris.com/",
    "basis": "Save Ferris identifies its third-wave ska and pop-punk sound."
  },
  "auto-atlantis-lounge-2026-12-12-8dec3c92530a": {
    "title": "Kevin Watson Band",
    "styles": ["Americana", "Folk & bluegrass", "Singer-songwriter"],
    "types": ["Live music"],
    "url": "https://mississippipizza.com/event/kevin-watson-band/",
    "basis": "The venue describes Kevin Watson’s songwriting as Americana and folk."
  },
  "auto-atlantis-lounge-2027-01-14-a5420261fd63": {
    "title": "Cautious Driver, Bory, Big Top",
    "styles": ["Pop", "Indie & alternative"],
    "types": ["Live music"],
    "url": "https://mississippipizza.com/event/cautious-driver-bory-big-top/",
    "basis": "The event description identifies Cautious Driver’s pop music and indie rock influences."
  },
  "auto-alberta-rose-theatre-2026-12-15-0db2b79c374d": {
    "title": "Rizo & Making Movies",
    "styles": ["Rock"],
    "types": ["Comedy", "Drag & burlesque"],
    "url": "https://albertarosetheatre.com/event/rizo-making-movies/alberta-rose-theatre/portland-oregon/",
    "basis": "The venue describes Rizo’s mix of burlesque, comedy and rock performance."
  },
  "auto-alberta-rose-theatre-2026-12-16-348bbce9ed90": {
    "title": "Peter Rowan Sam Grisman Duo: A Special Evening of Songs & Stories",
    "styles": ["Singer-songwriter"],
    "types": [],
    "url": "https://albertarosetheatre.com/event/peter-rowan-sam-grisman-duo-a-special-evening-of-songs-stories/alberta-rose-theatre/portland-oregon/",
    "basis": "The venue identifies Peter Rowan as a singer-songwriter."
  },
  "auto-alberta-rose-theatre-2026-12-18-a439e7ea2cb2": {
    "title": "Booklover’s Burlesque – HOLIDAY EDITION",
    "styles": [],
    "types": ["Drag & burlesque"],
    "url": "https://albertarosetheatre.com/event/booklovers-burlesque-holiday-edition/alberta-rose-theatre/portland-oregon/",
    "basis": "The venue bills its holiday edition of Booklover’s Burlesque."
  },
  "auto-alberta-rose-theatre-2026-12-29-50d4b9489412": {
    "title": "Kat Edmonson",
    "styles": ["Jazz", "Pop", "Singer-songwriter"],
    "types": ["Cabaret"],
    "url": "https://albertarosetheatre.com/event/kat-edmonson/alberta-rose-theatre/portland-oregon/",
    "basis": "The venue describes Edmonson’s jazz and cabaret repertoire and songwriting."
  },
  "auto-alberta-rose-theatre-2027-01-18-415d942d9d17": {
    "title": "AJ McLean Presents Alexander James : The Better Man Tour",
    "styles": ["Hip-hop & rap", "R&B & soul", "Pop"],
    "types": [],
    "url": "https://albertarosetheatre.com/event/aj-mclean-presents-alexander-james-the-better-man-tour/alberta-rose-theatre/portland-oregon/",
    "basis": "The venue describes the record performed on this tour."
  },
  "auto-alberta-rose-theatre-2027-01-25-ed5b5f5be5e2": {
    "title": "Miko Marks: Hell or High Water Tour",
    "styles": ["Americana", "Blues", "Rock"],
    "types": [],
    "url": "https://albertarosetheatre.com/event/miko-marks-hell-or-high-water-tour/alberta-rose-theatre/portland-oregon/",
    "basis": "The venue describes Marks’ blend of Americana, blues and southern rock."
  },
  "auto-alberta-street-pub-2026-12-18-e48a93e5aaa4": {
    "title": "CLASSY BRASSY with Clodewerks | Waffle Taco | Couch Brass",
    "styles": ["Jazz", "Noise & experimental"],
    "types": [],
    "url": "https://www.albertastreetpub.com/music/2026/12/18/classy-brassy-with-clodewerks-waffle-taco-couch-brass",
    "basis": "The venue identifies jazz from Waffle Taco and experimental trumpet from Clodewerks."
  },
  "auto-alberta-street-pub-2026-12-20-a7832757839e": {
    "title": "SUNDAY SESSIONS PRESENTS DIVA DELUXE",
    "styles": ["Funk & disco", "R&B & soul"],
    "types": [],
    "url": "https://www.albertastreetpub.com/music/2026/12/13/sundays-featuring-madison-rose-amp-party-after-9bgwp",
    "basis": "The venue bills Diva Deluxe on its Sunday funk, soul and R&B series."
  },
  "auto-alberta-street-pub-2026-12-27-9fbbbf497906": {
    "title": "SUNDAY SESSIONS PRESENTS DJ RENZ",
    "styles": ["Funk & disco", "R&B & soul"],
    "types": ["DJ sets"],
    "url": "https://www.albertastreetpub.com/music/2026/12/13/sundays-featuring-madison-rose-amp-party-after-9bgwp-cpysf",
    "basis": "The venue bills DJ Renz on its Sunday funk, soul and R&B series."
  },
  "auto-atlantis-lounge-2026-12-19-ea53593a4cb2": {
    "title": "Asylum Tribe",
    "styles": ["Rock"],
    "types": [],
    "url": "https://mississippipizza.com/event/asylum-tribe/",
    "basis": "The venue describes Asylum Tribe as a Portland heavy rock band."
  },
  "auto-atlantis-lounge-2026-12-21-abf9847cd797": {
    "title": "Drunken Angel",
    "styles": ["Rock", "Folk & bluegrass", "Americana"],
    "types": [],
    "url": "https://mississippipizza.com/event/drunken-angel/",
    "basis": "The venue describes the styles Drunken Angel plays."
  },
  "auto-crystal-ballroom-2026-12-13-beb29d71038c": {
    "title": "Young the Giant",
    "styles": ["Rock"],
    "types": [],
    "url": "https://www.crystalballroompdx.com/events/279128-young-the-giant/",
    "basis": "The venue identifies Young the Giant as a rock band."
  },
  "auto-crystal-ballroom-2026-12-16-cedd14b974f5": {
    "title": "almost monday",
    "styles": ["Pop", "Indie & alternative", "Rock"],
    "types": [],
    "url": "https://www.crystalballroompdx.com/events/279129-almost-monday/",
    "basis": "The venue describes the group’s alternative pop and indie rock."
  },
  "auto-crystal-ballroom-2027-01-23-b9a2689a33e5": {
    "title": "Super Diamond – The Neil Diamond Tribute",
    "styles": ["Pop"],
    "types": ["Tributes"],
    "url": "https://www.crystalballroompdx.com/events/279034-super-diamond-the-neil-diamond-tribute/",
    "basis": "The Crystal Ballroom bills Super Diamond’s performance of Neil Diamond’s pop songs."
  },
  "auto-crystal-ballroom-2027-01-28-c2dd83391821": {
    "title": "Fruition",
    "styles": ["Americana"],
    "types": [],
    "url": "https://www.crystalballroompdx.com/events/278536-fruition/",
    "basis": "The venue describes Fruition as an Americana band."
  },
  "auto-crystal-ballroom-2027-01-29-677e73701aaf": {
    "title": "Portland’s Folk Festival",
    "styles": ["Folk & bluegrass"],
    "types": ["Festivals"],
    "url": "https://www.crystalballroompdx.com/events/276751-portlands-folk-festival/",
    "basis": "The venue lists the Portland Folk Festival."
  },
  "auto-crystal-ballroom-2027-01-30-76e848e72fa9": {
    "title": "Portland’s Folk Festival",
    "styles": ["Folk & bluegrass"],
    "types": ["Festivals"],
    "url": "https://www.crystalballroompdx.com/events/276749-portlands-folk-festival/",
    "basis": "The venue lists the Portland Folk Festival."
  },
  "auto-crystal-ballroom-2027-02-19-23a10f383b87": {
    "title": "Trampled by Turtles",
    "styles": ["Folk & bluegrass"],
    "types": [],
    "url": "https://www.crystalballroompdx.com/events/279149-trampled-by-turtles/",
    "basis": "The band biography on the venue page describes its bluegrass repertoire."
  },
  "auto-crystal-ballroom-2027-02-26-4e86cfdeb860": {
    "title": "McMenamins History Ball",
    "styles": [],
    "types": ["Dance parties"],
    "url": "https://www.crystalballroompdx.com/events/280462-mcmenamins-history-ball/",
    "basis": "The event program includes English country dancing with a caller."
  },
  "auto-crystal-ballroom-2027-02-27-9c1e8dadb87e": {
    "title": "Stomptown",
    "styles": ["Country"],
    "types": ["Dance parties"],
    "url": "https://www.crystalballroompdx.com/events/280683-stomptown/",
    "basis": "The venue identifies Stomptown’s country-western line dance event."
  },
  "auto-dantes-2027-01-15-994729e5f0a0": {
    "title": "MUSTARD PLUG with The Planet Smashers & The Venomous Pinks",
    "styles": ["Punk", "Reggae & ska"],
    "types": [],
    "url": "https://www.danteslive.com/tm-event/mustard-plug-with-the-planet-smashers-the-venomous-pinks/",
    "basis": "The venue describes Mustard Plug’s punk-influenced ska."
  },
  "auto-dantes-2027-01-28-5a75079c6046": {
    "title": "THE DROWNS with Guests",
    "styles": ["Punk", "Rock"],
    "types": [],
    "url": "https://www.danteslive.com/tm-event/the-drowns-with-guests/",
    "basis": "The venue describes The Drowns’ blend of rock riffs and punk."
  },
  "auto-hawthorne-theatre-2027-01-15-6491a086b7c2": {
    "title": "THE TRL PARTY: The Ultimate 2000s Throwback Party",
    "styles": ["Pop", "Hip-hop & rap", "R&B & soul", "Punk"],
    "types": ["Dance parties", "DJ sets"],
    "url": "https://hawthornetheatre.com/event/the-trl-party-the-ultimate-2000s-throwback-party/hawthorne-theatre/portland-oregon/",
    "basis": "The event page lists the DJ party’s pop, R&B, hip-hop and pop-punk repertoire."
  },
  "auto-jack-london-revue-2026-12-11-9d69a6026766": {
    "title": "MARK GUILIANA",
    "styles": ["Jazz", "Electronic & dance", "Noise & experimental"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/mark-guiliana/",
    "basis": "The venue bills Mark Guiliana’s BEAT MUSIC project and its electronic and experimental jazz."
  },
  "auto-jack-london-revue-2026-12-13-a908e059ef70": {
    "title": "MARIA MAZZOTTA",
    "styles": ["Global & traditional"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/maria-mazzotta/",
    "basis": "The venue describes the international traditional music in Mazzotta’s repertoire."
  },
  "auto-jack-london-revue-2026-12-19-87429ed28f4f": {
    "title": "LILLA'S SOULFUL CHRISTMAS",
    "styles": ["R&B & soul", "Jazz", "Funk & disco"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/lillas-soulful-christmas/",
    "basis": "The event page identifies the sounds Lilla combines in her music."
  },
  "auto-jack-london-revue-2026-12-23-68fcf95c01d1": {
    "title": "THE THREE DS",
    "styles": ["Jazz", "Pop"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/the-three-ds/",
    "basis": "The venue lists jazz standards and pop classics in The Three Ds’ repertoire."
  },
  "auto-jack-london-revue-2026-12-29-d3a54ad007e5": {
    "title": "The Sean Holmes Band",
    "styles": ["Jazz", "R&B & soul"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/the-sean-holmes-band/",
    "basis": "The venue lists jazz and R&B for the band’s first set."
  },
  "auto-jack-london-revue-2026-12-30-420fbf09fbce": {
    "title": "JERRY JOSEPH & THE JACKMORMONS",
    "styles": ["Rock"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/jerry-joseph/",
    "basis": "The venue bills Jerry Joseph and the Jackmormons’ rock and roll sets."
  },
  "auto-jack-london-revue-2026-12-31-67dbcddee006": {
    "title": "STORYVILLE CONFIDENTIAL \"EAST COAST\" NYE",
    "styles": ["Jazz"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/storyville-confidential-east-coast-nye/",
    "basis": "The venue describes the orchestra’s early jazz program."
  },
  "auto-mission-theater-2026-12-13-7a9ae0a58313": {
    "title": "RockStar Fall Concert",
    "styles": ["Rock", "Punk", "Indie & alternative"],
    "types": [],
    "url": "https://www.mcmenamins.com/events/279652-rockstar-fall-concert",
    "basis": "The school’s concert listing identifies pop-punk, alternative rock and classic rock repertoire."
  },
  "auto-showdown-2026-12-18-4da1b51eacdb": {
    "title": "Pistil, Sam Gelband, and Withholden",
    "styles": ["Indie & alternative"],
    "types": [],
    "url": "https://www.showdownpdx.com/tm-event/pistil-sam-gelband-and-withholden/",
    "basis": "The venue identifies supporting act Withholden as shoegaze."
  },
  "auto-showdown-2026-12-19-bacddc67d43c": {
    "title": "Honky Tonk Christmas with Pati Rojas Band, William Surly and the Barroom Gospel Band, Keston Brouillette and the Pickled Hearts, and Jake and the Hill People",
    "styles": ["Country", "Blues", "Rock"],
    "types": [],
    "url": "https://www.showdownpdx.com/tm-event/honky-tonk-christmas-with-pati-rojas-band-william-surly-and-the-barroom-gospel-band-keston-brouillette-and-the-pickled-hearts-and-jake-and-the-hill-people/",
    "basis": "The venue describes the Pati Rojas Band’s country, blues and southern rock."
  },
  "auto-showdown-2026-12-30-fa5ea73db433": {
    "title": "Whiskey Wednesday with Intermediate Two-Step Lessons and Brooklyn Del and the Revelators and Special Guests",
    "styles": ["Country", "Rock"],
    "types": ["Classes & workshops"],
    "url": "https://www.showdownpdx.com/tm-event/whiskey-wednesday-with-intermediate-two-step-lessons-and-brooklyn-del-and-the-revelators-and-special-guests/",
    "basis": "The venue identifies Brooklyn Del’s dark country and desert rock, alongside two-step lessons."
  },
  "auto-showdown-2027-01-09-36afc2a3d92f": {
    "title": "Shannon McNally",
    "styles": ["Singer-songwriter", "Americana", "R&B & soul", "Blues", "Folk & bluegrass"],
    "types": [],
    "url": "https://www.showdownpdx.com/tm-event/shannon-mcnally/",
    "basis": "The venue describes the range of Shannon McNally’s songwriting."
  },
  "auto-showdown-2027-01-27-e66a6aa85d4b": {
    "title": "Whiskey Wednesday with Intermediate Two-Step Lessons and Brooklyn Del and the Revelators and Special Guests",
    "styles": ["Country", "Rock"],
    "types": ["Classes & workshops"],
    "url": "https://www.showdownpdx.com/tm-event/whiskey-wednesday-with-intermediate-two-step-lessons-and-brooklyn-del-and-the-revelators-and-special-guests-2/",
    "basis": "The venue identifies Brooklyn Del’s dark country and desert rock, alongside two-step lessons."
  },
  "auto-showdown-2027-01-29-522af8e2bb67": {
    "title": "Kalida Album Release with Camille Tredoux",
    "styles": ["Americana", "Blues", "Rock"],
    "types": [],
    "url": "https://www.showdownpdx.com/tm-event/kalida-album-release-with-camille-tredoux/",
    "basis": "The venue identifies Kalida as an Americana and blues-rock band."
  },
  "auto-star-theater-2026-12-12-bbf1906d8ef8": {
    "title": "GENEVIEVE ARTADI featuring Louis Cole and Chiquita Magic",
    "styles": ["Jazz", "Noise & experimental", "Electronic & dance", "Pop"],
    "types": [],
    "url": "https://www.startheaterportland.com/tm-event/genevieve-artadi-featuring-louis-cole-and-chiquita-magic/",
    "basis": "The venue describes Genevieve Artadi’s experimental jazz, dream pop and electronic music."
  },
  "auto-star-theater-2027-01-16-4168f1c6c98e": {
    "title": "Chervona’s 20th Anniversary Old New Year",
    "styles": ["Global & traditional", "Folk & bluegrass", "Reggae & ska", "Funk & disco"],
    "types": [],
    "url": "https://www.startheaterportland.com/tm-event/chervonas-20th-anniversary-old-new-year/",
    "basis": "The venue names Romani and Klezmer folk, ska and disco in Chervona’s repertoire."
  },
  "auto-star-theater-2027-01-17-0ecdb5f159ed": {
    "title": "Midwinter Indulgence",
    "styles": [],
    "types": ["Dance performances", "Drag & burlesque"],
    "url": "https://www.startheaterportland.com/tm-event/midwinter-indulgence/",
    "basis": "The lineup includes pole dance, drag and burlesque."
  },
  "auto-star-theater-2027-02-21-6b3b5f5ecd13": {
    "title": "CHARLIE HUNTER & ELLA FEINGOLD",
    "styles": ["Jazz", "Funk & disco", "Blues", "Rock"],
    "types": [],
    "url": "https://www.startheaterportland.com/tm-event/charlie-hunter-ella-feingold/",
    "basis": "The venue credits Charlie Hunter with a blend of jazz, funk, blues and rock."
  },
  "auto-star-theater-2027-02-27-050cd00292ae": {
    "title": "SUNGAZER",
    "styles": ["Jazz", "Electronic & dance", "Metal"],
    "types": [],
    "url": "https://www.startheaterportland.com/tm-event/sungazer/",
    "basis": "The venue identifies Sungazer’s progressive jazz fusion, metal and electronic music."
  },
  "auto-star-theater-2027-03-21-35bf85704cb4": {
    "title": "HANS WILLIAMS",
    "styles": ["Folk & bluegrass", "Singer-songwriter"],
    "types": [],
    "url": "https://www.startheaterportland.com/tm-event/hans-williams/",
    "basis": "The venue describes Hans Williams’ folk songwriting."
  },
  "auto-star-theater-2027-03-25-558455b79d38": {
    "title": "KASH'D OUT w/ CYDEWAYS",
    "styles": ["Reggae & ska", "Rock"],
    "types": [],
    "url": "https://www.startheaterportland.com/tm-event/kashd-out-w-cydeways/",
    "basis": "The venue identifies the reggae-rock sound of Kash’d Out."
  },
  "auto-star-theater-2027-03-26-850863c243ee": {
    "title": "ACTORS",
    "styles": ["Post-punk"],
    "types": [],
    "url": "https://www.startheaterportland.com/tm-event/actors/",
    "basis": "The venue identifies ACTORS as a Vancouver post-punk quartet."
  },
  "auto-star-theater-2027-03-30-5d900e57fb08": {
    "title": "CAIOLA",
    "styles": ["Folk & bluegrass", "Singer-songwriter"],
    "types": [],
    "url": "https://www.startheaterportland.com/tm-event/caiola/",
    "basis": "The venue describes Jordan Caiola’s solo folk songwriting."
  },
  "auto-star-theater-2027-04-01-dee4f04e0fbc": {
    "title": "BUTCHER BROWN",
    "styles": ["Jazz", "Hip-hop & rap", "R&B & soul", "Funk & disco"],
    "types": [],
    "url": "https://www.startheaterportland.com/tm-event/butcher-brown/",
    "basis": "The venue describes these styles as part of the quintet’s repertoire."
  },
  "auto-wonder-ballroom-2026-12-09-cb1a915168bf": {
    "title": "Spike and the Gimme Gimmes",
    "styles": ["Punk", "Rock"],
    "types": [],
    "url": "https://wonderballroom.com/event/spike-and-the-gimme-gimmes/wonder-ballroom/portland-oregon/",
    "basis": "The venue bills the group’s punk rock holiday performance."
  },
  "auto-wonder-ballroom-2027-04-06-e1ae72cbb1ae": {
    "title": "Sleaford Mods",
    "styles": ["Punk", "Hip-hop & rap"],
    "types": [],
    "url": "https://wonderballroom.com/event/sleaford-mods-2/wonder-ballroom/portland-oregon/",
    "basis": "The venue describes Sleaford Mods’ punk and hip-hop sound."
  },
  "auto-wonder-ballroom-2027-04-10-50d287732311": {
    "title": "Gus Dapperton",
    "styles": ["Indie & alternative", "Pop"],
    "types": [],
    "url": "https://wonderballroom.com/event/gus-dapperton-4-dear-life-tour/wonder-ballroom/portland-oregon/",
    "basis": "The venue describes Gus Dapperton’s indie pop."
  },
  "auto-wonder-ballroom-2027-04-16-e888886101d4": {
    "title": "Slow Crush",
    "styles": ["Indie & alternative"],
    "types": [],
    "url": "https://wonderballroom.com/event/slow-crush/wonder-ballroom/portland-oregon/",
    "basis": "The venue identifies Slow Crush as a shoegaze band."
  },
  "auto-wonder-ballroom-2027-06-11-dde6b3ca9935": {
    "title": "NSQK",
    "styles": ["Electronic & dance", "Hip-hop & rap", "R&B & soul", "Pop"],
    "types": [],
    "url": "https://wonderballroom.com/event/nsqk-presents-mosca/wonder-ballroom/portland-oregon/",
    "basis": "The venue describes the electronic, pop, R&B and hip-hop elements of Nsqk’s music."
  },
  "auto-alberta-rose-theatre-2027-02-17-29102269fbcd": {
    "title": "The Smithereens with special guests Star Collector",
    "styles": ["Rock"],
    "types": [],
    "url": "https://albertarosetheatre.com/event/the-smithereens-with-special-guests-star-collector/alberta-rose-theatre/portland-oregon/",
    "basis": "The venue describes The Smithereens’ original rock and roll."
  },
  "auto-alberta-rose-theatre-2027-02-19-ff0a963bb811": {
    "title": "Bring Out Your Dead – Celebrating the Music that Remains",
    "styles": ["Rock", "Pop", "Jazz"],
    "types": ["Tributes"],
    "url": "https://albertarosetheatre.com/event/bring-out-your-dead-celebrating-the-music-that-remains-3/alberta-rose-theatre/portland-oregon/",
    "basis": "The venue lists rock, pop and jazz in this tribute program."
  },
  "auto-alberta-rose-theatre-2027-02-20-3801920ddca9": {
    "title": "38th Annual WINTERFOLK – A Benefit for Transition Projects",
    "styles": ["Folk & bluegrass", "Singer-songwriter"],
    "types": ["Benefits"],
    "url": "https://albertarosetheatre.com/event/38th-annual-winterfolk-a-benefit-for-transition-projects/alberta-rose-theatre/portland-oregon/",
    "basis": "Winterfolk features folk artist Tom May, singer-songwriter Clara Baker and old-time duo The Horsenecks."
  },
  "auto-alberta-rose-theatre-2027-02-23-f2e22b9f1915": {
    "title": "Mardi Gras Mambo – featuring the Dirty Dozen Brass Band and Nathan & the Zydeco Cha Chas",
    "styles": ["Jazz", "Funk & disco", "R&B & soul"],
    "types": [],
    "url": "https://albertarosetheatre.com/event/mardi-gras-mambo-featuring-the-dirty-dozen-brass-band-and-nathan-the-zydeco-cha-chas/alberta-rose-theatre/portland-oregon/",
    "basis": "The venue describes Dirty Dozen Brass Band’s bebop, funk and soul repertoire."
  },
  "auto-alberta-rose-theatre-2027-02-25-860dc6c2f142": {
    "title": "Gunhild Carling",
    "styles": ["Jazz"],
    "types": [],
    "url": "https://albertarosetheatre.com/event/gunhild-carling-2/alberta-rose-theatre/portland-oregon/",
    "basis": "The venue identifies Gunhild Carling’s swing and jazz performance."
  },
  "auto-alberta-rose-theatre-2027-02-26-813df2a3cbf0": {
    "title": "Holly Near with Tammy Hall, Jan Martinelli, and Emma’s Revolution.",
    "styles": ["Folk & bluegrass"],
    "types": [],
    "url": "https://albertarosetheatre.com/event/holly-near-with-tammy-hall-jan-martinelli-and-emmas-revolution/alberta-rose-theatre/portland-oregon/",
    "basis": "The bill features folk duo Emma’s Revolution."
  },
  "auto-alberta-rose-theatre-2027-04-30-32920e4d85cc": {
    "title": "LEATHER AND LACE: A Tribute to all things Fleetwood and Stevie",
    "styles": [],
    "types": ["Tributes", "Drag & burlesque"],
    "url": "https://albertarosetheatre.com/event/leather-and-lace-a-tribute-to-all-things-fleetwood-and-stevie-11/alberta-rose-theatre/portland-oregon/",
    "basis": "The venue lists drag and burlesque performers for this Fleetwood Mac and Stevie Nicks tribute."
  },
  "auto-crystal-ballroom-2027-04-17-da5bda1e6546": {
    "title": "The Portland Record Show",
    "styles": [],
    "types": ["Markets"],
    "url": "https://www.crystalballroompdx.com/events/280776-the-portland-record-show/",
    "basis": "The Portland Record Show features vendors selling records."
  },
  "auto-crystal-ballroom-2027-05-09-cc5af3d6a70d": {
    "title": "Saint Levant",
    "styles": ["Global & traditional", "R&B & soul", "Hip-hop & rap"],
    "types": [],
    "url": "https://www.crystalballroompdx.com/events/277966-saint-levant/",
    "basis": "The venue describes Saint Levant’s blend of traditional Arabic music, R&B and hip-hop."
  },
  "auto-crystal-ballroom-2027-05-14-a0576924d2bc": {
    "title": "Tori Kelly",
    "styles": ["R&B & soul", "Pop", "Singer-songwriter"],
    "types": [],
    "url": "https://www.crystalballroompdx.com/events/280220-tori-kelly/",
    "basis": "The venue describes singer-songwriter Tori Kelly’s soul, R&B and acoustic pop."
  },
  "auto-crystal-ballroom-2027-05-16-3e04a1d1cbfd": {
    "title": "Enjambre",
    "styles": ["Rock"],
    "types": [],
    "url": "https://www.crystalballroompdx.com/events/279530-enjambre/",
    "basis": "The venue identifies Enjambre as a Mexican rock band."
  },
  "auto-crystal-ballroom-2027-10-30-f7b9c8636bbe": {
    "title": "The 27th Annual Portland Erotic Ball",
    "styles": [],
    "types": ["Circus", "Drag & burlesque"],
    "url": "https://www.crystalballroompdx.com/events/280351-the-27th-annual-portland-erotic-ball/",
    "basis": "The venue lists circus, aerial and burlesque performances at the ball."
  },
  "auto-jack-london-revue-2027-01-30-1b00962608a4": {
    "title": "Late Show-Black Tie/White Noise: Low with The Christopher Brown Quartet",
    "styles": ["Jazz"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/late-show-black-tie-white-noise-low-with-the-christopher-brown-quartet/",
    "basis": "The venue identifies the billed Christopher Brown Quartet as a jazz group."
  },
  "auto-jack-london-revue-2027-01-30-62a1e411ff4e": {
    "title": "Early Show-Black Tie/White Noise: Low with The Christopher Brown Quartet",
    "styles": ["Jazz"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/early-show-black-tie-white-noise-low-with-the-christopher-brown-quartet/",
    "basis": "The venue identifies the billed Christopher Brown Quartet as a jazz group."
  },
  "auto-jack-london-revue-2027-02-07-16d49a50a6bd": {
    "title": "Kahil El'Zabar - Ethnic Heritage Ensemble - Black History Month Tour - EARLY SHOW",
    "styles": ["Jazz"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/kahil-elzabar-ethnic-heritage-ensemble-black-history-month-tour-early-show/",
    "basis": "The venue describes Kahil El’Zabar’s work as a jazz musician."
  },
  "auto-jack-london-revue-2027-02-07-e0db8af04048": {
    "title": "Kahil El'Zabar - Ethnic Heritage Ensemble - Black History Month Tour - LATE SHOW",
    "styles": ["Jazz"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/kahil-elzabar-ethnic-heritage-ensemble-black-history-month-tour-late-show/",
    "basis": "The venue describes Kahil El’Zabar’s work as a jazz musician."
  },
  "auto-jack-london-revue-2027-02-19-2a900193f26f": {
    "title": "An Evening With Trio Subtonic",
    "styles": ["Funk & disco", "Noise & experimental", "Jazz"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/an-evening-with-trio-subtonic/",
    "basis": "The venue describes Trio Subtonic’s funk, experimental soundscapes and soul jazz."
  },
  "auto-jack-london-revue-2027-02-20-1bd2f8c0cb28": {
    "title": "Early Show - Delfeayo Marsalis",
    "styles": ["Jazz"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/early-show-delfeayo-marsalis/",
    "basis": "The venue bills Delfeayo Marsalis with his Uptown Jazz Orchestra."
  },
  "auto-jack-london-revue-2027-02-20-948c09840567": {
    "title": "Late Show - Delfeayo Marsalis",
    "styles": ["Jazz"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/late-show-delfeayo-marsalis/",
    "basis": "The venue bills Delfeayo Marsalis with his Uptown Jazz Orchestra."
  },
  "auto-jack-london-revue-2027-02-23-1214494a366e": {
    "title": "Tinsley Ellis",
    "styles": ["Blues"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/tinsley-ellis/",
    "basis": "The venue identifies Tinsley Ellis’s acoustic blues."
  },
  "auto-jack-london-revue-2027-02-24-a0e0921973c2": {
    "title": "Quube featuring Chad Wackerman, Jimmy Haslip, Alex Machacek and Steve Hunt",
    "styles": ["Rock"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/quube-featuring-chad-wackerman-jimmy-haslip-alex-machacek-and-steve-hunt/",
    "basis": "The venue bills Quube’s Impossible Rock Fusion Tour."
  },
  "auto-jack-london-revue-2027-03-06-ce4a0208f8a5": {
    "title": "GATA GALACTICA w/ DJ PAPI",
    "styles": ["Global & traditional"],
    "types": ["DJ sets"],
    "url": "https://www.jacklondonrevue.com/tm-event/gata-galactica-w-dj-papi/",
    "basis": "The venue identifies Gata Galáctica’s cumbia and Afrobeat influences and bills DJ Papi."
  },
  "auto-jack-london-revue-2027-03-20-ae9f2256c07f": {
    "title": "Knats",
    "styles": ["Jazz", "Rock"],
    "types": [],
    "url": "https://www.jacklondonrevue.com/tm-event/knats-with-special-guests-tba/",
    "basis": "The venue quotes Knats’ description of Geordie Jazz with rock and fusion influences."
  },
  "auto-showdown-2027-02-12-31448ce226f2": {
    "title": "Shakedown at The Showdown: JT Wise Band Plays Dead with Rhapsody In Red",
    "styles": ["Rock"],
    "types": ["Tributes"],
    "url": "https://www.showdownpdx.com/tm-event/shakedown-at-the-showdown-jt-wise-band-plays-dead-with-rhapsody-in-red/",
    "basis": "The venue identifies JT Wise Band as a rock and jam band performing Grateful Dead songs."
  },
  "auto-showdown-2027-04-01-460a63a057c0": {
    "title": "Surfing for Daisy",
    "styles": ["Folk & bluegrass", "Rock", "Indie & alternative"],
    "types": [],
    "url": "https://www.showdownpdx.com/tm-event/surfing-for-daisy/",
    "basis": "The venue describes Surfing for Daisy’s alternative folk rock."
  },
  "auto-showdown-2027-04-19-701b7e6500d3": {
    "title": "The Wellermen",
    "styles": ["Folk & bluegrass"],
    "types": [],
    "url": "https://www.showdownpdx.com/tm-event/the-wellermen/",
    "basis": "The venue identifies The Wellermen as a transatlantic folk group."
  },
  "auto-showdown-2027-06-12-ec3435b23aa9": {
    "title": "Uncle Strut",
    "styles": ["Indie & alternative", "Rock"],
    "types": [],
    "url": "https://www.showdownpdx.com/tm-event/uncle-strut/",
    "basis": "The venue describes Uncle Strut’s indie rock."
  },
  "auto-revolution-hall-2026-12-08-eea60b8102e2": {
    "title": "Strawberry Guy",
    "styles": ["Indie & alternative", "Pop", "Singer-songwriter"],
    "types": [],
    "url": "https://strawberryguy.bandcamp.com/album/sun-outside-my-window",
    "basis": "Strawberry Guy tags this release dream pop, indie pop and singer-songwriter and lists the Revolution Hall date."
  },
  "auto-crystal-ballroom-2026-12-08-bb8019b3753b": {
    "title": "YAELOKRE",
    "styles": ["Folk & bluegrass", "Pop"],
    "types": [],
    "url": "https://press.atlanticrecords.com/sites/g/files/g2000014001/files/2026-01/Yaelokre%20-%20Origins%20EP%20-%2010.23.25.pdf",
    "basis": "Yaelokre’s label describes their folk and pop writing."
  },
  "auto-no-fun-2026-12-08-5308fbb260f2": {
    "title": "Poser Tom's Roadshow Arcade",
    "styles": [],
    "types": ["Trivia & games"],
    "url": "https://www.nofunportland.com/events/sbk83bjb8cdnpntkbzldczpsfbhlfm",
    "basis": "No Fun lists a Power Stone 2 video game tournament."
  },
  "auto-turn-turn-turn-2026-12-08-0813fbaaf9c6": {
    "title": "Mother Soki + baileyrp",
    "styles": ["Indie & alternative", "Pop"],
    "types": [],
    "url": "https://app.opendate.io/e/mother-soki-november-19-2026-755391",
    "basis": "Mother Soki’s tour biography describes her dream pop sound."
  }
};
  const series = [
  {
    "venue": "High Water Mark Lounge",
    "title": "Hear You Loud & Queer!",
    "styles": [],
    "types": ["Comedy", "Open mics"],
    "url": "https://queersocialclub.com/events-portland/hear-you-loud-amp-queer-open-mic",
    "basis": "The organizers describe their recurring queer comedy open mic at High Water Mark."
  },
  {
    "venue": "Star Theater",
    "title": "CHURCH OF HIVE",
    "styles": ["Goth & darkwave", "Industrial & EBM"],
    "types": ["Dance parties"],
    "url": "https://www.startheaterportland.com/tm_genre/goth/",
    "basis": "Star Theater describes this dance party as gothic, industrial and darkwave."
  },
  {
    "venue": "The Showdown",
    "title": "Casual Eddie",
    "styles": ["Country", "Rock"],
    "types": ["Live music"],
    "url": "https://www.ticketweb.com/event/casual-eddie-showdown-saloon-tickets/14314824",
    "basis": "The Showdown’s ticket listing identifies Casual Eddie as country-rock."
  },
  {
    "venue": "Mission Theater",
    "title": "OMSI Science Pub",
    "styles": [],
    "types": ["Talks & tours"],
    "url": "https://omsi.edu/whats-on/",
    "basis": "OMSI describes Science Pub as its series of science talks."
  },
  {
    "venue": "Mission Theater",
    "title": "Forest Pub",
    "styles": [],
    "types": ["Talks & tours"],
    "url": "https://worldforestry.org/learn-with-us/forest-pub/",
    "basis": "World Forestry Center identifies its monthly educational program at Mission Theater."
  },
  {
    "venue": "Alberta Rose Theatre",
    "title": "White Album Xmas",
    "styles": [],
    "types": ["Circus", "Tributes", "Live music"],
    "url": "https://albertarosetheatre.com/calendar/category/series/white-album-xmas/alberta-rose-theatre/portland-oregon/",
    "basis": "The venue bills a Beatles tribute featuring The Nowhere Band and Rose City Circus."
  },
  {
    "venue": "Jack London Revue",
    "title": "BURLY-Q REVUE",
    "styles": [],
    "types": ["Cabaret"],
    "url": "https://www.jacklondonrevue.com/tm-event/burly-q-revue-8/",
    "basis": "The venue describes its recurring late-night cabaret."
  }
];

  // Artist evidence is reusable; exact reviewed occurrence bindings prevent
  // same-name artists, unrelated bills and changed lineups inheriting genres.
  // A nonempty remaining roster is explicitly NOT a complete genre review.
  const artists = {
  "daine-melbourne": {
    "name": "daine",
    "styles": [
      "Emo",
      "Electronic & dance",
      "Pop"
    ],
    "url": "https://www.holocene.org/events/2026-12-10-sold-out-daine-w-eilish-constance",
    "basis": "Original Dec 10 venue biography identifies the Melbourne performer and describes emo, electronic and pop repertoire."
  },
  "that-1-guy": {
    "name": "That 1 Guy",
    "styles": [
      "Noise & experimental",
      "R&B & soul",
      "Rock"
    ],
    "url": "https://www.mcmenamins.com/events/279608-that-1-guy",
    "basis": "Dec 10 venue page identifies Mike Silverman and explicitly describes experimental music, funk and rock."
  },
  "missio-austin": {
    "name": "MISSIO",
    "styles": [
      "Rock",
      "Electronic & dance",
      "Indie & alternative",
      "Hip-hop & rap"
    ],
    "url": "https://nettwerk.com/news/texas-duo-missio-announces-cinematic-album-love-heartbreak-out-july-3rd",
    "basis": "Label identifies the Austin duo and describes rock, electronic, indie and hip-hop elements in the Love & Heartbreak release; exact tour bill verified by Star Theater."
  },
  "ryan-oakes": {
    "name": "Ryan Oakes",
    "styles": [
      "Hip-hop & rap",
      "Rock"
    ],
    "url": "https://www.ryanoakesmusic.com/bio",
    "basis": "Artist biography describes his rock-rap hybrid; original Star Theater bill explicitly names him."
  },
  "willi-carlisle": {
    "name": "Willi Carlisle",
    "styles": [
      "Folk & bluegrass"
    ],
    "url": "https://www.willicarlisle.com/about",
    "basis": "Official biography identifies Carlisle as a folksinger and describes The Universal Bubba; Mississippi Studios calendar lists the Dec 11 sold-out date https://mississippistudios.com/full-view/4."
  },
  "forrest-nolan": {
    "name": "Forrest Nolan",
    "styles": [
      "Pop",
      "Indie & alternative",
      "Rock"
    ],
    "url": "https://monqui.com/event/forrest-nolan-indie-movie-soundtrack-live/doug-fir-lounge/portland-oregon/",
    "basis": "The March 21 original promoter event biography identifies Nolan's bedroom pop and alternative rock."
  },
  "the-palms-la": {
    "name": "The Palms",
    "styles": [
      "Pop",
      "Blues",
      "Hip-hop & rap",
      "Rock",
      "Reggae & ska"
    ],
    "url": "https://monqui.com/event/the-palms/doug-fir-lounge/portland-oregon/",
    "basis": "The April 27 original promoter event identifies the Los Angeles duo and describes pop, blues, hip-hop, rock and reggae elements."
  },
  "garcia-birthday-band-pdx": {
    "name": "Garcia Birthday Band",
    "styles": [
      "Rock"
    ],
    "url": "https://www.garciabirthdayband.com/band-media",
    "basis": "Band identifies itself as a Portland interpreter of the Grateful Dead repertoire; rock classification corroborated by venue and https://www.jambase.com/band/garcia-birthday-band. Original promoter confirms both March 26 and 27 at https://monqui.com/event/garcia-birthday-band/doug-fir-lounge/portland-oregon/ and https://monqui.com/event/garcia-birthday-band-2/doug-fir-lounge/portland-oregon/."
  },
  "omar-plus-uk": {
    "name": "Omar+",
    "styles": [
      "Electronic & dance",
      "R&B & soul"
    ],
    "url": "https://oltrebooking.com/artists/omar",
    "basis": "Booking agency describes Omar+'s house and R&B vocal blend. Red Cube lists the distinctive billed name for February 13 Portland at https://www.redcubepresents.com/events/."
  },
  "hills-house-duo": {
    "name": "HILLS",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://globaldancefestival.com/artist/hills/",
    "basis": "Festival artist profile identifies the electronic duo and their tech house and melodic techno. Red Cube confirms February 20 Portland at https://www.redcubepresents.com/events/."
  },
  "sidequest-house": {
    "name": "Sidequest",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://www.insomniac.com/music/artists/sidequest/",
    "basis": "Insomniac identifies the DJ/producer's genre as house; Red Cube confirms April 24 at 45 East https://www.redcubepresents.com/events/."
  },
  "delivery-melbourne": {
    "name": "Delivery",
    "styles": [
      "Punk",
      "Post-punk",
      "Rock"
    ],
    "url": "https://heavenlyrecordings.com/delivery-announce-brand-new-album-zone-3/",
    "basis": "Label identifies Melbourne five-piece and describes punk, post-punk and garage rock; March 29 Portland date corroborated by tour announcement and Monqui https://monqui.com/event/delivery/doug-fir-lounge/portland-oregon/."
  },
  "victor-jones-brooklyn": {
    "name": "Victor Jones",
    "styles": [
      "Punk",
      "Rock",
      "Pop"
    ],
    "url": "https://www.therecordbar.com/shows/victor-jones-broken-brain-tour-17-mar",
    "basis": "RecordBar's same Broken Brain tour biography describes dance punk, funk rock and synth pop; Portland occurrence confirmed by Monqui https://monqui.com/event/victor-jones-broken-brain-tour/doug-fir-lounge/portland-oregon/."
  },
  "the-apricots-pdx": {
    "name": "The Apricots",
    "styles": [
      "Indie & alternative",
      "Folk & bluegrass",
      "Rock"
    ],
    "url": "https://www.theapricotsband.com/epk",
    "basis": "Portland band's own press kit describes indie-folk-rock; May 28 Doug Fir bill confirmed by Monqui https://monqui.com/event/the-apricots/doug-fir-lounge/portland-oregon/."
  },
  "aname-nordic": {
    "name": "anamē",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://anjunabeats.com/products/554026-malibu",
    "basis": "Anjunabeats identifies the Nordic duo's melodic house and techno; original promoter https://www.redcubepresents.com/events/ lists April 17 Portland. Only the April occurrence is bound; January duplicate remains unresolved pending explicit correction evidence."
  },
  "seth-david": {
    "name": "Seth David",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://www.sethdavid.net/about",
    "basis": "Artist bio describes modern electronic bass music with R&B vocal influences."
  },
  "bryce-alakai": {
    "name": "Bryce Alakai",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://brycealakai.com/",
    "basis": "Artist bio describes house and UK garage."
  },
  "gravedgr": {
    "name": "GRAVEDGR",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://grayarea.co/events/gravedgr-and-guests-dec-19-2026",
    "basis": "Tour promoter describes hard techno and hard dance."
  },
  "getter": {
    "name": "Getter",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://www.insomniac.com/music/artists/Getter/",
    "basis": "Promoter biography identifies dubstep, trap and bass house."
  },
  "drinkurwater": {
    "name": "DRINKURWATER",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://www.insomniac.com/music/artists/drinkurwater/",
    "basis": "Promoter biography describes heavy dubstep and bass music."
  },
  "matt-sassari": {
    "name": "Matt Sassari",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://www.purplewall.com/roster/matt-sassari",
    "basis": "Booking roster biography describes techno and tech house."
  },
  "durante": {
    "name": "Durante",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://anjunadeep.com/artists/304288-durante",
    "basis": "Record label describes house and techno."
  },
  "romain-garcia": {
    "name": "Romain Garcia",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://anjunadeep.com/gb/artists/196565-romain-garcia",
    "basis": "Record label identifies melodic and progressive electronic music."
  },
  "artifakts": {
    "name": "Artifakts",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://www.philosrecords.com/artifakts",
    "basis": "Label identifies the Wisconsin artist's electronic genre fusion."
  },
  "parkbreezy": {
    "name": "parkbreezy",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://www.parkbreezy.com/about-3",
    "basis": "Artist biography describes live electronic and bass music."
  },
  "horse-feathers-pdx": {
    "name": "Horse Feathers",
    "styles": [
      "Americana"
    ],
    "url": "https://killrockstars.com/products/house-with-no-home-deluxe-reissue",
    "basis": "Label describes the band's release as minimalist Americana."
  },
  "cloud-nothings": {
    "name": "Cloud Nothings",
    "styles": [
      "Indie & alternative",
      "Rock"
    ],
    "url": "https://www.carparkrecords.com/press/cloud-nothings-2/",
    "basis": "Label identifies Dylan Baldi's Cleveland indie-rock project; Monqui's calendar confirms the February 24 Doug Fir bill with Spite House."
  },
  "fat-dog-uk": {
    "name": "Fat Dog",
    "styles": [
      "Punk",
      "Electronic & dance",
      "Pop",
      "Rock"
    ],
    "url": "https://wildcard.dominomusic.com/news/us/fat-dog-release-new-song-shit-love",
    "basis": "Label describes the London band's electro-punk, art-pop, rock and rave elements."
  },
  "kumo-99": {
    "name": "KUMO 99",
    "styles": [
      "Electronic & dance",
      "Noise & experimental"
    ],
    "url": "https://kumo99.bandcamp.com/album/kumo-99",
    "basis": "Artist's album tags include electronic, experimental, jungle and techno."
  },
  "gotts-street-park": {
    "name": "Gotts Street Park",
    "styles": [
      "R&B & soul",
      "Hip-hop & rap",
      "Jazz"
    ],
    "url": "https://www.blueflowersmusic.com/products/gotts-street-park-volume-two",
    "basis": "Label describes the band's combination of soul, hip-hop, R&B and jazz."
  },
  "flooding-kc": {
    "name": "Flooding",
    "styles": [
      "Noise & experimental",
      "Rock",
      "Post-punk",
      "Hardcore"
    ],
    "url": "https://www.bighassle.com/flooding",
    "basis": "Artist's publicity agency describes noise rock, post-punk and post-hardcore."
  },
  "her-new-knife": {
    "name": "Her New Knife",
    "styles": [
      "Indie & alternative",
      "Noise & experimental",
      "Rock"
    ],
    "url": "https://hernewknife.bandcamp.com/track/lyre-3",
    "basis": "Artist's release tags include alternative, noise rock and shoegaze; the same joint tour bill is confirmed by the April 1 Substation promoter listing."
  },
  "jerrys-middle-finger": {
    "name": "Jerry’s Middle Finger",
    "styles": [
      "Blues",
      "Reggae & ska",
      "R&B & soul",
      "Rock"
    ],
    "url": "https://jerrysmiddlefinger.com/about",
    "basis": "Band's official biography describes its performances of the Jerry Garcia Band repertoire, including blues, reggae, Motown and psychedelic rock."
  },
  "deerhoof": {
    "name": "Deerhoof",
    "styles": [
      "Rock",
      "Noise & experimental"
    ],
    "url": "https://deerhoof.bandcamp.com/album/milk-man",
    "basis": "Artist's release tags identify experimental rock."
  },
  "stephen-malkmus": {
    "name": "Stephen Malkmus",
    "styles": [
      "Rock"
    ],
    "url": "https://stephenmalkmus.bandcamp.com/album/traditional-techniques",
    "basis": "Artist's solo release notes describe his rock and roll sound."
  },
  "brant-bjork": {
    "name": "Brant Bjork",
    "styles": [
      "Rock"
    ],
    "url": "https://www.soundofliberation.com/artists/brant-bjork",
    "basis": "Artist's booking agency describes his stoner rock and desert rock career."
  },
  "ural-thomas-the-pain": {
    "name": "Ural Thomas & The Pain",
    "styles": [
      "R&B & soul"
    ],
    "url": "https://www.marmosetmusic.com/artists/ural-thomas-and-the-pain",
    "basis": "Artist licensing agency identifies the group's soul music."
  },
  "quasi-pdx": {
    "name": "Quasi",
    "styles": [
      "Indie & alternative",
      "Rock"
    ],
    "url": "https://www.subpop.com/news/2022/03/21/sub_pop_signs_quasi_for_the_world_and_beyond",
    "basis": "Record label identifies the Portland duo as indie rock and roll."
  },
  "earth-tongue": {
    "name": "Earth Tongue",
    "styles": [
      "Rock"
    ],
    "url": "https://earthtongue.bandcamp.com/music",
    "basis": "Artist profile identifies the New Zealand duo's heavy psychedelic rock."
  },
  "blitzen-trapper": {
    "name": "Blitzen Trapper",
    "styles": [
      "Folk & bluegrass",
      "Indie & alternative"
    ],
    "url": "https://dougfirlounge.com/event/blitzen-trapper/doug-fir/portland-oregon/",
    "basis": "Original Doug Fir June 4 bill biography identifies the Portland group with indie folk; the June 5 date is separately listed by the venue."
  },
  "year-of-the-cobra": {
    "name": "Year of the Cobra",
    "styles": [
      "Metal"
    ],
    "url": "https://yearofthecobra.bandcamp.com/album/year-of-the-cobra",
    "basis": "Artist release describes doom metal and psychedelic sludge."
  },
  "wizzerd": {
    "name": "Wizzerd",
    "styles": [
      "Metal"
    ],
    "url": "https://wizzerd.bandcamp.com/album/wizzerd",
    "basis": "Artist release tags include doom metal and stoner metal."
  },
  "lagoon-pdx": {
    "name": "LáGoon",
    "styles": [
      "Metal"
    ],
    "url": "https://lagoonpdx.bandcamp.com/album/forget-what-you-heard",
    "basis": "Portland band's release tags include doom metal and heavy metal."
  },
  "early-moods": {
    "name": "Early Moods",
    "styles": [
      "Metal"
    ],
    "url": "https://www.ridingeasyrecs.com/early-moods/",
    "basis": "Label describes traditional heavy metal and underground doom."
  },
  "conjurer-uk": {
    "name": "Conjurer",
    "styles": [
      "Metal"
    ],
    "url": "https://www.nuclearblast.com/pages/conjurer",
    "basis": "Label identifies the British band as metal."
  },
  "armed-for-apocalypse": {
    "name": "Armed for Apocalypse",
    "styles": [
      "Metal",
      "Hardcore"
    ],
    "url": "https://www.armedforapocalypse.com/",
    "basis": "Artist site identifies sludge, metal and hardcore."
  },
  "nervosa": {
    "name": "Nervosa",
    "styles": [
      "Metal"
    ],
    "url": "https://label.napalmrecords.com/nervosa",
    "basis": "Label identifies the Brazilian band as thrash metal."
  },
  "castrator": {
    "name": "Castrator",
    "styles": [
      "Metal"
    ],
    "url": "https://darkdescentrecords.bandcamp.com/album/defiled-in-oblivion",
    "basis": "Label's release identifies the band's old-school death metal."
  },
  "spirit-possession": {
    "name": "Spirit Possession",
    "styles": [
      "Metal"
    ],
    "url": "https://profoundlorerecords.com/spirit-possession/",
    "basis": "The band's label describes its black and underground heavy metal."
  },
  "puerta-negra": {
    "name": "Puerta Negra",
    "styles": [
      "Goth & darkwave",
      "Industrial & EBM"
    ],
    "url": "https://synthicide.bandcamp.com/album/playa-sola",
    "basis": "The label describes the Portland duo's EBM and tags the release darkwave and industrial."
  },
  "high-on-fire": {
    "name": "High on Fire",
    "styles": [
      "Metal"
    ],
    "url": "https://highonfireofficial.com/",
    "basis": "The official band biography identifies its metal career."
  },
  "tesseract": {
    "name": "TesseracT",
    "styles": [
      "Metal"
    ],
    "url": "https://kscopemusic.com/artists/tesseract/",
    "basis": "The band's label describes its modern metal music."
  },
  "wolves-in-the-throne-room": {
    "name": "Wolves in the Throne Room",
    "styles": [
      "Metal"
    ],
    "url": "https://www.relapse.com/pages/wolves-in-the-throne-room-crypt-of-ancestral-knowledge",
    "basis": "The label describes its cinematic black metal."
  },
  "beyond-creation": {
    "name": "Beyond Creation",
    "styles": [
      "Metal"
    ],
    "url": "https://season-of-mist.com/bands/beyond-creation/",
    "basis": "The label identifies its progressive technical death metal."
  },
  "decrepit-birth": {
    "name": "Decrepit Birth",
    "styles": [
      "Metal"
    ],
    "url": "https://agoniarecords.com/en_us/decrepit_birth",
    "basis": "The band's label describes brutal technical death metal."
  },
  "acephalix": {
    "name": "Acephalix",
    "styles": [
      "Metal",
      "Hardcore"
    ],
    "url": "https://20buckspin.bandcamp.com/album/theothanatology",
    "basis": "The label describes death metal and hardcore in the band's release."
  },
  "eluveitie": {
    "name": "Eluveitie",
    "styles": [
      "Metal"
    ],
    "url": "https://www.eluveitie.ch/",
    "basis": "The band's official site identifies its folk metal."
  },
  "nile": {
    "name": "Nile",
    "styles": [
      "Metal"
    ],
    "url": "https://nile-official.com/",
    "basis": "The official band site identifies technical death metal."
  },
  "coroner": {
    "name": "Coroner",
    "styles": [
      "Metal"
    ],
    "url": "https://coronerofficial.com/band/",
    "basis": "The band's official biography describes its thrash and industrial metal influences."
  },
  "black-flag": {
    "name": "Black Flag",
    "styles": [
      "Hardcore"
    ],
    "url": "https://www.blackflagband.com/",
    "basis": "The official band biography describes its American hardcore origins."
  },
  "saidan": {
    "name": "Saidan",
    "styles": [
      "Metal"
    ],
    "url": "https://saidan.bandcamp.com/",
    "basis": "The artist identifies its music as black metal."
  },
  "trha": {
    "name": "Trhä",
    "styles": [
      "Metal"
    ],
    "url": "https://flowingdownward.bandcamp.com/album/novej-qalhnj-nno",
    "basis": "The label tags Trhä's release as atmospheric and raw black metal."
  },
  "beast-in-black": {
    "name": "Beast in Black",
    "styles": [
      "Metal"
    ],
    "url": "https://www.nuclearblast.com/pages/beast-in-black",
    "basis": "The band's label identifies its metal music."
  },
  "haken": {
    "name": "Haken",
    "styles": [
      "Metal"
    ],
    "url": "https://napalmrecords.com/english/haken-in-a-fever-dream-digipak-cd.html",
    "basis": "The label identifies the tour's namesake release as progressive metal."
  },
  "tyr": {
    "name": "Týr",
    "styles": [
      "Metal"
    ],
    "url": "https://napalmrecords.com/english/tyr-ragnarok-green-lp.html",
    "basis": "The label describes progressive and folk metal."
  },
  "old-cross": {
    "name": "Old Cross",
    "styles": [
      "Punk",
      "Emo"
    ],
    "url": "https://oldcross.bandcamp.com/community",
    "basis": "The Portland band describes its melodic punk and emo tendencies."
  },
  "systemic-collapse": {
    "name": "Systemic Collapse",
    "styles": [
      "Punk",
      "Hardcore",
      "Reggae & ska"
    ],
    "url": "https://systemiccollapse.bandcamp.com/album/cut-it-out",
    "basis": "The Portland band's release tags include hardcore punk, punk and ska."
  },
  "boundaries": {
    "name": "Boundaries",
    "styles": [
      "Metal"
    ],
    "url": "https://chugcore.bandcamp.com/album/defector-ep",
    "basis": "The Connecticut band's label tags its release metalcore, deathcore and metal."
  },
  "bridge-city-sinners": {
    "name": "Bridge City Sinners",
    "styles": [
      "Punk",
      "Folk & bluegrass",
      "Jazz"
    ],
    "url": "https://www.earshotmedia.com/bridge-city-sinners/",
    "basis": "The artist's publicity agency describes its blend of punk, Appalachian folk, bluegrass and early jazz."
  },
  "ignite-oc": {
    "name": "Ignite",
    "styles": [
      "Hardcore",
      "Punk"
    ],
    "url": "https://ignitebandofficial.com/",
    "basis": "Official band site identifies Orange County hardcore punk and lists the December 10 Portland tour date.",
    "identityUrls": [
      "https://www.ignitebandofficial.com/"
    ]
  },
  "berzerk-pdx": {
    "name": "Berzerk",
    "styles": [
      "Punk",
      "Hardcore"
    ],
    "url": "https://berzerk1.bandcamp.com/",
    "basis": "Artist profile identifies the Portland punk and hardcore band; original Twilight bill lists Berzerk."
  },
  "witness-the-end-pdx": {
    "name": "Witness The End",
    "styles": [
      "Punk",
      "Hardcore"
    ],
    "url": "https://witnesstheendhc.bandcamp.com/album/human-error-ep-preview",
    "basis": "Artist's EP describes Portland hardcore and carries punk and hardcore punk tags.",
    "identityUrls": [
      "https://witnesstheendhc.bandcamp.com/"
    ]
  },
  "the-kops-or": {
    "name": "The Kops",
    "styles": [
      "Punk"
    ],
    "url": "https://thekops.bandcamp.com/",
    "basis": "Oregon artist describes its music as punk satire; Trans Panic's own event announcement confirms the shared Punkmas bill.",
    "identityUrls": [
      "https://www.thekops.band/"
    ]
  },
  "trans-panic-pdx": {
    "name": "Trans Panic",
    "styles": [
      "Punk"
    ],
    "url": "https://transpanic.com/",
    "basis": "Band's site identifies Portland queer punk and confirms its December 12 Punkmas appearance.",
    "identityUrls": [
      "https://transpanicpunk.bandcamp.com/"
    ]
  },
  "mount-saturn-pnw": {
    "name": "Mount Saturn",
    "styles": [
      "Metal"
    ],
    "url": "https://mountsaturn.bandcamp.com/album/o-great-moon",
    "basis": "Artist's release lists doom and heavy metal and identifies the Bellingham band.",
    "identityUrls": [
      "https://mountsaturn.bandcamp.com/"
    ]
  },
  "clyde-milltailers": {
    "name": "Clyde McGee & The Milltailers",
    "styles": [
      "Americana",
      "Folk & bluegrass"
    ],
    "url": "https://flailrecords.com/pages/clyde-the-milltailers",
    "basis": "Record label describes Americana, folk and Appalachian old-time music."
  },
  "drowsy-pdx": {
    "name": "Drowsy",
    "styles": [
      "Indie & alternative",
      "R&B & soul"
    ],
    "url": "https://www.bandsintown.com/e/109167827-deaf-dreamer-at-twilight-cafe-and-bar?came_from=274",
    "basis": "Artist-specific concert announcement for the same December 13 Twilight release show describes Drowsy as Portland indie rock and alternative R&B."
  },
  "slender-gems-pdx": {
    "name": "Slender Gems",
    "styles": [
      "Rock"
    ],
    "url": "https://slendergems.bandcamp.com/album/weaving-the-wind",
    "basis": "Portland band's release is tagged rock.",
    "identityUrls": [
      "https://slendergems.bandcamp.com/"
    ]
  },
  "eyes-set-to-kill": {
    "name": "Eyes Set To Kill",
    "styles": [
      "Metal"
    ],
    "url": "https://theduckclub.com/show/eyes-set-to-kill/",
    "basis": "Tour promoter describes the Tempe band as alternative metal; Hawthorne confirms the December 12 bill."
  },
  "sicksense": {
    "name": "Sicksense",
    "styles": [
      "Metal"
    ],
    "url": "https://sicksense.com/",
    "basis": "Official band site describes metalcore, nu metal and djent."
  },
  "twist-it-philadelphia": {
    "name": "Twist It",
    "styles": [
      "Rock"
    ],
    "url": "https://twistitband.com/home",
    "basis": "Official artist site describes Philadelphia hard rock and lists the exact Hawthorne Theatre tour date."
  },
  "as-the-life-leaves-your-eyes": {
    "name": "asthelifeleavesyoureyes",
    "styles": [
      "Metal",
      "Hardcore"
    ],
    "url": "https://asthelifeleavesyoureyes.bandcamp.com/album/you-left-a-sinner-covered-in-the-blood",
    "basis": "Portland band's own release is tagged metalcore, metal and northwest hardcore.",
    "identityUrls": [
      "https://asthelifeleavesyoureyes.bandcamp.com/"
    ]
  },
  "nightfell-pdx": {
    "name": "Nightfell",
    "styles": [
      "Metal"
    ],
    "url": "https://southernlord.com/nightfell-portland-outfit-to-co-release-debut-album-via-southern-lord-parasitic/",
    "basis": "Label identifies the Portland metal duo and describes its debut as extreme metal.",
    "identityUrls": [
      "https://nightfell.bandcamp.com/music",
      "https://nightfell.bandcamp.com/"
    ]
  },
  "hog-pdx": {
    "name": "HÖG",
    "styles": [
      "Metal",
      "Rock",
      "Punk"
    ],
    "url": "https://hogpdx.bandcamp.com/album/blackhole",
    "basis": "Portland artist's album identifies its local origin and tags heavy metal, hard rock and punk rock.",
    "identityUrls": [
      "https://hogpdx.bandcamp.com/"
    ]
  },
  "stainless-pdx": {
    "name": "Stainless",
    "styles": [
      "Metal",
      "Rock"
    ],
    "url": "https://stainlesspdx.bandcamp.com/album/lady-of-lust-steel",
    "basis": "Portland band's own album description specifies heavy metal and hard rock.",
    "identityUrls": [
      "https://stainlesspdx.bandcamp.com/"
    ]
  },
  "barbelith-baltimore": {
    "name": "Barbelith",
    "styles": [
      "Metal"
    ],
    "url": "https://barbelith.bandcamp.com/album/barbelith-trh",
    "basis": "Artist's split release with billed headliner Trhä identifies the Baltimore atmospheric black metal band.",
    "identityUrls": [
      "https://barbelith.bandcamp.com/"
    ]
  },
  "vulvodynia": {
    "name": "Vulvodynia",
    "styles": [
      "Metal"
    ],
    "url": "https://uniqueleaderrecords.bandcamp.com/track/eulogy-of-ashes",
    "basis": "Record label describes the band's melodic death metal direction."
  }
};
  const artistBills = {
  "auto-holocene-2026-12-10-fe011809e484": {
    "title": "daine – w/ Eilish Constance – All Ages",
    "venue": "Holocene",
    "date": "2026-12-10",
    "url": "https://www.holocene.org/event/daine-w-eilish-constance-all-ages/holocene/portland/",
    "artists": [
      "daine-melbourne"
    ],
    "remaining": [
      "Eilish Constance"
    ]
  },
  "auto-mission-theater-2026-12-10-965c9024450a": {
    "title": "That 1 Guy",
    "venue": "Mission Theater",
    "date": "2026-12-10",
    "url": "https://www.mcmenamins.com/events/279608-that-1-guy",
    "artists": [
      "that-1-guy"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-star-theater-2026-12-10-932fa9eab451": {
    "title": "MISSIO: Love & Heartbreak Tour w/ Ryan Oakes, Wrung",
    "venue": "Star Theater",
    "date": "2026-12-10",
    "url": "https://www.startheaterportland.com/tm-event/missio-love-heartbreak-tour-w-fifteenoeight-kent-osborne/",
    "artists": [
      "missio-austin",
      "ryan-oakes"
    ],
    "remaining": [
      "Wrung (identity not independently confirmed)"
    ]
  },
  "auto-mississippi-polaris-2026-12-11-0eaab71d30e9": {
    "title": "SOLD OUT: Willi Carlisle - The Universal Bubba Tour",
    "venue": "Mississippi Studios",
    "date": "2026-12-11",
    "url": "https://www.etix.com/ticket/p/93180478/sold-outwilli-carlisle-the-universal-bubba-tour-portland-mississippi-studios",
    "artists": [
      "willi-carlisle"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-03-21-bdee9c3a3528": {
    "title": "Forrest Nolan – Indie Movie Soundtrack Live",
    "venue": "Doug Fir Lounge",
    "date": "2027-03-21",
    "url": "https://dougfirlounge.com/event/forrest-nolan-indie-movie-soundtrack-live/doug-fir/portland-oregon/",
    "artists": [
      "forrest-nolan"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-04-27-e2bb175f0132": {
    "title": "The Palms",
    "venue": "Doug Fir Lounge",
    "date": "2027-04-27",
    "url": "https://dougfirlounge.com/event/the-palms/doug-fir/portland-oregon/",
    "artists": [
      "the-palms-la"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-03-26-f47bcb2deb72": {
    "title": "Garcia Birthday Band",
    "venue": "Doug Fir Lounge",
    "date": "2027-03-26",
    "url": "https://dougfirlounge.com/event/garcia-birthday-band/doug-fir/portland-oregon/",
    "artists": [
      "garcia-birthday-band-pdx"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-03-27-e1c97825b03f": {
    "title": "Garcia Birthday Band",
    "venue": "Doug Fir Lounge",
    "date": "2027-03-27",
    "url": "https://dougfirlounge.com/event/garcia-birthday-band-2/doug-fir/portland-oregon/",
    "artists": [
      "garcia-birthday-band-pdx"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-45-east-2027-02-13-f61584b6e73d": {
    "title": "OMAR+",
    "venue": "45 East",
    "date": "2027-02-13",
    "url": "https://tixr.com/groups/45east/omar0213",
    "artists": [
      "omar-plus-uk"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-45-east-2027-02-20-837c3bc7f23e": {
    "title": "HILLS",
    "venue": "45 East",
    "date": "2027-02-20",
    "url": "https://tixr.com/groups/45east/hills0220",
    "artists": [
      "hills-house-duo"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-45-east-2027-04-24-b0f8cc7395d9": {
    "title": "SIDEQUEST",
    "venue": "45 East",
    "date": "2027-04-24",
    "url": "https://tixr.com/groups/45east/sidequest0424",
    "artists": [
      "sidequest-house"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-03-29-d13bf26e3656": {
    "title": "Delivery",
    "venue": "Doug Fir Lounge",
    "date": "2027-03-29",
    "url": "https://dougfirlounge.com/event/delivery/doug-fir/portland-oregon/",
    "artists": [
      "delivery-melbourne"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-03-25-15dc41734b3b": {
    "title": "Victor Jones – Broken Brain Tour",
    "venue": "Doug Fir Lounge",
    "date": "2027-03-25",
    "url": "https://dougfirlounge.com/event/victor-jones-broken-brain-tour/doug-fir/portland-oregon/",
    "artists": [
      "victor-jones-brooklyn"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-05-28-dad4c8f07686": {
    "title": "The Apricots",
    "venue": "Doug Fir Lounge",
    "date": "2027-05-28",
    "url": "https://dougfirlounge.com/event/the-apricots/doug-fir/portland-oregon/",
    "artists": [
      "the-apricots-pdx"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-45-east-2027-04-17-891fa70afae4": {
    "title": "ANAMĒ",
    "venue": "45 East",
    "date": "2027-04-17",
    "url": "https://tixr.com/groups/45east/aname0116",
    "artists": [
      "aname-nordic"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-45-east-2026-12-11-a212e6ef4892": {
    "title": "SETH DAVID + SCHMUX",
    "venue": "45 East",
    "date": "2026-12-11",
    "url": "https://tixr.com/groups/45east/sethdavid1211",
    "artists": [
      "seth-david"
    ],
    "remaining": [
      "Schmux"
    ]
  },
  "auto-45-east-2026-12-12-9974fc64b0a4": {
    "title": "BRYCE ALAKAI",
    "venue": "45 East",
    "date": "2026-12-12",
    "url": "https://tixr.com/groups/45east/brycealakai1212",
    "artists": [
      "bryce-alakai"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-45-east-2026-12-18-97541c796451": {
    "title": "GRAVEDGR",
    "venue": "45 East",
    "date": "2026-12-18",
    "url": "https://tixr.com/groups/45east/gravedgr1218",
    "artists": [
      "gravedgr"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-45-east-2026-12-19-1052d89058b8": {
    "title": "GETTER",
    "venue": "45 East",
    "date": "2026-12-19",
    "url": "https://tixr.com/groups/45east/getter1219",
    "artists": [
      "getter"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-45-east-2027-01-15-011a1415fd0f": {
    "title": "DRINKURWATER",
    "venue": "45 East",
    "date": "2027-01-15",
    "url": "https://tixr.com/groups/45east/drinkurwater0115",
    "artists": [
      "drinkurwater"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-45-east-2027-01-16-9a23a44015b9": {
    "title": "MATT SASSARI",
    "venue": "45 East",
    "date": "2027-01-16",
    "url": "https://tixr.com/groups/45east/mattsassari0116",
    "artists": [
      "matt-sassari"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-45-east-2027-01-22-9a1844e9e43d": {
    "title": "DURANTE",
    "venue": "45 East",
    "date": "2027-01-22",
    "url": "https://tixr.com/groups/45east/durante0122",
    "artists": [
      "durante"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-45-east-2027-01-29-37346f15fd41": {
    "title": "ROMAIN GARCIA",
    "venue": "45 East",
    "date": "2027-01-29",
    "url": "https://tixr.com/groups/45east/romaingarcia0129",
    "artists": [
      "romain-garcia"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-45-east-2027-01-23-73de29c28655": {
    "title": "ARTIFAKTS X PARKBREEZY",
    "venue": "45 East",
    "date": "2027-01-23",
    "url": "https://tixr.com/groups/45east/artifakts0123",
    "artists": [
      "artifakts",
      "parkbreezy"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-02-18-9ec2a6f3cf11": {
    "title": "Horse Feathers",
    "venue": "Doug Fir Lounge",
    "date": "2027-02-18",
    "url": "https://dougfirlounge.com/event/horse-feathers/doug-fir/portland-oregon/",
    "artists": [
      "horse-feathers-pdx"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-02-19-efba97e10acf": {
    "title": "Horse Feathers",
    "venue": "Doug Fir Lounge",
    "date": "2027-02-19",
    "url": "https://dougfirlounge.com/event/horse-feathers-2/doug-fir/portland-oregon/",
    "artists": [
      "horse-feathers-pdx"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-02-24-ca3d4befe4b3": {
    "title": "Cloud Nothings",
    "venue": "Doug Fir Lounge",
    "date": "2027-02-24",
    "url": "https://dougfirlounge.com/event/cloud-nothings/doug-fir/portland-oregon/",
    "artists": [
      "cloud-nothings"
    ],
    "remaining": [
      "Spite House"
    ]
  },
  "auto-doug-fir-2027-04-02-ee7cce2eb32c": {
    "title": "Fat Dog",
    "venue": "Doug Fir Lounge",
    "date": "2027-04-02",
    "url": "https://dougfirlounge.com/event/fat-dog/doug-fir/portland-oregon/",
    "artists": [
      "fat-dog-uk"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-04-16-8dbe7661466e": {
    "title": "KUMO 99 – UP FOR AIR TOUR",
    "venue": "Doug Fir Lounge",
    "date": "2027-04-16",
    "url": "https://dougfirlounge.com/event/kumo-99-up-for-air-tour/doug-fir/portland-oregon/",
    "artists": [
      "kumo-99"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-04-05-e3483c8a0ce2": {
    "title": "Gotts Street Park Presents: Somewhere Here Tour 2027 USA",
    "venue": "Doug Fir Lounge",
    "date": "2027-04-05",
    "url": "https://dougfirlounge.com/event/gotts-street-park-presents-somewhere-here-tour-2027-usa/doug-fir/portland-oregon/",
    "artists": [
      "gotts-street-park"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-03-31-1a3e19c588c8": {
    "title": "Flooding + Her New Knife",
    "venue": "Doug Fir Lounge",
    "date": "2027-03-31",
    "url": "https://dougfirlounge.com/event/flooding-her-new-knife/doug-fir/portland-oregon/",
    "artists": [
      "flooding-kc",
      "her-new-knife"
    ],
    "remaining": []
  },
  "auto-doug-fir-2027-05-21-ed99a15f2bbb": {
    "title": "Jerry’s Middle Finger",
    "venue": "Doug Fir Lounge",
    "date": "2027-05-21",
    "url": "https://dougfirlounge.com/event/jerrys-middle-finger/doug-fir/portland-oregon/",
    "artists": [
      "jerrys-middle-finger"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-05-22-6a4ff024a078": {
    "title": "Jerry’s Middle Finger",
    "venue": "Doug Fir Lounge",
    "date": "2027-05-22",
    "url": "https://dougfirlounge.com/event/jerrys-middle-finger-2/doug-fir/portland-oregon/",
    "artists": [
      "jerrys-middle-finger"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-02-20-5d5c526f99db": {
    "title": "Deerhoof (Masks Requested by Artist)",
    "venue": "Doug Fir Lounge",
    "date": "2027-02-20",
    "url": "https://dougfirlounge.com/event/deerhoof-masks-requested-by-artist/doug-fir/portland-oregon/",
    "artists": [
      "deerhoof"
    ],
    "remaining": [
      "Earthball"
    ]
  },
  "auto-doug-fir-2027-02-21-45f0264df9a6": {
    "title": "Deerhoof (Masks Requested by Artist)",
    "venue": "Doug Fir Lounge",
    "date": "2027-02-21",
    "url": "https://dougfirlounge.com/event/deerhoof-masks-requested-by-artist-2/doug-fir/portland-oregon/",
    "artists": [
      "deerhoof"
    ],
    "remaining": [
      "Earthball"
    ]
  },
  "auto-doug-fir-2027-02-26-3fd799e45faa": {
    "title": "Stephen Malkmus",
    "venue": "Doug Fir Lounge",
    "date": "2027-02-26",
    "url": "https://dougfirlounge.com/event/stephen-malkmus-4/doug-fir/portland-oregon/",
    "artists": [
      "stephen-malkmus"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-02-27-5dc1a32e427f": {
    "title": "Stephen Malkmus",
    "venue": "Doug Fir Lounge",
    "date": "2027-02-27",
    "url": "https://dougfirlounge.com/event/stephen-malkmus/doug-fir/portland-oregon/",
    "artists": [
      "stephen-malkmus"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-02-28-cb310cc2a902": {
    "title": "Stephen Malkmus",
    "venue": "Doug Fir Lounge",
    "date": "2027-02-28",
    "url": "https://dougfirlounge.com/event/stephen-malkmus-2/doug-fir/portland-oregon/",
    "artists": [
      "stephen-malkmus"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-03-01-ebb5b769451c": {
    "title": "Stephen Malkmus",
    "venue": "Doug Fir Lounge",
    "date": "2027-03-01",
    "url": "https://dougfirlounge.com/event/stephen-malkmus-3/doug-fir/portland-oregon/",
    "artists": [
      "stephen-malkmus"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-03-11-d867a0261f26": {
    "title": "Brant Bjork",
    "venue": "Doug Fir Lounge",
    "date": "2027-03-11",
    "url": "https://dougfirlounge.com/event/brant-bjork/doug-fir/portland-oregon/",
    "artists": [
      "brant-bjork"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-03-12-157aabc1560b": {
    "title": "Ural Thomas & The Pain",
    "venue": "Doug Fir Lounge",
    "date": "2027-03-12",
    "url": "https://dougfirlounge.com/event/ural-thomas-the-pain/doug-fir/portland-oregon/",
    "artists": [
      "ural-thomas-the-pain"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-04-23-c1e535d9d6b4": {
    "title": "Quasi",
    "venue": "Doug Fir Lounge",
    "date": "2027-04-23",
    "url": "https://dougfirlounge.com/event/quasi/doug-fir/portland-oregon/",
    "artists": [
      "quasi-pdx"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-04-24-165496c63f0a": {
    "title": "Quasi",
    "venue": "Doug Fir Lounge",
    "date": "2027-04-24",
    "url": "https://dougfirlounge.com/event/quasi-2/doug-fir/portland-oregon/",
    "artists": [
      "quasi-pdx"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-05-04-39a0cd589c81": {
    "title": "Earth Tongue",
    "venue": "Doug Fir Lounge",
    "date": "2027-05-04",
    "url": "https://dougfirlounge.com/event/earth-tongue/doug-fir/portland-oregon/",
    "artists": [
      "earth-tongue"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-06-04-9198abf25ef7": {
    "title": "Blitzen Trapper",
    "venue": "Doug Fir Lounge",
    "date": "2027-06-04",
    "url": "https://dougfirlounge.com/event/blitzen-trapper/doug-fir/portland-oregon/",
    "artists": [
      "blitzen-trapper"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-doug-fir-2027-06-05-309d3b1ac98b": {
    "title": "Blitzen Trapper",
    "venue": "Doug Fir Lounge",
    "date": "2027-06-05",
    "url": "https://dougfirlounge.com/event/blitzen-trapper-2/doug-fir/portland-oregon/",
    "artists": [
      "blitzen-trapper"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "twilight-cafe-and-bar-ignite-with-year-of-the-cobra-and-guest-2026-12-10": {
    "title": "Ignite with Year of the Cobra and guest",
    "venue": "Twilight Cafe and Bar",
    "date": "2026-12-10",
    "url": "https://twilightcafeandbar.com/event/467469/Ignite-w-Year-of-the-Cobra-Guest",
    "artists": [
      "ignite-oc",
      "year-of-the-cobra",
      "berzerk-pdx",
      "witness-the-end-pdx"
    ],
    "remaining": [],
    "currentListingUrl": "https://www.twilightcafeandbar.com/event/467469/ignite-w-year-of-the-cobra-berzerk-witness-the-end"
  },
  "auto-twilight-2026-12-17-0e8fa286da6f": {
    "title": "Wizzerd w/ LáGoon, Mount Saturn",
    "venue": "Twilight Cafe and Bar",
    "date": "2026-12-17",
    "url": "https://www.twilightcafeandbar.com/event/469685/wizzerd-w-lagoon-mount-saturn",
    "artists": [
      "wizzerd",
      "lagoon-pdx",
      "mount-saturn-pnw"
    ],
    "remaining": []
  },
  "auto-soundcontrol-pdx-2026-12-20-7e9fe44c6451": {
    "title": "Early Moods, H.O.G., Stainless",
    "venue": "High Water Mark Lounge",
    "date": "2026-12-20",
    "url": "https://www.treetix.com/event/204929/soundcontrol",
    "artists": [
      "early-moods",
      "hog-pdx",
      "stainless-pdx"
    ],
    "remaining": []
  },
  "auto-twilight-2027-01-03-fb229dc23d12": {
    "title": "Conjurer w/ Armed for Apocalypse & Guest",
    "venue": "Twilight Cafe and Bar",
    "date": "2027-01-03",
    "url": "https://www.twilightcafeandbar.com/event/468546/conjurer-w-armed-for-apocalypse-guest",
    "artists": [
      "conjurer-uk",
      "armed-for-apocalypse"
    ],
    "remaining": [
      "Guest (TBA)"
    ]
  },
  "auto-star-theater-2027-03-14-abc285d8be04": {
    "title": "NERVOSA with Castrator & Anger Within",
    "venue": "Star Theater",
    "date": "2027-03-14",
    "url": "https://www.startheaterportland.com/tm-event/nervosa-with-castrator-anger-within/",
    "artists": [
      "nervosa",
      "castrator"
    ],
    "remaining": [
      "Anger Within"
    ]
  },
  "auto-black-water-2026-12-18-b020152f227a": {
    "title": "NIGHTFELL / SPIRIT POSSESSION / PUERTA NEGRA",
    "venue": "Black Water",
    "date": "2026-12-18",
    "url": "https://bar.blackwaterpdx.com/",
    "artists": [
      "spirit-possession",
      "puerta-negra",
      "nightfell-pdx"
    ],
    "remaining": []
  },
  "auto-roseland-2026-12-30-e9b883896dc5": {
    "title": "High On Fire",
    "venue": "Roseland Theater",
    "date": "2026-12-30",
    "url": "https://roselandpdx.com/event/high-on-fire/roseland-theater/portland-oregon/",
    "artists": [
      "high-on-fire"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-roseland-2027-01-26-b6554e94fbdd": {
    "title": "TesseracT",
    "venue": "Roseland Theater",
    "date": "2027-01-26",
    "url": "https://roselandpdx.com/event/tesseract/roseland-theater/portland-oregon/",
    "artists": [
      "tesseract"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-wonder-ballroom-2027-02-09-cba3ae68a926": {
    "title": "Wolves In The Throne Room",
    "venue": "Wonder Ballroom",
    "date": "2027-02-09",
    "url": "https://wonderballroom.com/event/wolves-in-the-throne-room/wonder-ballroom/portland-oregon/",
    "artists": [
      "wolves-in-the-throne-room"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-dantes-2027-02-17-f1f798518f39": {
    "title": "BEYOND CREATION “The Aura” 15th Anniversary Tour with Decrepit Birth & Vulvodynia",
    "venue": "Dante's",
    "date": "2027-02-17",
    "url": "https://www.danteslive.com/tm-event/beyond-creation-the-aura-15th-anniversary-tour-with-decrepit-birth-vulvodynia/",
    "artists": [
      "beyond-creation",
      "decrepit-birth",
      "vulvodynia"
    ],
    "remaining": []
  },
  "auto-soundcontrol-pdx-2027-02-26-e47984094271": {
    "title": "Acephalix, Sulfuric Cautery, Blood Monolith",
    "venue": "High Water Mark Lounge",
    "date": "2027-02-26",
    "url": "https://www.treetix.com/event/204959/soundcontrol",
    "artists": [
      "acephalix"
    ],
    "remaining": [
      "Sulfuric Cautery",
      "Blood Monolith"
    ]
  },
  "auto-hawthorne-theatre-2027-02-28-c5c8e46957cd": {
    "title": "Eluveitie",
    "venue": "Hawthorne Theatre",
    "date": "2027-02-28",
    "url": "https://hawthornetheatre.com/event/eluveitie-2/hawthorne-theatre/portland-oregon/",
    "artists": [
      "eluveitie"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-hawthorne-theatre-2027-03-15-b9adce3bdb00": {
    "title": "Nile + Coroner",
    "venue": "Hawthorne Theatre",
    "date": "2027-03-15",
    "url": "https://hawthornetheatre.com/event/nile-coroner/hawthorne-theatre/portland-oregon/",
    "artists": [
      "nile",
      "coroner"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-hawthorne-theatre-2027-01-20-5a511860449a": {
    "title": "Black Flag",
    "venue": "Hawthorne Theatre",
    "date": "2027-01-20",
    "url": "https://hawthornetheatre.com/event/black-flag-3/hawthorne-theatre/portland-oregon/",
    "artists": [
      "black-flag"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-dantes-2027-01-29-a2aba6636b68": {
    "title": "TRH&Auml; with Saidan & Barbelith",
    "venue": "Dante's",
    "date": "2027-01-29",
    "url": "https://www.danteslive.com/tm-event/trha-with-saidan-barbelith/",
    "artists": [
      "trha",
      "saidan",
      "barbelith-baltimore"
    ],
    "remaining": []
  },
  "auto-roseland-2027-02-25-612c04461719": {
    "title": "Beast In Black: North American Tour 2027",
    "venue": "Roseland Theater",
    "date": "2027-02-25",
    "url": "https://roselandpdx.com/event/beast-in-black-north-american-tour-2027/roseland-theater/portland-oregon/",
    "artists": [
      "beast-in-black"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-hawthorne-theatre-2027-03-12-60aa893a7e8a": {
    "title": "Haken – In A Fever Dream Tour",
    "venue": "Hawthorne Theatre",
    "date": "2027-03-12",
    "url": "https://hawthornetheatre.com/event/haken-in-a-fever-dream-tour/hawthorne-theatre/portland-oregon/",
    "artists": [
      "haken"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-hawthorne-theatre-2027-03-25-061990fa9aa6": {
    "title": "Tyr & Dynazty",
    "venue": "Hawthorne Theatre",
    "date": "2027-03-25",
    "url": "https://hawthornetheatre.com/event/tyr-dynazty/hawthorne-theatre/portland-oregon/",
    "artists": [
      "tyr"
    ],
    "remaining": [
      "Dynazty"
    ]
  },
  "auto-dantes-2026-12-12-0c46b982bc42": {
    "title": "UGLY SWEATER SHOW! with Old Cross, Carden, Stab In The Dark, & STOP!",
    "venue": "Dante's",
    "date": "2026-12-12",
    "url": "https://www.danteslive.com/tm-event/ugly-sweater-show-with-old-cross-carden-stab-in-the-dark-stop/",
    "artists": [
      "old-cross"
    ],
    "remaining": [
      "Carden",
      "Stab In The Dark",
      "STOP!"
    ]
  },
  "auto-twilight-2026-12-12-c36ba72e546d": {
    "title": "PUNKMAS 4! A Benefit for New Avenues for Youth w/ Systemic Collapse, The Seditionist, The Kops, Trans Panic",
    "venue": "Twilight Cafe and Bar",
    "date": "2026-12-12",
    "url": "https://www.twilightcafeandbar.com/event/468999/punkmas-4-a-benefit-for-new-avenues-for-youth-w-systemic-collapse-the-seditionist-the-kops-trans-panic",
    "artists": [
      "systemic-collapse",
      "the-kops-or",
      "trans-panic-pdx"
    ],
    "remaining": [
      "The Seditionist"
    ]
  },
  "auto-hawthorne-theatre-2027-03-09-16c009e325cf": {
    "title": "Boundaries",
    "venue": "Hawthorne Theatre",
    "date": "2027-03-09",
    "url": "https://hawthornetheatre.com/event/boundaries-2/hawthorne-theatre/portland-oregon/",
    "artists": [
      "boundaries"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-roseland-2026-12-31-935c7a7a8b0f": {
    "title": "The Bridge City Sinners",
    "venue": "Roseland Theater",
    "date": "2026-12-31",
    "url": "https://roselandpdx.com/event/the-bridge-city-sinners/roseland-theater/portland-oregon/",
    "artists": [
      "bridge-city-sinners"
    ],
    "remaining": [
      "Full supporting lineup not verified"
    ]
  },
  "auto-twilight-2026-12-11-a8be39e679a1": {
    "title": "Clyde McGee & The Milltailers, Jesco Payne & the Pain Killers, Brooklyn Del & The Revelators",
    "venue": "Twilight Cafe and Bar",
    "date": "2026-12-11",
    "url": "https://www.twilightcafeandbar.com/event/468545/clyde-mcgee-the-milltailers-jesco-payne-the-pain-killers-brooklyn-del-the-revelators",
    "artists": [
      "clyde-milltailers"
    ],
    "remaining": [
      "Jesco Payne & the Pain Killers",
      "Brooklyn Del & The Revelators"
    ]
  },
  "auto-twilight-2026-12-13-29015bf556f4": {
    "title": "Drowsy (Record Release Show) w/ Rapid Eye, Deaf Dreamer",
    "venue": "Twilight Cafe and Bar",
    "date": "2026-12-13",
    "url": "https://www.twilightcafeandbar.com/event/468883/drowsy-record-release-show-w-rapid-eye-deaf-dreamer",
    "artists": [
      "drowsy-pdx"
    ],
    "remaining": [
      "Rapid Eye",
      "Deaf Dreamer"
    ]
  },
  "auto-twilight-2026-12-18-6a765a48fe4d": {
    "title": "Simple Shapes w/ Blister, Slender Gems, Mr. Boy",
    "venue": "Twilight Cafe and Bar",
    "date": "2026-12-18",
    "url": "https://www.twilightcafeandbar.com/event/469098/simple-shapes-w-blister-slender-gems-mr-boy",
    "artists": [
      "slender-gems-pdx"
    ],
    "remaining": [
      "Simple Shapes",
      "Blister",
      "Mr. Boy"
    ]
  },
  "auto-hawthorne-theatre-2026-12-12-defccee49b8b": {
    "title": "Eyes Set To Kill",
    "venue": "Hawthorne Theatre",
    "date": "2026-12-12",
    "url": "https://hawthornetheatre.com/event/eyes-set-to-kill/hawthorne-theatre/portland-oregon/",
    "artists": [
      "eyes-set-to-kill",
      "sicksense",
      "twist-it-philadelphia",
      "as-the-life-leaves-your-eyes"
    ],
    "remaining": []
  }
};
  // A source-listed name is not identity evidence on its own. Match an explicit
  // artist URL against a reviewed record, and reject ambiguous matches.
  function identityUrl(value) {
    try {
      const u = new URL(value);
      if (u.protocol !== "https:" || u.username || u.password || u.port || u.search || u.hash) return null;
      return u.origin + u.pathname.replace(/\/+$/, "");
    } catch (_) { return null; }
  }
  function identityName(value) {
    return typeof value === "string" ? value.normalize("NFC").trim().replace(/\s+/g," ").toLowerCase() : "";
  }
  // Share the exact same match logic between ingestion and diagnostics.
  function inspectArtistIdentity(performer) {
    const name = typeof performer?.name === "string" ? performer.name.trim() : "";
    const links = new Set((Array.isArray(performer?.urls) ? performer.urls : []).map(identityUrl).filter(Boolean));
    const registry = Object.values(artists);
    const nameMatches = registry.filter(a => identityName(a.name) === identityName(name));
    const linkMatches = registry.filter(a => [a.url, ...(a.identityUrls || [])].some(url => links.has(identityUrl(url))));
    const matches = name ? nameMatches.filter(a => linkMatches.includes(a)) : [];
    const reason = !name ? "missing-name" : matches.length === 1 ? "matched" :
      matches.length > 1 ? "ambiguous-identity" : !links.size ? "missing-identity-link" :
      nameMatches.length ? "name-known-link-mismatch" :
      linkMatches.length ? "link-known-name-mismatch" : "registry-gap";
    return {name, links:[...links], matches, reason, nameCandidates:nameMatches.length, linkCandidates:linkMatches.length};
  }
  function diagnoseSourceArtist(performer) {
    const {matches, ...diagnostic} = inspectArtistIdentity(performer);
    return diagnostic;
  }
  function sourceArtistReview(performers) {
    if (!Array.isArray(performers) || !performers.length) return null;
    const evidence = [], remaining = [];
    for (const performer of performers.slice(0,30)) {
      const {name,matches} = inspectArtistIdentity(performer);
      if (!name) continue;
      if (matches.length === 1) {
        if (!evidence.includes(matches[0])) evidence.push(matches[0]);
      } else if (!remaining.includes(name)) remaining.push(name);
    }
    if (!evidence.length && !remaining.length) return null;
    // JSON-LD may describe only the headliner. Never assert complete lineup coverage.
    return {evidence, remaining:[...remaining,"Full source lineup not independently verified"]};
  }
  function artistReview(e) {
    const binding = artistBills[e.id];
    if (!binding || binding.title !== e.title || binding.venue !== e.venue ||
        binding.url !== e.url || binding.date !== String(e.startsAt || "").slice(0,10))
      return e.category === "Music" ? sourceArtistReview(e.sourcePerformers) : null;
    const evidence = binding.artists.map(id => artists[id]);
    if (!evidence.length || evidence.some(a => !a)) return null;
    return {evidence, remaining: [...binding.remaining]};
  }

  // Explicit event formats in the published bill. A tour name alone is not a guided tour.
  const titleTypes = [
    ["Karaoke", /\bkaraoke\b/i],
    ["Open mics", /\bopen[ -]mic(?:rophone)?\b/i],
    ["Trivia & games", /\b(?:trivia night|bridgetown trivia|pinball night|bingo night|board game night)\b/i],
    ["Dance parties", /\b(?:dance party|dance flashback|dance night|square dancing)\b/i],
    ["DJ sets", /\b(?:DJ sets?|DJ night)\b|^freeform radio DJ night$/i],
    ["Classes & workshops", /\b(?:dance lessons?|two-step lessons?|workshop)\b/i],
    ["Talks & tours", /\bhistory & art tour\b/i],
    ["Tributes", /\b(?:a tribute to|tribute show)\b|\btribute\)/i],
    ["Comedy", /\b(?:stand-up comedy|comedy night|comedy open mic|comedy & monday night football)\b/i],
    ["Cabaret", /\bsinferno cabaret\b/i],
    ["Drag & burlesque", /\b(?:drag show|drag brunch|burlesque show|holiday burlesque)\b/i],
    ["Circus", /\bnight of circus\b/i],
    ["Benefits", /\b(?:a benefit for|benefit concert|food drive for)\b/i],
    ["Musicals", /\ban original musical\b/i],
    ["Drag & burlesque", /\b(?:burlesque (?:winter )?showcase|black lodge burlesque)\b/i],
    ["Film screenings", /\b(?:a screening and conversation|film screening|movie screening)\b/i],
    ["Comedy", /\bcomedy show\b/i],
    ["Cabaret", /\bholiday cabaret\b/i],
    ["Benefits", /\bbenefit show\b/i],
    ["Tributes", /\btribute(?:$|:| with )|\bburlesque tribute\b/i],
    ["Drag & burlesque", /\bburlesque tribute\b/i],
    ["DJ sets", /(?:^DJ |\+ DJ |: DJ | with DJ )/i],
    ["Acoustic sets", /\bsolo acoustic\b/i]
  ];
  const titleStyles = [
    ["Emo", /\bemo night\b/i],
    ["Pop", /\b(?:k-pop|hyperpop) night\b/i],
    ["Electronic & dance", /\b(?:hyperpop night|portland loves uk garage)\b/i],
    ["Global & traditional", /\bcelebration of Scottish music\b/i]
  ];
  const categoryTypes = {Music:"Music", Karaoke:"Karaoke", Markets:"Markets", Workshops:"Classes & workshops",
    Performance:"Performance", "Arts & DIY":"Arts & DIY"};
  function eligible(e) {
    if (/^(?:closed|closure|venue closed|no events?)\b/i.test(String(e.title || "").trim())) return false;
    return e.category !== "Markets" || !/farmers? markets?|produce market|farm stand/i.test([e.title,e.subtitle,...(e.tags || [])].join(" "));
  }
  function apply(e) {
    const baseTitle = e.title.replace(/ — \d{1,2}:\d{2} [AP]M show$/i,"");
    const bill = bills[e.id];
    const exactBill = bill?.title === e.title && (!bill.venue || bill.venue === e.venue) &&
      (!bill.date || bill.date === String(e.startsAt || "").slice(0,10)) && (!bill.eventUrl || bill.eventUrl === e.url);
    const review = exactBill ? bill : series.find(s => s.venue === e.venue && s.title === baseTitle);
    const artist = artistReview(e);
    const musicStyles = [...new Set([...(e.musicStyles || []), ...(review?.styles || []),
      ...(artist?.evidence.flatMap(a => a.styles) || [])])];
    for (const [style, pattern] of titleStyles) {
      if (pattern.test(e.title) && !musicStyles.includes(style)) musicStyles.push(style);
    }
    const types = new Set(review?.types || []);
    for (const [type, pattern] of titleTypes) if (pattern.test(e.title)) types.add(type);
    if (e.eventFormat === "live") types.add("Live music");
    if (e.eventFormat === "dj") types.add("DJ sets");
    if (categoryTypes[e.category]) types.add(categoryTypes[e.category]);
    if (musicStyles.length || types.has("Live music") || types.has("DJ sets") || types.has("Acoustic sets")) types.add("Music");
    const artistTagReview = artist?.evidence.length ? {styles: artist.evidence.flatMap(a => a.styles),
      url: artist.evidence[0].url, basis: artist.evidence.map(a => a.name + ": " + a.basis).join(" ")} : undefined;
    return {...e, musicStyles, eventTypes:[...types], tagReview:review || artistTagReview || undefined,
      ...(artist ? {artistGenreEvidence:artist.evidence, unreviewedArtists:artist.remaining} : {})};
  }
  const api = {apply, eligible, sourceArtistReview, diagnoseSourceArtist};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else window.SHOWS_TAGS = api;
})();
