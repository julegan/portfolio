/* Reviewed artist, venue and promoter evidence for browsing SHOWS. */
(() => {
  "use strict";
  const bills = {
  "auto-dantes-2026-12-17-edd17e3bee60": {
    "title": "FLY OUT FOR YOUR FUNERAL with Sadboisam, Fa$t50, & Public Skills",
    "venue": "Dante's",
    "date": "2026-12-17",
    "eventUrl": "https://www.danteslive.com/tm-event/fly-out-for-your-funeral-with-sadboisam-fat50-public-skills/",
    "styles": [
      "Hardcore"
    ],
    "types": [
      "Live music"
    ],
    "url": "https://www.reddit.com/r/portlandmusic/comments/1ygh6fi/my_2_bands_are_headlining_these_2_shows_coming_up/",
    "basis": "A self-identified band member's dated Dec 9 announcement describes the headliner as mathcore/progressive post-hardcore, corroborating an earlier band self-description (https://www.reddit.com/r/portlandmusic/comments/1lav4b6) and Dante's exact Dec 17 lineup. Supporting act genres not independently confirmed."
  },
  "auto-starday-tavern-2026-12-16-23a32e383d96": {
    "title": "Gnosis",
    "venue": "Starday Tavern",
    "date": "2026-12-16",
    "eventUrl": "https://www.google.com/calendar/event?eid=ZzNoNmYwM2VjMjFkaWk3aTBqcHZta2RkMDRfMjAyNjEyMTdUMDUwMDAwWiBtNTl2amh2Y3YwaWZscHYyaWtub3FsbXVxb0Bn",
    "styles": [
      "Electronic & dance"
    ],
    "types": [
      "DJ sets"
    ],
    "url": "https://beatoutlaws.com/Events/Starday-Tavern-Gnosis-Drum-Bass-Black-Mas-Party-Feat-Funk-Soul-Bruthaz-and-Gnosis-Crew-2892",
    "basis": "Exact Dec 16 Starday 9 PM event announcement reproduces Gnosis drum-and-bass resident descriptions and links their own mixes; venue's calendar independently names the Gnosis Drum & Bass program. Full individual set roster not verified."
  },
  "auto-mississippi-polaris-2026-12-19-0900e6f23921": {
    "title": "A Holiday Spectacular with Mitch & His Merry Melody Makers",
    "venue": "Mississippi Studios",
    "date": "2026-12-19",
    "eventUrl": "https://www.etix.com/ticket/p/59949944/a-holiday-spectacular-with-mitch-his-merry-melody-makers-portland-mississippi-studios",
    "styles": [
      "Rock",
      "R&B & soul"
    ],
    "types": [
      "Live music"
    ],
    "url": "https://www.portlandcoverband.com/",
    "basis": "Artist's own event page confirms Dec 19 Mississippi Studios, 60s/70s rock and soul band performing holiday repertoire with Buddy Jolly."
  },
  "auto-revolution-hall-2026-12-19-b6f40920a103": {
    "title": "Snow Bar Chorale",
    "venue": "Revolution Hall",
    "date": "2026-12-19",
    "eventUrl": "https://www.etix.com/ticket/p/57263739/snow-bar-chorale-portland-revolution-hall",
    "styles": [],
    "types": [
      "Singalongs"
    ],
    "url": "https://www.lowbarchorale.com/",
    "basis": "Organizer confirms Dec 19 Revolution Hall Snow Bar Chorale; organizer's about page describes participatory singing with a live band. Exact holiday repertoire not independently verified."
  },
  "auto-alberta-rose-theatre-2026-12-20-880d7509c49f": {
    "title": "Stumptown Soul Holiday Spectacular — 3:00 PM show",
    "venue": "Alberta Rose Theatre",
    "date": "2026-12-20",
    "eventUrl": "https://www.etix.com/ticket/p/41664852/stumptown-soul-holiday-spectacular-portland-alberta-rose-theatre",
    "styles": [
      "R&B & soul"
    ],
    "types": [
      "Live music"
    ],
    "url": "https://albertarosetheatre.com/calendar/category/series/stumptown-soul-holiday-spectacular/alberta-rose-theatre/portland-oregon/",
    "basis": "Original venue confirms 3 PM matinee with soulful holiday repertoire and Portland musicians, including Ural Thomas."
  },
  "auto-alberta-rose-theatre-2026-12-20-524c313ad127": {
    "title": "Stumptown Soul Holiday Spectacular — 7:00 PM show",
    "venue": "Alberta Rose Theatre",
    "date": "2026-12-20",
    "eventUrl": "https://www.etix.com/ticket/p/44031612/stumptown-soul-holiday-spectacular-portland-alberta-rose-theatre",
    "styles": [
      "R&B & soul"
    ],
    "types": [
      "Live music"
    ],
    "url": "https://albertarosetheatre.com/calendar/category/series/stumptown-soul-holiday-spectacular/alberta-rose-theatre/portland-oregon/",
    "basis": "Original venue confirms separate 7 PM evening show with soulful holiday repertoire and Portland musicians, including Ural Thomas."
  },
  "auto-high-water-2026-12-12-bb096780ab95": {
    "title": "Left Of The Dial, Hot Honey",
    "venue": "High Water Mark Lounge",
    "date": "2026-12-12",
    "eventUrl": "https://www.treetix.com/event/204953/highwatermark",
    "styles": [
      "Americana",
      "Country"
    ],
    "types": [
      "Live music"
    ],
    "url": "https://www.gigsalad.com/left_of_the_dial_portland",
    "basis": "Original High Water Mark calendar confirms Left of the Dial and Hot Honey on Dec 12; band self-description lists an alt-country repertoire program; separately dated event announcement describes this specific alt-country hootenanny and Americana guest repertoire."
  },
  "auto-lolas-room-2026-12-12-657be1a8ab69": {
    "title": "2000's Dance Flashback",
    "venue": "Lola's Room",
    "date": "2026-12-12",
    "eventUrl": "https://www.mcmenamins.com/events/278649-2000s-dance-flashback",
    "styles": [
      "Pop",
      "Hip-hop & rap",
      "R&B & soul",
      "Indie & alternative"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.mcmenamins.com/events/278649-2000s-dance-flashback",
    "basis": "Venue's dated event page identifies a 2000s music-video dance program with OutKast, Beyoncé, The Killers and other named performers."
  },
  "auto-lolas-room-2027-01-09-87bf1a674da5": {
    "title": "2000's Dance Flashback",
    "venue": "Lola's Room",
    "date": "2027-01-09",
    "eventUrl": "https://www.mcmenamins.com/events/279240-2000s-dance-flashback",
    "styles": [
      "Pop",
      "Hip-hop & rap",
      "R&B & soul",
      "Indie & alternative"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.mcmenamins.com/events/279240-2000s-dance-flashback",
    "basis": "Venue's dated event page identifies a 2000s music-video dance program with OutKast, Beyoncé, The Killers and other named performers."
  },
  "auto-lolas-room-2027-01-23-c8aa1ea0bcc3": {
    "title": "2000's Dance Flashback",
    "venue": "Lola's Room",
    "date": "2027-01-23",
    "eventUrl": "https://www.mcmenamins.com/events/279239-2000s-dance-flashback",
    "styles": [
      "Pop",
      "Hip-hop & rap",
      "R&B & soul",
      "Indie & alternative"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.mcmenamins.com/events/279239-2000s-dance-flashback",
    "basis": "Venue's dated event page identifies a 2000s music-video dance program with OutKast, Beyoncé, The Killers and other named performers."
  },
  "auto-lolas-room-2027-03-13-9a40348af054": {
    "title": "2000's Dance Flashback",
    "venue": "Lola's Room",
    "date": "2027-03-13",
    "eventUrl": "https://www.mcmenamins.com/events/280766-2000s-dance-flashback",
    "styles": [
      "Pop",
      "Hip-hop & rap",
      "R&B & soul",
      "Indie & alternative"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.mcmenamins.com/events/280766-2000s-dance-flashback",
    "basis": "Venue's dated event page identifies a 2000s music-video dance program with OutKast, Beyoncé, The Killers and other named performers."
  },
  "auto-lolas-room-2027-03-27-4f8c8b3809b1": {
    "title": "2000's Dance Flashback",
    "venue": "Lola's Room",
    "date": "2027-03-27",
    "eventUrl": "https://www.mcmenamins.com/events/280765-2000s-dance-flashback",
    "styles": [
      "Pop",
      "Hip-hop & rap",
      "R&B & soul",
      "Indie & alternative"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.mcmenamins.com/events/280765-2000s-dance-flashback",
    "basis": "Venue's dated event page identifies a 2000s music-video dance program with OutKast, Beyoncé, The Killers and other named performers."
  },
  "auto-star-theater-2026-12-13-c0541fb43472": {
    "title": "CHURCH OF HIVE",
    "venue": "Star Theater",
    "date": "2026-12-13",
    "eventUrl": "https://www.startheaterportland.com/tm-event/church-of-hive-12/",
    "styles": [
      "Goth & darkwave",
      "Industrial & EBM"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.startheaterportland.com/tm-event/church-of-hive-12/",
    "basis": "Original dated venue page identifies gothic, industrial and darkwave dance repertoire; supersedes generic recurring-series evidence."
  },
  "auto-star-theater-2026-12-20-3dbbb7908a6e": {
    "title": "CHURCH OF HIVE",
    "venue": "Star Theater",
    "date": "2026-12-20",
    "eventUrl": "https://www.startheaterportland.com/tm-event/church-of-hive-13/",
    "styles": [
      "Goth & darkwave",
      "Industrial & EBM"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.startheaterportland.com/tm-event/church-of-hive-13/",
    "basis": "Original dated venue page identifies gothic, industrial and darkwave dance repertoire; supersedes generic recurring-series evidence."
  },
  "auto-star-theater-2026-12-27-1dde8794898c": {
    "title": "CHURCH OF HIVE",
    "venue": "Star Theater",
    "date": "2026-12-27",
    "eventUrl": "https://www.startheaterportland.com/tm-event/church-of-hive/",
    "styles": [
      "Goth & darkwave",
      "Industrial & EBM"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.startheaterportland.com/tm-event/church-of-hive/",
    "basis": "Original dated venue page identifies gothic, industrial and darkwave dance repertoire; supersedes generic recurring-series evidence."
  },
  "auto-star-theater-2027-01-03-bf02f63cae43": {
    "title": "CHURCH OF HIVE",
    "venue": "Star Theater",
    "date": "2027-01-03",
    "eventUrl": "https://www.startheaterportland.com/tm-event/church-of-hive-2/",
    "styles": [
      "Goth & darkwave",
      "Industrial & EBM"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.startheaterportland.com/tm-event/church-of-hive-2/",
    "basis": "Original dated venue page identifies gothic, industrial and darkwave dance repertoire; supersedes generic recurring-series evidence."
  },
  "auto-atlantis-lounge-2026-12-12-6a4d27b3546c": {
    "title": "FREE! Miss Charlotte and Friends",
    "venue": "Mississippi Pizza / Atlantis Lounge",
    "date": "2026-12-12",
    "eventUrl": "https://mississippipizza.com/event/free-miss-charlotte-and-friends/",
    "styles": [
      "Singer-songwriter"
    ],
    "types": [
      "Live music"
    ],
    "url": "https://www.davidrovics.com/",
    "basis": "Dated Atlantis Lounge ukulele-book release page explicitly names David Rovics; his official site identifies him as a singer-songwriter. Genre applies to that artist, not the whole program."
  },
  "auto-mississippi-polaris-2026-12-17-1ead621c1796": {
    "title": "Home For The Holidays",
    "venue": "Polaris Hall",
    "date": "2026-12-17",
    "eventUrl": "https://www.etix.com/ticket/p/87684712/home-for-the-holidays-portland-polaris-hall",
    "styles": [
      "Classical & chamber"
    ],
    "types": [
      "Live music"
    ],
    "url": "https://45thparallelpdx.org/",
    "basis": "Original 45th Parallel organizer calendar confirms December 17 at Polaris Hall and a program of Tchaikovsky, French Christmas music and traditional carols."
  },
  "auto-mississippi-polaris-2026-12-12-cfb4b089adbd": {
    "title": "OK NOT OK (RADIOHEAD tribute) plays The Bends LIVE!",
    "venue": "Mississippi Studios",
    "date": "2026-12-12",
    "eventUrl": "https://www.etix.com/ticket/p/32694648/ok-not-ok-radiohead-tributeplays-the-bends-live-portland-mississippi-studios",
    "styles": [
      "Indie & alternative",
      "Rock"
    ],
    "types": [
      "Tributes",
      "Live music"
    ],
    "url": "https://mississippistudios.com/calendar",
    "basis": "Original venue calendar confirms the sold-out Radiohead tribute performing The Bends live; the tags describe the tribute repertoire."
  },
  "auto-holocene-2026-12-17-066053487d6d": {
    "title": "FINGER HEART: THE K-POP NIGHT",
    "venue": "Holocene",
    "date": "2026-12-17",
    "eventUrl": "https://www.holocene.org/events/2026-12-17-finger-heart-the-k-pop-night",
    "styles": [
      "Pop"
    ],
    "types": [
      "DJ sets",
      "Dance parties",
      "Drag & burlesque"
    ],
    "url": "https://www.holocene.org/events/2026-12-17-finger-heart-the-k-pop-night-feat-dj-emoji-heap-performance-by-nikki-nihao",
    "basis": "Original dated venue detail confirms K-pop DJ set and drag performance."
  },
  "auto-jack-london-revue-2026-12-12-c1095f31551b": {
    "title": "BURLY-Q REVUE",
    "venue": "Jack London Revue",
    "date": "2026-12-12",
    "eventUrl": "https://www.jacklondonrevue.com/tm-event/burly-q-revue-10/",
    "styles": [],
    "types": [
      "Cabaret"
    ],
    "url": "https://www.jacklondonrevue.com/tm-event/burly-q-revue-10/",
    "basis": "Original December 12 venue listing confirms late-night cabaret separate from the earlier music performance."
  },
  "auto-jack-london-revue-2026-12-26-9128dcc602c2": {
    "title": "BURLY-Q REVUE",
    "venue": "Jack London Revue",
    "date": "2026-12-26",
    "eventUrl": "https://www.jacklondonrevue.com/tm-event/burly-q-revue-7/",
    "styles": [],
    "types": [
      "Cabaret"
    ],
    "url": "https://www.jacklondonrevue.com/tm-event/burly-q-revue-7/",
    "basis": "Original December 26 venue listing confirms late-night cabaret separate from the earlier music performance."
  },
  "auto-holocene-2026-12-26-a0c849ea2cb3": {
    "title": "SNAP! '90s Dance Party!: Ugly Sweater Party",
    "venue": "Holocene",
    "date": "2026-12-26",
    "eventUrl": "https://www.holocene.org/events/2026-12-26-snap-90s-dance-party-ugly-sweater-party",
    "styles": [
      "Electronic & dance",
      "Pop",
      "Hip-hop & rap",
      "Indie & alternative",
      "Rock",
      "R&B & soul"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.holocene.org/events/2026-12-26-snap-90s-dance-party-ugly-sweater-party",
    "basis": "Original event explicitly lists grunge, rave, pop, hip hop, alternative rock, rap and R&B repertoire."
  },
  "auto-alberta-rose-theatre-2026-12-28-8243908a1e2d": {
    "title": "Queer Eye for the Magi – A Holigay Cabaret",
    "venue": "Alberta Rose Theatre",
    "date": "2026-12-28",
    "eventUrl": "https://albertarosetheatre.com/event/queer-eye-for-the-magi-a-holigay-cabaret-3/alberta-rose-theatre/portland-oregon/",
    "styles": [],
    "types": [
      "Drag & burlesque"
    ],
    "url": "https://albertarosetheatre.com/event/queer-eye-for-the-magi-a-holigay-cabaret-3/alberta-rose-theatre/portland-oregon/",
    "basis": "Original theatre identifies a queer holiday cabaret; musical genres not independently established."
  },
  "auto-hawthorne-theatre-2026-12-31-18ac2809ab91": {
    "title": "Blade Rave",
    "venue": "Hawthorne Theatre",
    "date": "2026-12-31",
    "eventUrl": "https://hawthornetheatre.com/event/blade-rave-4/hawthorne-theatre/portland-oregon/",
    "styles": [
      "Goth & darkwave",
      "Electronic & dance"
    ],
    "types": [
      "DJ sets",
      "Dance parties"
    ],
    "url": "https://hawthornetheatre.com/event/blade-rave-4/hawthorne-theatre/portland-oregon/",
    "basis": "Original venue specifies DJ repertoire of goth, techno, house and other EDM."
  },
  "auto-mission-theater-2026-12-18-9a56855876fd": {
    "title": "Dr. Brady Smith",
    "venue": "Mission Theater",
    "date": "2026-12-18",
    "eventUrl": "https://www.mcmenamins.com/events/278043-dr-brady-smith",
    "styles": [],
    "types": [
      "Comedy"
    ],
    "url": "https://www.mcmenamins.com/events/278043-dr-brady-smith",
    "basis": "Venue identifies stand-up comedy. Earlier approved occurrence retained; late show is a separate reconciliation lead."
  },
  "auto-atlantis-lounge-2026-12-18-c2b0fb010dd0": {
    "title": "Baz Moto",
    "venue": "Mississippi Pizza / Atlantis Lounge",
    "date": "2026-12-18",
    "eventUrl": "https://mississippipizza.com/event/baz-moto/",
    "styles": [
      "Rock"
    ],
    "types": [
      "Live music"
    ],
    "url": "https://www.bazmotomusic.com/",
    "basis": "Band's dated Dec 18 calendar describes rocking holiday hits; official venue describes live cover repertoire including Time Warp. Separate Dec 27 darkwave program is not evidence for this date."
  },
  "auto-revolution-hall-2026-12-18-7f9e9175dc86": {
    "title": "Mohanad Elshieky: Green Books",
    "venue": "Revolution Hall",
    "date": "2026-12-18",
    "eventUrl": "https://www.etix.com/ticket/p/57958333/mohanad-elshiekygreen-books-portland-revolution-hall",
    "styles": [],
    "types": [
      "Comedy"
    ],
    "url": "https://linktr.ee/mohanad.elshieky",
    "basis": "Artist official link page identifies Green Books comedy tour and Portland engagement."
  },
  "auto-holocene-2026-12-18-eba200c51a48": {
    "title": "SATISFACTION (EDM Throwbacks Party)",
    "venue": "Holocene",
    "date": "2026-12-18",
    "eventUrl": "https://www.holocene.org/events/2026-12-18-satisfaction-edm-throwbacks-party",
    "styles": [
      "Electronic & dance"
    ],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.holocene.org/events/2026-12-18-satisfaction-edm-throwbacks-party",
    "basis": "Venue identifies EDM throwback party."
  },
  "auto-alberta-rose-theatre-2026-12-19-f14f93536ecb": {
    "title": "A Very George Michael Christmas with Holcombe Waller and Special Guests — 5:00 PM show",
    "venue": "Alberta Rose Theatre",
    "date": "2026-12-19",
    "eventUrl": "https://www.etix.com/ticket/p/32253900/a-very-george-michael-christmas-with-holcombe-waller-and-special-guests-5-pm-show-portland-alberta-rose-theatre",
    "styles": [
      "Pop"
    ],
    "types": [
      "Tributes",
      "Live music"
    ],
    "url": "https://albertarosetheatre.com/calendar/category/series/a-very-george-michael-christmas-with-holcombe-waller-and-special-guests/alberta-rose-theatre/portland-oregon/",
    "basis": "Theatre identifies George Michael and Wham tribute program, not a genre attribution to each guest."
  },
  "auto-alberta-rose-theatre-2026-12-19-8bfb6bae9099": {
    "title": "A Very George Michael Christmas with Holcombe Waller and Special Guests — 8:00 PM show",
    "venue": "Alberta Rose Theatre",
    "date": "2026-12-19",
    "eventUrl": "https://www.etix.com/ticket/p/32660764/a-very-george-michael-christmas-with-holcombe-waller-and-special-guests-8-pm-show-portland-alberta-rose-theatre",
    "styles": [
      "Pop"
    ],
    "types": [
      "Tributes",
      "Live music"
    ],
    "url": "https://albertarosetheatre.com/calendar/category/series/a-very-george-michael-christmas-with-holcombe-waller-and-special-guests/alberta-rose-theatre/portland-oregon/",
    "basis": "Theatre identifies George Michael and Wham tribute program, not a genre attribution to each guest."
  },
  "auto-holocene-2026-12-19-e14602356ac2": {
    "title": "Laffy Taffy: Nice and Naughty Edition",
    "venue": "Holocene",
    "date": "2026-12-19",
    "eventUrl": "https://www.holocene.org/events/2026-12-19-laffy-taffy-nice-and-naughty-edition",
    "styles": [
      "Hip-hop & rap",
      "R&B & soul",
      "Electronic & dance"
    ],
    "types": [
      "Dance parties",
      "DJ sets"
    ],
    "url": "https://www.holocene.org/events/2026-12-19-laffy-taffy-nice-and-naughty-edition",
    "basis": "Venue describes hip hop, R&B and club/dance music as event repertoire."
  },
  "auto-jack-london-revue-2026-12-20-f11c0ef93ca5": {
    "title": "The Sam Harris Band Performing Charlie Brown's Christmas, and more",
    "venue": "Jack London Revue",
    "date": "2026-12-20",
    "eventUrl": "https://www.jacklondonrevue.com/tm-event/the-sam-harris-band-performing-charlie-browns-christmas-and-more/",
    "styles": [
      "Jazz"
    ],
    "types": [
      "Live music"
    ],
    "url": "https://www.jacklondonrevue.com/tm-event/the-sam-harris-band-performing-charlie-browns-christmas-and-more/",
    "basis": "Venue description specifies jazz and fusion originals and covers; support genre unverified."
  },
  "auto-alberta-street-pub-2027-01-03-e4c24d519ed0": {
    "title": "SUNDAY SESSIONS FEATURING CHARLIE BROWN III",
    "venue": "Alberta Street Pub",
    "date": "2027-01-03",
    "eventUrl": "https://www.albertastreetpub.com/music/2027/1/3/sunday-sessions-featuring-charlie-brown-iii",
    "styles": [
      "R&B & soul",
      "Funk & disco"
    ],
    "types": [],
    "url": "https://www.albertastreetpub.com/music/2027/1/3/sunday-sessions-featuring-charlie-brown-iii",
    "basis": "Retained original venue description identifies rotating soul, funk and R&B bands/DJs; program repertoire only."
  },
  "auto-turn-turn-turn-2026-12-23-0e2444459225": {
    "title": "Xmas Dance Night w/ DJ's Nosewitheyes + Miz Kitty + Space Cadet + Black Shelton",
    "venue": "Turn! Turn! Turn!",
    "date": "2026-12-23",
    "eventUrl": "https://app.opendate.io/e/xmas-dance-night-w-dj-s-nosewitheyes-miz-kitty-space-cadet-black-shelton-december-23-2026-816362",
    "styles": [
      "Funk & disco",
      "Electronic & dance"
    ],
    "types": [
      "DJ sets",
      "Dance parties"
    ],
    "url": "https://app.opendate.io/e/xmas-dance-night-w-dj-s-nosewitheyes-miz-kitty-space-cadet-black-shelton-december-23-2026-816362",
    "basis": "Original organizer description specifies funk, disco, Italo and electronic music."
  },
  "auto-jack-london-revue-2026-12-26-40619b7a1f06": {
    "title": "HOLIDAY HANGOVER",
    "venue": "Jack London Revue",
    "date": "2026-12-26",
    "eventUrl": "https://www.jacklondonrevue.com/tm-event/holiday-hangover/",
    "styles": [],
    "types": [
      "Comedy",
      "Live music"
    ],
    "url": "https://www.jacklondonrevue.com/tm-event/holiday-hangover/",
    "basis": "Venue describes comedy and live music; musical genre unknown."
  },
  "auto-alberta-street-pub-2026-12-26-79aa3446280a": {
    "title": "JT WISE BAND PLAYS DEAD",
    "venue": "Alberta Street Pub",
    "date": "2026-12-26",
    "eventUrl": "https://www.albertastreetpub.com/music/2026/12/26/jt-wise-band-plays-dead",
    "styles": [],
    "types": [
      "Tributes",
      "Live music"
    ],
    "url": "https://www.albertastreetpub.com/music/2026/12/26/jt-wise-band-plays-dead",
    "basis": "Venue describes classic Grateful Dead songs and jams; tribute repertoire."
  },
  "indie-no-softgaze-greyhound-go-support-tba-2026-12-12": {
    "title": "Softgaze • Greyhound Go • support TBA",
    "venue": "No Fun",
    "date": "2026-12-12",
    "eventUrl": "https://www.nofunportland.com/events/softgaze-tba-tba",
    "styles": [],
    "types": [
      "Live music"
    ],
    "url": "https://www.nofunportland.com/events/softgaze-greyhound-go",
    "basis": "Updated official event confirms two acts, Dec 12, 7 PM doors and 8 PM music. Artist genres remain unverified."
  },
  "auto-revolution-hall-2026-12-15-205265c2a311": {
    "title": "Criminal Presents: Don't Worry with Phoebe Judge",
    "venue": "Revolution Hall",
    "date": "2026-12-15",
    "eventUrl": "https://www.etix.com/ticket/p/30185800/criminalpresentsdont-worry-with-phoebe-judge-portland-revolution-hall",
    "styles": [],
    "types": [
      "Talks & tours"
    ],
    "url": "https://thisiscriminal.com/live/",
    "basis": "Criminal's official tour confirms Dec 15 Revolution Hall and describes Phoebe Judge's live personal storytelling show, not a concert."
  },
  "auto-mississippi-polaris-2026-12-16-6e4c3fecb758": {
    "title": "45th Parallel Holiday Variety Show II",
    "venue": "Mississippi Studios",
    "date": "2026-12-16",
    "eventUrl": "https://www.etix.com/ticket/p/66697949/45th-parallel-holiday-variety-show-ii-portland-mississippi-studios",
    "styles": [
      "Classical & chamber"
    ],
    "types": [
      "Live music"
    ],
    "url": "https://45thparallelpdx.org/concerts/holiday-variety-show-2026",
    "basis": "Original ensemble concert listing confirms Dec 16 Mississippi Chamber Music Holiday Variety Show II, with cello sextet, clarinets, vocalists and other guests. Mixed repertoire, not a complete artist genre roster."
  },
  "auto-mississippi-polaris-2026-12-17-4ac78a48971d": {
    "title": "Portland Songwriters Guild: Holiday Hits Vol. 5",
    "venue": "Mississippi Studios",
    "date": "2026-12-17",
    "eventUrl": "https://www.etix.com/ticket/p/41737560/portland-songwriters-guildholiday-hits-vol5-portland-mississippi-studios",
    "styles": [],
    "types": [
      "Live music"
    ],
    "url": "https://portlandsongwritersguild.com/events/holiday-hits-vol5",
    "basis": "Organizer confirms Dec 17 live performance of twelve new collaboratively written holiday songs; no uniform genre or full artist roster established."
  },
  "auto-black-water-2026-12-17-dac6bc5e7035": {
    "title": "SAD GIRL : SOLSTICE DRAG",
    "venue": "Black Water",
    "date": "2026-12-17",
    "eventUrl": "https://bar.blackwaterpdx.com/",
    "styles": [],
    "types": [
      "Drag & burlesque"
    ],
    "url": "https://queersocialclub.com/events-portland",
    "basis": "Dated community event listing names the hosts, original ticket URL https://sugarpill.ticketpill.com/sad-girl-solstice and Dec 17 Black Water drag performances; exact approved venue listing title independently identifies solstice drag."
  },
  "auto-alberta-rose-theatre-2027-02-24-b8cb2f325655": {
    "title": "Science On Tap: A Rockhound’s Guide to Oregon & Washington",
    "venue": "Alberta Rose Theatre",
    "date": "2027-02-24",
    "eventUrl": "https://albertarosetheatre.com/event/science-on-tap-a-rockhounds-guide-to-oregon-washington/alberta-rose-theatre/portland-oregon/",
    "styles": [],
    "types": [
      "Talks & tours"
    ],
    "url": "https://www.scienceontaporwa.org/events/",
    "basis": "Original Science on Tap organizer's event archive confirms the exact topic, date and Alberta Rose Theatre location as an educational presentation."
  },
  "auto-alberta-rose-theatre-2027-03-24-117877ab6b92": {
    "title": "Science On Tap: Meet the Bees in Your Garden",
    "venue": "Alberta Rose Theatre",
    "date": "2027-03-24",
    "eventUrl": "https://albertarosetheatre.com/event/science-on-tap-meet-the-bees-in-your-garden/alberta-rose-theatre/portland-oregon/",
    "styles": [],
    "types": [
      "Talks & tours"
    ],
    "url": "https://www.scienceontaporwa.org/events/",
    "basis": "Original Science on Tap organizer's event archive confirms the exact topic, date and Alberta Rose Theatre location as an educational presentation."
  },
  "auto-alberta-rose-theatre-2027-06-09-8c498506f838": {
    "title": "Science On Tap – A Sea of Wealth: The Blue Economy & the Future of the Ocean",
    "venue": "Alberta Rose Theatre",
    "date": "2027-06-09",
    "eventUrl": "https://albertarosetheatre.com/event/science-on-tap-a-sea-of-wealth-the-blue-economy-the-future-of-the-ocean/alberta-rose-theatre/portland-oregon/",
    "styles": [],
    "types": [
      "Talks & tours"
    ],
    "url": "https://www.scienceontaporwa.org/events/",
    "basis": "Original Science on Tap organizer's event archive confirms the exact topic, date and Alberta Rose Theatre location as an educational presentation."
  },
  "auto-alberta-rose-theatre-2027-09-29-af2a6dca752d": {
    "title": "Science On Tap – Cloudy with a Chance of Starships: Odds of Life in the Cosmos",
    "venue": "Alberta Rose Theatre",
    "date": "2027-09-29",
    "eventUrl": "https://albertarosetheatre.com/event/science-on-tap-cloudy-with-a-chance-of-starships-odds-of-life-in-the-cosmos/alberta-rose-theatre/portland-oregon/",
    "styles": [],
    "types": [
      "Talks & tours"
    ],
    "url": "https://www.scienceontaporwa.org/events/",
    "basis": "Original Science on Tap organizer's event archive confirms the exact topic, date and Alberta Rose Theatre location as an educational presentation."
  },
  "auto-nova-pdx-2026-12-11-514802050a77": {
    "title": "CHUNK",
    "venue": "Nova PDX",
    "date": "2026-12-11",
    "eventUrl": "https://tixr.com/e/214348",
    "styles": [],
    "types": [
      "DJ sets",
      "Dance parties"
    ],
    "url": "https://www.chunk-party.com/event-details/chunk-portland-december-11th",
    "basis": "Promoter explicitly confirms Portland December 11 dance-floor event with DJ B2B Dr.Time/Daniel Martini. Ticket description has conflicting older copy; no musical genre inferred."
  },
  "auto-jack-london-revue-2026-12-12-69959f36bf4a": {
    "title": "THE ROYAL WE",
    "venue": "Jack London Revue",
    "date": "2026-12-12",
    "eventUrl": "https://www.jacklondonrevue.com/tm-event/the-royal-we/",
    "styles": [
      "Jazz"
    ],
    "types": [
      "Live music"
    ],
    "url": "https://www.jacklondonrevue.com/tm-event/the-royal-we/",
    "basis": "Official event describes the ensemble's modal jazz and improvisation."
  },
  "auto-atlantis-lounge-2026-12-12-f85cd045f679": {
    "title": "Wizard People",
    "venue": "Mississippi Pizza / Atlantis Lounge",
    "date": "2026-12-12",
    "eventUrl": "https://mississippipizza.com/event/wizard-people/",
    "styles": [],
    "types": [
      "Film screenings"
    ],
    "url": "https://mississippipizza.com/event/wizard-people/",
    "basis": "Venue describes the original film edit and live alternative narration of Wizard People."
  },
  "auto-revolution-hall-2026-12-12-192c64465765": {
    "title": "Video Dance Attack Holiday Party!",
    "venue": "Show Bar at Revolution Hall",
    "date": "2026-12-12",
    "eventUrl": "https://www.etix.com/ticket/p/49325770/video-dance-attack-holiday-party-portland-show-bar-at-revolution-hall",
    "styles": [],
    "types": [
      "Dance parties"
    ],
    "url": "https://www.videodanceattack.com/events",
    "basis": "Organizer confirms Dec 12 holiday video dance party at Show Bar; repertoire is not treated as an artist genre."
  },
  "auto-holocene-2026-12-12-fe599fcbee11": {
    "title": "Santo Perreo: Reggaeton, Dembow, and Latin hits dance party",
    "venue": "Holocene",
    "date": "2026-12-12",
    "eventUrl": "https://www.holocene.org/events/2026-12-12-santo-perreo-reggaeton-dembow-and-latin-hits-dance-party",
    "styles": [
      "Electronic & dance"
    ],
    "types": [
      "Dance parties",
      "DJ sets"
    ],
    "url": "https://www.holocene.org/events/2026-12-12-santo-perreo-reggaeton-dembow-and-latin-hits-dance-party",
    "basis": "Original bill explicitly describes reggaeton, dembow and Latin hits DJ dance party; broad electronic/dance repertoire classification, not an individual artist tag."
  },
  "auto-alberta-street-pub-2026-12-13-8f7c7cfa0ed7": {
    "title": "SUNDAYS Featuring Madison Rose & Party After",
    "venue": "Alberta Street Pub",
    "date": "2026-12-13",
    "eventUrl": "https://www.albertastreetpub.com/music/2026/12/13/sundays-featuring-madison-rose-amp-party-after",
    "styles": [
      "R&B & soul",
      "Funk & disco"
    ],
    "types": [],
    "url": "https://www.albertastreetpub.com/music/2026/12/13/sundays-featuring-madison-rose-amp-party-after",
    "basis": "Original dated Sunday Sessions page describes rotating soul, funk, and R&B bands and DJs; repertoire rather than individual artist attribution."
  },
  "auto-holocene-2026-12-14-8abaacfadc82": {
    "title": "The Moth StorySLAM: ANYTHING GOES – 21+",
    "venue": "Holocene",
    "date": "2026-12-14",
    "eventUrl": "https://www.holocene.org/event/the-moth-storyslam-anything-goes-21/holocene/portland/",
    "styles": [],
    "types": [
      "Open mics"
    ],
    "url": "https://www.holocene.org/events/2026-12-14-the-moth-storyslam-anything-goes",
    "basis": "Official StorySLAM description explicitly identifies a live storytelling open mic."
  },
  "auto-alberta-street-pub-2026-12-16-46209604576f": {
    "title": "The 2nd Annual POH-Hop Connect 4 Championship",
    "venue": "Alberta Street Pub",
    "date": "2026-12-16",
    "eventUrl": "https://www.albertastreetpub.com/music/2026/12/16/the-2nd-annual-poh-hop-connect-4-championship",
    "styles": [],
    "types": [
      "Trivia & games"
    ],
    "url": "https://www.albertastreetpub.com/music/2026/12/16/the-2nd-annual-poh-hop-connect-4-championship",
    "basis": "Official page identifies a Connect 4 tournament."
  },
  "auto-nova-pdx-2026-12-16-d476c47b1050": {
    "title": "House Wednesday",
    "venue": "Nova PDX",
    "date": "2026-12-16",
    "eventUrl": "https://tixr.com/e/214351",
    "styles": [
      "Electronic & dance"
    ],
    "types": [
      "DJ sets"
    ],
    "url": "https://www.novapdxevents.com/event-calendar",
    "basis": "Original venue calendar lists this dated House Wednesday occurrence; original recurring ticket https://www.tixr.com/groups/novapdx/events/house-wednesday-214353 describes DJ lineup and open decks. House program repertoire, not artist genre."
  },
  "auto-nova-pdx-2026-12-23-27c7b5a7a0f6": {
    "title": "House Wednesday",
    "venue": "Nova PDX",
    "date": "2026-12-23",
    "eventUrl": "https://tixr.com/e/214352",
    "styles": [
      "Electronic & dance"
    ],
    "types": [
      "DJ sets"
    ],
    "url": "https://www.novapdxevents.com/event-calendar",
    "basis": "Original venue calendar lists this dated House Wednesday occurrence; original recurring ticket https://www.tixr.com/groups/novapdx/events/house-wednesday-214353 describes DJ lineup and open decks. House program repertoire, not artist genre."
  },
  "auto-nova-pdx-2026-12-30-fd018d3947ec": {
    "title": "House Wednesday",
    "venue": "Nova PDX",
    "date": "2026-12-30",
    "eventUrl": "https://tixr.com/e/214353",
    "styles": [
      "Electronic & dance"
    ],
    "types": [
      "DJ sets"
    ],
    "url": "https://www.novapdxevents.com/event-calendar",
    "basis": "Original venue calendar lists this dated House Wednesday occurrence; original recurring ticket https://www.tixr.com/groups/novapdx/events/house-wednesday-214353 describes DJ lineup and open decks. House program repertoire, not artist genre."
  },
  "auto-nova-pdx-2027-01-06-e3383f6af3e5": {
    "title": "House Wednesday",
    "venue": "Nova PDX",
    "date": "2027-01-06",
    "eventUrl": "https://tixr.com/e/217732",
    "styles": [
      "Electronic & dance"
    ],
    "types": [
      "DJ sets"
    ],
    "url": "https://www.novapdxevents.com/event-calendar",
    "basis": "Original venue calendar lists this dated House Wednesday occurrence; original recurring ticket https://www.tixr.com/groups/novapdx/events/house-wednesday-214353 describes DJ lineup and open decks. House program repertoire, not artist genre."
  },
  "auto-nova-pdx-2027-01-13-f44f3b22cecc": {
    "title": "House Wednesday",
    "venue": "Nova PDX",
    "date": "2027-01-13",
    "eventUrl": "https://tixr.com/e/217733",
    "styles": [
      "Electronic & dance"
    ],
    "types": [
      "DJ sets"
    ],
    "url": "https://www.novapdxevents.com/event-calendar",
    "basis": "Original venue calendar lists this dated House Wednesday occurrence; original recurring ticket https://www.tixr.com/groups/novapdx/events/house-wednesday-214353 describes DJ lineup and open decks. House program repertoire, not artist genre."
  },
  "auto-nova-pdx-2027-01-20-1d22ddbdee41": {
    "title": "House Wednesday",
    "venue": "Nova PDX",
    "date": "2027-01-20",
    "eventUrl": "https://tixr.com/e/217734",
    "styles": [
      "Electronic & dance"
    ],
    "types": [
      "DJ sets"
    ],
    "url": "https://www.novapdxevents.com/event-calendar",
    "basis": "Original venue calendar lists this dated House Wednesday occurrence; original recurring ticket https://www.tixr.com/groups/novapdx/events/house-wednesday-214353 describes DJ lineup and open decks. House program repertoire, not artist genre."
  },
  "auto-nova-pdx-2027-01-27-8de5a4e39358": {
    "title": "House Wednesday",
    "venue": "Nova PDX",
    "date": "2027-01-27",
    "eventUrl": "https://tixr.com/e/217735",
    "styles": [
      "Electronic & dance"
    ],
    "types": [
      "DJ sets"
    ],
    "url": "https://www.novapdxevents.com/event-calendar",
    "basis": "Original venue calendar lists this dated House Wednesday occurrence; original recurring ticket https://www.tixr.com/groups/novapdx/events/house-wednesday-214353 describes DJ lineup and open decks. House program repertoire, not artist genre."
  },
  "auto-holocene-2026-12-20-c93e88590fa5": {
    "title": "Gothmas: Constant Debauchery (Depeche Mode), Kiss Me Kiss Me Kiss Me (The Cure), Precious Machinery (Siouxsie and the Banshees)",
    "venue": "Holocene",
    "date": "2026-12-20",
    "eventUrl": "https://www.holocene.org/events/2026-12-20-gothmas-constant-debauchery-depeche-mode-kiss-me-kiss-me-kiss-me-the-cure-precio",
    "styles": [
      "Goth & darkwave"
    ],
    "types": [
      "Tributes",
      "Live music"
    ],
    "url": "https://www.holocene.org/events/2026-12-20-gothmas-constant-debauchery-depeche-mode-kiss-me-kiss-me-kiss-me-the-cure-precio",
    "basis": "Official bill describes three darkwave tribute bands covering Depeche Mode, The Cure and Siouxsie and the Banshees."
  },
  "auto-alberta-street-pub-2027-01-08-15bb909e2c26": {
    "title": "TITS UP",
    "venue": "Alberta Street Pub",
    "date": "2027-01-08",
    "eventUrl": "https://www.albertastreetpub.com/music/2024/2/9/tits-up-3y8x8-z9wpc-wa6yf-6sspp-serrr-xgchh-yckjg-xal9h-ch8p7-ks3km-lskyt-djfem",
    "styles": [],
    "types": [
      "Comedy"
    ],
    "url": "https://www.albertastreetpub.com/music/2024/2/9/tits-up-3y8x8-z9wpc-wa6yf-6sspp-serrr-xgchh-yckjg-xal9h-ch8p7-ks3km-lskyt-djfem",
    "basis": "Original venue dated TITS UP series occurrence; venue identifies recurring comedy program."
  },
  "auto-mississippi-polaris-2026-12-10-5f6cbb8fd2fd": {
    "title": "The Duke Of Cello",
    "venue": "Polaris Hall",
    "date": "2026-12-10",
    "eventUrl": "https://www.etix.com/ticket/p/82870240/the-duke-of-cello-portland-polaris-hall",
    "styles": [
      "Jazz",
      "Classical & chamber"
    ],
    "types": [
      "Live music"
    ],
    "url": "https://45thparallelpdx.org/concerts/duke-of-cello",
    "basis": "45th Parallel's original concert page identifies December 10 Polaris Hall, six cellists and percussion, Tchaikovsky's Nutcracker Suite and Duke Ellington's jazz arrangement."
  },
  "auto-alberta-rose-theatre-2026-12-10-3630c71ea489": {
    "title": "White Album Xmas — 7:30 PM show",
    "venue": "Alberta Rose Theatre",
    "date": "2026-12-10",
    "eventUrl": "https://www.etix.com/ticket/p/93577056/white-album-xmas-portland-alberta-rose-theatre",
    "styles": [
      "Rock"
    ],
    "types": [
      "Circus",
      "Tributes",
      "Live music"
    ],
    "url": "https://albertarosetheatre.com/calendar/category/series/white-album-xmas/alberta-rose-theatre/portland-oregon/",
    "basis": "Original Alberta Rose Theatre full performance roster confirms this dated performance and Beatles tribute by The Nowhere Band with Rose City Circus. Rock is attributed to the named White Album repertoire (official Beatles recording information https://www.thebeatles.com/beatles-white-album-anniversary-editions-recording and https://www.thebeatles.com/back-ussr), not a new claim about individual performers."
  },
  "auto-alberta-rose-theatre-2026-12-11-9544944e472d": {
    "title": "White Album Xmas — 7:30 PM show",
    "venue": "Alberta Rose Theatre",
    "date": "2026-12-11",
    "eventUrl": "https://www.etix.com/ticket/p/56163757/white-album-xmas-portland-alberta-rose-theatre",
    "styles": [
      "Rock"
    ],
    "types": [
      "Circus",
      "Tributes",
      "Live music"
    ],
    "url": "https://albertarosetheatre.com/calendar/category/series/white-album-xmas/alberta-rose-theatre/portland-oregon/",
    "basis": "Original Alberta Rose Theatre full performance roster confirms this dated performance and Beatles tribute by The Nowhere Band with Rose City Circus. Rock is attributed to the named White Album repertoire (official Beatles recording information https://www.thebeatles.com/beatles-white-album-anniversary-editions-recording and https://www.thebeatles.com/back-ussr), not a new claim about individual performers."
  },
  "auto-alberta-rose-theatre-2026-12-12-b3a60b0e7c26": {
    "title": "White Album Xmas — 7:30 PM show",
    "venue": "Alberta Rose Theatre",
    "date": "2026-12-12",
    "eventUrl": "https://www.etix.com/ticket/p/82960769/white-album-xmas-portland-alberta-rose-theatre",
    "styles": [
      "Rock"
    ],
    "types": [
      "Circus",
      "Tributes",
      "Live music"
    ],
    "url": "https://albertarosetheatre.com/calendar/category/series/white-album-xmas/alberta-rose-theatre/portland-oregon/",
    "basis": "Original Alberta Rose Theatre full performance roster confirms this dated performance and Beatles tribute by The Nowhere Band with Rose City Circus. Rock is attributed to the named White Album repertoire (official Beatles recording information https://www.thebeatles.com/beatles-white-album-anniversary-editions-recording and https://www.thebeatles.com/back-ussr), not a new claim about individual performers."
  },
  "auto-alberta-rose-theatre-2026-12-13-edd12e0d35f0": {
    "title": "White Album Xmas — 4:00 PM show",
    "venue": "Alberta Rose Theatre",
    "date": "2026-12-13",
    "eventUrl": "https://www.etix.com/ticket/p/62225030/white-album-xmas-matinee-portland-alberta-rose-theatre",
    "styles": [
      "Rock"
    ],
    "types": [
      "Circus",
      "Tributes",
      "Live music"
    ],
    "url": "https://albertarosetheatre.com/calendar/category/series/white-album-xmas/alberta-rose-theatre/portland-oregon/",
    "basis": "Original Alberta Rose Theatre full performance roster confirms this dated performance and Beatles tribute by The Nowhere Band with Rose City Circus. Rock is attributed to the named White Album repertoire (official Beatles recording information https://www.thebeatles.com/beatles-white-album-anniversary-editions-recording and https://www.thebeatles.com/back-ussr), not a new claim about individual performers."
  },
  "auto-revolution-hall-2026-12-10-9fef8420f6d9": {
    "title": "Live Wire with Luke Burbank",
    "venue": "Revolution Hall",
    "date": "2026-12-10",
    "eventUrl": "https://www.etix.com/ticket/p/32891845/live-wire-with-luke-burbank-portland-revolution-hall",
    "styles": [],
    "types": [
      "Talks & tours",
      "Comedy"
    ],
    "url": "https://www.livewireradio.org/live-shows/20261210",
    "basis": "Original organizer bills a mixed live radio program with Pattie Gonia, comedian Ophira Eisenberg, punk band Team Dresch and author David F. Walker. Preserve the talk/comedy program; separate artist evidence supplies the Punk tag."
  },
  "auto-alberta-street-pub-2026-12-11-6d6757f2367b": {
    "title": "TITS UP",
    "venue": "Alberta Street Pub",
    "date": "2026-12-11",
    "eventUrl": "https://www.albertastreetpub.com/music/2024/2/9/tits-up-3y8x8-z9wpc-wa6yf-6sspp-serrr-xgchh-yckjg-xal9h-ch8p7-ks3km-lskyt-htysp",
    "styles": [],
    "types": [
      "Comedy"
    ],
    "url": "https://www.albertastreetpub.com/",
    "basis": "Original venue homepage names its Tits Up Comedy program; exact December 11 original event page confirms the billed 5–7 PM occurrence. No music genre or unverified format asserted."
  },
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
  "tracey-nelson-ny": {
    "name": "Tracey Nelson",
    "styles": [
      "Country",
      "Americana",
      "Folk & bluegrass",
      "Indie & alternative",
      "Rock"
    ],
    "url": "https://traceynelson.bandcamp.com/album/hercules",
    "basis": "Artist's album tags country, Americana, folk and indie rock; the official December 15 OpenDate event confirms Tracey Nelson with Joe Glass."
  },
  "joe-glass-chicago": {
    "name": "Joe Glass",
    "styles": [
      "Indie & alternative",
      "Rock",
      "Pop",
      "Singer-songwriter"
    ],
    "url": "https://joeglassetc.bandcamp.com/album/snakewards",
    "basis": "Artist describes scrap-rock and tags indie rock, indie pop and singer-songwriter. Original OpenDate listing confirms the pairing with Tracey Nelson."
  },
  "jamoke-pdx": {
    "name": "Jamoke",
    "styles": [
      "Punk",
      "Rock",
      "Indie & alternative"
    ],
    "url": "https://jamoketheband.bandcamp.com/album/brokenism",
    "basis": "Portland band's album tags garage punk, garage rock, indie rock and pop punk; Kenton Club names the band on December 19."
  },
  "cranefist-pdx": {
    "name": "Cranefist",
    "styles": [
      "Punk",
      "Rock",
      "Reggae & ska"
    ],
    "url": "https://cranefistridersclub.bandcamp.com/album/fist-and-the-furious",
    "basis": "Portland band's release tags punk rock, pop punk and ska; Kenton Club names Cranefist on December 19."
  },
  "speckle-pdx": {
    "name": "Speckle",
    "styles": [
      "Indie & alternative",
      "Rock",
      "Pop"
    ],
    "url": "https://speckletheband.bandcamp.com/album/the-last-good-month",
    "basis": "Portland indie garage rock duo's release tags indie rock, noise pop and garage rock; original No Fun calendar links to this artist on Dec 19."
  },
  "dr-time-palm-springs": {
    "name": "Dr. Time",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://www.chubfest.net/dr-time/",
    "basis": "Original Chubfest artist profile describes DJ dance-music repertoire; original CHUNK Dec 11 promoter page confirms B2B with Daniel Martini."
  },
  "tradwife-stringband-pdx": {
    "name": "Tradwife Stringband",
    "styles": [
      "Folk & bluegrass"
    ],
    "url": "https://kadenhurst.com/projects/",
    "basis": "Band member's project page identifies old-time fiddle music and songs; exact date and bill confirmed on The Showdown calendar."
  },
  "hannah-glavor-pdx": {
    "name": "Hannah Glavor",
    "styles": [
      "Indie & alternative",
      "Folk & bluegrass",
      "Pop",
      "Singer-songwriter"
    ],
    "url": "https://hannahglavor.bandcamp.com/music",
    "basis": "Artist identifies Portland singer-songwriter with indie pop and folk rock; updated original Alberta Street Pub calendar names Hannah Glavor with Brady Tucson and Lexie on Dec 14."
  },
  "haana-producer": {
    "name": "Häana",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://thisishaana.bandcamp.com/",
    "basis": "Artist describes downtempo bass and live electronics; original Nova Tixr event description confirms Dec 12 ethereal bass DJs and live music; billed artist identity corroborated by event roster."
  },
  "gravure-pdx": {
    "name": "Gravure",
    "styles": [
      "Noise & experimental",
      "Punk",
      "Goth & darkwave"
    ],
    "url": "https://gravure.band/",
    "basis": "Band describes its Portland experimental music as influenced by punk, goth and disco; the exact occurrence names Gravure."
  },
  "tispur-pdx": {
    "name": "Tispur",
    "styles": [
      "Folk & bluegrass"
    ],
    "url": "https://tispur.bandcamp.com/music",
    "basis": "Artist identifies Portland folk project; retained venue lineup explicitly names Tispur as supporting artist."
  },
  "generifus-olympia": {
    "name": "Generifus",
    "styles": [
      "Indie & alternative",
      "Folk & bluegrass"
    ],
    "url": "https://generifus.bandcamp.com/album/bird-beak",
    "basis": "Olympia artist release explicitly tags indie folk and indie rock; exact Kenton lineup names Generifus."
  },
  "portugal-the-man": {
    "name": "Portugal. The Man",
    "styles": [
      "Rock"
    ],
    "url": "https://fearlessrecords.com/artists/portugal-the-man/",
    "basis": "Record label identifies rock band; exact original Star Theater bill identifies special performance."
  },
  "couch-dog-california": {
    "name": "Couch Dog",
    "styles": [
      "Rock",
      "Indie & alternative"
    ],
    "url": "https://first-avenue.com/performer/couch-dog/",
    "basis": "Venue artist biography identifies indie/garage rock. Mammoth NW confirms Dec 19 Hawthorne Lounge with Dark Dazey."
  },
  "magenta-wave-seattle": {
    "name": "Magenta Wave",
    "styles": [
      "Rock"
    ],
    "url": "https://magentawave.bandcamp.com/",
    "basis": "Artist identifies Seattle rock band; exact original Dante's listing names Magenta Wave."
  },
  "larry-yes-pdx": {
    "name": "Larry Yes",
    "styles": [
      "Folk & bluegrass",
      "Singer-songwriter"
    ],
    "url": "https://larryyes.bandcamp.com/album/everyone-on-this-planet-is-family",
    "basis": "Portland artist release tags folk rock and singer-songwriter; exact original Friends of Noise bill names Larry Yes."
  },
  "mae-sun": {
    "name": "MAE.SUN",
    "styles": [
      "Jazz"
    ],
    "url": "https://mae-sun.bandcamp.com/track/one",
    "basis": "Artist release tags jazz and contemporary jazz; original venue ticket identifies annual MAE.SUN party."
  },
  "ben-rice-pdx": {
    "name": "Ben Rice",
    "styles": [
      "Blues"
    ],
    "url": "https://benricehustle.com/bio",
    "basis": "Artist bio describes roots/blues; original Alberta Rose bill confirms Ben Rice and guests."
  },
  "marcia-bassett": {
    "name": "Marcia Bassett",
    "styles": [
      "Noise & experimental"
    ],
    "url": "https://issueprojectroom.org/video/marcia-bassett-bob-bellerue",
    "basis": "Original performance presenter describes experimental musician and sound collage/improvisation; exact original approved occurrence names Marcia Bassett."
  },
  "jenny-dont-spurs": {
    "name": "Jenny Don't and the Spurs",
    "styles": [
      "Country"
    ],
    "url": "https://jennydontandthespurs.bandcamp.com/",
    "basis": "Artist identifies country western band; original venue ticket names Cowboy Prom performer."
  },
  "camp-crush-pdx": {
    "name": "Camp Crush",
    "styles": [
      "Pop",
      "Electronic & dance"
    ],
    "url": "https://albertarosetheatre.com/event/glitterfox-with-special-guests-camp-crush-new-years-eve/alberta-rose-theatre/portland-oregon/",
    "basis": "Original show page identifies supporting Camp Crush as synth-pop duo."
  },
  "the-macks-pdx": {
    "name": "The Macks",
    "styles": [
      "Rock",
      "Indie & alternative"
    ],
    "url": "https://themacks.bandcamp.com/track/check-please",
    "basis": "Portland artist release tags rock, alternative rock and garage rock; exact original ticket names band."
  },
  "ruby-haunt": {
    "name": "Ruby Haunt",
    "styles": [
      "Goth & darkwave",
      "Indie & alternative"
    ],
    "url": "https://audiotree.bandcamp.com/album/ruby-haunt-on-audiotree-live",
    "basis": "Recording session publisher identifies darkwave, slowcore and dream pop influences; artist Bandcamp confirms Polaris Hall date."
  },
  "mechlo-portland": {
    "name": "Mechlo",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://mechlo.bandcamp.com/album/mechanized-lo-bit",
    "basis": "Artist release identifies chiptune, electronica and synth pop; exact Twilight lineup includes Mechlo."
  },
  "tope-portland": {
    "name": "Tope",
    "styles": [
      "Hip-hop & rap"
    ],
    "url": "https://tope.bandcamp.com/track/again-again",
    "basis": "Artist identifies himself as Portland producer and rapper. Organizer confirms first-night lineup at https://www.eventbrite.com/e/a-night-with-tope-tickets-2004913435055."
  },
  "cool-nutz-portland": {
    "name": "Cool Nutz",
    "styles": [
      "Hip-hop & rap"
    ],
    "url": "https://www.eventbrite.com/e/cool-nutz-bosko-harsh-game-for-the-people-tickets-2004929149056",
    "basis": "Organizer confirms December 18 night two, Cool Nutz and Bosko, and identifies Cool Nutz as a hip-hop artist."
  },
  "cyrus-nabipoor": {
    "name": "Cyrus Nabipoor",
    "styles": [
      "Jazz"
    ],
    "url": "https://cyrusnabipoor.bandcamp.com/album/live-at-the-marigny-opera-house",
    "basis": "Artist recording tags modern jazz and crossover jazz; original venue names Cyrus as headliner."
  },
  "true-loves-seattle": {
    "name": "True Loves",
    "styles": [
      "Funk & disco",
      "R&B & soul"
    ],
    "url": "https://www.truelovesband.com/about",
    "basis": "Artist identifies Seattle instrumental funk and soul band; original ticket names band."
  },
  "the-shivas-portland": {
    "name": "The Shivas",
    "styles": [
      "Rock",
      "Indie & alternative"
    ],
    "url": "https://theshivas.bandcamp.com/album/cant-stop-coming-around",
    "basis": "Artist release tags garage rock and indie; venue confirms bill."
  },
  "patterson-hood": {
    "name": "Patterson Hood",
    "styles": [
      "Singer-songwriter"
    ],
    "url": "https://pattersonhood.com/press-kit/",
    "basis": "Artist press kit identifies singer-songwriter; original venue ticket identifies performer."
  },
  "ac-sapphire": {
    "name": "AC Sapphire",
    "styles": [
      "Folk & bluegrass",
      "Rock",
      "Singer-songwriter"
    ],
    "url": "https://www.acsapphiremusic.com/bio",
    "basis": "Artist biography explicitly describes folk-rock and singer-songwriter work. Exact approved original OpenDate lineup names AC Sapphire; provider recheck unavailable, so no new status or other performer claims."
  },
  "donna-jones-pdx": {
    "name": "Donna Jones",
    "styles": [
      "Jazz",
      "Blues",
      "R&B & soul"
    ],
    "url": "https://www.donnajonesmusic.com/",
    "basis": "Portland artist describes jazz, blues and soul repertoire; own show calendar confirms HOLLA-DAY SHOW at Alberta Street Pub, and original venue confirms Sunday Dec 13."
  },
  "cruise-control-pdx": {
    "name": "Cruise Control",
    "styles": [
      "Country",
      "Rock",
      "Pop"
    ],
    "url": "https://503cruisecontrol.bandcamp.com/track/time-is-an-angel?action=download",
    "basis": "Portland band's own release explicitly tags country rock, power pop, rock and roll. Exact original approved OpenDate bill names Cruise Control. Direct provider recheck unavailable."
  },
  "swervedriver-oxford": {
    "name": "Swervedriver",
    "styles": [
      "Rock",
      "Indie & alternative"
    ],
    "url": "https://swervedriver.bandcamp.com/community",
    "basis": "Band's official release community tags rock and shoegaze; original venue roster confirms sold-out Dec 15 Raise anniversary show."
  },
  "sister-species-minneapolis": {
    "name": "Sister Species",
    "styles": [
      "Pop"
    ],
    "url": "https://sisterspecies.bandcamp.com/music",
    "basis": "Official artist biography identifies Minneapolis chamber-pop septet; exact approved OpenDate lineup identifies Sister Species (MPLS). Direct provider recheck unavailable."
  },
  "lucky-star-pdx": {
    "name": "Lucky Star",
    "styles": [
      "Rock"
    ],
    "url": "https://www.holocene.org/event/lucky-star-album-release-show-grolixes-big-top-21/holocene/portland/",
    "basis": "Original venue identifies Portland rock band Lucky Star and exact Dec 16 album release with Grolixes and Big Top."
  },
  "honey-revenge-la": {
    "name": "Honey Revenge",
    "styles": [
      "Pop",
      "Rock"
    ],
    "url": "https://thrillerrecords.com/pages/honey-revenge",
    "basis": "Original label identifies Los Angeles pop-rock duo; Roseland's original Dec 17 rescheduled event confirms Honey Revenge, Dead Poet Society, HUNNY and BROADSIDE."
  },
  "eelke-kleijn": {
    "name": "Eelke Kleijn",
    "styles": [
      "Electronic & dance"
    ],
    "url": "https://www.armadamusicpublishing.com/roster/eelke-kleijn",
    "basis": "Artist's publisher identifies electronic producer/composer; original authorized ticketing listing confirms Dec 17 Hawthorne Theatre."
  },
  "water-shrews-pdx": {
    "name": "Water Shrews",
    "styles": [
      "Folk & bluegrass",
      "Noise & experimental"
    ],
    "url": "https://budtapes.bandcamp.com/album/floating-restless-clouds",
    "basis": "Original label release explicitly describes Portland improvisation group playing free folk and drone; exact approved OpenDate bill names Water Shrews. Direct provider recheck unavailable."
  },
  "quickly-quickly-pdx": {
    "name": "Quickly Quickly",
    "styles": [
      "Pop",
      "Singer-songwriter"
    ],
    "url": "https://secretlystore.com/pages/quickly-quickly",
    "basis": "Label identifies Portland musician Graham Jonson and his psychedelic pop/songwriting direction. Exact original OpenDate bill names Quickly Quickly, Swinging and Slipper Elm."
  },
  "desert-shame-pdx": {
    "name": "Desert Shame",
    "styles": [
      "Rock",
      "Americana"
    ],
    "url": "https://desertshame.bandcamp.com/album/runaway",
    "basis": "Band's own release identifies Portland rock and roll/Americana. Official Kenton calendar names Desert Shame with Exploding Whales and Trouble Cuts on Dec 11."
  },
  "cue-the-sun-pdx": {
    "name": "Cue the Sun",
    "styles": [
      "Metal"
    ],
    "url": "https://cuethesunpdx.bandcamp.com/track/rogue-6",
    "basis": "Artist's release explicitly labels death metal, sludge and doom. Original No Fun calendar https://www.nofunportland.com/ confirms updated Dec 11 Void Lord / Cue the Sun / Death Smoke lineup; the approved raw occurrence still has support TBA."
  },
  "trabants": {
    "name": "Trabants",
    "styles": [
      "Rock"
    ],
    "url": "https://www.trabantsmusic.com/",
    "basis": "Artist describes instrumental surf/garage music. Official Kenton roster identifies Trabants performing the Ventures Christmas Album on Dec 12."
  },
  "josie-edwards-nashville": {
    "name": "Josie Edwards",
    "styles": [
      "Folk & bluegrass",
      "Pop",
      "Singer-songwriter"
    ],
    "url": "https://monqui.com/event/josie-edwards/holocene/portland-oregon/",
    "basis": "Original promoter identifies Nashville folk-pop singer-songwriter and exact Dec 13 bill with Hudson Ingram."
  },
  "graham-hunt-madison": {
    "name": "Graham Hunt",
    "styles": [
      "Rock",
      "Indie & alternative",
      "Pop"
    ],
    "url": "https://grahamhunt.bandcamp.com/album/try-not-to-laugh",
    "basis": "Artist's own Madison release tags alternative/indie rock and power pop. Original Mississippi Studios calendar confirms Dec 14 Polaris bill with 9Million and Amulets."
  },
  "jd-mcpherson": {
    "name": "JD McPherson",
    "styles": [
      "Rock"
    ],
    "url": "https://redlightmanagement.com/artists/j-d-mcpherson/",
    "basis": "Artist management confirms Portland date on the Rock N Roll Christmas tour; title and venue match original ticket."
  },
  "yob-eugene": {
    "name": "YOB",
    "styles": [
      "Metal"
    ],
    "url": "https://www.yobislove.com/about",
    "basis": "Artist explicitly identifies doom metal; original Revolution Hall calendar identifies YOB with Wayfarer on Dec 17."
  },
  "wayfarer-denver": {
    "name": "Wayfarer",
    "styles": [
      "Metal"
    ],
    "url": "https://profoundlorerecords.com/wayfarer-complete-work-on-new-album-worlds-blood-announce-us-tour-dates/",
    "basis": "Original label describes black metal with dark Americana influences; Revolution Hall roster confirms Wayfarer with YOB."
  },
  "claes-almroth-trio-pdx": {
    "name": "Claes Almroth Trio",
    "styles": [
      "Blues",
      "Rock"
    ],
    "url": "https://yukontavernblog.wordpress.com/2020/02/25/claes-almroth-next-to-lutefisk-swedens-most-popular-export/",
    "basis": "Original Yukon Tavern artist interview identifies the Portland trio and Almroth describes its repertoire as blues and rock. Starday's original approved calendar names the same distinctive trio; current Dec 10 occurrence retained."
  },
  "team-dresch-pdx": {
    "name": "Team Dresch",
    "styles": [
      "Punk"
    ],
    "url": "https://www.teamdresch.com/bio-1",
    "basis": "Band's official biography identifies Team Dresch as punk/queercore. Live Wire's exact December 10 Revolution Hall program https://www.livewireradio.org/live-shows/20261210 identifies the same Portland band alongside nonmusic guests; genre belongs to this musical guest, not the entire radio show."
  },
  "temper-city-thirty-knots": {
    "name": "Temper City",
    "styles": [
      "Indie & alternative"
    ],
    "url": "https://music.apple.com/us/album/self-aware-single/1877803357",
    "basis": "Official Self Aware release metadata credits Temper City under exclusive license to Thirty Knots and labels the single Alternative; official artist site identifies the same release. Dante's exact December 10 event https://www.danteslive.com/tm-event/temper-city-94-7fm-december-2-remember/ confirms headliner and Pretty Deadly support.",
    "identityUrls": [
      "https://www.tempercity.com/",
      "https://music.apple.com/us/artist/temper-city/1872869285"
    ]
  },
  "thee-honeybuds-pdx": {
    "name": "Thee Honeybuds",
    "styles": [
      "Americana",
      "Blues",
      "Rock"
    ],
    "url": "https://www.hellogreatpacific.com/events/thee-honeybuds-1",
    "basis": "Original Pendleton venue's January 23, 2026 program describes the band's Americana, blues and rock; Portland hometown and American roots sound corroborated by the artist-profile bio https://www.bandsintown.com/e/109254528-thee-honeybuds-at-the-drift-inn-hotel-and-restaurant?came_from=253. The approved Starday original calendar names the same group on December 10. Do not use conflicting third-party GTA description."
  },
  "dan-lurie-portland": {
    "name": "Dan Lurie",
    "styles": [
      "Indie & alternative",
      "Folk & bluegrass",
      "Pop"
    ],
    "url": "https://danlurie.bandcamp.com/album/making-life-worthwhile",
    "basis": "Artist's Bandcamp identifies Portland songwriter Dan Lurie, Literal Gold release and self-described indie/folk/pop. Exact approved original OpenDate bill names Dan Lurie; current direct ticket recheck was unavailable, so no new status or lineup claim is made.",
    "identityUrls": [
      "https://www.danluriemusic.com/"
    ]
  },
  "heather-christie-starlettes-pdx": {
    "name": "Heather Christie & The Starlettes",
    "styles": [
      "Americana",
      "Folk & bluegrass",
      "Rock",
      "Singer-songwriter"
    ],
    "url": "https://heatherchristiemusic.bandcamp.com/album/heather-christie-the-starlettes-2",
    "basis": "The band's own February 2026 EP identifies the Portland group, acoustic format, Americana, singer-songwriter and folk-rock tags. The exact approved original Starday calendar entry bills the same group; no venue-derived genre."
  },
  "pokey-lafarge": {
    "name": "Pokey LaFarge",
    "styles": [
      "Americana",
      "Folk & bluegrass",
      "Rock"
    ],
    "url": "https://mokbpresents.com/artist/pokey-lafarge/",
    "basis": "Original MOKB promoter artist profile identifies LaFarge's Americana, folk and rockabilly repertoire. Aladdin's original December 2026 calendar https://www.aladdin-theater.com/?style=calendar confirms December 11 at Aladdin Theater."
  },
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
  "auto-turn-turn-turn-2026-12-15-4d1cdfcd848e": {
    "title": "Tracey Nelson + friends",
    "venue": "Turn! Turn! Turn!",
    "date": "2026-12-15",
    "url": "https://app.opendate.io/e/tracey-nelson-friends-december-15-2026-779468",
    "artists": [
      "tracey-nelson-ny",
      "joe-glass-chicago"
    ],
    "remaining": []
  },
  "auto-kenton-club-2026-12-19-c749993e6c2e": {
    "title": "Jamoke Family Christmas Jamoke-Cranefist-Appendage-Burner Phone",
    "venue": "Kenton Club",
    "date": "2026-12-19",
    "url": "https://www.kentonclub.com/",
    "artists": [
      "jamoke-pdx",
      "cranefist-pdx"
    ],
    "remaining": [
      "Appendage",
      "Burner Phone"
    ]
  },
  "auto-no-fun-2026-12-19-3b12f0ac9099": {
    "title": "You, The Audience • TBA • TBA",
    "venue": "No Fun",
    "date": "2026-12-19",
    "url": "https://www.nofunportland.com/events/you-the-audience-tba-tba",
    "artists": [
      "speckle-pdx"
    ],
    "remaining": [
      "Baseball Methodist",
      "You, The Audience"
    ]
  },
  "auto-nova-pdx-2026-12-11-514802050a77": {
    "title": "CHUNK",
    "venue": "Nova PDX",
    "date": "2026-12-11",
    "url": "https://tixr.com/e/214348",
    "artists": [
      "dr-time-palm-springs"
    ],
    "remaining": [
      "Daniel Martini (repertoire not independently confirmed)"
    ]
  },
  "auto-showdown-2026-12-12-ad2222fdc14e": {
    "title": "A Very Tradwife Christmas with Tradwife String Band and Special Guests",
    "venue": "The Showdown",
    "date": "2026-12-12",
    "url": "https://www.showdownpdx.com/tm-event/a-very-tradwife-christmas-with-tradwife-string-band-and-special-guests/",
    "artists": [
      "tradwife-stringband-pdx"
    ],
    "remaining": [
      "Special guests not independently confirmed"
    ]
  },
  "auto-alberta-street-pub-2026-12-14-200c25149c64": {
    "title": "Bradley Tucson // Lexie",
    "venue": "Alberta Street Pub",
    "date": "2026-12-14",
    "url": "https://www.albertastreetpub.com/music/2026/12/14/bradley-tucson-lexie",
    "artists": [
      "hannah-glavor-pdx"
    ],
    "remaining": [
      "Brady Tucson",
      "Lexie"
    ]
  },
  "auto-nova-pdx-2026-12-12-0e50b09df727": {
    "title": "Lumina",
    "venue": "Nova PDX",
    "date": "2026-12-12",
    "url": "https://tixr.com/e/208562",
    "artists": [
      "haana-producer"
    ],
    "remaining": [
      "Other artists and DJs not independently confirmed"
    ]
  },
  "auto-turn-turn-turn-2026-12-12-59be7cc00b07": {
    "title": "Sea Holly + Gravure + Brotherhusbands + Quinn Gatsby",
    "venue": "Turn! Turn! Turn!",
    "date": "2026-12-12",
    "url": "https://app.opendate.io/e/sea-holly-gravure-brotherhusbands-quinn-gatsby-december-12-2026-805017",
    "artists": [
      "gravure-pdx"
    ],
    "remaining": [
      "Sea Holly",
      "Brotherhusbands",
      "Quinn Gatsby"
    ]
  },
  "auto-mississippi-polaris-2026-12-13-25aabd899a11": {
    "title": "ML Johnson (Release Show)",
    "venue": "Mississippi Studios",
    "date": "2026-12-13",
    "url": "https://www.etix.com/ticket/p/48776452/ml-johnson-release-show-portland-mississippi-studios",
    "artists": [
      "tispur-pdx"
    ],
    "remaining": [
      "ML Johnson",
      "Slow C"
    ]
  },
  "auto-kenton-club-2026-12-18-f5be9166fd60": {
    "title": "Achemondo-Vista House-Generifus",
    "venue": "Kenton Club",
    "date": "2026-12-18",
    "url": "https://www.kentonclub.com/",
    "artists": [
      "generifus-olympia"
    ],
    "remaining": [
      "Achemondo",
      "Vista House"
    ]
  },
  "auto-star-theater-2026-12-19-ad7261cdbeed": {
    "title": "FOR THE FOSTERS FEST with Portugal. The Man (special performance), Beautiful Freaks, Lord Lawrence, 2NDSON, Wayne Grey, & more",
    "venue": "Star Theater",
    "date": "2026-12-19",
    "url": "https://www.startheaterportland.com/tm-event/for-the-foster-fest-with-portugal-the-man-special-performance-beautiful-freaks-lord-lawrence-2ndson-wayne-grey-more/",
    "artists": [
      "portugal-the-man"
    ],
    "remaining": [
      "Beautiful Freaks",
      "Lord Lawrence",
      "2NDSON",
      "Wayne Grey",
      "Other announced performers"
    ]
  },
  "auto-mammoth-nw-2026-12-19-79431931f341": {
    "title": "Couch Dog",
    "venue": "Hawthorne Lounge",
    "date": "2026-12-19",
    "url": "https://mammothnw.com/event/couch-dog-2/hawthorne-theatre-lounge/portland-oregon/",
    "artists": [
      "couch-dog-california"
    ],
    "remaining": [
      "Dark Dazey"
    ]
  },
  "auto-dantes-2026-12-19-074d3b8d9ed5": {
    "title": "MAGENTA WAVE with guests",
    "venue": "Dante's",
    "date": "2026-12-19",
    "url": "https://www.danteslive.com/tm-event/magenta-wave-with-guests/",
    "artists": [
      "magenta-wave-seattle"
    ],
    "remaining": [
      "Guests not independently confirmed"
    ]
  },
  "auto-the-off-beat-2026-12-20-cb442ab1dd88": {
    "title": "12/20 Larry Yes, Sandy Street Stompers, Myla King",
    "venue": "The Off Beat",
    "date": "2026-12-20",
    "url": "https://calendar.friendsofnoise.org/shows/12-20-larry-yes-sandy-street-stompers-myla-king-december-20-2026-813889",
    "artists": [
      "larry-yes-pdx"
    ],
    "remaining": [
      "Sandy Street Stompers",
      "Myla King"
    ]
  },
  "auto-mississippi-polaris-2026-12-21-fbf9abe66d9d": {
    "title": "MAE.SUN 6th Annual Winter Solstice Party",
    "venue": "Mississippi Studios",
    "date": "2026-12-21",
    "url": "https://www.etix.com/ticket/p/78436853/maesun-6th-annual-winter-solstice-party-portland-mississippi-studios",
    "artists": [
      "mae-sun"
    ],
    "remaining": [
      "Supporting lineup not independently confirmed"
    ]
  },
  "auto-alberta-rose-theatre-2026-12-23-7e71027fff48": {
    "title": "Ben Rice’s Christmas Guitar Summit",
    "venue": "Alberta Rose Theatre",
    "date": "2026-12-23",
    "url": "https://albertarosetheatre.com/event/ben-rices-christmas-guitar-summit/alberta-rose-theatre/portland-oregon/",
    "artists": [
      "ben-rice-pdx"
    ],
    "remaining": [
      "Johnny Wheels",
      "Ty Curtis",
      "Jake Blair",
      "Glenn Hoover",
      "PDX Hustle"
    ]
  },
  "auto-turn-turn-turn-2026-12-26-f567046b4579": {
    "title": "Marcia Bassett & St Celfer + Nowhere Flower + The Tenses",
    "venue": "Turn! Turn! Turn!",
    "date": "2026-12-26",
    "url": "https://app.opendate.io/e/marcia-bassett-st-celfer-nowhere-flower-the-tenses-december-26-2026-806257",
    "artists": [
      "marcia-bassett"
    ],
    "remaining": [
      "St Celfer",
      "Nowhere Flower",
      "The Tenses"
    ]
  },
  "auto-aladdin-theater-2026-12-31-dc59c8cb47c5": {
    "title": "Jenny Don't and the Spurs Cowboy Prom NYE 2026",
    "venue": "Aladdin Theater",
    "date": "2026-12-31",
    "url": "https://www.etix.com/ticket/p/40559385/jenny-dont-and-the-spurs-cowboy-prom-nye-2026-portland-aladdin-theater",
    "artists": [
      "jenny-dont-spurs"
    ],
    "remaining": [
      "Supporting lineup not independently confirmed"
    ]
  },
  "auto-mission-theater-2026-12-31-2d4f0ff350af": {
    "title": "New Year's Eve with Garcia Birthday Band",
    "venue": "Mission Theater",
    "date": "2026-12-31",
    "url": "https://www.mcmenamins.com/events/278879-new-years-eve-with-garcia-birthday-band",
    "artists": [
      "garcia-birthday-band-pdx"
    ],
    "remaining": [
      "Supporting lineup not independently confirmed"
    ]
  },
  "auto-alberta-rose-theatre-2026-12-31-30b300d0acc3": {
    "title": "Glitterfox with special guests Camp Crush – New Year’s Eve",
    "venue": "Alberta Rose Theatre",
    "date": "2026-12-31",
    "url": "https://albertarosetheatre.com/event/glitterfox-with-special-guests-camp-crush-new-years-eve/alberta-rose-theatre/portland-oregon/",
    "artists": [
      "camp-crush-pdx"
    ],
    "remaining": [
      "Glitterfox"
    ]
  },
  "auto-mississippi-polaris-2026-12-31-6c59fc829cb6": {
    "title": "The Macks",
    "venue": "Mississippi Studios",
    "date": "2026-12-31",
    "url": "https://www.etix.com/ticket/p/80232497/the-macks-portland-mississippi-studios",
    "artists": [
      "the-macks-pdx"
    ],
    "remaining": [
      "Supporting lineup not independently confirmed"
    ]
  },
  "auto-mississippi-polaris-2026-12-13-4026f0e0c488": {
    "title": "Ruby Haunt",
    "venue": "Polaris Hall",
    "date": "2026-12-13",
    "url": "https://www.etix.com/ticket/p/42616781/ruby-haunt-portland-polaris-hall",
    "artists": [
      "ruby-haunt"
    ],
    "remaining": [
      "VHS Ghost"
    ]
  },
  "auto-twilight-2026-12-16-0698ec1c7ae8": {
    "title": "999 Kra! (20 Year Reunion Show) w/ Tonight We Launch, Mechlo, Denim Dad, Thee Three DJs",
    "venue": "Twilight Cafe and Bar",
    "date": "2026-12-16",
    "url": "https://www.twilightcafeandbar.com/event/468931/999-kra-20-year-reunion-show-w-tonight-we-launch-mechlo-denim-dad-thee-three-djs",
    "artists": [
      "mechlo-portland"
    ],
    "remaining": [
      "999 Kra!",
      "Tonight We Launch",
      "Denim Dad",
      "Thee Three DJs"
    ]
  },
  "auto-alberta-street-pub-2026-12-17-8cbe661c7e65": {
    "title": "FESTIVALE COOL NUTZ - NIGHT ONE",
    "venue": "Alberta Street Pub",
    "date": "2026-12-17",
    "url": "https://www.albertastreetpub.com/music/2026/11/17/festivale-cool-nutz-night-one",
    "artists": [
      "tope-portland"
    ],
    "remaining": [
      "Talilo",
      "Swiggle Mandela",
      "Mighty"
    ]
  },
  "auto-alberta-street-pub-2026-12-18-ede9a6244184": {
    "title": "FESTIVALE COOL NUTZ - NIGHT TWO",
    "venue": "Alberta Street Pub",
    "date": "2026-12-18",
    "url": "https://www.albertastreetpub.com/music/2026/11/17/festivale-cool-nutz-night-one-kdjr5",
    "artists": [
      "cool-nutz-portland"
    ],
    "remaining": [
      "Bosko"
    ]
  },
  "auto-jack-london-revue-2026-12-18-818335ff3914": {
    "title": "Cyrus Nabipoor's Crescent City Christmas Card",
    "venue": "Jack London Revue",
    "date": "2026-12-18",
    "url": "https://www.jacklondonrevue.com/tm-event/cyrus-nabipoors-crescent-city-christmas-card/",
    "artists": [
      "cyrus-nabipoor"
    ],
    "remaining": [
      "Supporting lineup not independently confirmed"
    ]
  },
  "auto-aladdin-theater-2026-12-19-b22ccf0a8058": {
    "title": "True Loves",
    "venue": "Aladdin Theater",
    "date": "2026-12-19",
    "url": "https://www.etix.com/ticket/p/38815767/true-loves-portland-aladdin-theater",
    "artists": [
      "true-loves-seattle"
    ],
    "remaining": [
      "Supporting lineup not independently confirmed"
    ]
  },
  "auto-mississippi-polaris-2026-12-20-e47b806784bb": {
    "title": "The Shivas",
    "venue": "Mississippi Studios",
    "date": "2026-12-20",
    "url": "https://www.etix.com/ticket/p/91055154/the-shivas-portland-mississippi-studios",
    "artists": [
      "the-shivas-portland"
    ],
    "remaining": [
      "Bijoux Cone"
    ]
  },
  "auto-revolution-hall-2026-12-20-f3bfc5e91945": {
    "title": "An Evening with Patterson Hood (of Drive-By Truckers)",
    "venue": "Show Bar at Revolution Hall",
    "date": "2026-12-20",
    "url": "https://www.etix.com/ticket/p/30431441/an-evening-with-patterson-hood-of-driveby-truckers-portland-show-bar-at-revolution-hall",
    "artists": [
      "patterson-hood"
    ],
    "remaining": [
      "Supporting lineup not independently confirmed"
    ]
  },
  "auto-turn-turn-turn-2026-12-13-a1e96d89384c": {
    "title": "Love Hiss (duo) + AC Sapphire + Elizabeth Veneble",
    "venue": "Turn! Turn! Turn!",
    "date": "2026-12-13",
    "url": "https://app.opendate.io/e/love-hiss-duo-ac-sapphire-elizabeth-veneble-december-13-2026-805028",
    "artists": [
      "ac-sapphire"
    ],
    "remaining": [
      "Love Hiss (duo)",
      "Elizabeth Veneble"
    ]
  },
  "auto-alberta-street-pub-2026-12-13-041e2eef3560": {
    "title": "Donna Jones - HOLLA-DAY SHOW",
    "venue": "Alberta Street Pub",
    "date": "2026-12-13",
    "url": "https://www.albertastreetpub.com/music/2026/12/13/donna-jones-holla-day-show",
    "artists": [
      "donna-jones-pdx"
    ],
    "remaining": []
  },
  "auto-turn-turn-turn-2026-12-14-4660fa89135f": {
    "title": "Cruise Control + Nighttime (LA) + Strange Pilgrim + DJ Jeffrey Silverstein",
    "venue": "Turn! Turn! Turn!",
    "date": "2026-12-14",
    "url": "https://app.opendate.io/e/cruise-control-nighttime-la-strange-pilgrim-dj-jeffrey-silverstein-december-14-2026-799010",
    "artists": [
      "cruise-control-pdx"
    ],
    "remaining": [
      "Nighttime (LA)",
      "Strange Pilgrim",
      "DJ Jeffrey Silverstein"
    ]
  },
  "auto-mississippi-polaris-2026-12-15-61eacd1cfe9c": {
    "title": "SOLD OUT: Swervedriver raise at 35",
    "venue": "Mississippi Studios",
    "date": "2026-12-15",
    "url": "https://www.etix.com/ticket/p/74993592/sold-outswervedriver-raise-at-35-portland-mississippi-studios",
    "artists": [
      "swervedriver-oxford"
    ],
    "remaining": [
      "Supporting lineup not independently confirmed"
    ]
  },
  "auto-turn-turn-turn-2026-12-16-9da3fd567d3b": {
    "title": "Hazel Ra + Sister Species (MPLS) + Marty Badov & Bailey Diemer",
    "venue": "Turn! Turn! Turn!",
    "date": "2026-12-16",
    "url": "https://app.opendate.io/e/hazel-ra-sister-species-mpls-marty-badov-bailey-diemer-december-16-2026-802071",
    "artists": [
      "sister-species-minneapolis"
    ],
    "remaining": [
      "Hazel Ra",
      "Marty Badov & Bailey Diemer"
    ]
  },
  "auto-holocene-2026-12-16-ff9ebb4ec10d": {
    "title": "Lucky Star (album release show) // Grolixes // Big Top",
    "venue": "Holocene",
    "date": "2026-12-16",
    "url": "https://www.holocene.org/events/2026-12-16-lucky-star-album-release-show-grolixes-big-top",
    "artists": [
      "lucky-star-pdx"
    ],
    "remaining": [
      "Grolixes",
      "Big Top"
    ]
  },
  "auto-roseland-2026-12-17-5f4f54b8c2c5": {
    "title": "Honey Revenge x Dead Poet Society",
    "venue": "Roseland Theater",
    "date": "2026-12-17",
    "url": "https://roselandpdx.com/event/honey-revenge-x-dead-poet-society/roseland-theater/portland-oregon/",
    "artists": [
      "honey-revenge-la"
    ],
    "remaining": [
      "Dead Poet Society",
      "HUNNY",
      "BROADSIDE"
    ]
  },
  "auto-hawthorne-theatre-2026-12-17-75f6b2d7f7e1": {
    "title": "Eelke Kleijn",
    "venue": "Hawthorne Theatre",
    "date": "2026-12-17",
    "url": "https://hawthornetheatre.com/event/eelke-kleijn/hawthorne-theatre/portland-oregon/",
    "artists": [
      "eelke-kleijn"
    ],
    "remaining": [
      "Supporting lineup not independently confirmed"
    ]
  },
  "auto-turn-turn-turn-2026-12-17-9f3a77662648": {
    "title": "Water Shrews + V. Vecker (Fla) + Tom Scully (Sea) + PatrickMcCauley",
    "venue": "Turn! Turn! Turn!",
    "date": "2026-12-17",
    "url": "https://app.opendate.io/e/water-shrews-v-vecker-fla-tom-scully-sea-patrickmccauley-december-17-2026-806010",
    "artists": [
      "water-shrews-pdx"
    ],
    "remaining": [
      "V. Vecker",
      "Tom Scully",
      "Patrick McCauley"
    ]
  },
  "auto-turn-turn-turn-2026-12-11-e49d423e372e": {
    "title": "Quickly Quickly + Swinging + Slipper Elm",
    "venue": "Turn! Turn! Turn!",
    "date": "2026-12-11",
    "url": "https://app.opendate.io/e/quickly-quickly-swinging-slipper-elm-december-11-2026-805027",
    "artists": [
      "quickly-quickly-pdx"
    ],
    "remaining": [
      "Swinging",
      "Slipper Elm"
    ]
  },
  "auto-kenton-club-2026-12-11-37bb69bce2a5": {
    "title": "Exploding Whales-Trouble Cuts Desert Shame",
    "venue": "Kenton Club",
    "date": "2026-12-11",
    "url": "https://www.kentonclub.com/",
    "artists": [
      "desert-shame-pdx"
    ],
    "remaining": [
      "Exploding Whales",
      "Trouble Cuts"
    ]
  },
  "indie-no-void-lord-support-tba-2026-12-11": {
    "title": "Void Lord • support TBA",
    "venue": "No Fun",
    "date": "2026-12-11",
    "url": "https://www.nofunportland.com/events/void-lord-tba-tba",
    "artists": [
      "cue-the-sun-pdx"
    ],
    "remaining": [
      "Void Lord",
      "Death Smoke"
    ]
  },
  "auto-kenton-club-2026-12-12-227c1476349f": {
    "title": "Trabants playing The Ventures Christmas Album",
    "venue": "Kenton Club",
    "date": "2026-12-12",
    "url": "https://www.kentonclub.com/",
    "artists": [
      "trabants"
    ],
    "remaining": [
      "Monovisions",
      "The No Goes",
      "Los Spooks",
      "Cheex"
    ]
  },
  "auto-holocene-2026-12-13-77e4464776c3": {
    "title": "Josie Edwards",
    "venue": "Holocene",
    "date": "2026-12-13",
    "url": "https://www.holocene.org/events/2026-12-13-josie-edwards",
    "artists": [
      "josie-edwards-nashville"
    ],
    "remaining": [
      "Hudson Ingram"
    ]
  },
  "auto-mississippi-polaris-2026-12-14-e85a36bbc689": {
    "title": "Graham Hunt / 9Million",
    "venue": "Polaris Hall",
    "date": "2026-12-14",
    "url": "https://www.etix.com/ticket/p/44720856/graham-hunt-9million-portland-polaris-hall",
    "artists": [
      "graham-hunt-madison"
    ],
    "remaining": [
      "9Million",
      "Amulets"
    ]
  },
  "auto-aladdin-theater-2026-12-15-e565d431834e": {
    "title": "JD McPherson - SOCKS: A Rock N’ Roll Christmas Tour",
    "venue": "Aladdin Theater",
    "date": "2026-12-15",
    "url": "https://www.etix.com/ticket/p/80605810/jd-mcpherson-socksa-rock-nroll-christmas-tour-portland-aladdin-theater",
    "artists": [
      "jd-mcpherson"
    ],
    "remaining": [
      "Supporting lineup not independently confirmed"
    ]
  },
  "auto-revolution-hall-2026-12-17-30c067f000a2": {
    "title": "YOB",
    "venue": "Revolution Hall",
    "date": "2026-12-17",
    "url": "https://www.etix.com/ticket/p/50454498/yob-portland-revolution-hall",
    "artists": [
      "yob-eugene",
      "wayfarer-denver"
    ],
    "remaining": []
  },
  "auto-starday-tavern-2026-12-25-fb02c47dac2d": {
    "title": "Heather Christie & The Starlettes",
    "venue": "Starday Tavern",
    "date": "2026-12-25",
    "url": "https://www.google.com/calendar/event?eid=OW92ZzFmMHJwM3ExbXJjYTJhZmFtdGRjb2NfMjAyNjEyMjZUMDIwMDAwWiBtNTl2amh2Y3YwaWZscHYyaWtub3FsbXVxb0Bn",
    "artists": [
      "heather-christie-starlettes-pdx"
    ],
    "remaining": [
      "Supporting lineup not independently confirmed"
    ]
  },
  "auto-starday-tavern-2026-12-10-c1ee6f599a9e": {
    "title": "Claes Almroth Trio",
    "venue": "Starday Tavern",
    "date": "2026-12-10",
    "url": "https://www.google.com/calendar/event?eid=NTlmbzc5ajVkMXNncjV1anJmODRlZnZoa2ZfMjAyNjEyMTFUMDEzMDAwWiBtNTl2amh2Y3YwaWZscHYyaWtub3FsbXVxb0Bn",
    "artists": [
      "claes-almroth-trio-pdx"
    ],
    "remaining": [
      "Current supporting lineup, if any, not independently confirmed"
    ]
  },
  "auto-revolution-hall-2026-12-10-9fef8420f6d9": {
    "title": "Live Wire with Luke Burbank",
    "venue": "Revolution Hall",
    "date": "2026-12-10",
    "url": "https://www.etix.com/ticket/p/32891845/live-wire-with-luke-burbank-portland-revolution-hall",
    "artists": [
      "team-dresch-pdx"
    ],
    "remaining": [
      "Any additional musical guests not independently confirmed"
    ]
  },
  "auto-dantes-2026-12-10-bc83eaf6d5f9": {
    "title": "TEMPER CITY ~ 94/7fm December 2 Remember",
    "venue": "Dante's",
    "date": "2026-12-10",
    "url": "https://www.danteslive.com/tm-event/temper-city-94-7fm-december-2-remember/",
    "artists": [
      "temper-city-thirty-knots"
    ],
    "remaining": [
      "Pretty Deadly (genre and identity not independently confirmed)"
    ]
  },
  "auto-starday-tavern-2026-12-10-c93640484f74": {
    "title": "Thee Honeybuds",
    "venue": "Starday Tavern",
    "date": "2026-12-10",
    "url": "https://www.google.com/calendar/event?eid=MmRibGdxMmo1bmFnMDBhZ3JqdnB2OW9mMDkgbTU5dmpodmN2MGlmbHB2Mmlrbm9xbG11cW9AZw",
    "artists": [
      "thee-honeybuds-pdx"
    ],
    "remaining": [
      "Current supporting lineup, if any, not independently confirmed"
    ]
  },
  "auto-turn-turn-turn-2026-12-10-2101bc495953": {
    "title": "Super Taken + Zwongr + Dan Lurie",
    "venue": "Turn! Turn! Turn!",
    "date": "2026-12-10",
    "url": "https://app.opendate.io/e/super-taken-zwongr-dan-lurie-december-10-2026-805026",
    "artists": [
      "dan-lurie-portland"
    ],
    "remaining": [
      "Super Taken",
      "Zwongr"
    ]
  },
  "auto-starday-tavern-2026-12-11-8d3031aa779e": {
    "title": "Heather Christie & The Starlettes",
    "venue": "Starday Tavern",
    "date": "2026-12-11",
    "url": "https://www.google.com/calendar/event?eid=NDA4YjcydWI4cHFmdGpwazZpZzhvczNlNDhfMjAyNjEyMTJUMDEzMDAwWiBtNTl2amh2Y3YwaWZscHYyaWtub3FsbXVxb0Bn",
    "artists": [
      "heather-christie-starlettes-pdx"
    ],
    "remaining": [
      "Current supporting lineup, if any, not independently confirmed"
    ]
  },
  "auto-aladdin-theater-2026-12-11-6da4418c8c5b": {
    "title": "Pokey LaFarge",
    "venue": "Aladdin Theater",
    "date": "2026-12-11",
    "url": "https://www.etix.com/ticket/p/55334627/pokey-lafarge-portland-aladdin-theater",
    "artists": [
      "pokey-lafarge"
    ],
    "remaining": [
      "Full supporting lineup not independently confirmed"
    ]
  },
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
  function reviewedArtistBill(e) {
    const binding = artistBills[e.id];
    if (!binding || binding.title !== e.title || binding.venue !== e.venue ||
        binding.url !== e.url || binding.date !== String(e.startsAt || "").slice(0,10))
      return null;
    return binding;
  }
  function artistReview(e) {
    const binding = reviewedArtistBill(e);
    if (!binding) return e.category === "Music" ? sourceArtistReview(e.sourcePerformers) : null;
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
  const api = {apply, eligible, sourceArtistReview, diagnoseSourceArtist, reviewedArtistBill};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else window.SHOWS_TAGS = api;
})();
