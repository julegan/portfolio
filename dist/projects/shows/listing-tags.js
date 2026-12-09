/* Reviewed artist, venue and promoter evidence for browsing SHOWS. */
(() => {
  "use strict";
  const bills = {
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
  }
};
  const artistBills = {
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
      "early-moods"
    ],
    "remaining": [
      "H.O.G.",
      "Stainless"
    ]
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
      "puerta-negra"
    ],
    "remaining": [
      "Nightfell"
    ]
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
      "decrepit-birth"
    ],
    "remaining": [
      "Vulvodynia"
    ]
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
      "saidan"
    ],
    "remaining": [
      "Barbelith"
    ]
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
    const review = bill?.title === e.title ? bill : series.find(s => s.venue === e.venue && s.title === baseTitle);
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
