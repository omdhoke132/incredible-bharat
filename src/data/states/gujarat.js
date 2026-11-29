const gujarat = {
  id: "gujarat",
  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Rani_ki_vav_02.jpg/1280px-Rani_ki_vav_02.jpg",
  name: "Gujarat",
  region: "West India",

  description:
    "Gujarat is a diverse cultural landscape shaped by the Harappan civilisation, historic maritime trade, Solanki and Sultanate architecture, Gandhian history, vibrant community traditions, powerful textile and craft cultures, pilgrimage centres and distinctive regional cuisine.",

  heritage: [
    {
      id: "dholavira",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/DHOLAVIRA_SITE_%2824%29.jpg/1280px-DHOLAVIRA_SITE_%2824%29.jpg",
      name: "Dholavira: A Harappan City",
      location: "Kutch",
      period: "3rd–2nd millennium BCE",
      unesco: "World Heritage",
      description:
        "Major archaeological remains of a Harappan urban settlement on Khadir Island in the Rann of Kutch.",
      significance:
        "Demonstrates advanced urban planning, water management, architecture and craft production of the Indus Valley civilisation."
    },
    {
      id: "rani-ki-vav",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Rani_ki_vav_02.jpg/1280px-Rani_ki_vav_02.jpg",
      name: "Rani-ki-Vav",
      location: "Patan",
      period: "11th century CE",
      unesco: "World Heritage",
      description:
        "Monumental stepwell built with elaborate architectural and sculptural programmes.",
      significance:
        "A masterpiece of stepwell architecture and traditional water-management engineering."
    },
    {
      id: "historic-ahmedabad",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/City_Walls_of_Ahmedabad_1866.jpg/1280px-City_Walls_of_Ahmedabad_1866.jpg",
      name: "Historic City of Ahmadabad",
      location: "Ahmedabad",
      period: "15th century CE onward",
      unesco: "World Heritage",
      description:
        "Historic walled city featuring pols, mosques, temples, markets and traditional residential architecture.",
      significance:
        "Represents centuries of urban, mercantile, religious and architectural traditions."
    },
    {
      id: "champaner-pavagadh",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Jain_Temple%2C_Pavagadh_%28cropped%29.jpg/1280px-Jain_Temple%2C_Pavagadh_%28cropped%29.jpg",
      name: "Champaner-Pavagadh Archaeological Park",
      location: "Panchmahal",
      period: "8th–16th century CE",
      unesco: "World Heritage",
      description:
        "Archaeological and architectural landscape combining fortifications, temples, mosques, water systems and settlements.",
      significance:
        "Shows the interaction of Hindu and Islamic architectural traditions within a historic landscape."
    },
    {
      id: "modhera-sun-temple",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Surya_mandhir.jpg/1280px-Surya_mandhir.jpg",
      name: "Modhera Sun Temple",
      location: "Mehsana",
      period: "11th century CE",
      unesco: "Tentative List",
      description:
        "Solanki-period temple dedicated to Surya with a monumental stepped tank and ornate carvings.",
      significance:
        "A major example of western Indian temple architecture and sacred geometry."
    },
    {
      id: "vadnagar",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Vadnagar%27s_Kirti_Toran_full_shot_with_beautiful_clouds.JPG/1280px-Vadnagar%27s_Kirti_Toran_full_shot_with_beautiful_clouds.JPG",
      name: "Vadnagar Historic Town",
      location: "Mehsana",
      period: "Ancient–medieval",
      unesco: "Tentative List",
      description:
        "Ancient settlement with archaeological remains, historic temples and long-standing cultural traditions.",
      significance:
        "Reflects Gujarat's continuous settlement history and connections with trade and pilgrimage."
    },
    {
      id: "lothal",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Lothal.jpg/1280px-Lothal.jpg",
      name: "Lothal",
      location: "Ahmedabad district",
      period: "Harappan",
      unesco: "Tentative List",
      description:
        "Important Harappan archaeological settlement associated with urbanism, craft production and maritime trade.",
      significance:
        "Provides evidence of ancient manufacturing, trade networks and coastal interaction."
    },
    {
      id: "sites-of-satyagraha",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Sabarmati_Ashram.jpg/1280px-Sabarmati_Ashram.jpg",
      name: "Sites of Satyagraha",
      location: "Gujarat",
      period: "20th century",
      unesco: "Tentative List",
      description:
        "Group of places associated with Mahatma Gandhi and the development of the Satyagraha movement.",
      significance:
        "Represents an important chapter in India's modern political and social history."
    },
    {
      id: "adalam-stepwell",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Adalaj_Stepwell.jpg/1280px-Adalaj_Stepwell.jpg",
      name: "Adalaj Stepwell",
      location: "Gandhinagar",
      period: "15th century CE",
      unesco: null,
      description:
        "Architecturally elaborate stepwell built with multiple levels and sculptural decoration.",
      significance:
        "Highlights Gujarat's historic water architecture and craftsmanship."
    },
    {
      id: "sarkhej-roza",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Sarkhej_Roza.jpg/1280px-Sarkhej_Roza.jpg",
      name: "Sarkhej Roza",
      location: "Ahmedabad",
      period: "15th century CE",
      unesco: null,
      description:
        "Historic complex of tombs, mosque and pavilions associated with the Gujarat Sultanate.",
      significance:
        "Important example of early Indo-Islamic architecture in Gujarat."
    },
    {
      id: "sidi-saiyyed",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Sidi_Saiyyed_Mosque%2C_Ahmedabad.jpg/1280px-Sidi_Saiyyed_Mosque%2C_Ahmedabad.jpg",
      name: "Sidi Saiyyed Mosque",
      location: "Ahmedabad",
      period: "16th century CE",
      unesco: null,
      description:
        "Historic mosque celebrated for its intricately carved stone jali windows.",
      significance:
        "One of Ahmedabad's most recognisable examples of stone craftsmanship."
    },
    {
      id: "bhadra-fort",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Bhadra_fort_gate_from_inside.JPG/1280px-Bhadra_fort_gate_from_inside.JPG",
      name: "Bhadra Fort",
      location: "Ahmedabad",
      period: "15th century CE",
      unesco: null,
      description:
        "Historic fortification forming part of Ahmedabad's early Sultanate-era urban core.",
      significance:
        "Important to the political and architectural history of the historic city."
    },
    {
      id: "somnath-temple",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Somnath_Temple.jpg/1280px-Somnath_Temple.jpg",
      name: "Somnath Temple",
      location: "Prabhas Patan",
      period: "Ancient–modern",
      unesco: null,
      description:
        "Major pilgrimage temple dedicated to Shiva as one of the Jyotirlingas.",
      significance:
        "Important centre of Hindu pilgrimage and religious-cultural memory."
    },
    {
      id: "dwarkadhish-temple",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Dwarka_Temple.jpg/1280px-Dwarka_Temple.jpg",
      name: "Dwarkadhish Temple",
      location: "Dwarka",
      period: "Ancient–medieval tradition",
      unesco: null,
      description:
        "Major Vaishnava pilgrimage temple associated with Krishna and the sacred city of Dwarka.",
      significance:
        "One of Gujarat's most important living pilgrimage traditions."
    },
    {
      id: "palitana-shatrunjaya",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Palitana_temples.jpg/1280px-Palitana_temples.jpg",
      name: "Shatrunjaya Hill Temples",
      location: "Palitana",
      period: "Medieval–modern",
      unesco: null,
      description:
        "Extensive Jain temple complex covering the summit of Shatrunjaya hill.",
      significance:
        "One of the most important Jain pilgrimage landscapes in India."
    },
    {
      id: "girnar",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Mount_Girnar.jpg/1280px-Mount_Girnar.jpg",
      name: "Girnar Pilgrimage Landscape",
      location: "Junagadh",
      period: "Ancient–modern",
      unesco: null,
      description:
        "Sacred hill containing Hindu and Jain temples reached through extensive pilgrimage routes.",
      significance:
        "Represents Gujarat's plural religious and pilgrimage heritage."
    },
    {
      id: "junagadh-uparkot",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Uparkot_fort_of_Junagadh_%2829428%29.jpg/1280px-Uparkot_fort_of_Junagadh_%2829428%29.jpg",
      name: "Uparkot Fort",
      location: "Junagadh",
      period: "Ancient–medieval",
      unesco: null,
      description:
        "Historic fort with long archaeological and political history.",
      significance:
        "Contains layers of fortification, wells and monuments from different periods."
    },
    {
      id: "ashokan-rock-edicts",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Ashoka_Rock_Edict_at_Junagadh.jpg/1280px-Ashoka_Rock_Edict_at_Junagadh.jpg",
      name: "Ashokan Rock Edicts",
      location: "Junagadh",
      period: "3rd century BCE",
      unesco: null,
      description:
        "Rock inscription associated with Emperor Ashoka and later inscriptions.",
      significance:
        "Important evidence of Mauryan-era administration, ethics and epigraphic heritage."
    },
    {
      id: "lakhpat",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Lakhpat_fort_gate_2014-01-27_13-02.jpg/1280px-Lakhpat_fort_gate_2014-01-27_13-02.jpg",
      name: "Lakhpat Fortified Town",
      location: "Kutch",
      period: "18th century CE",
      unesco: null,
      description:
        "Historic fortified settlement near the Indo-Arabian maritime frontier.",
      significance:
        "Reflects Kutch's changing role in trade, pilgrimage and frontier history."
    },
    {
      id: "mandvi",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Vijay_Vilas_Palace.jpg/1280px-Vijay_Vilas_Palace.jpg",
      name: "Mandvi Heritage Town",
      location: "Kutch",
      period: "Medieval–modern",
      unesco: null,
      description:
        "Historic coastal town known for shipbuilding, trade, palaces and merchant heritage.",
      significance:
        "Represents Gujarat's long maritime and commercial traditions."
    },
    {
      id: "vadodara-palaces",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Lakshmi_Vilas_Palace%2C_Vadodara.jpg/1280px-Lakshmi_Vilas_Palace%2C_Vadodara.jpg",
      name: "Vadodara Royal Heritage",
      location: "Vadodara",
      period: "18th–20th century",
      unesco: null,
      description:
        "Palaces and institutions associated with the Gaekwad dynasty.",
      significance:
        "Shows princely-era patronage of education, art, architecture and culture."
    }
  ],

  festivals: [
    {
      id: "navratri-gujarat",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Navratri_Garba.jpg/1280px-Navratri_Garba.jpg",
      name: "Navratri",
      type: "Festival",
      region: "Across Gujarat",
      description:
        "Nine-night celebration famous for Garba, Dandiya Raas, devotional music and community participation."
    },
    {
      id: "uttarayan",
      name: "Uttarayan",
      type: "Festival",
      region: "Across Gujarat",
      description:
        "Kite festival marking the seasonal transition with rooftop gatherings, food and traditional celebrations."
    },
    {
      id: "rann-utsav",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Rann_Utsav.jpg/1280px-Rann_Utsav.jpg",
      name: "Rann Utsav",
      type: "Cultural Festival",
      region: "Kutch",
      description:
        "Large cultural celebration showcasing Kutch's music, crafts, textiles, food and community traditions."
    },
    {
      id: "modhera-dance-festival",
      name: "Modhera Dance Festival",
      type: "Classical Dance Festival",
      region: "Modhera",
      description:
        "Performing arts festival staged against the historic Sun Temple complex."
    },
    {
      id: "tarnetar-fair",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Tarnetar_Fair.jpg/1280px-Tarnetar_Fair.jpg",
      name: "Tarnetar Fair",
      type: "Folk Fair",
      region: "Surendranagar",
      description:
        "Traditional fair known for folk dance, music, costumes, community gatherings and rural culture."
    },
    {
      id: "bhavnath-fair",
      name: "Bhavnath Fair",
      type: "Religious Fair",
      region: "Junagadh",
      description:
        "Major pilgrimage gathering associated with the Bhavnath Mahadev tradition and Girnar."
    },
    {
      id: "dang-darbar",
      name: "Dang Darbar",
      type: "Tribal Cultural Festival",
      region: "Dang",
      description:
        "Major gathering highlighting tribal traditions, dance, music, crafts and community identity."
    },
    {
      id: "chitra-vichitra",
      name: "Chitra-Vichitra Fair",
      type: "Tribal Fair",
      region: "Sabarkantha",
      description:
        "Traditional Adivasi gathering associated with rituals, music and community exchange."
    },
    {
      id: "kavant-fair",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Kavant_Fair.jpg/1280px-Kavant_Fair.jpg",
      name: "Kavant Fair",
      type: "Tribal Festival",
      region: "Chhota Udepur",
      description:
        "Colourful tribal celebration featuring dance, music, costume and community traditions."
    },
    {
      id: "ambaji-bhadarvi-punam",
      name: "Ambaji Bhadarvi Poonam",
      type: "Pilgrimage Festival",
      region: "Banaskantha",
      description:
        "Major pilgrimage gathering associated with Ambaji temple."
    },
    {
      id: "shamlaji-mela",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Shamlaji_Temple.jpg/1280px-Shamlaji_Temple.jpg",
      name: "Shamlaji Mela",
      type: "Religious Fair",
      region: "Sabarkantha",
      description:
        "Large annual pilgrimage fair associated with the Shamlaji temple tradition."
    },
    {
      id: "vautha-fair",
      name: "Vautha Fair",
      type: "Rural Fair",
      region: "Ahmedabad district",
      description:
        "Traditional fair linked with pilgrimage, livestock, trade and rural cultural life."
    },
    {
      id: "janmashtami-dwarka",
      name: "Janmashtami at Dwarka",
      type: "Religious Festival",
      region: "Dwarka",
      description:
        "Major Krishna celebration centred on the sacred city of Dwarka."
    },
    {
      id: "ad-alaj-water-festival",
      name: "Adalaj Water Heritage Festival",
      type: "Cultural Event",
      region: "Adalaj",
      description:
        "Cultural programming highlighting Gujarat's historic stepwell and water heritage."
    }
  ],

  traditions: [
    {
      id: "garba",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Garba.jpg/1280px-Garba.jpg",
      name: "Garba",
      category: "Folk Dance",
      description:
        "Circular community dance traditionally performed during Navratri around a symbolic lamp or sacred centre."
    },
    {
      id: "dandiya-raas",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Dandiya_Raas.jpg/1280px-Dandiya_Raas.jpg",
      name: "Dandiya Raas",
      category: "Folk Dance",
      description:
        "Rhythmic partner and group dance using decorated sticks, especially popular during Navratri."
    },
    {
      id: "bhavai-gujarat",
      name: "Bhavai",
      category: "Folk Theatre",
      description:
        "Traditional Gujarati theatre combining music, satire, storytelling and stylised performance."
    },
    {
      id: "tippani",
      name: "Tippani",
      category: "Folk Dance",
      description:
        "Percussive group dance tradition originally connected with labour and community activity."
    },
    {
      id: "hudo",
      name: "Hudo",
      category: "Folk Dance",
      description:
        "Energetic folk dance tradition associated particularly with rural Gujarat."
    },
    {
      id: "padhar-dance",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Padhar_dance.jpg/1280px-Padhar_dance.jpg",
      name: "Padhar Dance",
      category: "Community Dance",
      description:
        "Folk dance tradition associated with the Padhar community and lake-region cultural life."
    },
    {
      id: "dangi-dance",
      name: "Dangi Dance",
      category: "Tribal Dance",
      description:
        "Traditional dance of Dang's tribal communities accompanied by local instruments and songs."
    },
    {
      id: "siddi-dhamal",
      name: "Siddi Dhamal",
      category: "Community Performance",
      description:
        "Distinctive Afro-Gujarati performance tradition of the Siddi community."
    },
    {
      id: "rasada",
      name: "Rasada",
      category: "Folk Dance",
      description:
        "Regional group dance tradition connected with social and festive gatherings."
    },
    {
      id: "rahado",
      name: "Rahado",
      category: "Folk Dance",
      description:
        "Regional folk performance tradition found within Gujarat's diverse community culture."
    }
  ],

  music: [
    {
      id: "garba-songs",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Garba.jpg/1280px-Garba.jpg",
      name: "Garba Songs",
      category: "Folk Music",
      description:
        "Devotional and celebratory songs forming the musical foundation of Navratri Garba."
    },
    {
      id: "ras-music",
      name: "Raas Music",
      category: "Folk Music",
      description:
        "Rhythmic musical tradition accompanying Dandiya Raas and related festive performances."
    },
    {
      id: "bhajan-gujarat",
      name: "Gujarati Bhajan",
      category: "Devotional",
      description:
        "Devotional singing tradition connected with saints, temples and community gatherings."
    },
    {
      id: "dayro",
      name: "Dayro",
      category: "Folk Music / Storytelling",
      description:
        "Popular Gujarati musical storytelling gathering combining songs, poetry, humour and narrative."
    },
    {
      id: "charani-gadhavi",
      name: "Charani and Gadhavi Singing",
      category: "Oral Tradition",
      description:
        "Narrative and heroic singing traditions preserving legends, praise poetry and oral memory."
    },
    {
      id: "lagna-geet",
      name: "Gujarati Lagna Geet",
      category: "Ceremonial Music",
      description:
        "Traditional wedding songs performed by families and community singers."
    },
    {
      id: "gujarati-ghazal",
      name: "Gujarati Ghazal",
      category: "Literary Music",
      description:
        "Gujarati adaptation and development of the ghazal form within modern literary culture."
    }
  ],

  instruments: [
    {
      id: "dhol-gujarat",
      name: "Dhol",
      category: "Percussion",
      description:
        "Large double-headed drum central to Garba, Dandiya and community celebrations."
    },
    {
      id: "dholak-gujarat",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Dholak.jpg/1280px-Dholak.jpg",
      name: "Dholak",
      category: "Percussion",
      description:
        "Hand drum widely used in Gujarati folk and ceremonial music."
    },
    {
      id: "jodia-pava",
      name: "Jodia Pava",
      category: "Wind",
      description:
        "Pair of traditional flutes associated with Kutch folk music."
    },
    {
      id: "morchang-gujarat",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Morchang.jpg/1280px-Morchang.jpg",
      name: "Morchang",
      category: "Jew's Harp",
      description:
        "Small mouth instrument used in folk music of western India."
    },
    {
      id: "manjira",
      name: "Manjira",
      category: "Percussion",
      description:
        "Small metal cymbals widely used in devotional and folk music."
    }
  ],

  arts: [
    {
      id: "pithora-painting",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Pithora.jpg/1280px-Pithora.jpg",
      name: "Pithora Painting",
      category: "Ritual Painting",
      description:
        "Ritual wall painting tradition associated especially with Rathwa and related communities."
    },
    {
      id: "mata-ni-pachedi",
      name: "Mata-ni-Pachedi",
      category: "Textile Painting",
      description:
        "Narrative textile painting tradition depicting goddess imagery and sacred stories."
    },
    {
      id: "rogan",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Rogan_painting.jpg/1280px-Rogan_painting.jpg",
      name: "Rogan Art",
      category: "Textile Art",
      description:
        "Highly specialised textile painting technique using castor-oil-based coloured paste."
    },
    {
      id: "ajrakh-art",
      name: "Ajrakh Printing",
      category: "Textile Art",
      description:
        "Complex resist and block-printing tradition strongly associated with Kutch."
    },
    {
      id: "kutch-embroidery",
      name: "Kutch Embroidery",
      category: "Textile Art",
      description:
        "Diverse embroidery traditions using mirrors, geometric motifs, applique and vibrant threadwork."
    }
  ],

  crafts: [
    {
      id: "patola",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Patola.jpg/1280px-Patola.jpg",
      name: "Patola",
      category: "Textile Craft",
      description:
        "Highly intricate double-ikat weaving tradition associated with Patan."
    },
    {
      id: "bandhani-gujarat",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Bandhani.jpg/1280px-Bandhani.jpg",
      name: "Bandhani",
      category: "Tie-Dye Craft",
      description:
        "Traditional resist-dyeing technique creating detailed dotted patterns in textiles."
    },
    {
      id: "ajrakh",
      name: "Ajrakh",
      category: "Block Printing",
      description:
        "Traditional resist and block-printing craft associated particularly with Kutch."
    },
    {
      id: "kutch-embroidery-craft",
      name: "Kutch Embroidery",
      category: "Embroidery",
      description:
        "Family of community-specific embroidery styles developed across Kutch."
    },
    {
      id: "copper-bells",
      name: "Kutch Copper Bells",
      category: "Metal Craft",
      description:
        "Traditional hand-forged bells known for distinctive sounds produced through artisanal tuning."
    },
    {
      id: "sankheda-furniture",
      name: "Sankheda Furniture",
      category: "Wood Craft",
      description:
        "Lacquered and painted turned-wood furniture tradition from Sankheda."
    },
    {
      id: "mud-work-kutch",
      name: "Kutch Mud and Lippan Work",
      category: "Decorative Craft",
      description:
        "Decorative mud-relief tradition using geometric and mirror-work patterns on walls."
    },
    {
      id: "leather-craft-kutch",
      name: "Kutch Leather Craft",
      category: "Leather Craft",
      description:
        "Traditional leatherworking associated with bags, footwear, saddlery and decorative objects."
    },
    {
      id: "beadwork-gujarat",
      name: "Gujarati Beadwork",
      category: "Decorative Craft",
      description:
        "Colourful bead craft used in household decoration, jewellery and festive objects."
    },
    {
      id: "silver-jewellery-gujarat",
      name: "Traditional Silver Jewellery",
      category: "Jewellery Craft",
      description:
        "Rich regional jewellery traditions used by rural and tribal communities."
    },
    {
      id: "gujarat-pottery",
      name: "Traditional Pottery",
      category: "Ceramic Craft",
      description:
        "Regional pottery practices producing household, decorative and ritual objects."
    }
  ],

  textiles: [
    {
      id: "patan-patola",
      name: "Patan Patola",
      category: "Double Ikat",
      description:
        "Prestigious silk double-ikat weaving tradition requiring highly precise resist-dyed warp and weft."
    },
    {
      id: "bandhani-textile",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Bandhani.jpg/1280px-Bandhani.jpg",
      name: "Bandhani",
      category: "Tie-Dye",
      description:
        "Traditional textile technique based on tightly tied resist points followed by dyeing."
    },
    {
      id: "ajrakh-textile",
      name: "Ajrakh",
      category: "Block Printed Textile",
      description:
        "Layered natural-dye block-printing tradition associated with Kutch."
    },
    {
      id: "kutch-embroidery-textile",
      name: "Kutch Embroidered Textiles",
      category: "Embroidery",
      description:
        "Diverse embroidered garments, bags and decorative textiles maintained by several communities."
    },
    {
      id: "soof-embroidery",
      name: "Soof Embroidery",
      category: "Embroidery",
      description:
        "Fine counted-thread embroidery tradition known for geometric precision."
    },
    {
      id: "rabari-embroidery",
      name: "Rabari Embroidery",
      category: "Embroidery",
      description:
        "Distinctive community embroidery using mirrors, bold forms and decorative stitching."
    }
  ],

  cuisine: [
    {
      id: "dhokla",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Dhokla.jpg/1280px-Dhokla.jpg",
      name: "Dhokla",
      type: "Snack",
      description:
        "Steamed fermented preparation made from grain and pulse batters."
    },
    {
      id: "khaman",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Khaman.jpg/1280px-Khaman.jpg",
      name: "Khaman",
      type: "Snack",
      description:
        "Soft steamed savoury snack made primarily from gram flour."
    },
    {
      id: "khandvi",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Khandvi.jpg/1280px-Khandvi.jpg",
      name: "Khandvi",
      type: "Snack",
      description:
        "Delicate rolled preparation made from gram flour and yogurt."
    },
    {
      id: "handvo",
      name: "Handvo",
      type: "Savoury Cake",
      description:
        "Fermented savoury cake prepared with rice, lentils and vegetables."
    },
    {
      id: "fafda-jalebi",
      name: "Fafda-Jalebi",
      type: "Festive Snack",
      description:
        "Popular combination of crisp gram-flour strips and syrupy jalebi."
    },
    {
      id: "thepla",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Thepla.jpg/1280px-Thepla.jpg",
      name: "Thepla",
      type: "Flatbread",
      description:
        "Spiced flatbread commonly made with wheat and fenugreek leaves."
    },
    {
      id: "khakhra",
      name: "Khakhra",
      type: "Flatbread",
      description:
        "Thin crisp hand-roasted wheat flatbread popular across Gujarat."
    },
    {
      id: "patra",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Patra.jpg/1280px-Patra.jpg",
      name: "Patra",
      type: "Snack",
      description:
        "Colocasia-leaf rolls prepared with spiced gram-flour paste and steaming."
    },
    {
      id: "khichu",
      name: "Khichu",
      type: "Traditional Snack",
      description:
        "Soft steamed rice-flour preparation seasoned with spices and oil."
    },
    {
      id: "dabeli",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Dabeli.jpg/1280px-Dabeli.jpg",
      name: "Dabeli",
      type: "Street Food",
      description:
        "Spiced potato filling served in a bun with chutneys, peanuts and regional toppings."
    },
    {
      id: "undhiyu",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Undhiyu.jpg/1280px-Undhiyu.jpg",
      name: "Undhiyu",
      type: "Vegetable Dish",
      description:
        "Mixed seasonal vegetable preparation strongly associated with Gujarati festive cuisine."
    },
    {
      id: "dal-dhokli",
      name: "Dal Dhokli",
      type: "Main Dish",
      description:
        "Wheat dumplings cooked in spiced Gujarati dal."
    },
    {
      id: "gujarati-kadhi",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Gujarati_Kadhi.jpg/1280px-Gujarati_Kadhi.jpg",
      name: "Gujarati Kadhi",
      type: "Main Dish",
      description:
        "Light yogurt-based curry with a characteristic sweet-savoury flavour profile."
    },
    {
      id: "bajra-rotlo",
      name: "Bajra Rotlo",
      type: "Staple",
      description:
        "Millet flatbread commonly served in rural and pastoral regions."
    },
    {
      id: "shrikhand-gujarat",
      name: "Gujarati Shrikhand",
      type: "Sweet",
      description:
        "Sweetened strained yogurt dessert flavoured with cardamom and saffron."
    }
  ],

  communities: [
    {
      id: "bhil-gujarat",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Bhil_tribe.jpg/1280px-Bhil_tribe.jpg",
      name: "Bhil",
      region: "Eastern Gujarat",
      description:
        "Large Adivasi community with distinctive oral traditions, music, dance and ecological knowledge."
    },
    {
      id: "rathwa",
      name: "Rathwa",
      region: "Chhota Udepur",
      description:
        "Community strongly associated with Pithora ritual paintings and distinctive cultural practices."
    },
    {
      id: "rabari-gujarat",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Rabari.jpg/1280px-Rabari.jpg",
      name: "Rabari",
      region: "Kutch and Saurashtra",
      description:
        "Pastoral community known for embroidery, textiles, livestock traditions and oral culture."
    },
    {
      id: "ahir-gujarat",
      name: "Ahir",
      region: "Kutch and Saurashtra",
      description:
        "Community known for embroidery, pastoral traditions, music and regional food culture."
    },
    {
      id: "meghwal",
      name: "Meghwal",
      region: "Kutch",
      description:
        "Community with rich textile, embroidery, leather and craft traditions."
    },
    {
      id: "jat-kutch",
      name: "Jat Communities of Kutch",
      region: "Kutch",
      description:
        "Diverse pastoral communities associated with embroidery, textile and livestock traditions."
    },
    {
      id: "mutwa",
      name: "Mutwa",
      region: "Kutch",
      description:
        "Community known for exceptionally fine embroidery traditions."
    },
    {
      id: "siddi",
      name: "Siddi",
      region: "Gujarat",
      description:
        "Community with distinctive musical and dance heritage including the Siddi Dhamal tradition."
    },
    {
      id: "koli-gujarat",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Koli_people.jpg/1280px-Koli_people.jpg",
      name: "Koli",
      region: "Central and coastal Gujarat",
      description:
        "Large community with diverse occupational, ritual and folk traditions."
    },
    {
      id: "charan",
      name: "Charan",
      region: "Gujarat and western India",
      description:
        "Community historically associated with oral poetry, bardic traditions and literary memory."
    },
    {
      id: "gadhavi",
      name: "Gadhavi",
      region: "Saurashtra and Kutch",
      description:
        "Community associated with folk singing, storytelling and Charani-Gadhavi oral traditions."
    }
  ],

  culturalPlaces: [
    {
      id: "ahmedabad",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Jama_Masjid%2C_Ahmedabad.jpg/1280px-Jama_Masjid%2C_Ahmedabad.jpg",
      name: "Ahmedabad",
      type: "Heritage City",
      description:
        "Historic urban centre known for pol architecture, mosques, markets, crafts and mercantile culture."
    },
    {
      id: "patan",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Rani_ki_vav_02.jpg/1280px-Rani_ki_vav_02.jpg",
      name: "Patan",
      type: "Heritage & Textile City",
      description:
        "Historic Solanki centre associated with Rani-ki-Vav and Patola weaving."
    },
    {
      id: "kutch",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Rann_of_Kutch.jpg/1280px-Rann_of_Kutch.jpg",
      name: "Kutch",
      type: "Cultural Region",
      description:
        "Vast cultural landscape known for crafts, textiles, communities, desert ecology and maritime history."
    },
    {
      id: "bhuj",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Prag_Mahal.jpg/1280px-Prag_Mahal.jpg",
      name: "Bhuj",
      type: "Cultural Centre",
      description:
        "Important centre for Kutch crafts, museums, embroidery and regional heritage."
    },
    {
      id: "vadodara",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Lakshmi_Vilas_Palace%2C_Vadodara.jpg/1280px-Lakshmi_Vilas_Palace%2C_Vadodara.jpg",
      name: "Vadodara",
      type: "Cultural City",
      description:
        "Major centre of royal heritage, museums, visual arts, education and cultural institutions."
    },
    {
      id: "vadnagar",
      name: "Vadnagar",
      type: "Historic Town",
      description:
        "Ancient settlement with archaeological, religious and cultural significance."
    },
    {
      id: "modhera",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Surya_mandhir.jpg/1280px-Surya_mandhir.jpg",
      name: "Modhera",
      type: "Heritage Site",
      description:
        "Historic temple landscape associated with Solanki architecture and the Sun Temple."
    },
    {
      id: "junagadh",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Mahabat_Maqbara.jpg/1280px-Mahabat_Maqbara.jpg",
      name: "Junagadh",
      type: "Heritage City",
      description:
        "Historic city associated with forts, Ashokan inscriptions, pilgrimage landscapes and multiple dynasties."
    },
    {
      id: "dwarka",
      name: "Dwarka",
      type: "Pilgrimage City",
      description:
        "Major Krishna pilgrimage centre and one of Gujarat's most important sacred landscapes."
    },
    {
      id: "somnath",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Somnath_Temple.jpg/1280px-Somnath_Temple.jpg",
      name: "Somnath",
      type: "Pilgrimage Centre",
      description:
        "Historic coastal pilgrimage centre associated with the Somnath temple."
    },
    {
      id: "palitana",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Palitana_temples.jpg/1280px-Palitana_temples.jpg",
      name: "Palitana",
      type: "Jain Pilgrimage Centre",
      description:
        "Sacred hill landscape containing one of India's most important Jain temple complexes."
    },
    {
      id: "chhota-udepur",
      name: "Chhota Udepur",
      type: "Tribal Cultural Region",
      description:
        "Important centre of Rathwa culture, Pithora art and tribal heritage."
    },
    {
      id: "dang",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Saputara.jpg/1280px-Saputara.jpg",
      name: "Dang",
      type: "Tribal Cultural Region",
      description:
        "Forest landscape with rich Adivasi traditions, festivals, music and ecological knowledge."
    }
  ],

  institutions: [
    {
      id: "sabarmati-ashram",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Sabarmati_Ashram.jpg/1280px-Sabarmati_Ashram.jpg",
      name: "Sabarmati Ashram",
      city: "Ahmedabad",
      type: "Historic Institution",
      description:
        "Major site associated with Mahatma Gandhi, the freedom movement and Satyagraha."
    },
    {
      id: "calico-museum",
      name: "Calico Museum of Textiles",
      city: "Ahmedabad",
      type: "Textile Museum",
      description:
        "Important museum documenting India's textile traditions and craftsmanship."
    },
    {
      id: "kutch-museum",
      name: "Kutch Museum",
      city: "Bhuj",
      type: "Museum",
      description:
        "Historic museum preserving the material culture, crafts and communities of Kutch."
    },
    {
      id: "ll-dc-kutch",
      name: "Living and Learning Design Centre",
      city: "Ajrakhpur, Kutch",
      type: "Craft Institution",
      description:
        "Major centre supporting documentation, education and preservation of Kutch's traditional crafts."
    },
    {
      id: "kala-raksha",
      name: "Kala Raksha Trust",
      city: "Kutch",
      type: "Craft Institution",
      description:
        "Organisation focused on preserving and strengthening traditional textile and craft knowledge."
    },
    {
      id: "patan-patola-museum",
      name: "Patan Patola Heritage Museum",
      city: "Patan",
      type: "Textile Museum",
      description:
        "Cultural space documenting the highly specialised Patola double-ikat tradition."
    },
    {
      id: "gujarat-tribal-museum",
      name: "Gujarat Tribal Research and Training Society",
      city: "Gujarat",
      type: "Cultural Institution",
      description:
        "Institutional framework supporting research and documentation related to tribal communities and heritage."
    },
    {
      id: "gujarat-vidyapith",
      name: "Gujarat Vidyapith",
      city: "Ahmedabad",
      type: "Educational Institution",
      description:
        "Institution founded by Mahatma Gandhi with major historical connections to Indian education and the freedom movement."
    }
  ],

  languages: [
    "Gujarati",
    "Kutchi",
    "Bhili",
    "Dangi",
    "Gamit",
    "Rathwi",
    "Sindhi",
    "Hindi"
  ],

  literature: [
    {
      id: "narsinh-mehta",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Narsinh_Mehta.jpg/1280px-Narsinh_Mehta.jpg",
      name: "Narsinh Mehta",
      description:
        "Famous medieval Gujarati Bhakti poet associated with devotional songs and the Vaishnava tradition."
    },
    {
      id: "akha-bhagat",
      name: "Akha Bhagat",
      description:
        "Major Gujarati poet and philosopher known for concise devotional and philosophical compositions."
    },
    {
      id: "dalpatram",
      name: "Dalpatram",
      description:
        "Important 19th-century Gujarati poet associated with the development of modern Gujarati literature."
    },
    {
      id: "govardhanram-tripathi",
      name: "Govardhanram Tripathi",
      description:
        "Major Gujarati novelist and literary figure associated with modern Gujarati prose."
    },
    {
      id: "jhaverchand-meghani",
      name: "Jhaverchand Meghani",
      description:
        "Writer and folklorist celebrated for collecting and preserving Gujarati folk literature and songs."
    },
    {
      id: "mahatma-gandhi-literary-heritage",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Gandhi_1944.jpg/1280px-Gandhi_1944.jpg",
      name: "Gandhian Literary Heritage",
      description:
        "Gujarati writings of Mahatma Gandhi form an important part of modern Indian political and ethical literature."
    }
  ],

  knowledgeHeritage: [
    {
      id: "dholavira-water-engineering",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/DHOLAVIRA_SITE_%2824%29.jpg/1280px-DHOLAVIRA_SITE_%2824%29.jpg",
      name: "Dholavira Water Engineering",
      description:
        "Advanced Harappan systems of reservoirs, channels and water storage adapted to an arid environment."
    },
    {
      id: "stepwell-engineering-gujarat",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Rani_ki_vav_02.jpg/1280px-Rani_ki_vav_02.jpg",
      name: "Stepwell Engineering",
      description:
        "Sophisticated architectural and hydraulic knowledge developed to store and access groundwater."
    },
    {
      id: "patola-weaving-knowledge",
      name: "Patola Double-Ikat Knowledge",
      description:
        "Highly precise intergenerational knowledge of resist dyeing, alignment and weaving of warp and weft."
    },
    {
      id: "ajrakh-dyeing",
      name: "Ajrakh Natural-Dye Knowledge",
      description:
        "Complex process involving mordants, resist techniques, repeated dyeing and block printing."
    },
    {
      id: "rogan-technique",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Rogan_painting.jpg/1280px-Rogan_painting.jpg",
      name: "Rogan Painting Technique",
      description:
        "Specialised knowledge of preparing coloured castor-oil paste and creating textile designs."
    },
    {
      id: "pol-architecture",
      name: "Pol Architecture",
      description:
        "Traditional urban housing knowledge balancing climate, privacy, social organisation and community life."
    },
    {
      id: "maritime-trade-knowledge",
      name: "Gujarati Maritime Knowledge",
      description:
        "Historic knowledge of shipbuilding, navigation, coastal trade and commercial networks connecting Gujarat with wider regions."
    }
  ],

  sources: [
    {
      title: "UNESCO – Dholavira: A Harappan City",
      url: "https://whc.unesco.org/en/list/1648"
    },
    {
      title: "UNESCO – Rani-ki-Vav",
      url: "https://whc.unesco.org/en/list/922"
    },
    {
      title: "UNESCO – Historic City of Ahmadabad",
      url: "https://whc.unesco.org/en/list/1551"
    },
    {
      title: "UNESCO – Champaner-Pavagadh Archaeological Park",
      url: "https://whc.unesco.org/en/list/1101"
    },
    {
      title: "UNESCO – India Tentative List",
      url: "https://whc.unesco.org/en/tentativelists/state=in"
    },
    {
      title: "Gujarat Tourism – Government of Gujarat",
      url: "https://www.gujarattourism.com/"
    },
    {
      title: "Gujarat Tourism – Kutch",
      url: "https://www.gujarattourism.com/kutch-zone.html"
    },
    {
      title: "Living and Learning Design Centre",
      url: "https://www.llndc.org/"
    }
  ]
};

export default gujarat;
