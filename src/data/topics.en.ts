// English content for the Banyumala guide. Keys must match TOPICS slugs in topics.ts.
// Same E-E-A-T rules apply: no invented prices/times/status/depth/safety; mountain
// eateries described by verified driving route, not "walkable"; similar name ≠ same ticket/route.

import type { TopicContent } from './topics.ts';

export interface EnTopic {
  title: string;
  description: string;
  updated?: string;
  content: TopicContent;
}

export const EN_CONTENT: Record<string, EnTopic> = {
  'tiket-jam-buka': {
    title: 'Banyumala Entrance Fee & Opening Hours | Wanagiri Guide',
    description:
      'Opening hours, entrance fee, parking and payment at Banyumala Twin Waterfalls, Wanagiri. Current figures are unverified; this guide explains what to ask the manager.',
    updated: '29 October 2026',
    content: {
      kicker: 'Visiting',
      h1: 'Banyumala Entrance Fee & Opening Hours',
      lead: 'This site does not sell tickets. This page summarizes a third-party snapshot and explains what to confirm yourself before going, because rates and hours can change.',
      sections: [
        {
          heading: 'Opening hours from a third-party listing',
          body: [
            'Google Maps read on 19 October 2026 lists Banyumala daily 08:00–18:00. This is a third-party listing snapshot, not a guarantee of access, and not a last-entry limit.',
            'Confirm opening time, return time, which areas are open, and any closure with the manager on site. We do not guarantee nighttime access.',
          ],
        },
        {
          heading: 'Entrance fee: unverified',
          body: [
            'The current fee and what it covers are not verified by us. A 2022 Buleleng tourism publication and a 2026 third-party travel guide list different figures, so we do not state a single price.',
            'Ask about visitor categories, what the ticket covers, and how it relates to parking or other services separately. Do not use old blog rates or assume one ticket covers another attraction.',
          ],
        },
        {
          heading: 'Parking and other costs',
          body: [
            'Parking availability, location, and motorbike or car rates are not verified. Check yourself before departure and bring cash in case parking is run by local residents.',
          ],
        },
      ],
      faq: [
        { q: 'What are Banyumala opening hours?', a: 'Google Maps on 19 Oct 2026 lists daily 08:00–18:00. It is a third-party snapshot, not a guarantee of access or last entry. Confirm with the manager.' },
        { q: 'How much is the entrance fee?', a: 'The current fee is not verified. Ask about visitor categories, what the ticket covers, and parking separately; do not assume one ticket covers other attractions.' },
        { q: 'Is there a last entry time?', a: 'We do not guarantee a last-entry time. Confirm opening, return time, and any closure with the manager on site.' },
        { q: 'Can I pay by card?', a: 'Signal is unstable in the valley and we do not guarantee a payment method. Bring cash and download an offline map before travel.' },
      ],
      related: ['akses/parkir', 'jalur-trekking', 'waktu-terbaik', 'bawa-anak'],
    },
  },
  'jalur-trekking': {
    title: 'Banyumala Trekking Trail | Distance & What to Expect',
    description:
      'The trail down to Banyumala Twin Waterfalls: surface, steps, steepness, and the climb back. We do not state an exact distance; check conditions before you go down.',
    updated: '29 October 2026',
    content: {
      kicker: 'Visiting',
      h1: 'Banyumala Trekking Trail',
      lead: 'Reaching the falls means a downhill trail and a harder climb back. This page describes the kind of path to expect, without inventing a distance or duration.',
      sections: [
        {
          heading: 'What the path is like',
          body: [
            'The route to the pool is a managed descent, then a steeper return. Expect earthen and stone steps that get slippery when wet.',
            'We do not state an exact distance or walking time, because trail conditions and your fitness vary. Check the surface, steps, and slope, and your ability to climb back before deciding to go down.',
          ],
        },
        {
          heading: 'Footwear and caution',
          body: [
            'Wear shoes with good grip. After rain the path is slick; turn back if conditions feel unsafe rather than pushing through.',
          ],
        },
        {
          heading: 'Verify on site',
          body: [
            'A third-party listing on Google Maps (19 Oct 2026) notes no wheelchair-accessible entrance. That is a listing note, not a full-route audit. Confirm the open, permitted route with the manager.',
          ],
        },
      ],
      faq: [
        { q: 'How far is the walk to the waterfall?', a: 'We do not state an exact distance or time. Check the trail, steps, slope, and your ability to climb back before going down.' },
        { q: 'Is the trail slippery?', a: 'Earthen and stone steps get slippery when wet. Wear grippy shoes and turn back if conditions feel unsafe.' },
        { q: 'Is the return difficult?', a: 'The climb back is harder than the descent, especially after swimming. Pace yourself and rest as needed.' },
        { q: 'Can I bring children down?', a: 'See our page on visiting with children; judge fitness and the climb back before bringing kids.' },
      ],
      related: ['berenang-keamanan', 'akses/parkir', 'bawa-anak', 'tiket-jam-buka'],
    },
  },
  'berenang-keamanan': {
    title: 'Swimming Safety at Banyumala | Depth & Rules',
    description:
      'Swimming at Banyumala Twin Waterfalls: we do not guarantee entry permission, depth, current, or safety. Ask rangers and follow closures.',
    updated: '29 October 2026',
    content: {
      kicker: 'Visiting',
      h1: 'Swimming Safety at Banyumala',
      lead: 'Photos and old promotions can make the pool look calm and shallow. This page explains why we do not treat that as a safety judgement for today.',
      sections: [
        {
          heading: 'What we do not guarantee',
          body: [
            'This guide does not guarantee entry permission, pool depth, current, or swimming safety. Old photos and promotion are not proof of today’s conditions.',
            'Water level and flow change with weather and season. A calm-looking pool can change quickly after rain.',
          ],
        },
        {
          heading: 'Ask and follow the rules',
          body: [
            'Check the rules with staff and follow any closure. Never enter restricted areas or swim when warned against it.',
          ],
        },
        {
          heading: 'With children',
          body: [
            'Keep children within direct adult supervision. We do not guarantee the edge is shallow anywhere; do not judge safety from old photos.',
          ],
        },
      ],
      faq: [
        { q: 'Is the pool safe for swimming?', a: 'We do not guarantee entry permission, depth, current, or safety. Ask rangers and follow any closure.' },
        { q: 'Is the water shallow at the edge?', a: 'We do not guarantee shallow edges. Supervise children directly and do not judge depth from old photos.' },
        { q: 'Can I swim after rain?', a: 'Flow and depth can rise quickly after rain. Follow staff guidance and avoid swimming when warned.' },
        { q: 'Is swimming allowed year-round?', a: 'We do not guarantee year-round permission. Confirm the current rule with staff on site.' },
      ],
      related: ['jalur-trekking', 'musim-hujan', 'bawa-anak', 'waktu-terbaik'],
    },
  },
  'musim-hujan': {
    title: 'Banyumala in the Rainy Season | Risks & Best Months',
    description:
      'Visiting Banyumala in Bali’s rainy season: trail and pool risks, and how to decide. We do not guarantee a "safe" window; check weather before going.',
    updated: '29 October 2026',
    content: {
      kicker: 'Visiting',
      h1: 'Banyumala in the Rainy Season',
      lead: 'Bali’s rainy season roughly runs October to March. This page covers the extra risks and how to plan, without promising a risk-free period.',
      sections: [
        {
          heading: 'Extra risks in the rainy season',
          body: [
            'Rain makes the descent slippery and can raise pool flow and depth. We do not guarantee trail or swimming safety in wet conditions.',
            'Cloud and rain also reduce light and views. Plan for an early start and be ready to turn back.',
          ],
        },
        {
          heading: 'How to decide',
          body: [
            'Check the Wanagiri forecast before departure. If heavy rain is expected, postpone or choose a lower-risk plan. Follow any closure on site.',
          ],
        },
        {
          heading: 'Dry-season note',
          body: [
            'The dry season (roughly April to September) is generally easier for the trail, but we still do not guarantee conditions. Verify on the day.',
          ],
        },
      ],
      faq: [
        { q: 'When is Bali’s rainy season?', a: 'Roughly October to March. Conditions vary, so check the Wanagiri forecast before going.' },
        { q: 'Is it safe to visit in the rain?', a: 'Rain makes the trail slippery and can raise pool flow. We do not guarantee safety; follow closures and consider postponing.' },
        { q: 'What is the best month?', a: 'The dry season is generally easier, but we do not guarantee a best window. Check weather and go early.' },
        { q: 'Should I cancel if it rains?', a: 'If heavy rain is forecast, postpone or pick a lower-risk plan. This page on rainy-day alternatives explains options.' },
      ],
      related: ['waktu-terbaik', 'berenang-keamanan', 'rute/alternatif-saat-hujan', 'jalur-trekking'],
    },
  },
  'waktu-terbaik': {
    title: 'Best Time to Visit Banyumala | Hour & Season',
    description:
      'When to visit Banyumala Twin Waterfalls: best hours for light and fewer crowds, and seasonal notes. We do not guarantee conditions; check the forecast.',
    updated: '29 October 2026',
    content: {
      kicker: 'Visiting',
      h1: 'Best Time to Visit Banyumala',
      lead: 'An early start helps with light, trail conditions, and crowds. This page gives a framework, not a guaranteed outcome.',
      sections: [
        {
          heading: 'Best hours',
          body: [
            'Arriving in the morning usually means cooler air, better light, and a less crowded pool. It also leaves time to climb back before late afternoon.',
            'We do not guarantee crowd levels. Weekends and holidays are generally busier.',
          ],
        },
        {
          heading: 'Season',
          body: [
            'The dry season is generally easier for the trail, but we do not guarantee conditions. Check the Wanagiri forecast and go early regardless of season.',
          ],
        },
      ],
      faq: [
        { q: 'What time should I arrive?', a: 'Morning is usually best for light, cooler air, and fewer crowds, and leaves time to climb back.' },
        { q: 'Which season is best?', a: 'The dry season is generally easier, but we do not guarantee conditions. Check the forecast and arrive early.' },
        { q: 'Are weekends crowded?', a: 'Generally busier, but we do not guarantee crowd levels. An early start helps.' },
        { q: 'Is afternoon okay?', a: 'Possible, but the climb back is harder later in the day. Plan enough time before dark.' },
      ],
      related: ['musim-hujan', 'jalur-trekking', 'rute/setengah-hari', 'berenang-keamanan'],
    },
  },
  fasilitas: {
    title: 'Banyumala Facilities | Toilets, Changing Rooms & Rest',
    description:
      'Facilities at Banyumala: toilets, changing rooms, seating, drinking water, signal, and payment. Availability is unverified; check before relying on it.',
    updated: '29 October 2026',
    content: {
      kicker: 'Visiting',
      h1: 'Banyumala Facilities',
      lead: 'After the descent, visitors usually want toilets, changing rooms, and a place to rest. Mountain facilities in Wanagiri are basic; this page lists what to verify yourself.',
      sections: [
        {
          heading: 'Toilets and changing rooms',
          body: [
            'Toilet and changing-room availability and condition are not verified by us. Do not assume they are always by the pool. Check before you go down and pack a change of clothes in your bag.',
          ],
        },
        {
          heading: 'Seating and rest',
          body: [
            'Rest spots are generally limited to the up-and-down stretches of the trail. Expect no benches everywhere; bring a light ground sheet if needed.',
          ],
        },
        {
          heading: 'Water, food, signal, payment',
          body: [
            'Mobile signal in the valley is unreliable. We do not guarantee a payment method; carry cash and download an offline map before travel.',
          ],
        },
        {
          heading: 'Verify on site',
          body: [
            'Check personal needs (toilet, water, parking) yourself before departure. Village facilities can change; this page is not a guarantee of today’s availability.',
          ],
        },
      ],
      faq: [
        { q: 'Are there toilets at Banyumala?', a: 'Availability and condition are not verified. Check on site and pack a change of clothes; do not assume facilities by the pool.' },
        { q: 'Is there a changing room?', a: 'We do not guarantee a dedicated changing room. Bring a change of clothes in your bag before the descent.' },
        { q: 'Is mobile signal strong?', a: 'Signal in the valley is unreliable. Download an offline map and carry cash; do not rely on digital payment.' },
        { q: 'Where can I buy water?', a: 'We do not guarantee a stall at the falls. Bring your own water; food options are around Wanagiri (see food pages).' },
      ],
      related: ['akses/parkir', 'jalur-trekking', 'tiket-jam-buka', 'bawa-anak'],
    },
  },
  'bawa-anak': {
    title: 'Banyumala with Children | Safety Tips',
    description:
      'Visiting Banyumala with children: preparation, trail load, swimming rules, and rest timing. We do not set a safe age or pool depth.',
    updated: '29 October 2026',
    content: {
      kicker: 'Visiting',
      h1: 'Banyumala with Children',
      lead: 'Families often make Banyumala a nature stop. This page helps judge the trail and water before bringing kids, without setting an age limit or depth we guarantee.',
      sections: [
        {
          heading: 'Preparation',
          body: [
            'Bring enough water, a change of clothes, snacks, and shoes with good grip. Steps and wet ground are slippery; keep children under close supervision.',
          ],
        },
        {
          heading: 'Trail load for kids',
          body: [
            'The climb back is heavier than the descent, especially after swimming. Judge fitness and time; rest as often as needed. We do not state an exact distance or duration (see the trail page).',
          ],
        },
        {
          heading: 'Swimming with children',
          body: [
            'We do not guarantee the edge is shallow anywhere. Direct adult supervision is required; follow any closure staff mark. Do not judge safety from old photos.',
          ],
        },
        {
          heading: 'Rest timing',
          body: [
            'Choose a morning arrival so you are not rushed, and leave time to eat around Wanagiri after the trek. Do not stack too many other stops in one day.',
          ],
        },
      ],
      faq: [
        { q: 'Is Banyumala safe for children?', a: 'With close supervision, but steps are slippery and pool depth is not guaranteed. Read the trail and swimming pages before bringing kids.' },
        { q: 'What age is okay to go down?', a: 'We do not set an age limit. Judge the child’s fitness and the climb back; rest as needed.' },
        { q: 'Is there a kids’ pool?', a: 'Depth is not guaranteed shallow at the edge. Direct supervision is essential; follow staff rules.' },
        { q: 'How much time is enough?', a: 'Enough for access, round-trip trek, pool, and a meal. Do not stack other stops when bringing children.' },
      ],
      related: ['jalur-trekking', 'berenang-keamanan', 'fasilitas', 'waktu-terbaik'],
    },
  },
  aksesibilitas: {
    title: 'Banyumala Accessibility | Wheelchair & Elderly',
    description:
      'Accessibility at Banyumala for wheelchairs, elderly, and limited-mobility visitors. The descent is stepped; we do not guarantee a barrier-free route.',
    updated: '29 October 2026',
    content: {
      kicker: 'Visiting',
      h1: 'Banyumala Accessibility',
      lead: 'Banyumala requires a descent into the valley, so it is generally not a wheelchair-friendly destination. This page covers limits to verify against your mobility needs.',
      sections: [
        {
          heading: 'Wheelchair and flat route',
          body: [
            'We do not guarantee a barrier-free route. A third-party listing on 19 Oct 2026 notes no wheelchair-accessible entrance; that is a listing note, not a full-route audit. Ask for confirmation matching your needs before travel.',
          ],
        },
        {
          heading: 'Elderly and limited mobility',
          body: [
            'Steps, slope, and slippery surfaces when wet make the climb back difficult. Consider your physical ability and timing before deciding to go down.',
          ],
        },
        {
          heading: 'Assistance',
          body: [
            'We do not provide an assistance service. Ask the manager about current conditions and any help available on site.',
          ],
        },
        {
          heading: 'Verify your needs',
          body: [
            'Do not assume one visitor’s experience covers everyone. Confirm access, parking, and assistance available before departure.',
          ],
        },
      ],
      faq: [
        { q: 'Is Banyumala wheelchair accessible?', a: 'Not guaranteed. A listing notes no wheelchair-accessible entrance; ask for confirmation matching your needs before travel.' },
        { q: 'Is it suitable for the elderly?', a: 'Depends on ability. The descent and climb back are demanding; consider before going down.' },
        { q: 'Is assistance available?', a: 'We do not provide assistance. Ask the manager on site.' },
      ],
      related: ['akses/parkir', 'jalur-trekking', 'fasilitas', 'akses/lokasi-pintu-masuk'],
    },
  },
  'pengelolaan-desa': {
    title: 'Banyumala History & Management | Village Run',
    description:
      'Brief history of Banyumala: opening for tourism around 2015 and management by the Wanagiri village community. Context, not a guarantee of today’s facilities.',
    updated: '29 October 2026',
    content: {
      kicker: 'Visiting',
      h1: 'Banyumala History & Management',
      lead: 'Banyumala is managed under the Wanagiri village tourism framework. This page gives context from a local-government publication, not a guide to today’s access.',
      sections: [
        {
          heading: 'Opening for tourism',
          body: [
            'A Buleleng tourism publication records the area opening to visitors around 2015. That year refers to a government document; do not infer today’s facilities or rules from it.',
          ],
        },
        {
          heading: 'Village management',
          body: [
            'Management involves local community participation, including retribution and trail upkeep. This is why tickets and hours should be confirmed with the manager, not assumed fixed.',
          ],
        },
        {
          heading: 'Conservation and etiquette',
          body: [
            'The water and village gardens are local resources. Respect the trail, water, and community activity; do not leave litter and follow local guidance.',
          ],
        },
        {
          heading: 'Confirm before visiting',
          body: [
            'For current ticket, hours, and rules, ask the manager on site. Historical documents give context only, not a guarantee of current conditions.',
          ],
        },
      ],
      faq: [
        { q: 'Since when has Banyumala been open?', a: 'A government publication records opening around 2015. That is historical context, not a guarantee of today’s facilities.' },
        { q: 'Who manages Banyumala?', a: 'With Wanagiri village community participation, including retribution and trail upkeep. Confirm ticket and hours on site.' },
        { q: 'Is there a manager contact?', a: 'We do not list a manager number. Confirm ticket, hours, and rules on site at arrival.' },
      ],
      related: ['tiket-jam-buka', 'akses/lokasi-pintu-masuk', 'fasilitas', 'waktu-terbaik'],
    },
  },
  'akses/lokasi-pintu-masuk': {
    title: 'Banyumala Entrance & Exact Location | Wanagiri',
    description:
      'Where Banyumala is and how to find the entrance: Wanagiri, Sukasada, Buleleng, Bali. Map point is not proof of vehicle access or open trail.',
    updated: '29 October 2026',
    content: {
      kicker: 'Getting there',
      h1: 'Banyumala Entrance & Location',
      lead: 'Banyumala sits in Wanagiri, northern Bali. This page helps with orientation and what to confirm, because a map pin is not proof of an open, drivable entrance.',
      sections: [
        {
          heading: 'Where it is',
          body: [
            'Banyumala is in Wanagiri, Sukasada, Buleleng, Bali. The map point we use is -8.2171873, 115.1016811, with the Wanagiri area, Sukasada, Buleleng, Bali 81161.',
            'A map pin is not proof of vehicle access, a walking trail, or facilities. Confirm the permitted entrance before departure.',
          ],
        },
        {
          heading: 'Reaching the entrance',
          body: [
            'You still face the last stretch, parking, and a downhill trail after arrival. Read the parking and trail pages for what to expect.',
          ],
        },
        {
          heading: 'Confirm on site',
          body: [
            'Nearby Danau Buyan or other points on the map are not proof of a direct open trail. Similar names do not mean the same entrance or ticket.',
          ],
        },
      ],
      faq: [
        { q: 'Where is Banyumala?', a: 'In Wanagiri, Sukasada, Buleleng, Bali. Use the map for orientation and confirm the permitted entrance before going.' },
        { q: 'Is the map point the entrance?', a: 'The map pin is for orientation only; it is not proof of vehicle access or an open trail. Confirm on site.' },
        { q: 'Can I walk from Danau Buyan?', a: 'We do not guarantee a walking trail from nearby lakes. Verify the driving route to the entrance separately.' },
      ],
      related: ['akses/parkir', 'jalur-trekking', 'tiket-jam-buka', 'sekitar/danau-buyan'],
    },
  },
  'akses/parkir': {
    title: 'Banyumala Parking | Motorbike & Car',
    description:
      'Parking at Banyumala: availability, location, and rates are unverified. Bring cash and confirm on site; this is a mountain area.',
    updated: '29 October 2026',
    content: {
      kicker: 'Getting there',
      h1: 'Banyumala Parking',
      lead: 'Parking is part of the visit but its details are not something we verify. This page explains what to check and why cash helps.',
      sections: [
        {
          heading: 'Availability and location',
          body: [
            'Parking availability, exact location, and motorbike or car rates are not verified by us. Check on site and follow where locals direct you.',
          ],
        },
        {
          heading: 'Payment',
          body: [
            'If parking is run by residents, cash is the safe assumption. Signal is unreliable, so do not depend on card or app payment.',
          ],
        },
        {
          heading: 'Then the trail',
          body: [
            'After parking you still face the descent to the pool. Read the trail page for what to expect.',
          ],
        },
      ],
      faq: [
        { q: 'Is parking available at Banyumala?', a: 'Availability and location are not verified. Check on site and follow local direction.' },
        { q: 'How much is parking?', a: 'Rates are not verified. Bring cash in case parking is run by residents.' },
        { q: 'Can I pay by card?', a: 'Signal is unreliable; assume cash. Do not depend on digital payment.' },
      ],
      related: ['akses/lokasi-pintu-masuk', 'jalur-trekking', 'tiket-jam-buka', 'fasilitas'],
    },
  },
  'akses/dari-ubud': {
    title: 'Ubud to Banyumala | Route & Transport',
    description:
      'From Ubud to Banyumala: the northern cross-island route, transport options, and why this is a dedicated day trip from south Bali.',
    updated: '29 October 2026',
    content: {
      kicker: 'Getting there',
      h1: 'Ubud to Banyumala',
      lead: 'Ubud is in central Bali; Banyumala is in the northern highlands. This is a long cross-island drive that needs planning and a return plan.',
      sections: [
        {
          heading: 'General route',
          body: [
            'The usual route crosses north Bali toward Wanagiri. Mountain roads mean we do not state a fixed distance or duration; traffic and weather vary. Plan for a half day or more just for the round trip.',
          ],
        },
        {
          heading: 'Transport options',
          body: [
            'A private driver simplifies the mountain road and the tired return. A motorbike gives flexibility but demands experience on mountain roads. We do not guarantee a ride-hailing or public option.',
          ],
        },
        {
          heading: 'Last stretch and trek',
          body: [
            'After arrival you still face parking and the downhill trail. Read the entrance, parking, and trail pages.',
          ],
        },
        {
          heading: 'Return',
          body: [
            'Arrange the return before departure. Driving mountain roads while tired is risky; a private driver or your own motorbike is more reliable for getting back to Ubud.',
          ],
        },
      ],
      faq: [
        { q: 'How long from Ubud?', a: 'We do not state a fixed duration; mountain roads and weather vary. Plan a dedicated trip, not a quick stop.' },
        { q: 'What transport fits?', a: 'A private driver simplifies the return; a motorbike needs mountain-road experience. We do not guarantee ride-hailing.' },
        { q: 'Can it be a day trip?', a: 'Yes with time planning for the round trip and trek. Combine with Bedugul if you want.' },
      ],
      related: ['akses/lokasi-pintu-masuk', 'akses/parkir', 'akses/dari-munduk', 'waktu-terbaik'],
    },
  },
  'akses/dari-munduk': {
    title: 'Munduk to Banyumala | Nearby Route',
    description:
      'From Munduk to Banyumala: both are in north Bali, so it is closer than from the south. Verify the route and combine with other north-Bali stops.',
    updated: '29 October 2026',
    content: {
      kicker: 'Getting there',
      h1: 'Munduk to Banyumala',
      lead: 'Munduk and Wanagiri are both in Bali’s northern highlands. From Munduk, Banyumala is closer than from southern Bali, making it easy to combine with other waterfalls.',
      sections: [
        {
          heading: 'Route',
          body: [
            'Both are in the northern highlands and closer than from the south, but we do not state a fixed distance or duration. Confirm the route with your provider.',
          ],
        },
        {
          heading: 'Combine with waterfalls',
          body: [
            'From Munduk, Banyumala pairs well with Air Terjun Munduk or Banyuwana Amertha. Check each address, entrance, and ticket separately.',
          ],
        },
        {
          heading: 'Stay in the north',
          body: [
            'Staying in Munduk makes Banyumala easy to reach the next morning without a long drive. Compare with Bedugul on the where-to-stay page.',
          ],
        },
      ],
      faq: [
        { q: 'How far is Munduk to Banyumala?', a: 'Both are in the north and closer than from the south, but we do not state a fixed distance. Confirm the route.' },
        { q: 'Can I combine with Munduk waterfall?', a: 'Yes; check each address, entrance, and ticket separately.' },
        { q: 'Is staying in Munduk better?', a: 'It makes Banyumala easy to reach the next morning. Compare with Bedugul.' },
      ],
      related: ['akses/lokasi-pintu-masuk', 'sekitar/air-terjun-munduk', 'menginap/munduk-vs-bedugul', 'sekitar/banyuwana-amertha-vs-banyumala'],
    },
  },
  'akses/dari-canggu-seminyak': {
    title: 'Canggu & Seminyak to Banyumala | Route',
    description:
      'From Canggu and Seminyak to Banyumala: the northern route via Bedugul, transport choices, and why this is a dedicated day from south Bali.',
    updated: '29 October 2026',
    content: {
      kicker: 'Getting there',
      h1: 'Canggu & Seminyak to Banyumala',
      lead: 'Canggu and Seminyak are in south Bali; Banyumala is in the northern highlands. This is a long trip needing ample time and a return plan.',
      sections: [
        {
          heading: 'General route',
          body: [
            'The usual route crosses north Bali via Bedugul and climbs to Wanagiri. Mountain roads mean we do not state a fixed distance or duration. Allow a half day or more for the round trip.',
          ],
        },
        {
          heading: 'Transport options',
          body: [
            'A private driver simplifies the mountain road and the tired return. A motorbike gives flexibility but needs mountain-road experience. We do not guarantee ride-hailing or public transport.',
          ],
        },
        {
          heading: 'Last stretch and trek',
          body: [
            'After arrival you still face the last stretch, parking, and the downhill trail. Read the entrance, parking, and trail pages.',
          ],
        },
        {
          heading: 'Combine Bedugul and lakes',
          body: [
            'Banyumala can be combined with Handara Gate, Danau Buyan, or Danau Tamblingan if time allows. Check each address and route separately.',
          ],
        },
        {
          heading: 'Return',
          body: [
            'Arrange the return before departure. Driving mountain roads while tired is risky; a private driver is more reliable back to the south.',
          ],
        },
      ],
      faq: [
        { q: 'How long from Canggu/Seminyak?', a: 'We do not state a fixed duration; mountain roads and weather vary. Plan a dedicated trip.' },
        { q: 'What transport fits?', a: 'A private driver simplifies the return; a motorbike needs experience. We do not guarantee ride-hailing.' },
        { q: 'Can it be one day?', a: 'Yes with enough time for the round trip and trek. Combine with Bedugul if you like.' },
      ],
      related: ['akses/dari-ubud', 'akses/lokasi-pintu-masuk', 'akses/parkir', 'waktu-terbaik'],
    },
  },
  'akses/dari-sanur': {
    title: 'Sanur to Banyumala | Route & Day Trip',
    description:
      'From Sanur to Banyumala: northern route, transport, and whether a round trip in one day makes sense. We do not state a fixed duration.',
    updated: '29 October 2026',
    content: {
      kicker: 'Getting there',
      h1: 'Sanur to Banyumala',
      lead: 'Sanur is on Bali’s southeast coast, farther from Banyumala than Ubud. This page helps plan the route and judge a same-day round trip.',
      sections: [
        {
          heading: 'General route',
          body: [
            'The usual route crosses north Bali toward Wanagiri. We do not state a fixed distance or duration; mountain roads and weather affect travel time. Plan a dedicated trip.',
          ],
        },
        {
          heading: 'Transport options',
          body: [
            'A private driver is most common for this distance. A motorbike demands experience and stamina. We do not guarantee public transport.',
          ],
        },
        {
          heading: 'One day?',
          body: [
            'Possible with enough time, but the long round trip leaves limited time at the falls. Consider staying in Munduk or Bedugul for a more relaxed visit.',
          ],
        },
        {
          heading: 'Return',
          body: [
            'Arrange the return before departure, especially when driving mountain roads in the late afternoon. A private driver is more reliable back to Sanur.',
          ],
        },
      ],
      faq: [
        { q: 'How long from Sanur?', a: 'We do not state a fixed duration. Mountain roads and weather vary; plan a dedicated trip.' },
        { q: 'Can I do a round trip in a day?', a: 'Possible with enough time, but the long return leaves little time at the falls. Staying north is more relaxed.' },
        { q: 'What transport fits?', a: 'A private driver is most common; a motorbike needs experience and stamina. We do not guarantee public transport.' },
      ],
      related: ['akses/dari-ubud', 'akses/dari-canggu-seminyak', 'waktu-terbaik', 'menginap/munduk-vs-bedugul'],
    },
  },
  'akses/dari-bedugul': {
    title: 'Bedugul to Banyumala | Route & Lake Combo',
    description:
      'From Bedugul to Banyumala: relatively close in Bali’s northern highlands, with lakes and Handara Gate combos in one day.',
    updated: '29 October 2026',
    content: {
      kicker: 'Getting there',
      h1: 'Bedugul to Banyumala',
      lead: 'Bedugul and Wanagiri are neighbours in the northern highlands. From Bedugul, Banyumala is closer than from south Bali, so it pairs easily with lakes and a photo gate.',
      sections: [
        {
          heading: 'Route',
          body: [
            'Both are in the northern highlands and closer than from the south, but we do not state a fixed distance or duration. Confirm the route with your provider.',
          ],
        },
        {
          heading: 'Lake and Handara combo',
          body: [
            'From Bedugul you can add Danau Buyan, Danau Tamblingan, and Handara Gate before or after Banyumala. Check each address and route separately.',
          ],
        },
        {
          heading: 'Stay in Bedugul',
          body: [
            'Staying in Bedugul makes Banyumala easy to reach and reduces a long drive. Compare with Munduk on the where-to-stay page.',
          ],
        },
        {
          heading: 'Return',
          body: [
            'If you stay in Bedugul, the return is shorter. Allow time to finish the trek before dark.',
          ],
        },
      ],
      faq: [
        { q: 'How far is Bedugul to Banyumala?', a: 'Both are in the north and closer than from the south, but we do not state a fixed distance. Confirm the route.' },
        { q: 'Can I combine lakes?', a: 'Yes, Danau Buyan, Tamblingan, and Handara Gate can be added. Check each address and route.' },
        { q: 'What transport from Bedugul?', a: 'Private driver or motorbike are common here. We do not guarantee public transport.' },
      ],
      related: ['akses/lokasi-pintu-masuk', 'sekitar/danau-buyan', 'sekitar/handara-gate', 'akses/dari-munduk'],
    },
  },
  'akses/dari-lovina-singaraja': {
    title: 'Lovina & Singaraja to Banyumala | North Bali Route',
    description:
      'From Lovina and Singaraja to Banyumala: close in north Bali, with waterfall combos in one day.',
    updated: '29 October 2026',
    content: {
      kicker: 'Getting there',
      h1: 'Lovina & Singaraja to Banyumala',
      lead: 'Lovina and Singaraja are on Bali’s north coast, closer to Wanagiri than the south. This page helps plan the northern route.',
      sections: [
        {
          heading: 'Route from the north',
          body: [
            'From Singaraja/Lovina the route goes to Wanagiri via northern mountain roads. We do not state a fixed distance or duration; confirm with your provider.',
          ],
        },
        {
          heading: 'Waterfall combo',
          body: [
            'From the north, Banyumala pairs easily with Air Terjun Munduk or Banyuwana Amertha. Check each address, entrance, and ticket separately.',
          ],
        },
        {
          heading: 'Stay in the north',
          body: [
            'Staying in Lovina, Singaraja, or Munduk makes Banyumala easy to reach the next morning without a long drive.',
          ],
        },
        {
          heading: 'Return',
          body: [
            'The return from the north is shorter. Allow time to finish the trek before dark.',
          ],
        },
      ],
      faq: [
        { q: 'How far is Lovina/Singaraja to Banyumala?', a: 'Closer than from the south, but we do not state a fixed distance. Confirm the route locally.' },
        { q: 'Can I do it in one day?', a: 'Yes, especially if staying in the north. Combine with Munduk if time allows.' },
        { q: 'What transport?', a: 'Private driver or motorbike are common in the north. We do not guarantee public transport.' },
      ],
      related: ['akses/lokasi-pintu-masuk', 'akses/dari-munduk', 'waktu-terbaik', 'sekitar/air-terjun-munduk'],
    },
  },
  'akses/sopir-vs-motor': {
    title: 'Private Driver vs Motorbike to Banyumala',
    description:
      'Comparing a private driver and a motorbike to Banyumala: comfort, cost, mountain-road risk, and who it suits. We do not state hire rates.',
    updated: '29 October 2026',
    content: {
      kicker: 'Getting there',
      h1: 'Private Driver vs Motorbike',
      lead: 'The way to Banyumala from the south is mostly mountain road. This page compares the two common options without stating a hire rate.',
      sections: [
        {
          heading: 'When to choose a driver',
          body: [
            'A private driver simplifies the mountain road, waits at the site, and returns you when tired. Good for groups, families, or anyone who prefers not to drive.',
          ],
        },
        {
          heading: 'When to choose a motorbike',
          body: [
            'A motorbike gives flexibility and lower cost, but demands experience on mountain roads, weather, and stamina for the climb. Not ideal in heavy rain.',
          ],
        },
        {
          heading: 'Mountain-road risk',
          body: [
            'Winding roads, fog, and rain raise the risk. Consider the weather and your condition; do not push a motorbike if unsure.',
          ],
        },
        {
          heading: 'Cost and verification',
          body: [
            'We do not state hire rates. Compare providers, confirm insurance and fuel, and agree on waiting time before booking.',
          ],
        },
      ],
      faq: [
        { q: 'Which is better to Banyumala?', a: 'Depends on the situation. A driver is comfortable for groups/families; a motorbike is flexible and cheaper but needs mountain-road experience.' },
        { q: 'How much does hire cost?', a: 'We do not state rates. Compare providers and confirm insurance, fuel, and waiting time.' },
        { q: 'Is a motorbike safe?', a: 'Safe if you have mountain-road experience and the weather cooperates. Avoid in heavy rain or fog.' },
      ],
      related: ['akses/dari-ubud', 'akses/dari-munduk', 'akses/lokasi-pintu-masuk', 'musim-hujan'],
    },
  },
  'sekitar/banyuwana-amertha-vs-banyumala': {
    title: 'Banyuwana Amertha vs Banyumala | Differences',
    description:
      'Banyuwana Amertha vs Banyumala: two Wanagiri waterfalls. Different locations, trails, and tickets; a similar name does not mean the same entry.',
    updated: '29 October 2026',
    content: {
      kicker: 'Near Banyumala',
      h1: 'Banyuwana Amertha vs Banyumala',
      lead: 'Banyuwana Amertha is another Wanagiri waterfall often compared with Banyumala. This page separates the two so you do not assume one ticket or trail.',
      sections: [
        {
          heading: 'What Banyuwana Amertha is',
          body: [
            'It is a separate waterfall in the Wanagiri area, with its own entrance, trail, and ticket. A similar name or nearby map point does not prove the same entry.',
          ],
        },
        {
          heading: 'How they differ',
          body: [
            'Each has its own access, trail, and fee. We do not state distances or durations between them; verify the driving route before combining.',
          ],
        },
        {
          heading: 'Combining',
          body: [
            'Both can be visited in a day if time allows, but confirm address, entrance, and ticket for each separately. Do not assume one ticket covers both.',
          ],
        },
      ],
      faq: [
        { q: 'Where is Banyuwana Amertha?', a: 'In the Wanagiri area, a separate waterfall. Confirm the driving route; its entrance differs from Banyumala.' },
        { q: 'How far from Banyumala?', a: 'Both are in Wanagiri, but we do not state a fixed distance. Verify the driving route.' },
        { q: 'Is the ticket the same?', a: 'Not guaranteed. A similar name does not mean one ticket; ask what each covers.' },
      ],
      related: ['akses/lokasi-pintu-masuk', 'rute/dua-air-terjun', 'waktu-terbaik', 'jalur-trekking'],
    },
  },
  'sekitar/wanagiri-hidden-hill': {
    title: 'Wanagiri Hidden Hill | Photo Spot',
    description:
      'Wanagiri Hidden Hill near Banyumala: a photo spot with lake views. Verify the driving route; do not assume it is walkable from the falls.',
    updated: '29 October 2026',
    content: {
      kicker: 'Near Banyumala',
      h1: 'Wanagiri Hidden Hill',
      lead: 'Wanagiri Hidden Hill is a popular photo spot with highland and lake views. This page connects it to a Banyumala visit without assuming a walking link.',
      sections: [
        {
          heading: 'What it is',
          body: [
            'It is a viewpoint and photo spot in Wanagiri, not a waterfall. The focus is scenery and photos, not a trail to a pool.',
          ],
        },
        {
          heading: 'From Banyumala',
          body: [
            'It is in Wanagiri but a different point; we do not state a fixed distance or duration. Verify the driving route; do not assume it is reachable on foot from the pool.',
          ],
        },
        {
          heading: 'Combine',
          body: [
            'Banyumala pairs well with Wanagiri Hidden Hill in a half day. Check the route and hours for each.',
          ],
        },
      ],
      faq: [
        { q: 'Where is Wanagiri Hidden Hill?', a: 'A viewpoint in Wanagiri, a different point from Banyumala. Confirm the driving route.' },
        { q: 'How far from Banyumala?', a: 'Both are in Wanagiri, but we do not state a fixed distance. Verify the driving route.' },
        { q: 'Can I walk there?', a: 'No; verify the driving route between points. Do not assume a walking link from the pool.' },
      ],
      related: ['akses/lokasi-pintu-masuk', 'sekitar/danau-buyan', 'rute/setengah-hari', 'kuliner/dekat-pintu-masuk'],
    },
  },
  'sekitar/pucak-manik': {
    title: 'Pucak Manik Waterfall | Another Wanagiri Fall',
    description:
      'Pucak Manik Waterfall as another Wanagiri option: how it relates to Banyumala, trekking, and combining the two.',
    updated: '29 October 2026',
    content: {
      kicker: 'Near Banyumala',
      h1: 'Pucak Manik Waterfall',
      lead: 'Pucak Manik is another waterfall in the Wanagiri area. This page helps separate it from Banyumala and judge combining them.',
      sections: [
        {
          heading: 'What Pucak Manik is',
          body: [
            'It is a waterfall in Wanagiri, with a different location and trail from Banyumala. A similar name or map proximity does not prove the same ticket or trail.',
          ],
        },
        {
          heading: 'Relation to Banyumala',
          body: [
            'Both are in Wanagiri, but entrances, trails, and tickets differ. We do not state a fixed distance or duration; verify the driving route before combining.',
          ],
        },
        {
          heading: 'Trekking and prep',
          body: [
            'Each waterfall has its own trail. Check condition, slope, and your climb-back ability before going down.',
          ],
        },
        {
          heading: 'Combine',
          body: [
            'If time allows, Pucak Manik can be added to Banyumala, but verify address, entrance, and ticket separately.',
          ],
        },
      ],
      faq: [
        { q: 'Where is Pucak Manik?', a: 'In Wanagiri, a different point from Banyumala. Confirm the driving route.' },
        { q: 'How far from Banyumala?', a: 'Both are in Wanagiri, but we do not state a fixed distance. Verify the driving route.' },
        { q: 'Is the ticket the same?', a: 'Not guaranteed. A similar name does not mean one ticket; ask what each covers.' },
      ],
      related: ['akses/lokasi-pintu-masuk', 'sekitar/banyuwana-amertha-vs-banyumala', 'waktu-terbaik', 'jalur-trekking'],
    },
  },
  'sekitar/danau-buyan': {
    title: 'Danau Buyan | Wanagiri Lake',
    description:
      'Danau Buyan near Banyumala: location, nature activities, and combining it with Danau Tamblingan and Wanagiri Hidden Hill.',
    updated: '29 October 2026',
    content: {
      kicker: 'Near Banyumala',
      h1: 'Danau Buyan',
      lead: 'Danau Buyan is a mountain lake in the Wanagiri area, often paired with Danau Tamblingan. This page links it to a Banyumala visit.',
      sections: [
        {
          heading: 'What Danau Buyan is',
          body: [
            'It is a mountain lake with natural scenery and lakeside trails. Not a waterfall; the focus is the lake, forest, and highland air.',
          ],
        },
        {
          heading: 'From Banyumala',
          body: [
            'Both are in Wanagiri, but we do not state a fixed distance or duration by road. Verify the route; do not assume it is reachable on foot from the pool.',
          ],
        },
        {
          heading: 'Activities',
          body: [
            'Typical activities are enjoying the lake, photos by the edge, and linking to Danau Tamblingan. We do not guarantee boat hire or specific facilities; confirm on site.',
          ],
        },
        {
          heading: 'Combine',
          body: [
            'Banyumala can be combined with Danau Buyan and Wanagiri Hidden Hill in a day if time allows. Check hours and routes for each.',
          ],
        },
      ],
      faq: [
        { q: 'Where is Danau Buyan?', a: 'A mountain lake in Wanagiri, Buleleng. Confirm the driving route; its entrance differs from Banyumala.' },
        { q: 'How far from Banyumala?', a: 'Both are in Wanagiri, but we do not state a fixed distance. Verify the driving route.' },
        { q: 'What can I do there?', a: 'Enjoy the lake, edge photos, and link to Tamblingan. We do not guarantee boat hire; confirm on site.' },
      ],
      related: ['akses/lokasi-pintu-masuk', 'sekitar/danau-tamblingan', 'sekitar/wanagiri-hidden-hill', 'kuliner/kafe-danau-buyan'],
    },
  },
  'sekitar/danau-tamblingan': {
    title: 'Danau Tamblingan | Forest & Lake',
    description:
      'Danau Tamblingan near Banyumala: a quiet forest lake, activities, and how to pair it with Danau Buyan.',
    updated: '29 October 2026',
    content: {
      kicker: 'Near Banyumala',
      h1: 'Danau Tamblingan',
      lead: 'Danau Tamblingan is known for a calm lake surrounded by forest. This page links it to a Banyumala visit and Danau Buyan.',
      sections: [
        {
          heading: 'What Danau Tamblingan is',
          body: [
            'It is a lake surrounded by highland forest, with a quieter feel than Buyan. Not a waterfall; the focus is the lake, forest, and nature.',
          ],
        },
        {
          heading: 'From Banyumala',
          body: [
            'It is in Wanagiri but a different point; we do not state a fixed distance or duration. Verify the route; do not assume it is reachable on foot.',
          ],
        },
        {
          heading: 'Activities',
          body: [
            'Typical activities are enjoying the lake, forest-edge walks, and photos. We do not guarantee boat hire or specific facilities; confirm on site.',
          ],
        },
        {
          heading: 'Combine with Buyan',
          body: [
            'Tamblingan is often paired with Danau Buyan. Check address, route, and any ticket separately before combining.',
          ],
        },
      ],
      faq: [
        { q: 'Where is Danau Tamblingan?', a: 'A forest lake in Wanagiri, a different point from Banyumala. Confirm the driving route.' },
        { q: 'What can I do there?', a: 'Enjoy the lake, edge walks, and photos. We do not guarantee boat hire; confirm on site.' },
        { q: 'Is it near Buyan?', a: 'Both are in Wanagiri and often paired, but we do not state a fixed distance. Verify the driving route.' },
      ],
      related: ['sekitar/danau-buyan', 'akses/lokasi-pintu-masuk', 'sekitar/ulun-danu-beratan', 'rute/dua-danau'],
    },
  },
  'sekitar/handara-gate': {
    title: 'Handara Gate | Bedugul Photo Gate',
    description:
      'Handara Iconic Gate as a photo stop on the Bedugul route: location, hours, and combining it with Banyumala and the lakes.',
    updated: '29 October 2026',
    content: {
      kicker: 'Near Banyumala',
      h1: 'Handara Iconic Gate',
      lead: 'Handara Gate is an iconic photo gate on the road to Bedugul. This page links it to a Banyumala visit as part of a northern route.',
      sections: [
        {
          heading: 'What Handara Gate is',
          body: [
            'It is a styled gate often used as a photo backdrop by the road to Bedugul. Not a waterfall; the focus is photography and a short stop.',
          ],
        },
        {
          heading: 'From Banyumala',
          body: [
            'Handara is toward Bedugul, a different point from Banyumala. We do not state a fixed distance or duration. Verify the driving route before combining.',
          ],
        },
        {
          heading: 'Hours and photo fee',
          body: [
            'Photo availability, hours, and any fee are not verified by us. Confirm on site; do not assume it is always open or free.',
          ],
        },
        {
          heading: 'Bedugul combo',
          body: [
            'Handara can be combined with Danau Buyan, Tamblingan, or Ulun Danu Beratan in a northern day. Check routes for each.',
          ],
        },
      ],
      faq: [
        { q: 'Where is Handara Gate?', a: 'On the road to Bedugul, a different point from Banyumala. Confirm the driving route.' },
        { q: 'How far from Banyumala?', a: 'We do not state a fixed distance. Verify the driving route; do not assume a walking link.' },
        { q: 'Is there a photo fee?', a: 'Availability and any fee are not verified. Confirm on site.' },
      ],
      related: ['akses/lokasi-pintu-masuk', 'sekitar/danau-buyan', 'rute/bedugul', 'waktu-terbaik'],
    },
  },
  'sekitar/ulun-danu-beratan': {
    title: 'Ulun Danu Beratan Temple | Beratan Lake',
    description:
      'Ulun Danu Beratan temple at Beratan Lake: location, dress code, and combining it with Banyumala and Bedugul in one day.',
    updated: '29 October 2026',
    content: {
      kicker: 'Near Banyumala',
      h1: 'Ulun Danu Beratan Temple',
      lead: 'Ulun Danu Beratan is a lakefront temple, one of Bali’s most photographed sacred sites. This page links it to a Banyumala visit.',
      sections: [
        {
          heading: 'What Ulun Danu Beratan is',
          body: [
            'It is a temple on the edge of Beratan Lake, a cultural (not waterfall) site. The focus is culture, lake photos, and a short visit.',
          ],
        },
        {
          heading: 'From Banyumala',
          body: [
            'Ulun Danu is at Beratan Lake, toward Bedugul, a different point from Banyumala. We do not state a fixed distance or duration. Verify the driving route before combining.',
          ],
        },
        {
          heading: 'Dress and etiquette',
          body: [
            'As a place of worship, follow the local dress rule (e.g., a sash or sarong if required) and respect the sacred area. Confirm the rule on site.',
          ],
        },
        {
          heading: 'Bedugul combo',
          body: [
            'Ulun Danu pairs easily with Handara Gate and the Wanagiri lakes in a northern day. Check hours, tickets, and routes for each.',
          ],
        },
      ],
      faq: [
        { q: 'Where is Ulun Danu Beratan?', a: 'On Beratan Lake toward Bedugul, a different point from Banyumala. Confirm the driving route.' },
        { q: 'How far from Banyumala?', a: 'We do not state a fixed distance. Verify the driving route.' },
        { q: 'Is there a dress code?', a: 'As a place of worship, follow the local dress rule and respect the sacred area. Confirm on site.' },
      ],
      related: ['sekitar/danau-buyan', 'sekitar/danau-tamblingan', 'rute/bedugul', 'akses/dari-bedugul'],
    },
  },
  'sekitar/air-terjun-munduk': {
    title: 'Munduk Waterfall | Another North-Bali Fall',
    description:
      'Munduk Waterfall as another north-Bali option: difference from Banyumala, trekking, and combining the two in a day.',
    updated: '29 October 2026',
    content: {
      kicker: 'Near Banyumala',
      h1: 'Munduk Waterfall',
      lead: 'Munduk Waterfall is in the Munduk area of north Bali, often compared with Banyumala. This page separates the two and weighs combining them.',
      sections: [
        {
          heading: 'What Munduk Waterfall is',
          body: [
            'It is a waterfall in the Munduk area, with a different location and trail from Banyumala. The name "waterfall" does not mean the same place or ticket.',
          ],
        },
        {
          heading: 'Difference from Banyumala',
          body: [
            'Each waterfall has its own address, entrance, ticket, and trail. We do not compare exact durations; check each before deciding.',
          ],
        },
        {
          heading: 'Trekking and prep',
          body: [
            'Munduk’s trail has its own character. Check condition, slope, and your climb-back ability before going down.',
          ],
        },
        {
          heading: 'Combine',
          body: [
            'From Munduk, Banyumala can be added if time allows, but verify address, entrance, and ticket separately. See the two-waterfalls route.',
          ],
        },
      ],
      faq: [
        { q: 'Where is Munduk Waterfall?', a: 'In the Munduk area, a different point from Banyumala. Confirm the driving route.' },
        { q: 'Is the ticket different?', a: 'Yes, separate tickets. A "waterfall" name does not mean the same; ask what each covers.' },
        { q: 'Can I do both in a day?', a: 'Yes if time allows, especially staying in Munduk. Verify address and route for each.' },
      ],
      related: ['sekitar/banyuwana-amertha-vs-banyumala', 'akses/dari-munduk', 'rute/dua-air-terjun', 'waktu-terbaik'],
    },
  },
  'kuliner/dekat-pintu-masuk': {
    title: 'Food Near Banyumala Entrance | Wanagiri Eateries',
    description:
      'Eating near the Banyumala entrance: what to expect in Wanagiri, when to eat, and why the route is by car, not on foot.',
    updated: '29 October 2026',
    content: {
      kicker: 'Food',
      h1: 'Food Near the Banyumala Entrance',
      lead: 'After the trek, a local warung in Wanagiri suits a lunch or rest. This is mountain countryside; do not assume eateries are walkable from the pool.',
      sections: [
        {
          heading: 'Important note',
          body: [
            'Map distance is not the same as driving time on mountain roads. We do not state a fixed distance or duration to any eatery. Verify the driving route and time from the Banyumala parking before going to eat.',
          ],
        },
        {
          heading: 'Options in Wanagiri',
          body: [
            'Local warungs serve simple meals; some also offer lake or coffee views. We mention them as starting points, not verified recommendations. Confirm location, hours, and menu on site.',
          ],
        },
        {
          heading: 'When to eat',
          body: [
            'A local warung fits lunch after the trek or a rest before more lake stops. Bring your own water; do not rely on a single stall at the falls.',
          ],
        },
        {
          heading: 'Verify',
          body: [
            'Hours, prices, and menu availability change. Confirm before departure, especially outside weekends.',
          ],
        },
      ],
      faq: [
        { q: 'Where can I eat near Banyumala?', a: 'Local warungs in Wanagiri; we list them as starting points, not verified picks. Confirm location and hours.' },
        { q: 'Can I walk to a warung?', a: 'Wanagiri is mountainous; do not assume eateries are walkable from the pool. Verify the driving route from parking.' },
        { q: 'What are the hours?', a: 'We do not state fixed hours. Confirm on site, especially outside weekends.' },
      ],
      related: ['kuliner/warung-wanagiri', 'akses/lokasi-pintu-masuk', 'sekitar/wanagiri-hidden-hill', 'kuliner/kafe-danau-buyan'],
    },
  },
  'kuliner/warung-wanagiri': {
    title: 'Warungs in Wanagiri | Lunch Options',
    description:
      'Warungs in Wanagiri for after the Banyumala trek: choices, timing, and why the route must be verified by car.',
    updated: '29 October 2026',
    content: {
      kicker: 'Food',
      h1: 'Warungs in Wanagiri',
      lead: 'After trekking, local warungs in Wanagiri are good for lunch or a rest. This is mountain countryside; do not assume a warung is walkable from the pool.',
      sections: [
        {
          heading: 'Important note',
          body: [
            'Distance on the map is not driving time on mountain roads. We do not state a fixed distance or duration to any warung. Verify the driving route from Banyumala parking before eating.',
          ],
        },
        {
          heading: 'Choices in Wanagiri',
          body: [
            'Warung Makan Neriki and others are mentioned as local options. We list them as starting points, not verified recommendations; confirm location, hours, and menu on site.',
          ],
        },
        {
          heading: 'When to eat',
          body: [
            'A local warung fits lunch after the trek or a rest before lake stops. Bring your own water.',
          ],
        },
        {
          heading: 'Verify',
          body: [
            'Hours, prices, and availability change. Confirm before departure.',
          ],
        },
      ],
      faq: [
        { q: 'Where are warungs in Wanagiri?', a: 'Warung Makan Neriki and others are mentioned as local options, not verified picks. Confirm location and hours.' },
        { q: 'Can I walk there?', a: 'Wanagiri is mountainous; do not assume walkable from the pool. Verify the driving route from parking.' },
        { q: 'What are the hours?', a: 'We do not state fixed hours. Confirm on site.' },
      ],
      related: ['kuliner/dekat-pintu-masuk', 'akses/lokasi-pintu-masuk', 'sekitar/wanagiri-hidden-hill', 'kuliner/kafe-danau-buyan'],
    },
  },
  'kuliner/kafe-danau-buyan': {
    title: 'Lake-View Cafes near Banyumala | Wanagiri',
    description:
      'Lake-view cafes around Wanagiri: choices, when to stop, and why the route must be verified by car.',
    updated: '29 October 2026',
    content: {
      kicker: 'Food',
      h1: 'Lake-View Cafes near Banyumala',
      lead: 'Wanagiri has cafes with Buyan or Tamblingan lake views, good for a stop after trekking. Do not assume they are walkable from the pool.',
      sections: [
        {
          heading: 'Important note',
          body: [
            'Lake cafes are at different points from the Banyumala pool. We do not state a fixed distance or duration. Verify the driving route from parking before going.',
          ],
        },
        {
          heading: 'Choices',
          body: [
            'Warung Kopi Bukit Hexon and other lake cafes appear in the official Visit North Bali directory. We list them as starting points, not verified recommendations; confirm location, hours, and view on site.',
          ],
        },
        {
          heading: 'When to stop',
          body: [
            'A lake cafe suits a morning or afternoon rest after the trek, especially when combining lakes in a route. Bring your own water.',
          ],
        },
        {
          heading: 'Verify',
          body: [
            'Hours, prices, and seating availability change. Confirm before departure.',
          ],
        },
      ],
      faq: [
        { q: 'Where are lake cafes in Wanagiri?', a: 'Warung Kopi Bukit Hexon and others appear in the Visit North Bali directory, listed as starting points, not verified picks.' },
        { q: 'Can I walk there?', a: 'No; lake cafes are at different points from the pool. Verify the driving route from parking.' },
        { q: 'What are the hours?', a: 'We do not state fixed hours. Confirm on site.' },
      ],
      related: ['sekitar/danau-buyan', 'kuliner/warung-wanagiri', 'sekitar/wanagiri-hidden-hill', 'kuliner/kebun-kopi-wanagiri'],
    },
  },
  'kuliner/kebun-kopi-wanagiri': {
    title: 'Wanagiri Coffee Tourism | Farm & Tasting',
    description:
      'Coffee tourism in Wanagiri: cultivation, tours or tasting, and buying local coffee. Verify the route from Banyumala.',
    updated: '29 October 2026',
    content: {
      kicker: 'Food',
      h1: 'Wanagiri Coffee Tourism',
      lead: 'Wanagiri is known for coffee cultivation and agritourism. This page covers what to expect, without guaranteeing a specific tour or price.',
      sections: [
        {
          heading: 'Coffee cultivation',
          body: [
            'Wanagiri sits within Bali’s coffee and agritourism activity in Buleleng. This is context, not a guarantee of tour facilities today.',
          ],
        },
        {
          heading: 'Tours and tasting',
          body: [
            'Some gardens offer tours or coffee tasting; availability and cost are not verified by us. Confirm on site before relying on a specific tour.',
          ],
        },
        {
          heading: 'From Banyumala',
          body: [
            'Coffee gardens are at different points from the pool. We do not state a fixed distance or duration; verify the driving route from parking.',
          ],
        },
        {
          heading: 'Buying coffee',
          body: [
            'Local coffee makes a souvenir, but price and availability vary. Confirm on site.',
          ],
        },
      ],
      faq: [
        { q: 'Are there coffee garden tours?', a: 'Some gardens offer them, but availability and cost are not verified. Confirm on site.' },
        { q: 'Where are Wanagiri coffee gardens?', a: 'In the Wanagiri area, a different point from the pool. Verify the driving route.' },
        { q: 'Can I buy coffee?', a: 'Yes as a souvenir, but price and availability vary. Confirm on site.' },
      ],
      related: ['kuliner/warung-wanagiri', 'akses/lokasi-pintu-masuk', 'sekitar/wanagiri-hidden-hill', 'kuliner/kafe-danau-buyan'],
    },
  },
  'menginap/munduk-vs-bedugul': {
    title: 'Stay in Munduk or Bedugul? | For Banyumala',
    description:
      'Choosing where to stay for Banyumala: Munduk vs Bedugul impact on route, drive time, and facilities. We do not state a fixed distance.',
    updated: '29 October 2026',
    content: {
      kicker: 'Where to stay',
      h1: 'Stay in Munduk or Bedugul?',
      lead: 'Banyumala is easier to reach if you stay in the northern highlands. This page compares the two bases so you can plan the route and return.',
      sections: [
        {
          heading: 'Impact on route',
          body: [
            'Staying north cuts the long drive from south Bali. Munduk and Bedugul are both in the highlands and closer than the south, but we do not state a fixed distance to Banyumala. Confirm each route.',
          ],
        },
        {
          heading: 'Munduk',
          body: [
            'Munduk is close to other north waterfalls (including Munduk). Good if you want to combine several falls. Facilities are generally small lodgings and nature.',
          ],
        },
        {
          heading: 'Bedugul',
          body: [
            'Bedugul has more facilities and is near the lakes and Ulun Danu. Good if you want lakes and culture in one day.',
          ],
        },
        {
          heading: 'Decision',
          body: [
            'Pick Munduk for waterfalls, Bedugul for lakes and temples. Either makes Banyumala easy to reach the next morning.',
          ],
        },
      ],
      faq: [
        { q: 'Which is closer to Banyumala?', a: 'Both are in the north and closer than the south, but we do not state a fixed distance. Confirm each route.' },
        { q: 'Which has more facilities?', a: 'Bedugul is generally fuller and near lakes/Ulun Danu; Munduk is quieter and near north waterfalls.' },
        { q: 'Does staying north help?', a: 'Yes, it cuts the long south-Bali drive and makes Banyumala easy the next morning.' },
      ],
      related: ['akses/dari-munduk', 'akses/dari-bedugul', 'waktu-terbaik', 'sekitar/danau-buyan'],
    },
  },
  'rute/setengah-hari': {
    title: 'Banyumala & Wanagiri Half Day | Plan',
    description:
      'A half-day plan for Banyumala plus Wanagiri Hidden Hill: order, timing, and food. We do not state fixed durations per stretch.',
    updated: '29 October 2026',
    content: {
      kicker: 'Routes',
      h1: 'Banyumala & Wanagiri Half Day',
      lead: 'With limited time, Banyumala can pair with Wanagiri Hidden Hill in a half day. This page gives a sensible order, not a minute-by-minute schedule.',
      sections: [
        {
          heading: 'Half-day idea',
          body: [
            'Focus on two things: down to the falls, then a photo and lake stop at Wanagiri Hidden Hill. Do not stack other lakes if time is tight.',
          ],
        },
        {
          heading: 'Sensible order',
          body: [
            'Arrive at Banyumala in the morning, finish the trek and pool, then go to Wanagiri Hidden Hill before noon. This avoids a wet trail in the hot midday.',
          ],
        },
        {
          heading: 'Timing',
          body: [
            'We do not state fixed durations per stretch because mountain roads and weather vary. Allow enough for access, round-trip trek, pool, and photos.',
          ],
        },
        {
          heading: 'Food',
          body: [
            'Eat after the trek around Wanagiri (see food pages). Bring your own water; do not rely on a single stall at the falls.',
          ],
        },
      ],
      faq: [
        { q: 'Is a half day enough?', a: 'Yes for Banyumala + Wanagiri Hidden Hill. Allow enough for access, trek, pool, and photos.' },
        { q: 'Best order?', a: 'Banyumala in the morning, then Wanagiri Hidden Hill before noon, so the trail is not wet and light is good.' },
        { q: 'Where to eat?', a: 'Eat after the trek around Wanagiri. Bring your own water.' },
      ],
      related: ['waktu-terbaik', 'sekitar/wanagiri-hidden-hill', 'kuliner/dekat-pintu-masuk', 'akses/lokasi-pintu-masuk'],
    },
  },
  'rute/dua-air-terjun': {
    title: 'Two Waterfalls in a Day | Banyumala + Banyuwana',
    description:
      'A two-waterfall plan: Banyumala and Banyuwana Amertha in one day. Separate tickets, order, and timing. We do not state fixed durations.',
    updated: '29 October 2026',
    content: {
      kicker: 'Routes',
      h1: 'Two Waterfalls in a Day',
      lead: 'Banyumala and Banyuwana Amertha are both in Wanagiri and are often combined. This page helps order them without assuming one ticket.',
      sections: [
        {
          heading: 'Banyumala + Banyuwana Amertha',
          body: [
            'Both are in Wanagiri and can be visited together. But address, entrance, trail, and ticket differ; check each before combining.',
          ],
        },
        {
          heading: 'Order',
          body: [
            'Start at one falls in the morning, finish the trek, then move to the other before noon. Adjust to your condition and the weather.',
          ],
        },
        {
          heading: 'Separate tickets',
          body: [
            'Do not assume one ticket covers both. Ask what each covers with the manager.',
          ],
        },
        {
          heading: 'Timing',
          body: [
            'We do not state fixed durations per stretch. Allow enough for two round-trip treks plus the drive between locations.',
          ],
        },
      ],
      faq: [
        { q: 'Can I do two waterfalls in a day?', a: 'Yes, Banyumala and Banyuwana Amertha can be combined if time and fitness allow. Check address and ticket for each.' },
        { q: 'Best order?', a: 'One falls in the morning, then the other before noon, by your condition and weather.' },
        { q: 'Is one ticket enough?', a: 'Not guaranteed. Tickets are separate; ask what each covers.' },
      ],
      related: ['sekitar/banyuwana-amertha-vs-banyumala', 'akses/lokasi-pintu-masuk', 'rute/setengah-hari', 'bawa-anak'],
    },
  },
  'rute/dua-danau': {
    title: 'Banyumala & Two Lakes | Buyan + Tamblingan',
    description:
      'A plan for Banyumala plus Danau Buyan and Tamblingan: order, timing, and why the route must be verified by car.',
    updated: '29 October 2026',
    content: {
      kicker: 'Routes',
      h1: 'Banyumala & Two Lakes',
      lead: 'Banyumala can pair with the Wanagiri lakes (Buyan and Tamblingan) in a northern day. This page gives a sensible order.',
      sections: [
        {
          heading: 'Banyumala + two lakes',
          body: [
            'This combo suits visitors who want a waterfall plus lakes. The three points differ; address, route, and any ticket must be checked separately.',
          ],
        },
        {
          heading: 'Order',
          body: [
            'Banyumala in the morning (trek), then link to Danau Buyan and Tamblingan. Adjust to time and weather; do not stack too much.',
          ],
        },
        {
          heading: 'Timing',
          body: [
            'We do not state fixed durations per stretch. Allow enough for the trek and the drives between lakes on mountain roads.',
          ],
        },
        {
          heading: 'Driving route',
          body: [
            'Do not assume lakes are reachable on foot from the pool. Verify the driving route between points before departure.',
          ],
        },
      ],
      faq: [
        { q: 'Can I do three (falls + two lakes)?', a: 'Yes if time allows, especially staying in the north. Check address and route for each.' },
        { q: 'Best order?', a: 'Banyumala in the morning, then Danau Buyan and Tamblingan, by weather and time.' },
        { q: 'Walk between lakes?', a: 'No; verify the driving route between points.' },
      ],
      related: ['sekitar/danau-buyan', 'sekitar/danau-tamblingan', 'rute/setengah-hari', 'akses/dari-munduk'],
    },
  },
  'rute/bedugul': {
    title: 'Banyumala, Handara & Ulun Danu | Bedugul Route',
    description:
      'A northern route: Banyumala + Handara Gate + Ulun Danu Beratan. Order, timing, and dress at the temple.',
    updated: '29 October 2026',
    content: {
      kicker: 'Routes',
      h1: 'Banyumala, Handara & Ulun Danu',
      lead: 'This combo links a waterfall, a photo gate, and a lake temple in one Bedugul-ward day. This page gives a sensible order.',
      sections: [
        {
          heading: 'Bedugul combo',
          body: [
            'Banyumala, Handara Gate, and Ulun Danu Beratan can be linked if time allows. The three points differ; address, route, and ticket must be checked separately.',
          ],
        },
        {
          heading: 'Order',
          body: [
            'Banyumala (trek) in the morning, then Handara Gate for photos, then Ulun Danu Beratan. Adjust to each site’s hours and weather.',
          ],
        },
        {
          heading: 'Temple etiquette',
          body: [
            'Ulun Danu is a place of worship; follow the local dress rule and respect the sacred area. Confirm the rule on site.',
          ],
        },
        {
          heading: 'Timing',
          body: [
            'We do not state fixed durations per stretch. Allow enough for the trek and the drives between points on mountain roads.',
          ],
        },
      ],
      faq: [
        { q: 'Can it be one day?', a: 'Yes if time allows, especially staying in Bedugul or Munduk. Check address and route for each.' },
        { q: 'Best order?', a: 'Banyumala in the morning, then Handara Gate, then Ulun Danu Beratan.' },
        { q: 'Dress code at Ulun Danu?', a: 'Follow the local dress rule as a place of worship; respect the sacred area. Confirm on site.' },
      ],
      related: ['sekitar/handara-gate', 'sekitar/ulun-danu-beratan', 'rute/dua-danau', 'akses/dari-bedugul'],
    },
  },
  'rute/sehari-dari-ubud': {
    title: 'Banyumala Day Trip from Ubud | Schedule',
    description:
      'A full-day plan from Ubud to Banyumala: rough schedule, order, food, and return. We do not state fixed durations per stretch.',
    updated: '29 October 2026',
    content: {
      kicker: 'Routes',
      h1: 'Banyumala Day Trip from Ubud',
      lead: 'From Ubud, Banyumala needs a dedicated full day. This page separates the schedule from transport (covered on the access page).',
      sections: [
        {
          heading: 'Rough schedule',
          body: [
            'Leave Ubud in the morning, reach Wanagiri, finish the trek and pool, then eat around Wanagiri, and return to Ubud. We do not give minute-by-minute times.',
          ],
        },
        {
          heading: 'Order',
          body: [
            'Arrive in the morning so the trek finishes before the hot midday and wet trail. Leave time to eat and rest before the return south.',
          ],
        },
        {
          heading: 'Food',
          body: [
            'Eat after the trek around Wanagiri (see food pages). Bring your own water.',
          ],
        },
        {
          heading: 'Return',
          body: [
            'Arrange the return before departure; driving mountain roads while tired is risky. A private driver is more reliable back to Ubud.',
          ],
        },
      ],
      faq: [
        { q: 'Is a day from Ubud enough?', a: 'Yes with good time management, but the round trip is long. Leave early and allow for trek and return.' },
        { q: 'Best schedule?', a: 'Leave Ubud early, finish the trek before midday, eat, then return to Ubud.' },
        { q: 'Do I need a driver?', a: 'A private driver simplifies the mountain road and the tired return. See the driver-vs-motorbike page.' },
      ],
      related: ['akses/dari-ubud', 'rute/setengah-hari', 'rute/bedugul', 'kuliner/dekat-pintu-masuk'],
    },
  },
  'rute/alternatif-saat-hujan': {
    title: 'Rainy-Day Alternatives to Banyumala',
    description:
      'If rain makes the Banyumala trek unsafe: when to cancel, north-Bali alternatives, and preparation. Not a substitute for official weather warnings.',
    updated: '29 October 2026',
    content: {
      kicker: 'Routes',
      h1: 'Rainy-Day Alternatives to Banyumala',
      lead: 'In heavy rain, the descent to the pool is risky. This page helps prepare a northern-Bali backup plan, not a replacement for official weather warnings.',
      sections: [
        {
          heading: 'When to cancel',
          body: [
            'Postpone or cancel the trek if heavy rain, local flood warning, or manager closure. Safety matters more than the schedule. See the rainy-season page.',
          ],
        },
        {
          heading: 'North-Bali alternatives',
          body: [
            'If raining, consider places with less downhill trail: Ulun Danu Beratan (a lakefront temple with more open space) or a lake-view cafe for a rest. Verify each site’s condition.',
          ],
        },
        {
          heading: 'Preparation',
          body: [
            'Check the Wanagiri forecast before departure, bring a rain jacket, and do not push the trek in unsafe weather.',
          ],
        },
        {
          heading: 'Not a substitute for warnings',
          body: [
            'This page only offers planning options. Follow manager and local-authority guidance if there is a closure or warning.',
          ],
        },
      ],
      faq: [
        { q: 'If it rains, where can I go?', a: 'Consider Ulun Danu Beratan or a lake-view cafe with less downhill trail. Verify each site’s condition.' },
        { q: 'Can I still go to Banyumala in rain?', a: 'Only in light rain with a passable trail. Avoid in heavy rain because the trail is slippery and pool flow rises.' },
        { q: 'Does this replace weather warnings?', a: 'No. Follow manager and local-authority guidance if there is a closure.' },
      ],
      related: ['musim-hujan', 'berenang-keamanan', 'sekitar/ulun-danu-beratan', 'akses/dari-munduk'],
    },
  },
};
