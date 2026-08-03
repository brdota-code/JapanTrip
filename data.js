/* =====================================================================
   Asia Trip 2025 — trip data
   Each day has an ordered `plan` of items rendered in fixed phase order:
     Morning → Lunch → Afternoon → Dinner → Night   (only phases present show)
   Item shapes:
     activity : { phase, time, text, maps?, booked?, tentative? }
     meal     : { phase, eat:true, meal, name, note?, maps?, reserved?, time? }
   Every `maps` field is a plain search string; app.js turns it into a link.
   ===================================================================== */

const TRIP = {
  title: "Asia Trip",
  subtitle: "Japan · Korea · Hong Kong",
  dateRange: "Aug 22 – Sep 13, 2025 · 23 days",
  cities: [
    /* ================================================= TOKYO (arrival) */
    {
      id: "tokyo-1",
      name: "Tokyo",
      tagline: "Arrival & the west side",
      emoji: "🗼",
      country: "Japan",
      flag: "🇯🇵",
      accent: "#2b4a8b",
      dateRange: "Aug 22 – 25",
      hotels: [
        { name: "The Prince Gallery, Kioicho", status: "confirmed", maps: "The Prince Gallery Kioicho Tokyo" }
      ],
      days: [
        {
          date: "Fri · Aug 22",
          subtitle: "Arrival",
          plan: [
            { phase: "Afternoon", time: "4:00 PM", text: "Land, clear customs" },
            { phase: "Afternoon", time: "Afternoon", text: "Train or car to Kioicho, check in at The Prince Gallery, reset", maps: "The Prince Gallery Kioicho Tokyo" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Yakitori Torinosu, Shibuya", note: "11F, Park Way Terrace. Counter seats facing the grill, English explanations, accepts cards. ~15 min from hotel. Closed Sundays, so tonight works.", maps: "Yakitori Torinosu Shibuya Tokyo" },
            { phase: "Dinner", eat: true, meal: "Backup", name: "Toritake, Dogenzaka", note: "No reservation needed, open until 11 PM.", maps: "Toritake Dogenzaka Shibuya Tokyo" },
            { phase: "Night", time: "Evening", text: "Stay local — don't overreach on day one" }
          ]
        },
        {
          date: "Sat · Aug 23",
          subtitle: "Fish market and the west side",
          plan: [
            { phase: "Morning", time: "5:30 AM", text: "If jet lag has you up, the single best day for Toyosu Market. Tuna auction viewing deck opens early.", maps: "Toyosu Market Tokyo" },
            { phase: "Morning", eat: true, meal: "Breakfast", name: "Sushi Dai or Daiwa Sushi, Toyosu", note: "Omakase ~¥7,000, world-class value. Closed Sun & Wed — today's your window. Expect a queue, arrive by 6 AM. Quieter alt: Tsukiji Kagura Sushi or Shou.", maps: "Sushi Dai Toyosu Market Tokyo" },
            { phase: "Morning", time: "Late morning", text: "Meiji Shrine, then the Harajuku & Omotesando walk", maps: "Meiji Shrine Tokyo" },
            { phase: "Afternoon", time: "Afternoon", text: "Shibuya Crossing, then Shibuya Sky for the sunset slot (book ahead)", maps: "Shibuya Sky Tokyo" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Sushi Suzuki", note: "Your sushi omakase reservation.", maps: "Sushi Suzuki Tokyo", reserved: true, time: "6:00 PM" },
            { phase: "Dinner", eat: true, meal: "Alternative", name: "Tsukada Shibuya", note: "High-end yakitori tasting menu, if plans change.", maps: "Tsukada Shibuya Tokyo" },
            { phase: "Night", time: "Evening", text: "Shibuya backstreets" }
          ]
        },
        {
          date: "Sun · Aug 24",
          subtitle: "Mt Fuji day trip",
          plan: [
            { phase: "Morning", time: "10:00 AM", text: "Train to Fujikawaguchiko", maps: "Kawaguchiko Station" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Hoto noodle houses, Kawaguchiko Station", note: "The regional specialty. Casual, walk-up.", maps: "Hoto Fudo Kawaguchiko" },
            { phase: "Afternoon", time: "Midday", text: "Lake Kawaguchi shoreline, Chureito Pagoda for the classic Fuji shot, Oishi Park", maps: "Chureito Pagoda Fujiyoshida" },
            { phase: "Afternoon", time: "6:00 PM", text: "Return to Tokyo" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Ramen Kamo to Negi, Shinjuku West Exit", note: "Duck broth, open very late, no reservation after a long travel day.", maps: "Kamo to Negi Shinjuku Tokyo" },
            { phase: "Dinner", eat: true, meal: "Alternative", name: "Ichiran Shinjuku", note: "Open 24 hours, solo booths.", maps: "Ichiran Shinjuku Tokyo" }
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
      accent: "#d1495b",
      dateRange: "Aug 25 – 28",
      hotels: [
        { name: "The St. Regis Osaka", status: "confirmed", maps: "The St. Regis Osaka" }
      ],
      days: [
        {
          date: "Mon · Aug 25",
          subtitle: "Travel and Dotonbori",
          plan: [
            { phase: "Morning", time: "Morning", text: "Slow start, pack up" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Ekiben on the Shinkansen", note: "A proper Japanese travel ritual." },
            { phase: "Afternoon", time: "Afternoon", text: "Shinkansen to Shin-Osaka (~2.5h), then check in at The St. Regis Osaka", maps: "The St. Regis Osaka" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Kushikatsu Shirotaya, Dotonbori", note: "3F. Better food and a calmer room than the famous chains. Note the one-dip rule on the shared sauce.", maps: "Kushikatsu Shirotaya Dotonbori Osaka" },
            { phase: "Dinner", eat: true, meal: "Alternative", name: "Shinsekai Kushikatsu Ittoku", note: "App-based ordering with an English menu.", maps: "Kushikatsu Ittoku Shinsekai Osaka" },
            { phase: "Night", time: "Evening", text: "Dotonbori for the neon, the Glico sign, Ebisubashi bridge, and the canal", maps: "Dotonbori Osaka" }
          ]
        },
        {
          date: "Tue · Aug 26",
          subtitle: "Osaka proper",
          plan: [
            { phase: "Morning", time: "Morning", text: "Osaka Castle and the surrounding park", maps: "Osaka Castle" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Kuromon Ichiba Market", note: "Graze it directly — grilled scallops, uni, wagyu skewers, fresh fruit.", maps: "Kuromon Ichiba Market Osaka" },
            { phase: "Afternoon", time: "Afternoon", text: "Shinsekai and Tsutenkaku Tower, or Nakanoshima if you want calm", maps: "Tsutenkaku Tower Osaka" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Umeda, near the hotel", note: "Your night for wagyu teppanyaki or a proper izakaya. Ask the St. Regis concierge to book the day before." },
            { phase: "Night", time: "Evening", text: "Umeda Sky Building Floating Garden Observatory at dusk", maps: "Umeda Sky Building Osaka" }
          ]
        },
        {
          date: "Wed · Aug 27",
          subtitle: "Kobe day trip",
          plan: [
            { phase: "Morning", time: "10:00 AM", text: "Train to Sannomiya (~30 min)", maps: "Sannomiya Station Kobe" },
            { phase: "Morning", time: "Late morning", text: "Kitano Ijinkan foreign residences district", maps: "Kitano Ijinkan Kobe" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Kobe Beef KOJYU, Kitanagasadori", note: "The steak day. Teppanyaki counter, chef assigned to your table, exceptional. Lunch sets are dramatically better value than dinner. Book ahead.", maps: "Kobe Beef Kojyu Kobe" },
            { phase: "Lunch", eat: true, meal: "Alternatives", name: "Mouriya Honten / Steakland Kobe-kan", note: "Mouriya for the more formal version, or Steakland for certified Kobe at accessible prices.", maps: "Mouriya Honten Kobe" },
            { phase: "Afternoon", time: "Afternoon", text: "Nunobiki Herb Garden ropeway, or Kobe Harborland and the port", maps: "Nunobiki Herb Garden Kobe" },
            { phase: "Afternoon", time: "6:00 PM", text: "Back to Osaka" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Takoyaki & a beer in Dotonbori", note: "Keep it light back in Osaka after that lunch.", maps: "Dotonbori Osaka" }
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
      accent: "#3d8168",
      dateRange: "Aug 28 – 30",
      hotels: [
        { name: "Sheraton Hiroshima", status: "confirmed", maps: "Sheraton Grand Hiroshima Hotel" },
        { name: "Kinsuikan, Miyajima", status: "confirmed", maps: "Kinsuikan Miyajima" }
      ],
      days: [
        {
          date: "Thu · Aug 28",
          subtitle: "Hiroshima",
          plan: [
            { phase: "Morning", time: "Morning", text: "Check out, last Osaka coffee" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "On the train, or Hiroshima Station", note: "A quick bowl on arrival." },
            { phase: "Afternoon", time: "Afternoon", text: "Shinkansen to Hiroshima (~1.5h), check in at the Sheraton (adjacent to the station)", maps: "Sheraton Grand Hiroshima Hotel" },
            { phase: "Afternoon", time: "Late afternoon", text: "Peace Memorial Park, the A-Bomb Dome, and the Peace Memorial Museum. Allow at least two hours and go in with the right headspace.", maps: "Hiroshima Peace Memorial Park" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Nagataya, by Peace Memorial Park", note: "The definitive Hiroshima-style okonomiyaki — layered rather than mixed, with noodles. Also order the oysters and a lemon sour. Go at 5 PM to beat the queue. Closed Tuesdays, so tonight is fine.", maps: "Nagataya Okonomiyaki Hiroshima" },
            { phase: "Dinner", eat: true, meal: "Alternative", name: "Okonomimura", note: "A building with floors of competing okonomiyaki counters. Note Momiji-Tei is closed Thursdays.", maps: "Okonomimura Hiroshima" },
            { phase: "Night", time: "Evening", text: "Hondori shopping arcade", maps: "Hondori Shopping Arcade Hiroshima" }
          ]
        },
        {
          date: "Fri · Aug 29",
          subtitle: "Miyajima",
          plan: [
            { phase: "Morning", time: "Morning", text: "Hiroshima Castle or Shukkeien Garden, both close to the station", maps: "Hiroshima Castle" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Omotesando shopping street, Miyajima", note: "Grilled oysters, anago-meshi (conger eel over rice), fresh momiji manju.", maps: "Miyajima Omotesando Shopping Street" },
            { phase: "Afternoon", time: "2:00 PM", text: "Ferry to Miyajima, check in at Kinsuikan", maps: "Miyajima Ferry Terminal" },
            { phase: "Afternoon", time: "Late afternoon", text: "Itsukushima Shrine and the floating torii. Check the tide table — high tide gives the floating effect, low tide lets you walk out to the gate.", maps: "Itsukushima Shrine Miyajima" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Kaiseki at Kinsuikan", note: "The ryokan serves a multi-course kaiseki as part of your stay, so no booking needed. Do not eat a large lunch.", maps: "Kinsuikan Miyajima" },
            { phase: "Night", time: "Evening", text: "Once the day-trippers leave, the island empties out and becomes magical. This is the whole point of staying overnight." }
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
      accent: "#b0413e",
      dateRange: "Aug 30 – Sep 2",
      hotels: [
        { name: "Hotel The Mitsui Kyoto", status: "confirmed", maps: "Hotel The Mitsui Kyoto" }
      ],
      days: [
        {
          date: "Sat · Aug 30",
          subtitle: "Travel and eastern Kyoto",
          plan: [
            { phase: "Morning", time: "Morning", text: "Ferry back, then 10:00 AM Shinkansen from Hiroshima to Kyoto (~2h)" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "On the train, or near Kyoto Station", note: "On arrival." },
            { phase: "Afternoon", time: "Afternoon", text: "Check in at Hotel The Mitsui, then Kiyomizu-dera and the Sannenzaka & Ninenzaka lanes", maps: "Kiyomizu-dera Kyoto" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Gion Karyo", note: "Your first proper kaiseki. Ten courses, chefs working in front of you, warm service. Book well ahead.", maps: "Gion Karyo Kyoto" },
            { phase: "Dinner", eat: true, meal: "Alternatives", name: "Gion Matayoshi / Gion Loka", note: "Matayoshi is two Michelin stars, unpretentious.", maps: "Gion Matayoshi Kyoto" },
            { phase: "Night", time: "Evening", text: "Gion at dusk, Hanamikoji street and the Shirakawa canal", maps: "Hanamikoji Street Gion Kyoto" }
          ]
        },
        {
          date: "Sun · Aug 31",
          subtitle: "Fushimi Inari and the southeast",
          plan: [
            { phase: "Morning", time: "7:00 AM", text: "Fushimi Inari early. Not optional advice — by 9 AM the torii gates are a queue. Climb at least to the Yotsutsuji viewpoint.", maps: "Fushimi Inari Taisha Kyoto" },
            { phase: "Morning", time: "Late morning", text: "Tofuku-ji temple on the way back", maps: "Tofuku-ji Kyoto" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Nishiki Market", note: "Graze it — tamagoyaki, yuba, pickles, soy milk donuts, skewers.", maps: "Nishiki Market Kyoto" },
            { phase: "Afternoon", time: "Afternoon", text: "Nijo Castle", maps: "Nijo Castle Kyoto" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Pontocho Alley", note: "The narrow lantern-lit lane along the Kamo River. In late summer some restaurants still have kawayuka riverside decks over the water — ask the Mitsui concierge to secure a deck table, a memorable Kyoto-only experience.", maps: "Pontocho Alley Kyoto" }
          ]
        },
        {
          date: "Mon · Sep 1",
          subtitle: "Arashiyama and the northwest",
          plan: [
            { phase: "Morning", time: "Early morning", text: "Arashiyama bamboo grove before 8 AM — same crowd logic as Fushimi Inari", maps: "Arashiyama Bamboo Grove Kyoto" },
            { phase: "Morning", time: "Mid-morning", text: "Tenryu-ji temple and gardens, then the Iwatayama Monkey Park if you're up for the climb", maps: "Tenryu-ji Temple Kyoto" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Yudofu in Arashiyama", note: "Hot tofu at a temple-adjacent restaurant, a Kyoto Buddhist specialty. Or Arashiyama Yoshimura for soba with river views.", maps: "Arashiyama Yoshimura Kyoto" },
            { phase: "Afternoon", time: "Afternoon", text: "Kinkaku-ji, the Golden Pavilion, then Ryoan-ji rock garden nearby", maps: "Kinkaku-ji Kyoto" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Gion Moriwaki", note: "An intimate kaiseki room. Closed Thursdays, so tonight works. Book ahead.", maps: "Gion Moriwaki Kyoto" },
            { phase: "Dinner", eat: true, meal: "Something different", name: "Yakiniku / wagyu in Kawaramachi", note: "If you want a break from kaiseki.", maps: "Kawaramachi Kyoto" },
            { phase: "Night", time: "Evening", text: "Back to Gion or Kawaramachi" }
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
      accent: "#c08a2d",
      dateRange: "Sep 2 – 4",
      hotels: [
        { name: "Beniya Mukayu, Yamashiro Onsen", status: "confirmed", maps: "Beniya Mukayu Yamashiro Onsen" }
      ],
      days: [
        {
          date: "Tue · Sep 2",
          subtitle: "Travel to Kanazawa",
          plan: [
            { phase: "Morning", time: "Morning", text: "Free Kyoto time. Nanzen-ji and the Philosopher's Path, or the Kyoto teamLab Biovortex near Kyoto Station", maps: "Nanzen-ji Kyoto" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Gion Loka set lunch, Kyoto", note: "Before departure — notably good value versus dinner.", maps: "Gion Loka Kyoto" },
            { phase: "Afternoon", time: "4:00 PM", text: "Train to Kanazawa (~2h15m)" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Kaiseki at Beniya Mukayu", note: "Relais & Châteaux, and its kaiseki is a highlight of the whole trip — included in your stay.", maps: "Beniya Mukayu Yamashiro Onsen" },
            { phase: "Night", time: "Evening", text: "Transfer out to Yamashiro Onsen and check in at Beniya Mukayu", maps: "Beniya Mukayu Yamashiro Onsen" }
          ]
        },
        {
          date: "Wed · Sep 3",
          subtitle: "Kanazawa city",
          plan: [
            { phase: "Morning", time: "Morning", text: "Onsen and a slow ryokan breakfast, then into the city" },
            { phase: "Morning", time: "Late morning", text: "Kenroku-en, one of Japan's three great gardens, plus adjacent Kanazawa Castle", maps: "Kenroku-en Garden Kanazawa" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Omicho Market", note: "Ushioya for an outstanding kaisendon, or Kaisendon Yutaka Suisan for the signature bowl — fifteen kinds of seafood, crab, uni and gold leaf. Kanazawa is famous for gold leaf on food, worth doing once.", maps: "Omicho Market Kanazawa" },
            { phase: "Afternoon", time: "Afternoon", text: "Higashi Chaya geisha district, gold leaf workshops, and the 21st Century Museum with the Leandro Erlich swimming pool", maps: "21st Century Museum of Contemporary Art Kanazawa" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Kaiseki at Beniya Mukayu", note: "At the ryokan again, and gladly.", maps: "Beniya Mukayu Yamashiro Onsen" },
            { phase: "Night", time: "Evening", text: "Back to the ryokan" }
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
      accent: "#3f5c9e",
      dateRange: "Sep 4 – 7",
      hotels: [
        { name: "Four Seasons Seoul, Gwanghwamun", status: "confirmed", maps: "Four Seasons Hotel Seoul" }
      ],
      days: [
        {
          date: "Thu · Sep 4",
          subtitle: "Fly to Seoul",
          plan: [
            { phase: "Morning", time: "10:15 AM", text: "Korean Air from Komatsu. Leave the ryokan early, allow buffer for the transfer.", maps: "Komatsu Airport" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "In transit" },
            { phase: "Afternoon", time: "Afternoon", text: "Land, transfer into the city, check in at the Four Seasons", maps: "Four Seasons Hotel Seoul" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "BBQ YUL, near Gangnam Station", note: "Pork neck and pork belly, staff grill it for you, and the perilla oil noodles are the sleeper hit. Reserve, it fills up. Closed Sundays.", maps: "BBQ YUL Gangnam Seoul" },
            { phase: "Dinner", eat: true, meal: "Closer option", name: "Tosokchon Samgyetang", note: "Near the palace — ginseng chicken soup, a Seoul institution and walkable from the hotel.", maps: "Tosokchon Samgyetang Seoul" },
            { phase: "Night", time: "Evening", text: "Gyeongbokgung Palace is right outside your hotel. Walk the grounds, then Insadong for tea houses and craft shops.", maps: "Gyeongbokgung Palace Seoul" }
          ]
        },
        {
          date: "Fri · Sep 5",
          subtitle: "Palaces, hanoks and the city",
          plan: [
            { phase: "Morning", time: "Morning", text: "Gyeongbokgung changing of the guard ceremony, then the National Folk Museum", maps: "National Folk Museum of Korea Seoul" },
            { phase: "Morning", time: "Midday", text: "Bukchon Hanok Village, traditional houses on the hillside between the palaces", maps: "Bukchon Hanok Village Seoul" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Myeongdong street food", note: "Or a knife-cut noodle (kalguksu) shop in Insadong.", maps: "Myeongdong Seoul" },
            { phase: "Afternoon", time: "Afternoon", text: "Insadong, then Myeongdong for shopping", maps: "Myeongdong Seoul" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Damongjib, Sinnonhyeon", note: "Premium pork cuts, staff cook everything for you, and the doenjang jjigae is excellent.", maps: "Damongjib Sinnonhyeon Seoul" },
            { phase: "Dinner", eat: true, meal: "Something wilder", name: "Byeoryangjip, Gangnam", note: "Gopchang — grilled beef intestine, a genuine Seoul specialty.", maps: "Byeoryangjip Gangnam Seoul" },
            { phase: "Night", time: "Evening", text: "Namsan Tower for the night skyline, cable car up", maps: "N Seoul Tower" }
          ]
        },
        {
          date: "Sat · Sep 6",
          subtitle: "DMZ",
          pass: {
            label: "DMZ Insider Tour",
            provider: "GetYourGuide",
            image: "assets/dmz-pass.png",
            note: "Show at the Myeongdong departure point · 9:00 AM"
          },
          plan: [
            { phase: "Morning", time: "9:00 AM", text: "DMZ Insider Tour departs from Myeongdong. Bring your passport.", maps: "Myeongdong Seoul", booked: true },
            { phase: "Morning", time: "Full day", text: "Third Infiltration Tunnel and the DMZ suspension bridge, with observatory viewpoints along the route.", maps: "Third Infiltration Tunnel DMZ Korea" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Included on most DMZ tours" },
            { phase: "Afternoon", time: "Late afternoon", text: "Return to Seoul" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Sam's Korean BBQ, near COEX", note: "Beef-forward Korean barbecue with an easier English experience. Or a Gwangjang Market food alley crawl for bindaetteok and mayak gimbap.", maps: "Gwangjang Market Seoul" },
            { phase: "Night", time: "Evening", text: "Hongdae or Itaewon for a livelier last night, or Dongdaemun Design Plaza", maps: "Dongdaemun Design Plaza Seoul" }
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
      accent: "#c0392b",
      dateRange: "Sep 7 – 10",
      hotels: [
        { name: "The Peninsula, Tsim Sha Tsui", status: "confirmed", maps: "The Peninsula Hong Kong" }
      ],
      days: [
        {
          date: "Sun · Sep 7",
          subtitle: "Fly to Hong Kong",
          plan: [
            { phase: "Lunch", eat: true, meal: "Lunch", name: "In transit" },
            { phase: "Afternoon", time: "1:40 PM", text: "Cathay Pacific from Incheon (~3.5h)" },
            { phase: "Afternoon", time: "Late afternoon", text: "Airport Express in, check in at the Peninsula", maps: "The Peninsula Hong Kong" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "One Dim Sum, Hart Avenue", note: "A short walk from the Peninsula. Excellent quality at reasonable prices, open until midnight.", maps: "One Dim Sum Tsim Sha Tsui Hong Kong" },
            { phase: "Dinner", eat: true, meal: "Splurge", name: "Afternoon tea at the Peninsula lobby", note: "The classic move, but it's a lunch thing — consider it for another day.", maps: "The Peninsula Hong Kong" },
            { phase: "Night", time: "Evening", text: "Walk to the Tsim Sha Tsui waterfront for the 8 PM Symphony of Lights over the harbour. Your hotel is two minutes away.", maps: "Tsim Sha Tsui Promenade Hong Kong" }
          ]
        },
        {
          date: "Mon · Sep 8",
          subtitle: "Hong Kong Island",
          plan: [
            { phase: "Morning", time: "Morning", text: "Star Ferry across the harbour, the best two dollars in Asia", maps: "Star Ferry Tsim Sha Tsui Hong Kong" },
            { phase: "Morning", time: "Late morning", text: "Peak Tram up to Victoria Peak, Sky Terrace 428 and the Circle Walk", maps: "Victoria Peak Hong Kong" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Dim sum in Central", note: "Lin Heung Tea House for old-school trolley service, or Tim Ho Wan for the famous barbecue pork buns.", maps: "Tim Ho Wan Central Hong Kong" },
            { phase: "Afternoon", time: "Afternoon", text: "Central and Sheung Wan, the Mid-Levels escalators, Man Mo Temple, Hollywood Road antiques", maps: "Man Mo Temple Hong Kong" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Yat Lok, Central", note: "A Cantonese seafood dinner in Sai Kung, or stay central and do roast goose — Yat Lok is the benchmark.", maps: "Yat Lok Central Hong Kong" },
            { phase: "Night", time: "Evening", text: "Lan Kwai Fong or SoHo for drinks", maps: "Lan Kwai Fong Hong Kong" }
          ]
        },
        {
          date: "Tue · Sep 9",
          subtitle: "Lantau and the markets",
          plan: [
            { phase: "Morning", time: "Morning", text: "Ngong Ping 360 cable car to the Big Buddha and Po Lin Monastery. Get the crystal cabin.", maps: "Ngong Ping 360 Hong Kong" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Po Lin Monastery", note: "A vegetarian meal — a genuinely good and unusual experience.", maps: "Po Lin Monastery Hong Kong" },
            { phase: "Afternoon", time: "Afternoon", text: "Tai O fishing village stilt houses, or back for Mong Kok markets — the Ladies Market and the flower and bird markets", maps: "Tai O Fishing Village Hong Kong" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Last Hong Kong dinner", note: "Make it count. A Peking duck or classic Cantonese banquet room, or Log Ye Dim Sum in Tsim Sha Tsui for one more round.", maps: "Log Ye Dim Sum Tsim Sha Tsui Hong Kong" },
            { phase: "Night", time: "Evening", text: "Temple Street Night Market", maps: "Temple Street Night Market Hong Kong" },
            { phase: "Night", eat: true, meal: "Nightcap", name: "Aqua or Ozone", note: "Rooftop bar with harbour views.", maps: "Ozone Bar Ritz-Carlton Hong Kong" }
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
      accent: "#2b4a8b",
      dateRange: "Sep 10 – 13",
      hotels: [
        { name: "The Prince Gallery, Kioicho", status: "confirmed", maps: "The Prince Gallery Kioicho Tokyo" }
      ],
      days: [
        {
          date: "Wed · Sep 10",
          subtitle: "Back to Tokyo",
          plan: [
            { phase: "Afternoon", time: "3:15 PM", text: "JAL from Hong Kong (~4h)" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Ramen or a hotel-adjacent izakaya", note: "Akasaka is nearby and full of good, unfussy options.", maps: "Akasaka Tokyo" },
            { phase: "Night", time: "Evening", text: "Land, transfer in, check back into the Prince Gallery", maps: "The Prince Gallery Kioicho Tokyo" },
            { phase: "Night", time: "Late", text: "Something easy and close" }
          ]
        },
        {
          date: "Thu · Sep 11",
          subtitle: "The Tokyo you saved for last",
          plan: [
            { phase: "Morning", time: "Morning", text: "teamLab — Planets in Toyosu or Borderless in Azabudai Hills. Book your timed slot in advance; Planets does not sell tickets on site at all.", maps: "teamLab Planets Tokyo" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Ginza depachika", note: "A basement food hall, an experience in itself.", maps: "Ginza Mitsukoshi Tokyo" },
            { phase: "Afternoon", time: "Afternoon", text: "Ginza for the department store food halls and window shopping, then the Imperial Palace East Gardens", maps: "Imperial Palace East Gardens Tokyo" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Kojimachi Nihee", note: "Your dinner reservation — an easy hop from the hotel in Kojimachi.", maps: "Kojimachi Nihee Tokyo", reserved: true, time: "8:00 PM" },
            { phase: "Night", time: "Evening", text: "Tokyo Tower or the Skytree", maps: "Tokyo Tower" }
          ]
        },
        {
          date: "Fri · Sep 12",
          subtitle: "Last full day",
          plan: [
            { phase: "Morning", time: "Morning", text: "Asakusa and Senso-ji, plus Nakamise shopping street. Kappabashi kitchen street nearby for knives and ceramics — the best souvenir shopping in Tokyo.", maps: "Senso-ji Temple Asakusa Tokyo" },
            { phase: "Lunch", eat: true, meal: "Lunch", name: "Tempura or unagi in Asakusa", note: "Both neighbourhood specialties.", maps: "Asakusa Tokyo" },
            { phase: "Afternoon", time: "Afternoon", text: "Ueno Park museums, or Yanaka for old-Tokyo atmosphere, or Akihabara if that appeals", maps: "Ueno Park Tokyo" },
            { phase: "Dinner", eat: true, meal: "Dinner", name: "Omoide Yokocho or Golden Gai, Shinjuku", note: "Tiny bars and yakitori counters under the train tracks. The right kind of last night in Tokyo.", maps: "Omoide Yokocho Shinjuku Tokyo" },
            { phase: "Dinner", eat: true, meal: "Or", name: "Tsukada Shibuya again", note: "If the first visit landed well.", maps: "Tsukada Shibuya Tokyo" },
            { phase: "Night", time: "Evening", text: "Final night, go somewhere memorable" }
          ]
        },
        {
          date: "Sat · Sep 13",
          subtitle: "Departure",
          plan: [
            { phase: "Morning", time: "Early", text: "Final breakfast, pack and check out" },
            { phase: "Morning", time: "Morning", text: "Grand Sumo Tournament at Ryōgoku Kokugikan", maps: "Ryogoku Kokugikan Tokyo", tentative: true },
            { phase: "Afternoon", time: "Later", text: "Head to the airport, last-minute shopping, fly home ✈️" }
          ]
        }
      ]
    }
  ],

  /* Booking priorities from the itinerary — shown on the schedule overview */
  bookingPriorities: [
    { when: "Book now / fixed date", items: [
      "Ghibli Museum — Sept tickets release Aug 10, 10 AM JST via Lawson Ticket, sell out in minutes",
      "DMZ tour for Sep 6"
    ]},
    { when: "Two to four weeks out", items: [
      "teamLab timed entry for Sep 11",
      "Kobe Beef KOJYU or Mouriya for Aug 27 lunch",
      "Kyoto kaiseki dinners, Aug 30 and Sep 1",
      "Ginza sushi omakase for Sep 11",
      "Tsukada Shibuya for Aug 22"
    ]},
    { when: "A few days out", items: [
      "Shibuya Sky sunset slot",
      "BBQ YUL and Damongjib in Seoul",
      "Pontocho riverside deck in Kyoto"
    ]}
  ]
};
