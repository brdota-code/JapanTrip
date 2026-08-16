/* =====================================================================
   Asia Trip 2026 — trip data (PUBLIC)
   Sensitive details (hotel names, confirmation codes, flight/train refs,
   the DMZ QR) live in private.js and only appear after the visitor unlocks.

   Each day has an ordered `plan` of items rendered as a connected sequence
   of tiles. `toNext` is the (approximate) travel time/mode to the next tile.
   Item shapes:
     activity : { time?, text, maps?, booked?, tentative?, toNext? }
     meal     : { eat:true, meal, name, note?, maps?, reserved?, time?, toNext? }
   Use toNext:"or" between a spot and its alternative.
   `hotels` here holds only booking STATUS + count; names come from private.js.
   ===================================================================== */

const TRIP = {
  title: "Asia Trip",
  subtitle: "Japan · Korea · Hong Kong",
  dateRange: "Aug 22 – Sep 13, 2026 · 23 days",
  cities: [
    /* ================================================= TOKYO (arrival) */
    {
      id: "tokyo-1",
      name: "Tokyo",
      tagline: "Arrival & the west side",
      emoji: "🗼",
      country: "Japan",
      flag: "🇯🇵",
      accent: "#3c5670",
      dateRange: "Aug 22 – 25",
      hotels: [{ status: "confirmed" }],
      days: [
        {
          date: "Fri · Aug 22",
          subtitle: "Arrival",
          plan: [
            { time: "4:00 PM", text: "Land at the airport, clear customs", toNext: "🚗 ~75 min from NRT" },
            { time: "Afternoon", text: "Train or car to Kioicho, check in at the hotel, reset", toNext: "🚕 ~15 min to Shibuya" },
            { eat: true, meal: "Dinner", name: "Yakitori Torinosu, Shibuya", note: "11F, Park Way Terrace. Counter seats facing the grill, English explanations, accepts cards. Closed Sundays, so tonight works.", maps: "Yakitori Torinosu Shibuya Tokyo", toNext: "or" },
            { eat: true, meal: "Backup", name: "Toritake, Dogenzaka", note: "No reservation needed, open until 11 PM.", maps: "Toritake Dogenzaka Shibuya Tokyo", toNext: "🚕 ~15 min back" },
            { time: "Evening", text: "Stay local — don't overreach on day one" }
          ]
        },
        {
          date: "Sat · Aug 23",
          subtitle: "Fish market and the west side",
          plan: [
            { time: "5:30 AM", text: "If jet lag has you up, the single best day for Toyosu Market. Tuna auction viewing deck opens early.", maps: "Toyosu Market Tokyo", toNext: "🚶 in the market" },
            { eat: true, meal: "Breakfast", name: "Sushi Dai or Daiwa Sushi, Toyosu", note: "Omakase ~¥7,000, world-class value. Closed Sun & Wed — today's your window. Expect a queue, arrive by 6 AM. Quieter alt: Tsukiji Kagura Sushi or Shou.", maps: "Sushi Dai Toyosu Market Tokyo", toNext: "🚇 ~30 min to Harajuku" },
            { time: "Late morning", text: "Meiji Shrine, then the Harajuku & Omotesando walk", maps: "Meiji Shrine Tokyo", toNext: "🚶 ~15 min to Shibuya" },
            { time: "Afternoon", text: "Shibuya Crossing, then Shibuya Sky for the sunset slot (book ahead)", maps: "Shibuya Sky Tokyo", toNext: "🚕 ~10 min" },
            { eat: true, meal: "Dinner", name: "Sushi Suzuki", note: "Your sushi omakase reservation.", maps: "Sushi Suzuki Tokyo", reserved: true, time: "6:00 PM", toNext: "🚶 nearby" },
            { time: "Evening", text: "Shibuya backstreets" }
          ]
        },
        {
          date: "Sun · Aug 24",
          subtitle: "Mt Fuji day trip",
          plan: [
            { time: "10:00 AM", text: "Train to Fujikawaguchiko", maps: "Kawaguchiko Station", toNext: "🚶 by the station" },
            { eat: true, meal: "Lunch", name: "Hoto noodle houses, Kawaguchiko Station", note: "The regional specialty. Casual, walk-up.", maps: "Hoto Fudo Kawaguchiko", toNext: "🚌 ~15 min" },
            { time: "Midday", text: "Lake Kawaguchi shoreline, Chureito Pagoda for the classic Fuji shot, Oishi Park", maps: "Chureito Pagoda Fujiyoshida", toNext: "🚆 ~2h to Tokyo" },
            { time: "6:00 PM", text: "Return to Tokyo", toNext: "🚶 at Shinjuku" },
            { eat: true, meal: "Dinner", name: "Ramen Kamo to Negi, Shinjuku West Exit", note: "Duck broth, open very late, no reservation after a long travel day.", maps: "Kamo to Negi Shinjuku Tokyo", toNext: "or" },
            { eat: true, meal: "Alternative", name: "Ichiran Shinjuku", note: "Open 24 hours, solo booths.", maps: "Ichiran Shinjuku Tokyo" }
          ]
        }
      ]
    },
    /* ================================================= OSAKA */
    {
      id: "osaka",
      name: "Osaka",
      tagline: "Neon, castle & Kobe beef",
      emoji: "🏯",
      country: "Japan",
      flag: "🇯🇵",
      accent: "#a85c48",
      dateRange: "Aug 25 – 28",
      hotels: [{ status: "confirmed" }],
      days: [
        {
          date: "Mon · Aug 25",
          subtitle: "Travel and Dotonbori",
          plan: [
            { time: "Morning", text: "A last easy morning in Tokyo — pack, check out and store the bags, a final stroll or coffee", toNext: "🚶 nearby" },
            { eat: true, meal: "Lunch", name: "Lunch in Tokyo", note: "Something near the hotel or Tokyo Station before the train.", toNext: "🚇 to Tokyo Station" },
            { time: "5:21 PM", text: "Shinkansen to Shin-Osaka (Nozomi 273), arriving 7:48 PM — grab an ekiben for the ride, then check in at the hotel in Umeda", maps: "Shin-Osaka Station", toNext: "🚇 ~15 min to Dotonbori" },
            { eat: true, meal: "Dinner", name: "Kushikatsu Shirotaya, Dotonbori", note: "3F. Better food and a calmer room than the famous chains. Note the one-dip rule on the shared sauce.", maps: "Kushikatsu Shirotaya Dotonbori Osaka", toNext: "or" },
            { eat: true, meal: "Alternative", name: "Shinsekai Kushikatsu Ittoku", note: "App-based ordering with an English menu.", maps: "Kushikatsu Ittoku Shinsekai Osaka", toNext: "🚶 right there" },
            { time: "Evening", text: "Dotonbori for the neon, the Glico sign, Ebisubashi bridge, and the canal", maps: "Dotonbori Osaka" }
          ]
        },
        {
          date: "Tue · Aug 26",
          subtitle: "Osaka proper",
          plan: [
            { time: "Morning", text: "Osaka Castle and the surrounding park", maps: "Osaka Castle", toNext: "🚇 ~15 min" },
            { eat: true, meal: "Lunch", name: "Kuromon Ichiba Market", note: "Graze it directly — grilled scallops, uni, wagyu skewers, fresh fruit.", maps: "Kuromon Ichiba Market Osaka", toNext: "🚶 ~10 min" },
            { time: "Afternoon", text: "Shinsekai and Tsutenkaku Tower, then Den Den Town (Nipponbashi) — Osaka's anime and electronics quarter — and Doguyasuji, the covered kitchenware street", maps: "Nipponbashi Den Den Town Osaka", toNext: "🚊 ~15 min (Hankai tram)" },
            { time: "Late afternoon", text: "Sumiyoshi Taisha — one of Japan's oldest shrines, famous for its steep arched Sorihashi bridge", maps: "Sumiyoshi Taisha Osaka", toNext: "🚇 ~30 min to Umeda" },
            { eat: true, meal: "Dinner", name: "Umeda, near the hotel", note: "Your night for wagyu teppanyaki or a proper izakaya. Ask the hotel concierge to book the day before.", toNext: "🚶 ~10 min" },
            { time: "Evening", text: "Umeda Sky Building Floating Garden Observatory at dusk", maps: "Umeda Sky Building Osaka" }
          ]
        },
        {
          date: "Wed · Aug 27",
          subtitle: "Kobe day trip",
          plan: [
            { time: "10:00 AM", text: "Train to Sannomiya (~30 min)", maps: "Sannomiya Station Kobe", toNext: "🚶 ~15 min uphill" },
            { time: "Late morning", text: "Kitano Ijinkan foreign residences district", maps: "Kitano Ijinkan Kobe", toNext: "🚶 ~10 min" },
            { eat: true, meal: "Lunch", name: "Kobe Beef KOJYU, Kitanagasadori", note: "The steak day. Teppanyaki counter, chef assigned to your table, exceptional. Lunch sets are dramatically better value than dinner. Book ahead.", maps: "Kobe Beef Kojyu Kobe", toNext: "or" },
            { eat: true, meal: "Alternatives", name: "Mouriya Honten / Steakland Kobe-kan", note: "Mouriya for the more formal version, or Steakland for certified Kobe at accessible prices.", maps: "Mouriya Honten Kobe", toNext: "🚶 ~10 min to the ropeway" },
            { time: "Afternoon", text: "Nunobiki Herb Garden ropeway, or Kobe Harborland and the port", maps: "Nunobiki Herb Garden Kobe", toNext: "🚆 ~30 min" },
            { time: "6:00 PM", text: "Back to Osaka", toNext: "🚇 ~10 min" },
            { eat: true, meal: "Dinner", name: "Takoyaki & a beer in Dotonbori", note: "Keep it light back in Osaka after that lunch.", maps: "Dotonbori Osaka" }
          ]
        }
      ]
    },
    /* ================================================= HIROSHIMA & MIYAJIMA */
    {
      id: "hiroshima-miyajima",
      name: "Hiroshima & Miyajima",
      tagline: "Peace Park & the floating torii",
      emoji: "⛩️",
      country: "Japan",
      flag: "🇯🇵",
      accent: "#4c7a62",
      dateRange: "Aug 28 – 30",
      hotels: [{ status: "confirmed" }, { status: "confirmed" }],
      days: [
        {
          date: "Thu · Aug 28",
          subtitle: "Hiroshima",
          plan: [
            { time: "Morning", text: "Check out, last Osaka coffee", toNext: "🚇 to Shin-Osaka" },
            { eat: true, meal: "Lunch", name: "On the train, or Hiroshima Station", note: "A quick bowl on arrival.", toNext: "🚆 1h25 to Hiroshima" },
            { time: "2:02 PM", text: "The Shinkansen to Hiroshima (Nozomi 29), arriving 3:27 PM; check in at the hotel (adjacent to the station)", toNext: "🚋 ~15 min (tram)" },
            { time: "Late afternoon", text: "Peace Memorial Park, the A-Bomb Dome, and the Peace Memorial Museum. Allow at least two hours and go in with the right headspace.", maps: "Hiroshima Peace Memorial Park", toNext: "🚶 right there" },
            { time: "Late afternoon", text: "A walk along the riverside promenade beside the A-Bomb Dome, where the Motoyasu and Ota rivers meet", maps: "Motoyasu River A-Bomb Dome Hiroshima", toNext: "🚶 ~5 min" },
            { eat: true, meal: "Dinner", name: "Nagataya, by Peace Memorial Park", note: "The definitive Hiroshima-style okonomiyaki — layered rather than mixed, with noodles. Also order the oysters and a lemon sour. Go at 5 PM to beat the queue. Closed Tuesdays, so tonight is fine.", maps: "Nagataya Okonomiyaki Hiroshima", toNext: "or" },
            { eat: true, meal: "Alternative", name: "Okonomimura", note: "A building with floors of competing okonomiyaki counters. Note Momiji-Tei is closed Thursdays.", maps: "Okonomimura Hiroshima", toNext: "🚶 ~5 min" },
            { time: "Evening", text: "Hondori shopping arcade", maps: "Hondori Shopping Arcade Hiroshima" }
          ]
        },
        {
          date: "Fri · Aug 29",
          subtitle: "Miyajima",
          plan: [
            { time: "Morning", text: "Hiroshima Castle or Shukkeien Garden, both close to the station", maps: "Hiroshima Castle", toNext: "🚆 + ⛴️ ~1h to Miyajima" },
            { time: "2:00 PM", text: "Ferry to Miyajima, check in at the ryokan", maps: "Miyajima Ferry Terminal", toNext: "🚶 to Omotesando" },
            { eat: true, meal: "Lunch", name: "Omotesando shopping street, Miyajima", note: "Grilled oysters, anago-meshi (conger eel over rice), fresh momiji manju.", maps: "Miyajima Omotesando Shopping Street", toNext: "🚶 ~5 min" },
            { time: "Late afternoon", text: "Itsukushima Shrine and the floating torii. Check the tide table — high tide gives the floating effect, low tide lets you walk out to the gate.", maps: "Itsukushima Shrine Miyajima", toNext: "🚶 to the ryokan" },
            { eat: true, meal: "Dinner", name: "Kaiseki at the ryokan", note: "The ryokan serves a multi-course kaiseki as part of your stay, so no booking needed. Do not eat a large lunch.", toNext: "🚶 stroll the island" },
            { time: "Evening", text: "Once the day-trippers leave, the island empties out and becomes magical. This is the whole point of staying overnight." }
          ]
        }
      ]
    },
    /* ================================================= KYOTO */
    {
      id: "kyoto",
      name: "Kyoto",
      tagline: "Temples, torii & kaiseki",
      emoji: "🍵",
      country: "Japan",
      flag: "🇯🇵",
      accent: "#9c4f42",
      dateRange: "Aug 30 – Sep 2",
      hotels: [{ status: "confirmed" }],
      days: [
        {
          date: "Sat · Aug 30",
          subtitle: "Travel and eastern Kyoto",
          plan: [
            { time: "Morning", text: "Ferry back to the mainland, then the 11:03 Shinkansen from Hiroshima to Kyoto (arrives 12:43)", toNext: "🚆 arrive Kyoto 12:43" },
            { eat: true, meal: "Lunch", name: "On the train, or near Kyoto Station", note: "On arrival.", toNext: "🚕 ~15 min to Higashiyama" },
            { time: "Afternoon", text: "Check in at the hotel, then Nanzen-ji and the Philosopher's Path through northern Higashiyama", maps: "Philosopher's Path Kyoto", toNext: "🚕 ~15 min south" },
            { time: "Late afternoon", text: "Kiyomizu-dera and the Sannenzaka & Ninenzaka lanes", maps: "Kiyomizu-dera Kyoto", toNext: "🚕 ~15 min" },
            { eat: true, meal: "Dinner", name: "Kuishinbo Yamanaka", note: "Your confirmed Kyoto dinner reservation.", maps: "Kuishinbo no Yamanaka Kyoto", reserved: true, time: "7:00 PM", toNext: "🚶 ~10 min" },
            { time: "Evening", text: "Gion at dusk, Hanamikoji street and the Shirakawa canal", maps: "Hanamikoji Street Gion Kyoto" }
          ]
        },
        {
          date: "Sun · Aug 31",
          subtitle: "Fushimi Inari and the southeast",
          plan: [
            { time: "7:00 AM", text: "Fushimi Inari early. Not optional advice — by 9 AM the torii gates are a queue. Climb at least to the Yotsutsuji viewpoint.", maps: "Fushimi Inari Taisha Kyoto", toNext: "🚉 ~5 min (one stop)" },
            { time: "Late morning", text: "Tofuku-ji temple on the way back", maps: "Tofuku-ji Kyoto", toNext: "🚉 ~15 min to the centre" },
            { eat: true, meal: "Lunch", name: "Nishiki Market", note: "Graze it — tamagoyaki, yuba, pickles, soy milk donuts, skewers. While here, Aritsugu (est. 1560) hand-forges Kyoto knives and will engrave your name.", maps: "Nishiki Market Kyoto", toNext: "🚕 ~8 min" },
            { time: "Afternoon", text: "Nijo Castle", maps: "Nijo Castle Kyoto", toNext: "🚕 ~10 min" },
            { time: "Late afternoon", text: "Kyoto-only shopping around Teramachi & Shinkyogoku — the Le Labo Kyoto machiya store (townhouse-exclusive scents), Ippodo (a 300-year-old tea house), and Kyukyodo for incense", maps: "Le Labo Kyoto", toNext: "🚶 ~10 min" },
            { eat: true, meal: "Dinner", name: "Pontocho Alley", note: "The narrow lantern-lit lane along the Kamo River. In late summer some restaurants still have kawayuka riverside decks over the water — ask the hotel concierge to secure a deck table, a memorable Kyoto-only experience.", maps: "Pontocho Alley Kyoto" }
          ]
        },
        {
          date: "Mon · Sep 1",
          subtitle: "Arashiyama and the northwest",
          plan: [
            { time: "Early morning", text: "Arashiyama bamboo grove before 8 AM — same crowd logic as Fushimi Inari", maps: "Arashiyama Bamboo Grove Kyoto", toNext: "🚶 ~5 min" },
            { time: "Mid-morning", text: "Tenryu-ji temple and gardens, then the Iwatayama Monkey Park if you're up for the climb", maps: "Tenryu-ji Temple Kyoto", toNext: "🚶 nearby" },
            { eat: true, meal: "Lunch", name: "Yudofu in Arashiyama", note: "Hot tofu at a temple-adjacent restaurant, a Kyoto Buddhist specialty. Or Arashiyama Yoshimura for soba with river views.", maps: "Arashiyama Yoshimura Kyoto", toNext: "🚕 ~25 min" },
            { time: "Afternoon", text: "Kinkaku-ji, the Golden Pavilion, then Ryoan-ji rock garden nearby", maps: "Kinkaku-ji Kyoto", toNext: "🚕 ~30 min to Gion" },
            { eat: true, meal: "Dinner", name: "Gion Moriwaki", note: "An intimate kaiseki room. Closed Thursdays, so tonight works. Book ahead.", maps: "Gion Moriwaki Kyoto", toNext: "or" },
            { eat: true, meal: "Something different", name: "Yakiniku / wagyu in Kawaramachi", note: "If you want a break from kaiseki.", maps: "Kawaramachi Kyoto", toNext: "🚶 nearby" },
            { time: "Evening", text: "Back to Gion or Kawaramachi" }
          ]
        }
      ]
    },
    /* ================================================= KANAZAWA */
    {
      id: "kanazawa",
      name: "Kanazawa",
      tagline: "Gardens, gold leaf & onsen",
      emoji: "🍶",
      country: "Japan",
      flag: "🇯🇵",
      accent: "#a8843d",
      dateRange: "Sep 2 – 4",
      hotels: [{ status: "confirmed" }],
      days: [
        {
          date: "Tue · Sep 2",
          subtitle: "Kyoto → Kanazawa & Shirakawa-go",
          plan: [
            { time: "Early", text: "Breakfast and check out of the hotel", toNext: "🚶 to Kyoto Station" },
            { time: "10:09 AM", text: "Limited express to Kanazawa — Thunderbird 13 to Tsuruga, then the Tsurugi 14 Shinkansen, arriving 12:02 PM", toNext: "🚉 arrive Kanazawa 12:02" },
            { time: "12:02 PM", text: "Pick up the rental car at Kanazawa Station and drive straight to Shirakawa-go — the UNESCO gassho-zukuri thatched village (~1h15m each way). Lunch in the village: Hida beef and soba.", maps: "Shirakawa-go Gifu", toNext: "🚗 ~1h to Yamashiro Onsen" },
            { time: "Evening", text: "Drive on to Yamashiro Onsen and check in at the ryokan", toNext: "🏨 at the ryokan" },
            { eat: true, meal: "Dinner", name: "Kaiseki at the ryokan", note: "Relais & Châteaux — its kaiseki is a highlight of the whole trip, included in your stay." }
          ]
        },
        {
          date: "Wed · Sep 3",
          subtitle: "Kanazawa city",
          plan: [
            { time: "Morning", text: "Onsen and a slow ryokan breakfast, then drive into the city", toNext: "🚗 ~40 min to the city" },
            { time: "Late morning", text: "Kenroku-en, one of Japan's three great gardens, plus adjacent Kanazawa Castle", maps: "Kenroku-en Garden Kanazawa", toNext: "🚶 ~10 min" },
            { eat: true, meal: "Lunch", name: "Omicho Market", note: "Ushioya for an outstanding kaisendon, or Kaisendon Yutaka Suisan for the signature bowl — fifteen kinds of seafood, crab, uni and gold leaf. Kanazawa is famous for gold leaf on food, worth doing once.", maps: "Omicho Market Kanazawa", toNext: "🚗 ~10 min to Teramachi" },
            { time: "Afternoon", text: "Myoryu-ji, the \"Ninja Temple\" in Teramachi — a maze of hidden staircases, trap doors and secret passages (45-min guided tour; reserve in advance by phone)", maps: "Myoryu-ji Ninja Temple Kanazawa", toNext: "🚗 ~15 min" },
            { time: "Afternoon", text: "Higashi Chaya geisha district, gold leaf workshops, and the 21st Century Museum with the Leandro Erlich swimming pool", maps: "21st Century Museum of Contemporary Art Kanazawa", toNext: "🚗 ~40 min back" },
            { eat: true, meal: "Dinner", name: "Kaiseki at the ryokan", note: "At the ryokan again, and gladly." }
          ]
        }
      ]
    },
    /* ================================================= SEOUL */
    {
      id: "seoul",
      name: "Seoul",
      tagline: "Palaces, hanoks & the DMZ",
      emoji: "🏙️",
      country: "Korea",
      flag: "🇰🇷",
      accent: "#4a6480",
      dateRange: "Sep 4 – 7",
      hotels: [{ status: "confirmed" }],
      days: [
        {
          date: "Thu · Sep 4",
          subtitle: "Fly to Seoul",
          plan: [
            { time: "Early", text: "Drive to Komatsu Airport and drop the rental car (by 8:00 AM)", maps: "Komatsu Airport", toNext: "🛫 check in" },
            { time: "10:15 AM", text: "Korean Air (KE2190) from Komatsu to Seoul", maps: "Komatsu Airport", toNext: "✈️ ~2h to Incheon" },
            { eat: true, meal: "Lunch", name: "In transit", toNext: "🚗 ~70 min to the city" },
            { time: "Afternoon", text: "Land, transfer into the city, check in at the hotel", toNext: "🚇 to the restaurant" },
            { eat: true, meal: "Dinner", name: "Born and Bred, Seoul", note: "Your confirmed reservation — the Signature Tasting Menu (premium hanwoo beef), B1F.", maps: "Born and Bred Seoul", reserved: true, time: "7:00 PM", toNext: "🚇 ~20 min" },
            { time: "Evening", text: "Gyeongbokgung Palace is right outside your hotel. Walk the grounds, then Insadong for tea houses and craft shops.", maps: "Gyeongbokgung Palace Seoul" }
          ]
        },
        {
          date: "Fri · Sep 5",
          subtitle: "Palaces, hanoks and the city",
          plan: [
            { time: "Morning", text: "Gyeongbokgung changing of the guard ceremony, then the National Folk Museum", maps: "National Folk Museum of Korea Seoul", toNext: "🚶 ~10 min" },
            { time: "Midday", text: "Bukchon Hanok Village, traditional houses on the hillside between the palaces", maps: "Bukchon Hanok Village Seoul", toNext: "🚇 ~15 min" },
            { eat: true, meal: "Lunch", name: "Myeongdong street food", note: "Or a knife-cut noodle (kalguksu) shop in Insadong.", maps: "Myeongdong Seoul", toNext: "🚇 ~25 min to Gangnam" },
            { time: "Afternoon", text: "Uniquely-Korean shopping — Insadong's Ssamzigil for traditional crafts, then the Gentle Monster flagship and its surreal Nudake dessert-art café in Dosan, plus an Olive Young megastore for K-beauty. Seongsu-dong (Seoul's coolest district) if there's time.", maps: "Gentle Monster Haus Dosan Seoul", toNext: "🚇 ~10 min" },
            { eat: true, meal: "Dinner", name: "Damongjib, Sinnonhyeon", note: "Premium pork cuts, staff cook everything for you, and the doenjang jjigae is excellent.", maps: "Damongjib Sinnonhyeon Seoul", toNext: "or" },
            { eat: true, meal: "Something wilder", name: "Byeoryangjip, Gangnam", note: "Gopchang — grilled beef intestine, a genuine Seoul specialty.", maps: "Byeoryangjip Gangnam Seoul", toNext: "🚕 ~20 min" },
            { time: "Evening", text: "Namsan Tower for the night skyline, cable car up", maps: "N Seoul Tower" }
          ]
        },
        {
          date: "Sat · Sep 6",
          subtitle: "DMZ",
          pass: {
            id: "dmz",
            label: "DMZ Insider Tour",
            provider: "GetYourGuide",
            note: "Show at the Myeongdong departure point · 9:00 AM"
          },
          plan: [
            { time: "9:00 AM", text: "DMZ Insider Tour departs from Myeongdong. Bring your passport.", maps: "Myeongdong Seoul", booked: true, toNext: "🚌 ~1h to the DMZ" },
            { time: "Full day", text: "Third Infiltration Tunnel and the DMZ suspension bridge, with observatory viewpoints along the route.", maps: "Third Infiltration Tunnel DMZ Korea", toNext: "🍱 on the tour" },
            { eat: true, meal: "Lunch", name: "Included on most DMZ tours", toNext: "🚌 ~1h back" },
            { time: "Late afternoon", text: "Return to Seoul", toNext: "🚇 to COEX" },
            { eat: true, meal: "Dinner", name: "Sam's Korean BBQ, near COEX", note: "Beef-forward Korean barbecue with an easier English experience. Or a Gwangjang Market food alley crawl for bindaetteok and mayak gimbap.", maps: "Gwangjang Market Seoul", toNext: "🚇 ~25 min" },
            { time: "Evening", text: "Hongdae or Itaewon for a livelier last night, or Dongdaemun Design Plaza", maps: "Dongdaemun Design Plaza Seoul" }
          ]
        }
      ]
    },
    /* ================================================= HONG KONG */
    {
      id: "hong-kong",
      name: "Hong Kong",
      tagline: "Harbour, peak & dim sum",
      emoji: "🌆",
      country: "Hong Kong",
      flag: "🇭🇰",
      accent: "#386f5f",
      dateRange: "Sep 7 – 10",
      hotels: [{ status: "confirmed" }],
      days: [
        {
          date: "Sun · Sep 7",
          subtitle: "Fly to Hong Kong",
          plan: [
            { eat: true, meal: "Lunch", name: "In transit", toNext: "🛫 at Incheon" },
            { time: "1:40 PM", text: "Cathay Pacific from Incheon (~3.5h)", toNext: "🚄 ~30 min Airport Express" },
            { time: "Late afternoon", text: "Airport Express in, check in at the hotel", toNext: "🚶 ~5 min" },
            { eat: true, meal: "Dinner", name: "One Dim Sum, Hart Avenue", note: "A short walk from the hotel. Excellent quality at reasonable prices, open until midnight.", maps: "One Dim Sum Tsim Sha Tsui Hong Kong", toNext: "or" },
            { eat: true, meal: "Splurge", name: "Afternoon tea at the hotel lobby", note: "The classic move, but it's a lunch thing — consider it for another day.", toNext: "🚶 ~2 min" },
            { time: "Evening", text: "K11 Musea — the art-and-design mall right beside the hotel — then the Tsim Sha Tsui waterfront for the 8 PM Symphony of Lights over the harbour, two minutes away.", maps: "K11 Musea Tsim Sha Tsui Hong Kong" }
          ]
        },
        {
          date: "Mon · Sep 8",
          subtitle: "Hong Kong Island",
          plan: [
            { time: "Morning", text: "Star Ferry across the harbour, the best two dollars in Asia", maps: "Star Ferry Tsim Sha Tsui Hong Kong", toNext: "🚋 ~20 min to the Peak" },
            { time: "Late morning", text: "Peak Tram up to Victoria Peak, Sky Terrace 428 and the Circle Walk", maps: "Victoria Peak Hong Kong", toNext: "🚌 ~15 min down" },
            { eat: true, meal: "Lunch", name: "Dim sum in Central", note: "Lin Heung Tea House for old-school trolley service, or Tim Ho Wan for the famous barbecue pork buns.", maps: "Tim Ho Wan Central Hong Kong", toNext: "🚶 ~10 min" },
            { time: "Afternoon", text: "Central and Sheung Wan — the Mid-Levels escalators, Man Mo Temple and the Hollywood Road antique shops, plus PMQ (a heritage building packed with Hong Kong designer studios) and the Shanghai Tang flagship", maps: "PMQ Hong Kong", toNext: "🚶 ~10 min" },
            { eat: true, meal: "Dinner", name: "Yat Lok, Central", note: "A Cantonese seafood dinner in Sai Kung, or stay central and do roast goose — Yat Lok is the benchmark.", maps: "Yat Lok Central Hong Kong", toNext: "🚶 ~5 min" },
            { time: "Evening", text: "Lan Kwai Fong or SoHo for drinks", maps: "Lan Kwai Fong Hong Kong" }
          ]
        },
        {
          date: "Tue · Sep 9",
          subtitle: "Lantau and the markets",
          plan: [
            { time: "Morning", text: "Ngong Ping 360 cable car to the Big Buddha and Po Lin Monastery. Get the crystal cabin.", maps: "Ngong Ping 360 Hong Kong", toNext: "🚶 nearby" },
            { eat: true, meal: "Lunch", name: "Po Lin Monastery", note: "A vegetarian meal — a genuinely good and unusual experience.", maps: "Po Lin Monastery Hong Kong", toNext: "🚌 ~20 min to Tai O" },
            { time: "Afternoon", text: "Tai O fishing village stilt houses, or back for Mong Kok markets — the Ladies Market and the flower and bird markets", maps: "Tai O Fishing Village Hong Kong", toNext: "🚇 to Kowloon" },
            { eat: true, meal: "Dinner", name: "Last Hong Kong dinner", note: "Make it count. A Peking duck or classic Cantonese banquet room, or Log Ye Dim Sum in Tsim Sha Tsui for one more round.", maps: "Log Ye Dim Sum Tsim Sha Tsui Hong Kong", toNext: "🚶 ~10 min" },
            { time: "Evening", text: "Temple Street Night Market", maps: "Temple Street Night Market Hong Kong", toNext: "🚕 ~10 min" },
            { eat: true, meal: "Nightcap", name: "Aqua or Ozone", note: "Rooftop bar with harbour views.", maps: "Ozone Bar Ritz-Carlton Hong Kong" }
          ]
        }
      ]
    },
    /* ================================================= TOKYO (finale) */
    {
      id: "tokyo-2",
      name: "Tokyo",
      tagline: "The city you saved for last",
      emoji: "🍜",
      country: "Japan",
      flag: "🇯🇵",
      accent: "#3c5670",
      dateRange: "Sep 10 – 13",
      hotels: [{ status: "confirmed" }],
      days: [
        {
          date: "Wed · Sep 10",
          subtitle: "Back to Tokyo",
          plan: [
            { time: "3:15 PM", text: "JAL from Hong Kong (~4h)", maps: "Tokyo", toNext: "✈️ ~4h to Haneda" },
            { time: "Evening", text: "Land, transfer in, check back into the hotel", toNext: "🚶 in Akasaka" },
            { eat: true, meal: "Dinner", name: "Ramen or a hotel-adjacent izakaya", note: "Akasaka is nearby and full of good, unfussy options.", maps: "Akasaka Tokyo", toNext: "🚶 nearby" },
            { time: "Late", text: "Something easy and close" }
          ]
        },
        {
          date: "Thu · Sep 11",
          subtitle: "The Tokyo you saved for last",
          plan: [
            { time: "Morning", text: "Shopping morning — the Onitsuka Tiger flagship in Omotesando, then the boutiques along Omotesando and Harajuku's Cat Street", maps: "Onitsuka Tiger Omotesando Tokyo", toNext: "🚇 ~15 min to Ginza" },
            { eat: true, meal: "Lunch", name: "Ginza depachika", note: "A basement food hall, an experience in itself.", maps: "Ginza Mitsukoshi Tokyo", toNext: "🚶 right there" },
            { time: "Afternoon", text: "Ginza's uniquely-Japanese flagships — Itoya's twelve floors of stationery, Dover Street Market Ginza (Comme des Garçons' concept store), Ginza Six and the Ginza Tsutaya art-book store. Skip the chains you have back home.", maps: "Itoya Ginza Tokyo", toNext: "🚇 ~15 min to Kojimachi" },
            { eat: true, meal: "Dinner", name: "Kojimachi Nihee", note: "Your dinner reservation — an easy hop from the hotel in Kojimachi.", maps: "Kojimachi Nihee Tokyo", reserved: true, time: "8:00 PM", toNext: "🚕 ~15 min" },
            { time: "Evening", text: "Tokyo Tower or the Skytree", maps: "Tokyo Tower" }
          ]
        },
        {
          date: "Fri · Sep 12",
          subtitle: "Last full day",
          plan: [
            { time: "Morning", text: "A relaxed shopping morning in Asakusa — Senso-ji, then take your time along Nakamise-dori and the side lanes for traditional crafts. Kappabashi kitchen street nearby for artisan knives (Kama-asa) and ceramics, the best souvenir shopping in Tokyo.", maps: "Nakamise Dori Asakusa Tokyo", toNext: "🚶 nearby" },
            { eat: true, meal: "Lunch", name: "Tempura or unagi in Asakusa", note: "Both neighbourhood specialties.", maps: "Asakusa Tokyo", toNext: "🚇 ~10 min" },
            { time: "Afternoon", text: "Akihabara — the anime and electronics district: multi-floor anime and figure stores, manga, retro games and gachapon halls. For deeper otaku hunting, Nakano Broadway is a short ride away.", maps: "Akihabara Electric Town Tokyo", toNext: "🚇 ~25 min to Shinjuku" },
            { eat: true, meal: "Dinner", name: "Omoide Yokocho or Golden Gai, Shinjuku", note: "Tiny bars and yakitori counters under the train tracks. The right kind of last night in Tokyo.", maps: "Omoide Yokocho Shinjuku Tokyo", toNext: "or" },
            { eat: true, meal: "Or", name: "Tsukada Shibuya again", note: "If the first visit landed well.", maps: "Tsukada Shibuya Tokyo", toNext: "🚶 nearby" },
            { time: "Evening", text: "Final night, go somewhere memorable" }
          ]
        },
        {
          date: "Sat · Sep 13",
          subtitle: "Departure",
          plan: [
            { time: "Early", text: "Final breakfast, pack and check out", toNext: "🚇 ~20 min to Ryogoku" },
            { time: "Morning", text: "Grand Sumo Tournament at Ryōgoku Kokugikan", maps: "Ryogoku Kokugikan Tokyo", tentative: true, toNext: "🚆 to the airport" },
            { time: "Later", text: "Head to the airport, last-minute shopping, fly home ✈️" }
          ]
        }
      ]
    }
  ]
};
