export const categories = [
  { slug: 'ai', name: 'AI', intro: 'Models at work, the rules around them, and who pays.' },
  { slug: 'technology', name: 'Technology', intro: 'Hardware, networks and the infrastructure underneath.' },
  { slug: 'startups', name: 'Startups', intro: 'Founders, funding and the companies in between.' },
  { slug: 'software', name: 'Software', intro: 'Code in production, tools and the people who maintain them.' },
  { slug: 'business', name: 'Business', intro: 'Markets, deals and the money moving through technology.' },
  { slug: 'africa-tech', name: 'Africa Tech', intro: 'Reporting from Lagos, Nairobi, Accra and the coast in between.' },
]

const photos = {
  technicians: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Data_Center_c%E1%BB%A7a_CMC_Telecom_%282%29.jpg/1280px-Data_Center_c%E1%BB%A7a_CMC_Telecom_%282%29.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Data_Center_c%E1%BB%A7a_CMC_Telecom_%282%29.jpg/960px-Data_Center_c%E1%BB%A7a_CMC_Telecom_%282%29.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Data_Center_c%E1%BB%A7a_CMC_Telecom_%282%29.jpg/1280px-Data_Center_c%E1%BB%A7a_CMC_Telecom_%282%29.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Data_Center_c%E1%BB%A7a_CMC_Telecom_%282%29.jpg/1920px-Data_Center_c%E1%BB%A7a_CMC_Telecom_%282%29.jpg 1920w',
    width: 4928, height: 3280,
    alt: 'Two technicians in vests working on cabled racks in a data centre',
    objectPosition: '30% 50%',
    credit: { name: 'Daoducquan', url: 'https://commons.wikimedia.org/wiki/File:Data_Center_c%E1%BB%A7a_CMC_Telecom_(2).jpg', license: 'CC BY-SA 4.0' },
  },
  aisle: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Virginia_Tech_-_data_center.jpg/1280px-Virginia_Tech_-_data_center.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Virginia_Tech_-_data_center.jpg/960px-Virginia_Tech_-_data_center.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Virginia_Tech_-_data_center.jpg/1280px-Virginia_Tech_-_data_center.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Virginia_Tech_-_data_center.jpg/1920px-Virginia_Tech_-_data_center.jpg 1920w',
    width: 3264, height: 2448,
    alt: 'A long aisle between server racks under a white ceiling',
    objectPosition: '50% 50%',
    credit: { name: 'Christopher Bowns', url: 'https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg', license: 'CC BY-SA 2.0' },
  },
  soldering: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Soldering_a_0805.jpg/1280px-Soldering_a_0805.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Soldering_a_0805.jpg/960px-Soldering_a_0805.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Soldering_a_0805.jpg/1280px-Soldering_a_0805.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Soldering_a_0805.jpg/1920px-Soldering_a_0805.jpg 1920w',
    width: 4064, height: 2704,
    alt: 'Fingers holding tweezers to place a tiny part on a circuit board',
    objectPosition: '45% 45%',
    credit: { name: 'Aisart', url: 'https://commons.wikimedia.org/wiki/File:Soldering_a_0805.jpg', license: 'CC BY-SA 3.0' },
  },
  keyboard: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Backlit_keyboard.jpg/1280px-Backlit_keyboard.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Backlit_keyboard.jpg/960px-Backlit_keyboard.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Backlit_keyboard.jpg/1280px-Backlit_keyboard.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Backlit_keyboard.jpg/1920px-Backlit_keyboard.jpg 1920w',
    width: 4357, height: 2451,
    alt: 'Fingers resting on a backlit laptop keyboard',
    objectPosition: '50% 60%',
    credit: { name: 'Colin', url: 'https://commons.wikimedia.org/wiki/File:Backlit_keyboard.jpg', license: 'CC BY-SA 4.0' },
  },
  solar: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/A_photovoltaic_power_station_in_the_United_States_%2836130544874%29.jpg/1280px-A_photovoltaic_power_station_in_the_United_States_%2836130544874%29.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/A_photovoltaic_power_station_in_the_United_States_%2836130544874%29.jpg/960px-A_photovoltaic_power_station_in_the_United_States_%2836130544874%29.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/A_photovoltaic_power_station_in_the_United_States_%2836130544874%29.jpg/1280px-A_photovoltaic_power_station_in_the_United_States_%2836130544874%29.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/A_photovoltaic_power_station_in_the_United_States_%2836130544874%29.jpg/1920px-A_photovoltaic_power_station_in_the_United_States_%2836130544874%29.jpg 1920w',
    width: 1920, height: 1282,
    alt: 'Long rows of solar panels on stilts across a dry field at dusk',
    objectPosition: '50% 55%',
    credit: { name: 'Chris Allan, U.S. Department of Energy', url: 'https://commons.wikimedia.org/wiki/File:A_photovoltaic_power_station_in_the_United_States_(36130544874).jpg', license: 'Public domain' },
  },
  coworking: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/CM_Deep_Ellum_12122018-28_%281%29.jpg/1280px-CM_Deep_Ellum_12122018-28_%281%29.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/CM_Deep_Ellum_12122018-28_%281%29.jpg/960px-CM_Deep_Ellum_12122018-28_%281%29.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/CM_Deep_Ellum_12122018-28_%281%29.jpg/1280px-CM_Deep_Ellum_12122018-28_%281%29.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/CM_Deep_Ellum_12122018-28_%281%29.jpg/1920px-CM_Deep_Ellum_12122018-28_%281%29.jpg 1920w',
    width: 5472, height: 3648,
    alt: 'People working at laptops in a coworking space by a big window',
    objectPosition: '50% 45%',
    credit: { name: 'Thecommondesk', url: 'https://commons.wikimedia.org/wiki/File:CM_Deep_Ellum_12122018-28_(1).jpg', license: 'CC BY-SA 4.0' },
  },
  fisher: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Un_pecheur_pr%C3%A9pare_son_filet_%C3%A0_kerkennah_-_tunisie.jpg/1280px-Un_pecheur_pr%C3%A9pare_son_filet_%C3%A0_kerkennah_-_tunisie.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Un_pecheur_pr%C3%A9pare_son_filet_%C3%A0_kerkennah_-_tunisie.jpg/960px-Un_pecheur_pr%C3%A9pare_son_filet_%C3%A0_kerkennah_-_tunisie.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Un_pecheur_pr%C3%A9pare_son_filet_%C3%A0_kerkennah_-_tunisie.jpg/1280px-Un_pecheur_pr%C3%A9pare_son_filet_%C3%A0_kerkennah_-_tunisie.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Un_pecheur_pr%C3%A9pare_son_filet_%C3%A0_kerkennah_-_tunisie.jpg/1920px-Un_pecheur_pr%C3%A9pare_son_filet_%C3%A0_kerkennah_-_tunisie.jpg 1920w',
    width: 4118, height: 2745,
    alt: 'A fisherman standing in a small boat pulling nets on calm sea',
    objectPosition: '40% 55%',
    credit: { name: 'Skander zarrad', url: 'https://commons.wikimedia.org/wiki/File:Un_pecheur_pr%C3%A9pare_son_filet_%C3%A0_kerkennah_-_tunisie.jpg', license: 'CC BY-SA 4.0' },
  },
  phone: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Woman_sitting_near_the_Cais_das_Colunas_and_using_her_smartphone%2C_Pra%C3%A7a_do_Com%C3%A9rcio%2C_Lisbon%2C_Portugal_julesvernex2.jpg/1280px-Woman_sitting_near_the_Cais_das_Colunas_and_using_her_smartphone%2C_Pra%C3%A7a_do_Com%C3%A9rcio%2C_Lisbon%2C_Portugal_julesvernex2.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Woman_sitting_near_the_Cais_das_Colunas_and_using_her_smartphone%2C_Pra%C3%A7a_do_Com%C3%A9rcio%2C_Lisbon%2C_Portugal_julesvernex2.jpg/960px-Woman_sitting_near_the_Cais_das_Colunas_and_using_her_smartphone%2C_Pra%C3%A7a_do_Com%C3%A9rcio%2C_Lisbon%2C_Portugal_julesvernex2.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Woman_sitting_near_the_Cais_das_Colunas_and_using_her_smartphone%2C_Pra%C3%A7a_do_Com%C3%A9rcio%2C_Lisbon%2C_Portugal_julesvernex2.jpg/1280px-Woman_sitting_near_the_Cais_das_Colunas_and_using_her_smartphone%2C_Pra%C3%A7a_do_Com%C3%A9rcio%2C_Lisbon%2C_Portugal_julesvernex2.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Woman_sitting_near_the_Cais_das_Colunas_and_using_her_smartphone%2C_Pra%C3%A7a_do_Com%C3%A9rcio%2C_Lisbon%2C_Portugal_julesvernex2.jpg/1920px-Woman_sitting_near_the_Cais_das_Colunas_and_using_her_smartphone%2C_Pra%C3%A7a_do_Com%C3%A9rcio%2C_Lisbon%2C_Portugal_julesvernex2.jpg 1920w',
    width: 8316, height: 5394,
    alt: 'A person sitting on a sea wall using a phone',
    objectPosition: '37% 72%',
    credit: { name: 'Jules Verne Times Two', url: 'https://commons.wikimedia.org/wiki/File:Woman_sitting_near_the_Cais_das_Colunas_and_using_her_smartphone,_Pra%C3%A7a_do_Com%C3%A9rcio,_Lisbon,_Portugal_julesvernex2.jpg', license: 'CC BY-SA 4.0' },
  },
  library: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/13-11-02-olb-by-RalfR-03.jpg/1280px-13-11-02-olb-by-RalfR-03.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/13-11-02-olb-by-RalfR-03.jpg/960px-13-11-02-olb-by-RalfR-03.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/13-11-02-olb-by-RalfR-03.jpg/1280px-13-11-02-olb-by-RalfR-03.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/13-11-02-olb-by-RalfR-03.jpg/1920px-13-11-02-olb-by-RalfR-03.jpg 1920w',
    width: 4288, height: 2848,
    alt: 'Wooden arches lined with old books leading through a historic library',
    objectPosition: '50% 45%',
    credit: { name: 'Ralf Roletschek', url: 'https://commons.wikimedia.org/wiki/File:13-11-02-olb-by-RalfR-03.jpg', license: 'CC BY 3.0' },
  },
  racks: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/NOIRLab_HQ_Server_Racks_%286V6A0395-CC%29.jpg/1280px-NOIRLab_HQ_Server_Racks_%286V6A0395-CC%29.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/NOIRLab_HQ_Server_Racks_%286V6A0395-CC%29.jpg/960px-NOIRLab_HQ_Server_Racks_%286V6A0395-CC%29.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/NOIRLab_HQ_Server_Racks_%286V6A0395-CC%29.jpg/1280px-NOIRLab_HQ_Server_Racks_%286V6A0395-CC%29.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/NOIRLab_HQ_Server_Racks_%286V6A0395-CC%29.jpg/1920px-NOIRLab_HQ_Server_Racks_%286V6A0395-CC%29.jpg 1920w',
    width: 5167, height: 3445,
    alt: 'Dark server racks glowing with rows of status lights',
    objectPosition: '50% 50%',
    credit: { name: 'NOIRLab/NSF/AURA/T. Slovinský', url: 'https://commons.wikimedia.org/wiki/File:NOIRLab_HQ_Server_Racks_(6V6A0395-CC).jpg', license: 'CC BY 4.0' },
  },
  orbit: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Mackenzie_River_Outflow.jpg/1280px-Mackenzie_River_Outflow.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Mackenzie_River_Outflow.jpg/960px-Mackenzie_River_Outflow.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Mackenzie_River_Outflow.jpg/1280px-Mackenzie_River_Outflow.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Mackenzie_River_Outflow.jpg/1920px-Mackenzie_River_Outflow.jpg 1920w',
    width: 7600, height: 6800,
    alt: 'A river delta pouring silt into the sea, seen from orbit',
    objectPosition: '50% 50%',
    credit: { name: 'Operational Land Imager on the Landsat 8 satellite', url: 'https://commons.wikimedia.org/wiki/File:Mackenzie_River_Outflow.jpg', license: 'Public domain' },
  },
  wind: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Power_County_Wind_Farm_002.jpg/1280px-Power_County_Wind_Farm_002.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Power_County_Wind_Farm_002.jpg/960px-Power_County_Wind_Farm_002.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Power_County_Wind_Farm_002.jpg/1280px-Power_County_Wind_Farm_002.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Power_County_Wind_Farm_002.jpg/1920px-Power_County_Wind_Farm_002.jpg 1920w',
    width: 1920, height: 1349,
    alt: 'Wind turbines scattered across golden rolling hills',
    objectPosition: '50% 55%',
    credit: { name: 'ENERGY.GOV', url: 'https://commons.wikimedia.org/wiki/File:Power_County_Wind_Farm_002.jpg', license: 'Public domain' },
  },
  press: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/American_French_Tool_24x48_etching_press.jpg/1280px-American_French_Tool_24x48_etching_press.jpg',
    srcset: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/American_French_Tool_24x48_etching_press.jpg/960px-American_French_Tool_24x48_etching_press.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/American_French_Tool_24x48_etching_press.jpg/1280px-American_French_Tool_24x48_etching_press.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/American_French_Tool_24x48_etching_press.jpg/1920px-American_French_Tool_24x48_etching_press.jpg 1920w',
    width: 1678, height: 1759,
    alt: 'A large spoked etching press standing in a bare studio by a window',
    objectPosition: '40% 50%',
    credit: { name: 'ColinMB', url: 'https://commons.wikimedia.org/wiki/File:American_French_Tool_24x48_etching_press.jpg', license: 'CC BY-SA 4.0' },
  },
}

