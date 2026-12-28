/*
  Fathiya Apparel catalogue.
  To add a product photo: save it as assets/catalogue/<category>-<number>.jpg
  (for example assets/catalogue/abayas-01.jpg). Until then the gold drawing shows.
  names: [...]  (in style order) is the name shown under each photo,
  or  details: { 23: 'Name' }  to name single styles. No prices are shown on the site.
  To mark New arrivals: add  newArrivals: [3, 7]  to a category (style numbers).
  Those items get a "New arrivals" badge and show first.
  To take an item off the site: add  removed: [13]  (style numbers). The others keep their numbers.
*/
(function () {
  const slots = (key, label, n = 6) =>
    Array.from({ length: n }, (_, i) => {
      const num = String(i + 1).padStart(2, '0');
      return { name: label + ' ' + num, label: '', photo: 'assets/catalogue/' + key + '-' + num + '.jpg' };
    });

  window.CATALOGUE = {
    groups: [
      { title: 'For women', keys: ['abayas', 'hijabs', 'accessories'] },
      { title: 'For home and family', keys: ['prayer-mats', 'oud', 'kids'] },
      { title: 'For men', keys: ['kanzu', 'men-other'] }
    ],
    categories: {
      abayas: {
        name: 'Abayas', line: 'Flowing cuts in black, sand and soft colour, with gold detail.',
        icon: '<path d="M60 8c0-5 7-5 7 0s-7 4-7 9"/><path d="M60 17 30 30h60z"/><path d="M38 30 22 70l12 4 6-22 2 98h36l2-98 6 22 12-4-16-40"/><path d="M54 30v120M66 30v120"/><path d="M44 140c6-6 10-6 14 0M62 140c6-6 10-6 14 0M26 64c3-4 6-4 8 0M86 64c3-4 6-4 8 0"/>',
        photoOnly: true,
        newArrivals: [31, 32, 23, 24, 25, 26, 27, 28, 29, 30],
        names: [
          'Black abaya with pink floral embroidery',  // 1
          'Black jacquard abaya',  // 2
          'Emerald button abaya',  // 3
          'Mocha crepe abaya',  // 4
          'Black shimmer batwing abaya',  // 5
          'Black chiffon butterfly abaya',  // 6
          'Polka dot floral abaya',  // 7
          'Navy open-front abaya',  // 8
          'Dusty rose pleated abaya',  // 9
          'Pink satin abaya with gold trim',  // 10
          'Pink satin belted abaya',  // 11
          'Navy and grey crystal abaya',  // 12
          'Blue abaya with floral beading',  // 13
          'Mint satin embroidered abaya',  // 14
          'Champagne satin belted abaya',  // 15
          'Olive paisley pashmina abaya',  // 16
          'Black beaded butterfly abaya',  // 17
          'Black abaya with rose gold petals',  // 18
          'Green paisley pashmina abaya',  // 19
          'Black and olive butterfly abaya',  // 20
          'Rust paisley abaya with tassels',  // 21
          'Grey abaya with crystal fringe',  // 22
          'Grey patterned abaya',  // 23
          'Slate floral-trim abaya',  // 24
          'Sage fringed abaya',  // 25
          'Mint patterned abaya',  // 26
          'Lilac gold-trim abaya',  // 27
          'Navy embroidered abaya',  // 28
          'Black and maroon lace abaya',  // 29
          'Teal sequin abaya',  // 30
          'Plum lattice button abaya',  // 31
          'Black satin-collar abaya',  // 32
        ],
        products: slots('abayas', 'Abaya', 32)
      },
      hijabs: {
        name: 'Hijabs', line: 'Hijabs, head scarves and undercaps for every day and every occasion.',
        icon: '<rect x="22" y="104" width="76" height="16" rx="4"/><rect x="26" y="86" width="68" height="18" rx="4"/><rect x="30" y="68" width="60" height="18" rx="4"/><path d="M90 76c10 10 10 36 2 60"/><path d="M14 124h92"/><path d="M40 112c8-4 16-4 24 0M44 94c8-4 16-4 24 0"/>',
        photoOnly: true,
        removed: [13],
        names: [
          'Sage green hijab',  // 1
          'Red hijab',  // 2
          'Leopard patchwork hijab',  // 3
          'Black hijab with gold stripes',  // 4
          'Lilac hijab',  // 5
          'Navy hijab',  // 6
          'Taupe hijab',  // 7
          'Mauve and gold marble hijab',  // 8
          'Beige shimmer hijab',  // 9
          'Purple marble hijab',  // 10
          'Powder blue hijab',  // 11
          'Glitter undercap',  // 12
          'Navy hijab with headpiece',  // 13
          'Leopard print hijab',  // 14
          'Olive marble hijab',  // 15
          'Grey marble hijab',  // 16
          'Plum marble hijab',  // 17
          'Pink and burgundy marble hijab',  // 18
          'Brown and gold marble hijab',  // 19
          'Slate marble hijab',  // 20
          'Cream shimmer hijab',  // 21
          'Navy shimmer hijab',  // 22
          'Maroon shimmer hijab',  // 23
          'Light pink hijab',  // 24
          'Light blue hijab',  // 25
        ],
        products: slots('hijabs', 'Hijab', 25)
      },
      accessories: {
        name: 'Accessories', line: 'The small pieces that finish the look.',
        icon: '<circle cx="46" cy="62" r="18"/><circle cx="46" cy="62" r="8"/><path d="M46 44v-8M46 88v-8M28 62h-8M72 62h-8"/><path d="M70 96l30 30"/><circle cx="68" cy="94" r="4"/><path d="M30 120c10-8 20-8 30 0s20 8 30 0"/>',
        photoOnly: true,
        names: ['Finger tasbih counter', 'Magnetic hijab pins', 'Pearl-head hijab pins', 'Flower volume claw clip', 'Smart zikr ring'],
        products: slots('accessories', 'Accessory', 5)
      },
      kanzu: {
        name: 'Kanzus', line: "Clean, pressed kanzus for Jumu'ah and Eid.",
        icon: '<path d="M60 8c0-5 7-5 7 0s-7 4-7 9"/><path d="M60 17 34 28h52z"/><path d="M40 28 26 62l10 3 6-18v101h36V47l6 18 10-3-14-34"/><path d="M54 28l6 10 6-10M60 38v26"/>',
        photoOnly: true,
        names: [
          'Embroidered kanzus in four colours',  // 1
          'Beige striped embroidered kanzu',  // 2
          'Cream collar kanzu',  // 3
          'White collar kanzu',  // 4
          'White round-neck kanzu',  // 5
        ],
        products: slots('kanzu', 'Kanzu', 5)
      },
      'men-other': {
        name: 'Kofia, ihram and more', one: 'item for men', line: 'Embroidered kofia, ihram sets for Hajj and Umrah, and other essentials.',
        icon: '<path d="M28 70V52c0-16 64-16 64 0v18z"/><path d="M28 70c0 5 64 5 64 0"/><path d="M38 50l6 8 6-8 6 8 6-8 6 8 6-8 6 8"/><rect x="22" y="104" width="76" height="20" rx="3"/><rect x="28" y="84" width="64" height="20" rx="3"/><path d="M28 94h64M22 114h76"/>',
        photoOnly: true,
        names: [
          'Ihram set with belt',  // 1
          'Embroidered kofia',  // 2
          'White knitted kofia',  // 3
          'Blue shemagh scarf',  // 4
        ],
        products: slots('men-other', 'Item', 4)
      },
      'prayer-mats': {
        name: 'Prayer mats', line: 'Soft prayer mats and prayer cloths.',
        icon: '<rect x="30" y="20" width="60" height="120" rx="3"/><path d="M42 132V60c0-14 36-14 36 0v72z"/><path d="M60 46v-8"/><path d="M30 30h60M30 130h60"/>',
        photoOnly: true,
        names: [
          "Kids' learning prayer mat",  // 1
          'Velvet prayer mat',  // 2
        ],
        products: slots('prayer-mats', 'Prayer mat', 2)
      },
      oud: {
        name: 'Oud and perfumes', one: 'item from oud and perfumes', line: 'Oud, bukhoor, attar oils and perfumes that make a good gift.',
        icon: '<path d="M52 40h16v12H52z"/><path d="M56 34h8v6h-8z"/><path d="M44 60c0-8 32-8 32 0v64c0 6-32 6-32 0z"/><path d="M44 80h32"/><path d="M84 52c4-6 10-6 12 0M86 44c4-6 10-6 12 0"/>',
        photoOnly: true,
        names: [
          'Oud Afshaan jar',  // 1
          'Electric incense burner',  // 2
          'Assorted perfumes',  // 3
          'Bukhoor Dalua',  // 4
          'Bukhoor 24',  // 5
          'Bukhoor Lail Malaki',  // 6
          'Attar perfume oils',  // 7
        ],
        products: slots('oud', 'Perfume', 7)
      },
      kids: {
        name: 'Kids', one: 'kids\' piece', line: 'Modest pieces for little ones.',
        icon: '<path d="M60 30c0-5 6-5 6 0s-6 4-6 8"/><path d="M60 38 40 48h40z"/><path d="M46 48 34 74l9 3 5-14 2 69h20l2-69 5 14 9-3-12-26"/><path d="M50 114c6-4 14-4 20 0"/>',
        photoOnly: true,
        names: [
          "Girls' light blue abaya",  // 1
          "Girls' grey pleated abaya",  // 2
          "Boys' cream kanzu",  // 3
          "Boys' white kanzu",  // 4
        ],
        products: slots('kids', 'Kids piece', 4)
      }
    }
  };

  // names from the lists above
  Object.values(window.CATALOGUE.categories).forEach(cat => cat.products.forEach((p, i) => {
    p.label = (cat.details || {})[i + 1] || (cat.names || [])[i] || '';
  }));

  // the WhatsApp message for one product
  window.CATALOGUE.message = (cat, p, style) => {
    // "Sage green hijab" -> "the sage green hijab"; names with other capitals (Oud Afshaan) stay as they are
    const soft = t => /[A-Z]/.test(t.slice(1)) ? t : t.toLowerCase();
    const what = p.label ? 'the ' + soft(p.label) : 'this ' + (cat.one || cat.name.toLowerCase().replace(/s$/, ''));
    return `Salaam Fathiya Apparel, I'm interested in ${what} (style ${style}). Is it available?`;
  };
})();