export { photos }

export const articles = [
  {
    slug: 'electricians-not-coders',
    title: 'AI\u2019s new hires are electricians, not coders',
    deck: 'Rack work is giving way to grid work as models chase power.',
    category: 'technology',
    author: 'Amara Osei',
    date: '2026-11-27',
    dateLabel: 'Friday, 27 November 2026',
    updated: '27 November 2026',
    readMin: 6,
    image: 'technicians',
    caption: 'Technicians patch cabling in a data centre hall.',
    lead: true,
    body: [
      { type: 'p', text: 'The busiest hiring desk inside the country\u2019s largest data centre belongs to the electrical team. Facilities managers say the shift started quietly, when rack densities stopped matching the drawings the buildings were permitted on.' },
      { type: 'p', text: 'Model training has turned power into the scarce resource. Operators who once competed on floor space now compete on megawatts, and the work moves with it: switchgear, transformers, cooling loops and the electricians who keep them inside their limits.' },
      { type: 'h2', text: 'A trade moves indoors' },
      { type: 'p', text: 'Apprenticeship programmes report queues of applicants who would have queued for software roles two years ago. The training is shorter, the pay arrives sooner, and the work cannot be offshored, which is more than most contracts in the sector can promise.' },
      { type: 'quote', text: 'We stopped recruiting for servers. We recruit for the substation.', cite: 'A facilities director at a Tier III operator' },
      { type: 'p', text: 'Not everyone is convinced the boom holds. Grid connections take years, and several announced campuses have yet to break ground. Still, the ordering has changed: the electrician signs off before the architect does.' },
      { type: 'img', photo: 'aisle', caption: 'A cold aisle, the part of the building every megawatt passes through.' },
      { type: 'p', text: 'The lesson for operators is dull and expensive: compute is a power business wearing a computing badge, and the trades know it first.' },
      { type: 'source', label: 'Source: sector hiring surveys published this quarter', url: '#' },
    ],
  },
  {
    slug: 'shared-rails-cut-fees',
    title: 'Fintechs share the rails and cut the fees',
    deck: 'Three operators agreed to settle through one switch this month.',
    category: 'africa-tech',
    author: 'Daniel Okoye',
    date: '2026-11-26',
    dateLabel: 'Thursday, 26 November 2026',
    readMin: 4,
    image: 'phone',
    caption: 'A customer checks a balance on a phone.',
    body: [
      { type: 'p', text: 'Three payment operators signed an interconnection agreement this month, settling each other\u2019s transactions through a single switch instead of routing everything through the incumbent bank.' },
      { type: 'p', text: 'The deal lowers the per-transaction cost that has kept small merchants on cash, and it gives regulators one choke point to watch instead of a dozen bilateral arrangements.' },
      { type: 'p', text: 'Critics note that shared rails concentrate risk. Operators answer that the alternative, duplicated infrastructure, has never priced correctly for the volumes now crossing the network.' },
    ],
  },
  {
    slug: 'quiet-race-silicon',
    title: 'The quiet race to repackage silicon',
    deck: 'Chiplets promise cheaper processors, if the packaging holds.',
    category: 'startups',
    author: 'Priya Raman',
    date: '2026-11-26',
    dateLabel: 'Thursday, 26 November 2026',
    readMin: 5,
    image: 'soldering',
    caption: 'Placing a component by hand on a circuit board.',
    body: [
      { type: 'p', text: 'The next contest in semiconductors is not the transistor. It is the package that binds small dies together, and a handful of startups are selling the glue, literally and figuratively.' },
      { type: 'p', text: 'Chiplets let designers mix a fast process for compute with a mature one for interfaces, cutting the cost of each revision. The promise is real; so is the physics of heat and signal at the joints.' },
      { type: 'p', text: 'Established packaging houses are not standing still. The newcomers argue they move faster and publish their interconnect specs, which is the part customers actually ask for.' },
    ],
  },
  {
    slug: 'banks-rewrite-cores',
    title: 'Banks rewrite their cores, slowly',
    deck: 'Rust migrations move in decades, not quarters.',
    category: 'software',
    author: 'Tom\u00e1s Ferreira',
    date: '2026-11-25',
    dateLabel: 'Wednesday, 25 November 2026',
    readMin: 5,
    image: 'keyboard',
    caption: 'Late keys on a backlit keyboard.',
    body: [
      { type: 'p', text: 'Core banking rewrites have become the industry\u2019s favourite multi-year project, and the ones that finish share a trait: nobody tried to do it in one cut.' },
      { type: 'p', text: 'Teams run the old ledger and the new one side by side, reconciling nightly, until the balance files themselves prove the migration. It is unglamorous and it works.' },
      { type: 'p', text: 'Regulators have grown comfortable with the pattern, provided the bank can show which system of record answered any given question on any given day.' },
    ],
  },
  {
    slug: 'heat-back-to-grid',
    title: 'Data centres send their heat back to the grid',
    deck: 'Two pilots pipe warm coolant into district heating.',
    category: 'technology',
    author: 'Lena Brandt',
    date: '2026-11-25',
    dateLabel: 'Wednesday, 25 November 2026',
    readMin: 4,
    image: 'aisle',
    caption: 'Server racks, the source of the heat two pilots want to reuse.',
    body: [
      { type: 'p', text: 'Waste heat from two European data centres is now warming apartments through district pipes, turning a cooling cost into a small revenue line.' },
      { type: 'p', text: 'The engineering is old: heat exchangers, pumps and a pipe laid alongside the fibre. The novelty is the contract, which prices the heat before the servers are ordered.' },
      { type: 'p', text: 'Operators caution that most facilities sit far from anyone who wants their warmth. The pilots work because the cities were already pipe-ready.' },
    ],
  },
  {
    slug: 'publishers-license-archives',
    title: 'Publishers license archives to model trainers',
    deck: 'Newsrooms sign data deals as scrapers move to contracts.',
    category: 'ai',
    author: 'Sofia Adeyemi',
    date: '2026-11-24',
    dateLabel: 'Tuesday, 24 November 2026',
    readMin: 5,
    image: 'library',
    caption: 'Bound runs in a reading room, the archive everyone wants a copy of.',
    body: [
      { type: 'p', text: 'Several publishers have moved from litigation to licensing, selling limited access to their archives for model training on multi-year terms.' },
      { type: 'p', text: 'The deals price by volume and forbid attribution-free reuse, which lawyers on both sides treat as the precedent that matters.' },
      { type: 'p', text: 'Smaller titles are left with a choice: pool through an association or wait for the market to set a rate. Most are pooling.' },
    ],
  },
  {
    slug: 'insurers-price-from-phone',
    title: 'Insurers price cover from phone records',
    deck: 'With consent, lenders read payments to set premiums.',
    category: 'africa-tech',
    author: 'Kwame Mensah',
    date: '2026-11-24',
    dateLabel: 'Tuesday, 24 November 2026',
    readMin: 4,
    image: 'phone',
    caption: 'Payment habits, read only with consent, now shape premiums.',
    body: [
      { type: 'p', text: 'Micro-insurers are pricing policies from consensual payment histories, reaching customers who have never held a formal credit file.' },
      { type: 'p', text: 'Regulators in two markets have published consent rules in response, requiring a clear opt-out and a human appeal when a price is refused.' },
      { type: 'p', text: 'The industry argues this is underwriting with better data. Consumer groups answer that a thin file should not become an expensive one.' },
    ],
  },
  {
    slug: 'sell-to-your-customers',
    title: 'After the burn, startups sell to their customers',
    deck: 'Founders are buying back shares from tired investors.',
    category: 'startups',
    author: 'Marcus Hale',
    date: '2026-11-23',
    dateLabel: 'Monday, 23 November 2026',
    readMin: 4,
    image: 'coworking',
    caption: 'A shared floor where several companies quietly share a lease.',
    body: [
      { type: 'p', text: 'A small wave of secondary sales is moving shares from funds to the customers who depend on the software, at prices nobody would print in a pitch deck.' },
      { type: 'p', text: 'Boards like the exit that is not an exit: the product stays, the cap table calms, and the founders keep a runway measured in revenue rather than rounds.' },
      { type: 'p', text: 'Bankers expect more of it while valuations stay honest. The paperwork, they add, is the only part nobody has simplified yet.' },
    ],
  },
  {
    slug: 'first-model-audit-rules',
    title: 'Regulators publish the first model audit rules',
    deck: 'Auditors will test training data, not just outputs.',
    category: 'business',
    author: 'Lena Brandt',
    date: '2026-11-23',
    dateLabel: 'Monday, 23 November 2026',
    readMin: 5,
    image: 'racks',
    caption: 'The hardware audits will trace back to, rack by rack.',
    body: [
      { type: 'p', text: 'The first joint audit standard asks examiners to follow a model back to its training data, its evaluation sets and the humans who signed off on both.' },
      { type: 'p', text: 'Compliance teams welcome the clarity and worry about the cost. Smaller vendors ask for a proportionate tier, and are likely to get one.' },
      { type: 'p', text: 'The rules take effect in phases, beginning with systems that handle credit, hiring and medical triage.' },
    ],
  },
  {
    slug: 'low-orbit-reaches-coast',
    title: 'Low-orbit links reach the fishing coast',
    deck: 'A terminal on the beach keeps the fleet online.',
    category: 'africa-tech',
    author: 'Daniel Okoye',
    date: '2026-11-22',
    dateLabel: 'Sunday, 22 November 2026',
    readMin: 4,
    image: 'fisher',
    caption: 'A fisherman prepares his net before the morning run.',
    body: [
      { type: 'p', text: 'A shared terminal on the beach has given a fishing cooperative weather data, market prices and a phone line that works past the headland.' },
      { type: 'p', text: 'The cooperative splits the monthly fee across the fleet, which works out below what crews used to pay for a single satellite call ashore.' },
      { type: 'p', text: 'Local operators want the capacity built into the harbour, not the hill, so the connection survives the storms that damage the mast.' },
    ],
  },
  {
    slug: 'one-pane-observability',
    title: 'Toolmakers fold the dashboard into one pane',
    deck: 'Observability vendors merge logs, traces and metrics.',
    category: 'software',
    author: 'Tom\u00e1s Ferreira',
    date: '2026-11-22',
    dateLabel: 'Sunday, 22 November 2026',
    readMin: 3,
    image: null,
    body: [
      { type: 'p', text: 'Three vendors shipped the same feature this quarter: one query box across logs, traces and metrics, ending the tab-hop that defined on-call for a decade.' },
      { type: 'p', text: 'Pricing follows the merge. Per-seat bills give way to ingest volume, which customers spend evenings trying to predict.' },
      { type: 'p', text: 'SRE teams call it a consolidation. Incumbents call it a bundling, and quietly match it.' },
    ],
  },
  {
    slug: 'indie-trades-licences',
    title: 'Indie developers trade licences for subscriptions',
    deck: 'One-off purchases give way to small recurring plans.',
    category: 'software',
    author: 'Priya Raman',
    date: '2026-11-21',
    dateLabel: 'Saturday, 21 November 2026',
    readMin: 3,
    image: 'keyboard',
    caption: 'A solo release, shipped from a single desk.',
    body: [
      { type: 'p', text: 'Solo developers who once sold perpetual licences are moving to annual plans, trading a lump sum for revenue they can plan a year ahead.' },
      { type: 'p', text: 'The ones who keep both options say the licence buyer still appears, mostly from companies with procurement rules older than the app.' },
      { type: 'p', text: 'Refunds, trials and the wording of the renewal notice decide more reviews than any feature list.' },
    ],
  },
  {
    slug: 'meters-forecast-grid',
    title: 'Utilities train forecasts on their own smart meters',
    deck: 'Half-hourly readings replace guesswork at the substation.',
    category: 'africa-tech',
    author: 'Kwame Mensah',
    date: '2026-11-21',
    dateLabel: 'Saturday, 21 November 2026',
    readMin: 4,
    image: 'solar',
    caption: 'Distributed generation is what the forecasts have to absorb.',
    body: [
      { type: 'p', text: 'A utility is forecasting demand from its own half-hourly meter readings, cutting the error bands that once forced expensive standby plant.' },
      { type: 'p', text: 'The model is small and open, which the operator prefers: every variable in the forecast can be explained to a regulator in one sitting.' },
      { type: 'p', text: 'Neighbours with fewer meters want to buy the same service. The utility says it will share the code, not the data.' },
    ],
  },
  {
    slug: 'long-deals-wind-power',
    title: 'Factories sign long deals for wind power',
    deck: 'Ten-year contracts beat the spot market for heavy users.',
    category: 'business',
    author: 'Marcus Hale',
    date: '2026-11-20',
    dateLabel: 'Friday, 20 November 2026',
    readMin: 4,
    image: 'wind',
    caption: 'Turbines under a long-term contract, not a spot trade.',
    body: [
      { type: 'p', text: 'Energy-hungry manufacturers are signing ten-year power purchase agreements, trading price volatility for a line item they can quote in a bid.' },
      { type: 'p', text: 'Developers prefer the certainty too: a signed offtake is what unlocks the next turbine row at the bank.' },
      { type: 'p', text: 'The remaining risk is transmission, which no contract can carry.' },
    ],
  },
  {
    slug: 'open-models-back-office',
    title: 'Open models move into the newsroom back office',
    deck: 'Desks automate captions and summaries, not stories.',
    category: 'ai',
    author: 'Sofia Adeyemi',
    date: '2026-11-20',
    dateLabel: 'Friday, 20 November 2026',
    readMin: 4,
    image: 'press',
    caption: 'A press in a working studio, where the copy still gets judged by hand.',
    body: [
      { type: 'p', text: 'Newsrooms are putting open-weight models on the chores nobody claimed: alt text, headline variants, clip summaries and the search tags under each story.' },
      { type: 'p', text: 'Editors keep the sentences that reach readers. The line is drawn by byline policy, not by what the model can produce.' },
      { type: 'p', text: 'Vendors of caption tools are watching their margins move upstream, into the workflow where the desk already lives.' },
    ],
  },
  {
    slug: 'satellite-imagery-smallholders',
    title: 'Satellite imagery reaches smallholder insurers',
    deck: 'Field plots priced from orbit, twice a season.',
    category: 'technology',
    author: 'Amara Osei',
    date: '2026-11-19',
    dateLabel: 'Thursday, 19 November 2026',
    readMin: 4,
    image: 'orbit',
    caption: 'Sediment seen from orbit: the resolution insurers now buy.',
    body: [
      { type: 'p', text: 'Crop insurers are pricing small plots from satellite passes twice a season, replacing the field visits that never covered more than a fraction of policies.' },
      { type: 'p', text: 'Claims adjusters still walk the worst cases. The imagery decides which those are.' },
      { type: 'p', text: 'Farmers want an appeal route when a cloud sits over the adjudication date. Two schemes now publish one.' },
    ],
  },
]

export const tickerSlugs = [
  'meters-forecast-grid',
  'first-model-audit-rules',
  'low-orbit-reaches-coast',
]

export const mostReadSlugs = [
  'electricians-not-coders',
  'shared-rails-cut-fees',
  'publishers-license-archives',
  'banks-rewrite-cores',
]

export const latestSlugs = [
  'quiet-race-silicon',
  'heat-back-to-grid',
  'first-model-audit-rules',
  'indie-trades-licences',
]

export const longReadSlug = 'low-orbit-reaches-coast'

export function bySlug(slug) {
  return articles.find((a) => a.slug === slug)
}

export function byCategory(slug) {
  return articles.filter((a) => a.category === slug)
}

export function categoryOf(article) {
  return categories.find((c) => c.slug === article.category)
}

export function related(article, n = 3) {
  return articles.filter((a) => a.category === article.category && a.slug !== article.slug).slice(0, n)
}

export function uniqueCredits(slugs) {
  const seen = new Map()
  for (const slug of slugs) {
    const a = bySlug(slug)
    if (a?.image && photos[a.image]) {
      const c = photos[a.image].credit
      if (!seen.has(c.url)) seen.set(c.url, c)
    }
  }
  return [...seen.values()]
}
