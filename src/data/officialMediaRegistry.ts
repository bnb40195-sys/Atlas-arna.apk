export interface OfficialMediaEntry {
  imageUrl: string;
  wikiTitle: string;
  sourceUrl: string;
}

export const OFFICIAL_MEDIA_REGISTRY: Record<string, OfficialMediaEntry> = {
  "site-aqsa": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Jerusalem-2013-Temple_Mount-Al-Aqsa_Mosque_%28NE_exposure%29.jpg/960px-Jerusalem-2013-Temple_Mount-Al-Aqsa_Mosque_%28NE_exposure%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Al-Aqsa Mosque",
    "sourceUrl": "https://en.wikipedia.org/wiki/Al-Aqsa_Mosque"
  },
  "site-jericho": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Tell_es-sultan.jpg/960px-Tell_es-sultan.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Tell es-Sultan",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tell_es-Sultan"
  },
  "site-giza": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Pyramids_of_the_Giza_Necropolis.jpg/960px-Pyramids_of_the_Giza_Necropolis.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Giza pyramid complex",
    "sourceUrl": "https://en.wikipedia.org/wiki/Giza_pyramid_complex"
  },
  "site-karnak": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Temple_de_Louxor_68.jpg/960px-Temple_de_Louxor_68.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Karnak",
    "sourceUrl": "https://en.wikipedia.org/wiki/Karnak"
  },
  "site-petra": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Al_Deir_Petra.JPG/960px-Al_Deir_Petra.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Petra",
    "sourceUrl": "https://en.wikipedia.org/wiki/Petra"
  },
  "site-jerash": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Oval_Plaza_%28Forum_Romanum%2C_Gerasa_-_Jerash%2C_Jordan%29_-_%D8%B3%D8%A7%D8%AD%D8%A9_%D8%A7%D9%84%D9%86%D8%AF%D9%88%D8%A9%2C_%D8%AC%D8%B1%D8%B4.jpg/960px-Oval_Plaza_%28Forum_Romanum%2C_Gerasa_-_Jerash%2C_Jordan%29_-_%D8%B3%D8%A7%D8%AD%D8%A9_%D8%A7%D9%84%D9%86%D8%AF%D9%88%D8%A9%2C_%D8%AC%D8%B1%D8%B4.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Jerash",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jerash"
  },
  "site-babylon": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Ishtar_Gate.jpg/960px-Ishtar_Gate.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Babylon",
    "sourceUrl": "https://en.wikipedia.org/wiki/Babylon"
  },
  "site-ur": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Ziggarat_of_Ur_001.jpg/960px-Ziggarat_of_Ur_001.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Ziggurat of Ur",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ziggurat_of_Ur"
  },
  "site-palmyra": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Palmyra_03.jpg/960px-Palmyra_03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Palmyra",
    "sourceUrl": "https://en.wikipedia.org/wiki/Palmyra"
  },
  "site-aleppo": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Citadel_of_Aleppo.jpg/960px-Citadel_of_Aleppo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Citadel of Aleppo",
    "sourceUrl": "https://en.wikipedia.org/wiki/Citadel_of_Aleppo"
  },
  "site-baalbek": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Temple_of_Bacchus%2C_Baalbek%2C_Lebanon_%2849890013476%29.jpg/960px-Temple_of_Bacchus%2C_Baalbek%2C_Lebanon_%2849890013476%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Baalbek",
    "sourceUrl": "https://en.wikipedia.org/wiki/Baalbek"
  },
  "site-marib": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Jemen1988-022_hg.jpg/960px-Jemen1988-022_hg.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Marib Dam",
    "sourceUrl": "https://en.wikipedia.org/wiki/Marib_Dam"
  },
  "site-bahla": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Bahla_Fort.jpg/960px-Bahla_Fort.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Bahla Fort",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bahla_Fort"
  },
  "site-dilmun": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Bahrain_Fort_March_2015.JPG/960px-Bahrain_Fort_March_2015.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Qal'at al-Bahrain",
    "sourceUrl": "https://en.wikipedia.org/wiki/Qal%27at_al-Bahrain"
  },
  "site-failaka": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Beach_at_Failaka_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Failaka Island",
    "sourceUrl": "https://en.wikipedia.org/wiki/Failaka_Island"
  },
  "site-zubara": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Zubara_Fort.jpg/960px-Zubara_Fort.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Zubarah",
    "sourceUrl": "https://en.wikipedia.org/wiki/Zubarah"
  },
  "site-leptis": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Leptis_Magna_%2829%29_%288288918733%29.jpg/960px-Leptis_Magna_%2829%29_%288288918733%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Leptis Magna",
    "sourceUrl": "https://en.wikipedia.org/wiki/Leptis_Magna"
  },
  "site-timgad": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Timgad_%2815685889550%29.jpg/960px-Timgad_%2815685889550%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Timgad",
    "sourceUrl": "https://en.wikipedia.org/wiki/Timgad"
  },
  "site-volubilis": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Volubilis_Longshot_II.jpg/960px-Volubilis_Longshot_II.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Volubilis",
    "sourceUrl": "https://en.wikipedia.org/wiki/Volubilis"
  },
  "site-meroe": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e6/NubianMeroePyramids30sep2005%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Meroë",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mero%C3%AB"
  },
  "site-chinguetti": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Chinguetti-Vue_Goblale_Vieille_ville.jpg/960px-Chinguetti-Vue_Goblale_Vieille_ville.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Chinguetti",
    "sourceUrl": "https://en.wikipedia.org/wiki/Chinguetti"
  },
  "site-laas-geel": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Laas_Geel.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Laas Geel",
    "sourceUrl": "https://en.wikipedia.org/wiki/Laas_Geel"
  },
  "site-sluguilla-lawash": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Smara%2CrooftopE.jpg/960px-Smara%2CrooftopE.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Smara",
    "sourceUrl": "https://en.wikipedia.org/wiki/Smara"
  },
  "site-gobekli": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/G%C3%B6bekli_Tepe%2C_Urfa.jpg/960px-G%C3%B6bekli_Tepe%2C_Urfa.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Göbekli Tepe",
    "sourceUrl": "https://en.wikipedia.org/wiki/G%C3%B6bekli_Tepe"
  },
  "site-hagia-sophia": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hagia_Sophia_%28228968325%29.jpeg/960px-Hagia_Sophia_%28228968325%29.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Hagia Sophia",
    "sourceUrl": "https://en.wikipedia.org/wiki/Hagia_Sophia"
  },
  "site-persepolis": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/2018-09-21_Iran%2C_Persepolis%2C_Tachara_%28from_the_southeast%29.jpg/960px-2018-09-21_Iran%2C_Persepolis%2C_Tachara_%28from_the_southeast%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Persepolis",
    "sourceUrl": "https://en.wikipedia.org/wiki/Persepolis"
  },
  "site-taj-mahal": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/960px-Taj_Mahal_%28Edited%29.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Taj Mahal",
    "sourceUrl": "https://en.wikipedia.org/wiki/Taj_Mahal"
  },
  "site-mohenjo-daro": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Mohenjodaro_-_view_of_the_stupa_mound.JPG/960px-Mohenjodaro_-_view_of_the_stupa_mound.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mohenjo-daro",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mohenjo-daro"
  },
  "site-great-wall": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/The_Great_Wall_of_China_at_Jinshanling-edit.jpg/960px-The_Great_Wall_of_China_at_Jinshanling-edit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Great Wall of China",
    "sourceUrl": "https://en.wikipedia.org/wiki/Great_Wall_of_China"
  },
  "site-angkor": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Angkor_Wat.jpg/960px-Angkor_Wat.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Angkor Wat",
    "sourceUrl": "https://en.wikipedia.org/wiki/Angkor_Wat"
  },
  "site-borobudur": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Pradaksina.jpg/960px-Pradaksina.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Borobudur",
    "sourceUrl": "https://en.wikipedia.org/wiki/Borobudur"
  },
  "site-samarkand": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/RegistanSquare_Samarkand.jpg/960px-RegistanSquare_Samarkand.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Registan",
    "sourceUrl": "https://en.wikipedia.org/wiki/Registan"
  },
  "site-kyoto": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Kiyomizu.jpg/960px-Kiyomizu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kiyomizu-dera",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kiyomizu-dera"
  },
  "site-gyeongju": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Lotus_Flower_Bridge_and_Seven_Treasure_Bridge_at_Bulguksa_in_Gyeongju%2C_Korea.jpg/960px-Lotus_Flower_Bridge_and_Seven_Treasure_Bridge_at_Bulguksa_in_Gyeongju%2C_Korea.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Bulguksa",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bulguksa"
  },
  "site-ulpiana": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Prizren_Fortress_%282021%29.jpg/960px-Prizren_Fortress_%282021%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Prizren Fortress",
    "sourceUrl": "https://en.wikipedia.org/wiki/Prizren_Fortress"
  },
  "site-bamiyan": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/4/46/Buddha_of_Bamiyan.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Buddhas of Bamiyan",
    "sourceUrl": "https://en.wikipedia.org/wiki/Buddhas_of_Bamiyan"
  },
  "site-sigiriya": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/960px-Sigiriya_%28141688197%29.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Sigiriya",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sigiriya"
  },
  "site-bagan": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Bagan%2C_Burma.jpg/960px-Bagan%2C_Burma.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Bagan",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bagan"
  },
  "site-colosseum": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/960px-Colosseo_2020.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Colosseum",
    "sourceUrl": "https://en.wikipedia.org/wiki/Colosseum"
  },
  "site-pompeii": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Aerial_image_of_Pompeii_and_Mount_Vesuvius_%28view_from_the_southeast%29.jpg/960px-Aerial_image_of_Pompeii_and_Mount_Vesuvius_%28view_from_the_southeast%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Pompeii",
    "sourceUrl": "https://en.wikipedia.org/wiki/Pompeii"
  },
  "site-acropolis": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/1029_Acropolis_of_Athens_in_Greece_at_night_Photo_by_Giles_Laurent.jpg/960px-1029_Acropolis_of_Athens_in_Greece_at_night_Photo_by_Giles_Laurent.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Acropolis of Athens",
    "sourceUrl": "https://en.wikipedia.org/wiki/Acropolis_of_Athens"
  },
  "site-alhambra": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Granada_-_View_from_Mirador_de_San_Nicol%C3%A1s_-_02.jpg/960px-Granada_-_View_from_Mirador_de_San_Nicol%C3%A1s_-_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Alhambra",
    "sourceUrl": "https://en.wikipedia.org/wiki/Alhambra"
  },
  "site-cordoba": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Mezquita_de_C%C3%B3rdoba_desde_el_aire_%28C%C3%B3rdoba%2C_Espa%C3%B1a%29.jpg/960px-Mezquita_de_C%C3%B3rdoba_desde_el_aire_%28C%C3%B3rdoba%2C_Espa%C3%B1a%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mosque–Cathedral of Córdoba",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mosque%E2%80%93Cathedral_of_C%C3%B3rdoba"
  },
  "site-stonehenge": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Stonehenge2007_07_30.jpg/960px-Stonehenge2007_07_30.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Stonehenge",
    "sourceUrl": "https://en.wikipedia.org/wiki/Stonehenge"
  },
  "site-mont-saint-michel": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Pont_du_Gard_BLS.jpg/960px-Pont_du_Gard_BLS.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Pont du Gard",
    "sourceUrl": "https://en.wikipedia.org/wiki/Pont_du_Gard"
  },
  "site-trier": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Porta_Nigra_morgens_%28100MP%29.jpg/960px-Porta_Nigra_morgens_%28100MP%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Porta Nigra",
    "sourceUrl": "https://en.wikipedia.org/wiki/Porta_Nigra"
  },
  "site-kremlin": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Moscow_Kremlin_%288281675670%29.jpg/960px-Moscow_Kremlin_%288281675670%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kremlin",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kremlin"
  },
  "site-sophia-kyiv": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/80-391-0151_Kyiv_St.Sophia%27s_Cathedral_RB_18_2_%28cropped%29.jpg/960px-80-391-0151_Kyiv_St.Sophia%27s_Cathedral_RB_18_2_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Saint Sophia Cathedral, Kyiv",
    "sourceUrl": "https://en.wikipedia.org/wiki/Saint_Sophia_Cathedral,_Kyiv"
  },
  "site-axum": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Lalibela%2C_san_giorgio%2C_esterno_24.jpg/960px-Lalibela%2C_san_giorgio%2C_esterno_24.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Church of Saint George, Lalibela",
    "sourceUrl": "https://en.wikipedia.org/wiki/Church_of_Saint_George,_Lalibela"
  },
  "site-great-zimbabwe": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Conical_Tower_-_Great_Enclosure_III_%2833736918448%29.jpg/960px-Conical_Tower_-_Great_Enclosure_III_%2833736918448%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Great Zimbabwe",
    "sourceUrl": "https://en.wikipedia.org/wiki/Great_Zimbabwe"
  },
  "site-timbuktu": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Djenne_great_mud_mosque.jpg/960px-Djenne_great_mud_mosque.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Great Mosque of Djenné",
    "sourceUrl": "https://en.wikipedia.org/wiki/Great_Mosque_of_Djenn%C3%A9"
  },
  "site-kilwa": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Great_Mosque_Kilwa_Interior.jpg/960px-Great_Mosque_Kilwa_Interior.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kilwa Kisiwani",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kilwa_Kisiwani"
  },
  "site-machu-picchu": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Machu_Picchu%2C_2023_%28012%29.jpg/960px-Machu_Picchu%2C_2023_%28012%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Machu Picchu",
    "sourceUrl": "https://en.wikipedia.org/wiki/Machu_Picchu"
  },
  "site-caral": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Mayor_Pyramid_and_circular_enclosure._Caral%2C_Peru.jpg/960px-Mayor_Pyramid_and_circular_enclosure._Caral%2C_Peru.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Caral",
    "sourceUrl": "https://en.wikipedia.org/wiki/Caral"
  },
  "site-chichen-itza": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/960px-Chichen_Itza_3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Chichen Itza",
    "sourceUrl": "https://en.wikipedia.org/wiki/Chichen_Itza"
  },
  "site-tikal": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Tikal_3.jpg/960px-Tikal_3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Tikal",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tikal"
  },
  "site-tiwanaku": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/PUERTA_DEL_SOL_TIWANAKU.jpg/960px-PUERTA_DEL_SOL_TIWANAKU.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Tiwanaku",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tiwanaku"
  },
  "site-cahokia": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Monks_Mound_-_Summer_2024.jpg/960px-Monks_Mound_-_Summer_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Cahokia",
    "sourceUrl": "https://en.wikipedia.org/wiki/Cahokia"
  },
  "site-easter-island": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/5/50/AhuTongariki.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Moai",
    "sourceUrl": "https://en.wikipedia.org/wiki/Moai"
  },
  "site-nan-madol": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Nan_madol.jpg/960px-Nan_madol.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Nan Madol",
    "sourceUrl": "https://en.wikipedia.org/wiki/Nan_Madol"
  },
  "civ-ancient-egypt": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Ramsis%2C_Aswan_Governorate%2C_Egypt_-_panoramio.jpg/960px-Ramsis%2C_Aswan_Governorate%2C_Egypt_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Abu Simbel",
    "sourceUrl": "https://en.wikipedia.org/wiki/Abu_Simbel"
  },
  "civ-mesopotamia": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Berl%C3%ADn%2C_Museo_de_P%C3%A9rgamo_05.jpg/960px-Berl%C3%ADn%2C_Museo_de_P%C3%A9rgamo_05.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Ishtar Gate",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ishtar_Gate"
  },
  "civ-phoenicia": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Byblos_Libanon_2003.JPG/960px-Byblos_Libanon_2003.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Byblos",
    "sourceUrl": "https://en.wikipedia.org/wiki/Byblos"
  },
  "civ-saba-himyar": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Barran_Temple_%28cropped%29.jpg/960px-Barran_Temple_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Bar'an Temple",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bar%27an_Temple"
  },
  "civ-nabataea": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Al_khazneh.jpg/960px-Al_khazneh.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Al-Khazneh",
    "sourceUrl": "https://en.wikipedia.org/wiki/Al-Khazneh"
  },
  "civ-amazigh-numidia": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Mausol%C3%A9e_des_Rois_numides_dit_le_Medracen_-1.JPG/960px-Mausol%C3%A9e_des_Rois_numides_dit_le_Medracen_-1.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Medracen",
    "sourceUrl": "https://en.wikipedia.org/wiki/Medracen"
  },
  "civ-indus": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/View_of_Granary_and_Great_Hall_on_Mound_F_-_Archaeological_site_of_Harappa.jpg/960px-View_of_Granary_and_Great_Hall_on_Mound_F_-_Archaeological_site_of_Harappa.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Harappa",
    "sourceUrl": "https://en.wikipedia.org/wiki/Harappa"
  },
  "civ-greece": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/The_Parthenon_in_Athens.jpg/960px-The_Parthenon_in_Athens.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Parthenon",
    "sourceUrl": "https://en.wikipedia.org/wiki/Parthenon"
  },
  "civ-china-ancient": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/51714-Terracota-Army.jpg/960px-51714-Terracota-Army.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Terracotta Army",
    "sourceUrl": "https://en.wikipedia.org/wiki/Terracotta_Army"
  },
  "civ-maya-inca": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/ZA77_Teotihuac%C3%A1n_edo_de_mex_Herberto_de_la_rosa.jpg/960px-ZA77_Teotihuac%C3%A1n_edo_de_mex_Herberto_de_la_rosa.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Teotihuacan",
    "sourceUrl": "https://en.wikipedia.org/wiki/Teotihuacan"
  },
  "emp-roman": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Foro_Romano_Musei_Capitolini_Roma.jpg/960px-Foro_Romano_Musei_Capitolini_Roma.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Roman Forum",
    "sourceUrl": "https://en.wikipedia.org/wiki/Roman_Forum"
  },
  "emp-byzantine": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Theodosian_Walls_of_Constantinople.jpg/960px-Theodosian_Walls_of_Constantinople.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Walls of Constantinople",
    "sourceUrl": "https://en.wikipedia.org/wiki/Walls_of_Constantinople"
  },
  "emp-persian": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Naqsh-e_Rustam_necropolis_in_Iran.jpg/960px-Naqsh-e_Rustam_necropolis_in_Iran.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Naqsh-e Rostam",
    "sourceUrl": "https://en.wikipedia.org/wiki/Naqsh-e_Rostam"
  },
  "emp-almoravid-almohad": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Marokko0112_%28retouched%29.jpg/960px-Marokko0112_%28retouched%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kutubiyya Mosque",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kutubiyya_Mosque"
  },
  "emp-mongol": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/%C5%9Awi%C4%85tynia_Zachodnia_w_klasztorze_Erdene_Dzuu_01.jpg/960px-%C5%9Awi%C4%85tynia_Zachodnia_w_klasztorze_Erdene_Dzuu_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Erdene Zuu Monastery",
    "sourceUrl": "https://en.wikipedia.org/wiki/Erdene_Zuu_Monastery"
  },
  "emp-mali-songhai": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/2007_Sankore_Mosque_Timbuktu_02.jpg/960px-2007_Sankore_Mosque_Timbuktu_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Sankoré Madrasah",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sankor%C3%A9_Madrasah"
  },
  "emp-british": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Tower_of_London_from_the_Shard_%288515883950%29.jpg/960px-Tower_of_London_from_the_Shard_%288515883950%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Tower of London",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tower_of_London"
  },
  "cal-rashidun": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Masjid_Nabawi_The_Prophet%27s_Mosque%2C_Madina.jpg/960px-Masjid_Nabawi_The_Prophet%27s_Mosque%2C_Madina.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Prophet's Mosque",
    "sourceUrl": "https://en.wikipedia.org/wiki/Prophet%27s_Mosque"
  },
  "cal-umayyad": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Umayyad_Mosque%2C_Damascus.jpg/960px-Umayyad_Mosque%2C_Damascus.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Umayyad Mosque",
    "sourceUrl": "https://en.wikipedia.org/wiki/Umayyad_Mosque"
  },
  "cal-abbasid": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Samrraa_05.jpg/960px-Samrraa_05.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Great Mosque of Samarra",
    "sourceUrl": "https://en.wikipedia.org/wiki/Great_Mosque_of_Samarra"
  },
  "cal-andalus": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Salon_Rico_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Madinat al-Zahra",
    "sourceUrl": "https://en.wikipedia.org/wiki/Madinat_al-Zahra"
  },
  "cal-fatimid": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Mosqu%C3%A9e_Al-Azhar.jpg/960px-Mosqu%C3%A9e_Al-Azhar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Al-Azhar Mosque",
    "sourceUrl": "https://en.wikipedia.org/wiki/Al-Azhar_Mosque"
  },
  "cal-ayyubid-mamluk": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Flickr_-_HuTect_ShOts_-_Citadel_of_Salah_El.Din_and_Masjid_Muhammad_Ali_%D9%82%D9%84%D8%B9%D8%A9_%D8%B5%D9%84%D8%A7%D8%AD_%D8%A7%D9%84%D8%AF%D9%8A%D9%86_%D8%A7%D9%84%D8%A3%D9%8A%D9%88%D8%A8%D9%8A_%D9%88%D9%85%D8%B3%D8%AC%D8%AF_%D9%85%D8%AD%D9%85%D8%AF_%D8%B9%D9%84%D9%8A_-_Cairo_-_Egypt_-_17_04_2010_%284%29.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Cairo Citadel",
    "sourceUrl": "https://en.wikipedia.org/wiki/Cairo_Citadel"
  },
  "cal-saadian-alaouite": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Hassan_Tower%2C_Rabat%2C_Marocco_%28%D8%B5%D9%88%D9%85%D8%B9%D8%A9_%D8%AD%D8%B3%D8%A7%D9%86_%29.jpg/960px-Hassan_Tower%2C_Rabat%2C_Marocco_%28%D8%B5%D9%88%D9%85%D8%B9%D8%A9_%D8%AD%D8%B3%D8%A7%D9%86_%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Hassan Tower",
    "sourceUrl": "https://en.wikipedia.org/wiki/Hassan_Tower"
  },
  "cal-ottoman": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Topkap%C4%B1_-_01.jpg/960px-Topkap%C4%B1_-_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Topkapı Palace",
    "sourceUrl": "https://en.wikipedia.org/wiki/Topkap%C4%B1_Palace"
  },
  "tribe-quraysh": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/The_Ka%27ba%2C_Great_Mosque_of_Mecca%2C_Saudi_Arabia_%284%29.jpg/960px-The_Ka%27ba%2C_Great_Mosque_of_Mecca%2C_Saudi_Arabia_%284%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kaaba",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kaaba"
  },
  "tribe-ansar": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Masjid_Quba_Mosque.jpg/960px-Masjid_Quba_Mosque.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Quba Mosque",
    "sourceUrl": "https://en.wikipedia.org/wiki/Quba_Mosque"
  },
  "tribe-tayy": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Qishlah_2.jpg/960px-Qishlah_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Qishlah",
    "sourceUrl": "https://en.wikipedia.org/wiki/Qishlah"
  },
  "tribe-taghlib-bakr": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Diyarbakir_walls.JPG/960px-Diyarbakir_walls.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Fortifications of Diyarbakır",
    "sourceUrl": "https://en.wikipedia.org/wiki/Fortifications_of_Diyarbak%C4%B1r"
  },
  "tribe-qahtan-himyar": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/San%27a03_flickr.jpg/960px-San%27a03_flickr.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Old City of Sanaa",
    "sourceUrl": "https://en.wikipedia.org/wiki/Old_City_of_Sanaa"
  },
  "tribe-amazigh-confederations": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Ksar_A%C3%AFt_Benhaddou%2C_Marocco_%28%D8%A3%D9%8A%D8%AA_%D8%A8%D9%86_%D8%AD%D8%AF%D9%88%D8%8C_%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%2C_%E2%B4%B0%E2%B5%A2%E2%B5%9C_%E2%B5%83%E2%B4%B0%E2%B4%B7%E2%B4%B7%E2%B5%93%29.jpg/960px-Ksar_A%C3%AFt_Benhaddou%2C_Marocco_%28%D8%A3%D9%8A%D8%AA_%D8%A8%D9%86_%D8%AD%D8%AF%D9%88%D8%8C_%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%2C_%E2%B4%B0%E2%B5%A2%E2%B5%9C_%E2%B5%83%E2%B4%B0%E2%B4%B7%E2%B4%B7%E2%B5%93%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Aït Benhaddou",
    "sourceUrl": "https://en.wikipedia.org/wiki/A%C3%AFt_Benhaddou"
  },
  "tribe-seljuks-turkic": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Islam_Khodja_Madrasa_01.jpg/960px-Islam_Khodja_Madrasa_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Itchan Kala",
    "sourceUrl": "https://en.wikipedia.org/wiki/Itchan_Kala"
  },
  "site-alula": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Saleh_leads_she-camel_crop.jpg/960px-Saleh_leads_she-camel_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Salih",
    "sourceUrl": "https://en.wikipedia.org/wiki/Salih"
  },
  "site-mleiha": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/The_Mleiha_Archaeological_Centre%2C_built_around_a_4%2C500_year_old_Umm_Al_Nar_Tomb.jpg/960px-The_Mleiha_Archaeological_Centre%2C_built_around_a_4%2C500_year_old_Umm_Al_Nar_Tomb.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mleiha Archaeological Centre",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mleiha_Archaeological_Centre"
  },
  "site-benin": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Arte_yoruba%2C_nigeria%2C_testa_da_ife%2C_12-15mo_secolo.JPG/960px-Arte_yoruba%2C_nigeria%2C_testa_da_ife%2C_12-15mo_secolo.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Bronze Head from Ife",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bronze_Head_from_Ife"
  },
  "site-budj-bim": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Crater_of_Mount_Eccles_%28Victoria%29.jpg/960px-Crater_of_Mount_Eccles_%28Victoria%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Budj Bim heritage areas",
    "sourceUrl": "https://en.wikipedia.org/wiki/Budj_Bim_heritage_areas"
  },
  "history-jo": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Jerash._Entrance_to_cathedral_compound_LOC_matpc.04521.tif/lossy-page1-960px-Jerash._Entrance_to_cathedral_compound_LOC_matpc.04521.tif.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Jerash Cathedral",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jerash_Cathedral"
  },
  "history-om": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/World_Heritage_Grave_Al_Ayn_Oman.JPG/960px-World_Heritage_Grave_Al_Ayn_Oman.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Archaeological Sites of Bat, Al-Khutm and Al-Ayn",
    "sourceUrl": "https://en.wikipedia.org/wiki/Archaeological_Sites_of_Bat,_Al-Khutm_and_Al-Ayn"
  },
  "history-qa": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Jebel_Jassassiyeh_rock_carvings.jpg/960px-Jebel_Jassassiyeh_rock_carvings.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Jebel Jassassiyeh",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jebel_Jassassiyeh"
  },
  "history-kw": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Kuwait_ESA21888966_%28Kuwait_Bay%29.jpg/960px-Kuwait_ESA21888966_%28Kuwait_Bay%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kuwait Bay",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kuwait_Bay"
  },
  "history-eg": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Luxor%2C_Tal_der_K%C3%B6nige_%281995%2C_860x605%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Valley of the Kings",
    "sourceUrl": "https://en.wikipedia.org/wiki/Valley_of_the_Kings"
  },
  "history-bh": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Burial_Mounds_in_Bahrain_1918.jpg/960px-Burial_Mounds_in_Bahrain_1918.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Dilmun Burial Mounds",
    "sourceUrl": "https://en.wikipedia.org/wiki/Dilmun_Burial_Mounds"
  },
  "history-ae": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Restored_Hafit_period_beehive_tomb_at_Jebel_Hafit.jpg/960px-Restored_Hafit_period_beehive_tomb_at_Jebel_Hafit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "History of the United Arab Emirates",
    "sourceUrl": "https://en.wikipedia.org/wiki/History_of_the_United_Arab_Emirates"
  },
  "history-ps": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Ziko.jpg/960px-Ziko.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Tower of Jericho",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tower_of_Jericho"
  },
  "history-iq": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/White_Temple_ziggurat_in_Uruk.jpg/960px-White_Temple_ziggurat_in_Uruk.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Ziggurat",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ziggurat"
  },
  "history-lb": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/7/74/Bint_jbail_general.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Bint Jbeil",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bint_Jbeil"
  },
  "history-dz": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Martyrs_Memorial._Algiers%2C_Algeria.jpg/960px-Martyrs_Memorial._Algiers%2C_Algeria.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Tourism in Algeria",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tourism_in_Algeria"
  },
  "history-ma": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/University_of_Al_Qaraouiyine.jpg/960px-University_of_Al_Qaraouiyine.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "University of al-Qarawiyyin",
    "sourceUrl": "https://en.wikipedia.org/wiki/University_of_al-Qarawiyyin"
  },
  "history-sy": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Aleppo_Citadel_entrance_-_seen_from_southeast_9933.jpg/960px-Aleppo_Citadel_entrance_-_seen_from_southeast_9933.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Aleppo",
    "sourceUrl": "https://en.wikipedia.org/wiki/Aleppo"
  },
  "history-sd": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Gebel_Barkal.jpg/960px-Gebel_Barkal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Jebel Barkal",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jebel_Barkal"
  },
  "history-ly": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Theatre_of_Sabratha%2C_Libya.jpg/960px-Theatre_of_Sabratha%2C_Libya.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Sabratha",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sabratha"
  },
  "history-tn": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/The_Amphitheatre_of_El_Jem%2C_built_around_AD_238_in_Thysdrus_in_Africa_Proconsularis%2C_the_estimated_capacity_is_35%2C000%2C_Tunisia_-_52717762494.jpg/960px-The_Amphitheatre_of_El_Jem%2C_built_around_AD_238_in_Thysdrus_in_Africa_Proconsularis%2C_the_estimated_capacity_is_35%2C000%2C_Tunisia_-_52717762494.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Amphitheatre of El Jem",
    "sourceUrl": "https://en.wikipedia.org/wiki/Amphitheatre_of_El_Jem"
  },
  "history-dj": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Djibcapital.jpg/960px-Djibcapital.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Djibouti City",
    "sourceUrl": "https://en.wikipedia.org/wiki/Djibouti_City"
  },
  "history-eh": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Green_March_1975.jpg/960px-Green_March_1975.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Green March",
    "sourceUrl": "https://en.wikipedia.org/wiki/Green_March"
  },
  "history-af": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/2/23/Jam_afghan_architecture_harirud_brick.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Minaret of Jam",
    "sourceUrl": "https://en.wikipedia.org/wiki/Minaret_of_Jam"
  },
  "history-am": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Erebuni_Fortress%2C_Yerevan%2C_Armenia_01.jpg/960px-Erebuni_Fortress%2C_Yerevan%2C_Armenia_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Erebuni Fortress",
    "sourceUrl": "https://en.wikipedia.org/wiki/Erebuni_Fortress"
  },
  "history-az": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Maiden_tower_IMG_8521.jpg/960px-Maiden_tower_IMG_8521.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Maiden Tower (Baku)",
    "sourceUrl": "https://en.wikipedia.org/wiki/Maiden_Tower_(Baku)"
  },
  "history-bt": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Bhutan-Jigme-Wangchuck.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Jigme Wangchuck",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jigme_Wangchuck"
  },
  "history-bd": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Sixty_Dome_Mosque%2CBagerhat.jpg/960px-Sixty_Dome_Mosque%2CBagerhat.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mosque City of Bagerhat",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mosque_City_of_Bagerhat"
  },
  "history-kh": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/03_Prasat_Preah_Vihear-nX-06478.jpg/960px-03_Prasat_Preah_Vihear-nX-06478.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Preah Vihear",
    "sourceUrl": "https://en.wikipedia.org/wiki/Preah_Vihear"
  },
  "history-cn": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Western_Han_Terracotta_Army_of_Yangjiawan_09.jpg/960px-Western_Han_Terracotta_Army_of_Yangjiawan_09.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Yangjiawan terracotta army",
    "sourceUrl": "https://en.wikipedia.org/wiki/Yangjiawan_terracotta_army"
  },
  "history-bn": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/BRUNEI_NATIONAL_MUSEUM%2C_BRUNEI.jpg/960px-BRUNEI_NATIONAL_MUSEUM%2C_BRUNEI.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kota Batu, Brunei",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kota_Batu,_Brunei"
  },
  "history-cy": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Khirokitia_near_Larnaca_01-2017_img7.jpg/960px-Khirokitia_near_Larnaca_01-2017_img7.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Khirokitia",
    "sourceUrl": "https://en.wikipedia.org/wiki/Khirokitia"
  },
  "history-in": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Ajanta_%2863%29.jpg/960px-Ajanta_%2863%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Ajanta Caves",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ajanta_Caves"
  },
  "history-ge": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/2025-05-25_Vardzia_9.jpg/960px-2025-05-25_Vardzia_9.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Vardzia",
    "sourceUrl": "https://en.wikipedia.org/wiki/Vardzia"
  },
  "history-id": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Yogyakarta_Indonesia_Prambanan-temple-complex-02.jpg/960px-Yogyakarta_Indonesia_Prambanan-temple-complex-02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Prambanan",
    "sourceUrl": "https://en.wikipedia.org/wiki/Prambanan"
  },
  "history-ir": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/History_of_Egypt%2C_Chaldea%2C_Syria%2C_Babylonia_and_Assyria_%281903%29_%2814584070300%29.jpg/960px-History_of_Egypt%2C_Chaldea%2C_Syria%2C_Babylonia_and_Assyria_%281903%29_%2814584070300%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Susa",
    "sourceUrl": "https://en.wikipedia.org/wiki/Susa"
  },
  "history-jp": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Himeji_castle_in_may_2015.jpg/960px-Himeji_castle_in_may_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Himeji Castle",
    "sourceUrl": "https://en.wikipedia.org/wiki/Himeji_Castle"
  },
  "history-la": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Champasak%2C_Laos%2C_Wat_Poo_03.jpg/960px-Champasak%2C_Laos%2C_Wat_Poo_03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Vat Phou",
    "sourceUrl": "https://en.wikipedia.org/wiki/Vat_Phou"
  },
  "history-kz": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Tanbaly.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Tanbaly",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tanbaly"
  },
  "history-kg": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Osh_03-2016_img06_Sulayman_Mountain.jpg/960px-Osh_03-2016_img06_Sulayman_Mountain.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Sulayman Mountain",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sulayman_Mountain"
  },
  "history-mo": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Saopaulo_Chinnery.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "History of Macau",
    "sourceUrl": "https://en.wikipedia.org/wiki/History_of_Macau"
  },
  "history-my": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/The_main_entrance_to_the_Niah_Caves_at_sunset..jpg/960px-The_main_entrance_to_the_Niah_Caves_at_sunset..jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Niah National Park",
    "sourceUrl": "https://en.wikipedia.org/wiki/Niah_National_Park"
  },
  "history-hk": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/THE_PRAYA%2C_HONG-KONG.jpg/960px-THE_PRAYA%2C_HONG-KONG.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Victoria, Hong Kong",
    "sourceUrl": "https://en.wikipedia.org/wiki/Victoria,_Hong_Kong"
  },
  "history-mv": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/3/32/Fuvahmulah.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Fuvahmulah",
    "sourceUrl": "https://en.wikipedia.org/wiki/Fuvahmulah"
  },
  "history-mm": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Pyu_Alphabets.jpg/960px-Pyu_Alphabets.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Pyu language (Sino-Tibetan)",
    "sourceUrl": "https://en.wikipedia.org/wiki/Pyu_language_(Sino-Tibetan)"
  },
  "history-pk": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Harappa_Museum.jpg/960px-Harappa_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Harappa Museum",
    "sourceUrl": "https://en.wikipedia.org/wiki/Harappa_Museum"
  },
  "history-np": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Basantapurpalace.JPG/960px-Basantapurpalace.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kathmandu Durbar Square",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kathmandu_Durbar_Square"
  },
  "history-ph": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Allan_Jay_Quesada_-_Vigan_Cathedral_001.jpg/960px-Allan_Jay_Quesada_-_Vigan_Cathedral_001.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Vigan",
    "sourceUrl": "https://en.wikipedia.org/wiki/Vigan"
  },
  "history-kp": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Koryo_Songgyungwan_University.jpg/960px-Koryo_Songgyungwan_University.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kaesong",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kaesong"
  },
  "history-kr": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Front_view_of_Seokguram_from_front_chamber.jpg/960px-Front_view_of_Seokguram_from_front_chamber.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Seokguram",
    "sourceUrl": "https://en.wikipedia.org/wiki/Seokguram"
  },
  "history-mn": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Erdene_Zuu_Monastery_05.jpg/960px-Erdene_Zuu_Monastery_05.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Karakorum",
    "sourceUrl": "https://en.wikipedia.org/wiki/Karakorum"
  },
  "history-sg": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a3/SingaporeStone-bwphoto.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Singapore Stone",
    "sourceUrl": "https://en.wikipedia.org/wiki/Singapore_Stone"
  },
  "history-lk": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Polonnaruwa_01.jpg/960px-Polonnaruwa_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Polonnaruwa",
    "sourceUrl": "https://en.wikipedia.org/wiki/Polonnaruwa"
  },
  "history-tj": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Panjakent%2CRudakiMuseum.jpg/960px-Panjakent%2CRudakiMuseum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Panjakent",
    "sourceUrl": "https://en.wikipedia.org/wiki/Panjakent"
  },
  "history-tw": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Cityscape_from_Taipei_101_08.23_%288%29.jpg/960px-Cityscape_from_Taipei_101_08.23_%288%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Daan District, Taipei",
    "sourceUrl": "https://en.wikipedia.org/wiki/Daan_District,_Taipei"
  },
  "history-th": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Wat_srichum_03.jpg/960px-Wat_srichum_03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Sukhothai Historical Park",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sukhothai_Historical_Park"
  },
  "history-tm": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Nisa-Entrance-2015.JPG/960px-Nisa-Entrance-2015.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Nisa, Turkmenistan",
    "sourceUrl": "https://en.wikipedia.org/wiki/Nisa,_Turkmenistan"
  },
  "history-tr": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Sergius_and_Bacchus.jpg/960px-Sergius_and_Bacchus.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Little Hagia Sophia",
    "sourceUrl": "https://en.wikipedia.org/wiki/Little_Hagia_Sophia"
  },
  "history-uz": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Kalon-Ensemble_Buchara.jpg/960px-Kalon-Ensemble_Buchara.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Bukhara",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bukhara"
  },
  "history-ad": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Refuge_perafita_andorra.jpg/960px-Refuge_perafita_andorra.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Madriu-Perafita-Claror Valley",
    "sourceUrl": "https://en.wikipedia.org/wiki/Madriu-Perafita-Claror_Valley"
  },
  "history-al": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Gjirokaster_2016-2017.jpg/960px-Gjirokaster_2016-2017.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Gjirokastër",
    "sourceUrl": "https://en.wikipedia.org/wiki/Gjirokast%C3%ABr"
  },
  "history-ax": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Is03002-Torshavn.jpg/960px-Is03002-Torshavn.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Tórshavn",
    "sourceUrl": "https://en.wikipedia.org/wiki/T%C3%B3rshavn"
  },
  "history-at": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Heidentor_%283413019236%29.jpg/960px-Heidentor_%283413019236%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Petronell-Carnuntum",
    "sourceUrl": "https://en.wikipedia.org/wiki/Petronell-Carnuntum"
  },
  "history-vn": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Hu%E1%BA%BF_%282024%29_-_Meridian_Gate_-_Ng%E1%BB%8D_M%C3%B4n_%28Ho%C3%A0ng_th%C3%A0nh_Hu%E1%BA%BF%29_-_img_02.jpg/960px-Hu%E1%BA%BF_%282024%29_-_Meridian_Gate_-_Ng%E1%BB%8D_M%C3%B4n_%28Ho%C3%A0ng_th%C3%A0nh_Hu%E1%BA%BF%29_-_img_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Imperial City of Huế",
    "sourceUrl": "https://en.wikipedia.org/wiki/Imperial_City_of_Hu%E1%BA%BF"
  },
  "history-bg": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/JE%C5%B9DZIEC_Z_MADARY.JPG/960px-JE%C5%B9DZIEC_Z_MADARY.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Madara Rider",
    "sourceUrl": "https://en.wikipedia.org/wiki/Madara_Rider"
  },
  "history-by": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/%D0%9A%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%D0%9C%D0%B8%D1%80%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%B7%D0%B0%D0%BC%D0%BA%D0%B0.JPG/960px-%D0%9A%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%D0%9C%D0%B8%D1%80%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%B7%D0%B0%D0%BC%D0%BA%D0%B0.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mir Castle Complex",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mir_Castle_Complex"
  },
  "history-tl": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/6/63/Lene_Hara_6.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Lene Hara Cave",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lene_Hara_Cave"
  },
  "history-ba": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Bridge_on_the_Drina%2C_januar_2018.jpg/960px-Bridge_on_the_Drina%2C_januar_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mehmed Paša Sokolović Bridge",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mehmed_Pa%C5%A1a_Sokolovi%C4%87_Bridge"
  },
  "history-hr": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg/960px-The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Dubrovnik",
    "sourceUrl": "https://en.wikipedia.org/wiki/Dubrovnik"
  },
  "history-cz": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/P6082913_Morov%C3%BD_sloup_se_souso%C5%A1%C3%ADm.jpg/960px-P6082913_Morov%C3%BD_sloup_se_souso%C5%A1%C3%ADm.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Plague Column, Kutná Hora",
    "sourceUrl": "https://en.wikipedia.org/wiki/Plague_Column,_Kutn%C3%A1_Hora"
  },
  "history-be": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Grand_Place_Bruselas_2.jpg/960px-Grand_Place_Bruselas_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Brussels",
    "sourceUrl": "https://en.wikipedia.org/wiki/Brussels"
  },
  "history-dk": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Kronborg_April_2026_10.jpg/960px-Kronborg_April_2026_10.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kronborg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kronborg"
  },
  "history-ee": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Drizzlecombe_kist_4.JPG/960px-Drizzlecombe_kist_4.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Cist",
    "sourceUrl": "https://en.wikipedia.org/wiki/Cist"
  },
  "history-fi": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Suomenlinna_aerial.JPG/960px-Suomenlinna_aerial.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Suomenlinna",
    "sourceUrl": "https://en.wikipedia.org/wiki/Suomenlinna"
  },
  "history-fr": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Lascaux_painting.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Lascaux",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lascaux"
  },
  "history-gr": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Ancient_Olympia%2C_Greece2.jpg/960px-Ancient_Olympia%2C_Greece2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Olympia, Greece",
    "sourceUrl": "https://en.wikipedia.org/wiki/Olympia,_Greece"
  },
  "history-de": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Aachen_Germany_Imperial-Cathedral-01.jpg/960px-Aachen_Germany_Imperial-Cathedral-01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Aachen Cathedral",
    "sourceUrl": "https://en.wikipedia.org/wiki/Aachen_Cathedral"
  },
  "history-hu": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Budav%C3%A1ri_Palota%2C_ABCDEF_%C3%A9p%C3%BClet.jpg/960px-Budav%C3%A1ri_Palota%2C_ABCDEF_%C3%A9p%C3%BClet.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Buda Castle",
    "sourceUrl": "https://en.wikipedia.org/wiki/Buda_Castle"
  },
  "history-gi": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Gibraltar_Airport_New_Terminal.jpg/960px-Gibraltar_Airport_New_Terminal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Gibraltar International Airport",
    "sourceUrl": "https://en.wikipedia.org/wiki/Gibraltar_International_Airport"
  },
  "history-ie": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Rock_of_Cashel_%2849163525453%29.jpg/960px-Rock_of_Cashel_%2849163525453%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Rock of Cashel",
    "sourceUrl": "https://en.wikipedia.org/wiki/Rock_of_Cashel"
  },
  "history-is": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg/960px-Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Reykjavík",
    "sourceUrl": "https://en.wikipedia.org/wiki/Reykjav%C3%ADk"
  },
  "history-it": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Antigua_ciudad_de_Herculano%2C_Italia%2C_2023-03-27%2C_DD_135-138_PAN.jpg/960px-Antigua_ciudad_de_Herculano%2C_Italia%2C_2023-03-27%2C_DD_135-138_PAN.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Herculaneum",
    "sourceUrl": "https://en.wikipedia.org/wiki/Herculaneum"
  },
  "history-xk": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/37_Prizreni_-_Xhamia_e_Sinan_Pash%C3%ABs_-_The_Sinan_Pasha_Moscue.JPG/960px-37_Prizreni_-_Xhamia_e_Sinan_Pash%C3%ABs_-_The_Sinan_Pasha_Moscue.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Prizren",
    "sourceUrl": "https://en.wikipedia.org/wiki/Prizren"
  },
  "history-im": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Douglas_Douglas_Head_View_to_Douglas_Harbour_03.jpg/960px-Douglas_Douglas_Head_View_to_Douglas_Harbour_03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Douglas, Isle of Man",
    "sourceUrl": "https://en.wikipedia.org/wiki/Douglas,_Isle_of_Man"
  },
  "history-lv": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Turaida_Castle.JPG/960px-Turaida_Castle.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Turaida Castle",
    "sourceUrl": "https://en.wikipedia.org/wiki/Turaida_Castle"
  },
  "history-je": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Saint_H%C3%A9lyi_p%C3%A8lerinnage_2011_08.jpg/960px-Saint_H%C3%A9lyi_p%C3%A8lerinnage_2011_08.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "St Helier",
    "sourceUrl": "https://en.wikipedia.org/wiki/St_Helier"
  },
  "history-mt": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Photo_Ellis_Hal_Salflieni.jpg/960px-Photo_Ellis_Hal_Salflieni.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Ħal Saflieni Hypogeum",
    "sourceUrl": "https://en.wikipedia.org/wiki/%C4%A6al_Saflieni_Hypogeum"
  },
  "history-li": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Trier_Barbarathermen_BW_2019-07-02_11-21-57.jpg/960px-Trier_Barbarathermen_BW_2019-07-02_11-21-57.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Lists of Roman sites",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lists_of_Roman_sites"
  },
  "history-md": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/%D0%A1%D0%BE%D1%80%D0%BE%D0%BA%D1%81%D0%BA%D0%B0%D1%8F_%D0%BA%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D1%8C_Cetatea_Soroca_Soroca_Fortress_%2842928890910%29.jpg/960px-%D0%A1%D0%BE%D1%80%D0%BE%D0%BA%D1%81%D0%BA%D0%B0%D1%8F_%D0%BA%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D1%8C_Cetatea_Soroca_Soroca_Fortress_%2842928890910%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Soroca Fort",
    "sourceUrl": "https://en.wikipedia.org/wiki/Soroca_Fort"
  },
  "history-lu": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/EchternachFromAboveLookingEast.jpg/960px-EchternachFromAboveLookingEast.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Echternach",
    "sourceUrl": "https://en.wikipedia.org/wiki/Echternach"
  },
  "history-lt": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Vilnius_old_town_by_Augustas_Didzgalvis.jpg/960px-Vilnius_old_town_by_Augustas_Didzgalvis.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Vilnius",
    "sourceUrl": "https://en.wikipedia.org/wiki/Vilnius"
  },
  "history-mc": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Aragats_mountain%2C_Aragatsotn%2C_Armenia.jpg/960px-Aragats_mountain%2C_Aragatsotn%2C_Armenia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Archaeology of Armenia",
    "sourceUrl": "https://en.wikipedia.org/wiki/Archaeology_of_Armenia"
  },
  "history-mk": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Ancientbitola.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Heraclea Lyncestis",
    "sourceUrl": "https://en.wikipedia.org/wiki/Heraclea_Lyncestis"
  },
  "history-no": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Bryggen%2C_Bergen%2C_Noruega%2C_2019-09-08%2C_DD_115-117_PAN.jpg/960px-Bryggen%2C_Bergen%2C_Noruega%2C_2019-09-08%2C_DD_115-117_PAN.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Bryggen",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bryggen"
  },
  "history-me": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Doclea_Roman_city_Podgorica.jpg/960px-Doclea_Roman_city_Podgorica.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Doclea (Illyria)",
    "sourceUrl": "https://en.wikipedia.org/wiki/Doclea_(Illyria)"
  },
  "history-pl": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Zesp%C3%B3%C5%82_Zamku_Krzy%C5%BCackiego_MALBORK_01.jpg/960px-Zesp%C3%B3%C5%82_Zamku_Krzy%C5%BCackiego_MALBORK_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Malbork Castle",
    "sourceUrl": "https://en.wikipedia.org/wiki/Malbork_Castle"
  },
  "history-ro": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Casa_cu_cerbi.JPG/960px-Casa_cu_cerbi.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Sighișoara",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sighi%C8%99oara"
  },
  "history-pt": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Templo_Romano_de_%C3%89vora_from_the_northwest_80.jpg/960px-Templo_Romano_de_%C3%89vora_from_the_northwest_80.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Roman Temple of Évora",
    "sourceUrl": "https://en.wikipedia.org/wiki/Roman_Temple_of_%C3%89vora"
  },
  "history-ru": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/VNovogorod_Detinets_VN13.jpg/960px-VNovogorod_Detinets_VN13.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Novgorod Detinets",
    "sourceUrl": "https://en.wikipedia.org/wiki/Novgorod_Detinets"
  },
  "history-sm": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/San_marino%2C_veduta_del_monte_titano_02.jpg/960px-San_marino%2C_veduta_del_monte_titano_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "City of San Marino",
    "sourceUrl": "https://en.wikipedia.org/wiki/City_of_San_Marino"
  },
  "history-si": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Idrija-view-2025-Luka-Peternel.jpg/960px-Idrija-view-2025-Luka-Peternel.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Idrija",
    "sourceUrl": "https://en.wikipedia.org/wiki/Idrija"
  },
  "history-sk": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c5/SK_BS_Trinity_Square.PNG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Banská Štiavnica",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bansk%C3%A1_%C5%A0tiavnica"
  },
  "history-rs": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/P037152-661920_-_Belgrade_fortress_stand_at_the_downtown_of_Belgrade.jpg/960px-P037152-661920_-_Belgrade_fortress_stand_at_the_downtown_of_Belgrade.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Belgrade Fortress",
    "sourceUrl": "https://en.wikipedia.org/wiki/Belgrade_Fortress"
  },
  "history-se": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Munkbroleden_with_Kornhamstorg_at_Gamla_Stan%2C_Stockholm%2C_Sweden_01.jpg/960px-Munkbroleden_with_Kornhamstorg_at_Gamla_Stan%2C_Stockholm%2C_Sweden_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Stockholm",
    "sourceUrl": "https://en.wikipedia.org/wiki/Stockholm"
  },
  "history-ch": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Bundeshaus_Bern_2009%2C_Flooffy.jpg/960px-Bundeshaus_Bern_2009%2C_Flooffy.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Bern",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bern"
  },
  "history-ua": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/%D0%91%D1%83%D0%B4%D0%B8%D0%BD%D0%BE%D0%BA_%D0%B7_%D1%85%D0%B8%D0%BC%D0%B5%D1%80%D0%B0%D0%BC%D0%B8%2C_%D1%81%D0%B5%D1%80%D0%BF%D0%B5%D0%BD%D1%8C_2019.jpg/960px-%D0%91%D1%83%D0%B4%D0%B8%D0%BD%D0%BE%D0%BA_%D0%B7_%D1%85%D0%B8%D0%BC%D0%B5%D1%80%D0%B0%D0%BC%D0%B8%2C_%D1%81%D0%B5%D1%80%D0%BF%D0%B5%D0%BD%D1%8C_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kyiv",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kyiv"
  },
  "history-gb": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/London_Skyline_%28125508655%29.jpeg/960px-London_Skyline_%28125508655%29.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "London",
    "sourceUrl": "https://en.wikipedia.org/wiki/London"
  },
  "history-va": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg/960px-Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "St. Peter's Basilica",
    "sourceUrl": "https://en.wikipedia.org/wiki/St._Peter%27s_Basilica"
  },
  "history-ao": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Kalandula_waterfalls_of_the_Lucala-River_in_Malange%2C_Angola.JPG/960px-Kalandula_waterfalls_of_the_Lucala-River_in_Malange%2C_Angola.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kalandula Falls",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kalandula_Falls"
  },
  "history-bj": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Abomey_2006_1.jpg/960px-Abomey_2006_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Royal Palaces of Abomey",
    "sourceUrl": "https://en.wikipedia.org/wiki/Royal_Palaces_of_Abomey"
  },
  "history-bw": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Okavango_Delta%2C_Botswana1.jpg/960px-Okavango_Delta%2C_Botswana1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Okavango Delta",
    "sourceUrl": "https://en.wikipedia.org/wiki/Okavango_Delta"
  },
  "history-bf": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/2016.05-441-131ap_wall_Lorop%C3%A9ni_Ruins_nr.Lorop%C3%A9ni%28Poni_Prv.%29%2CBF_sun15may2016-1106h.jpg/960px-2016.05-441-131ap_wall_Lorop%C3%A9ni_Ruins_nr.Lorop%C3%A9ni%28Poni_Prv.%29%2CBF_sun15may2016-1106h.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Ruins of Loropéni",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ruins_of_Lorop%C3%A9ni"
  },
  "history-bi": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Dioc%C3%A8se_Gitega_y.jpg/960px-Dioc%C3%A8se_Gitega_y.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Gitega",
    "sourceUrl": "https://en.wikipedia.org/wiki/Gitega"
  },
  "history-cv": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Cidade_Velha_Pelourinho_square_b_2011.jpg/960px-Cidade_Velha_Pelourinho_square_b_2011.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Cidade Velha",
    "sourceUrl": "https://en.wikipedia.org/wiki/Cidade_Velha"
  },
  "history-cm": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Mount_Cameroon_view_from_Buea_%28Soppo%29.jpg/960px-Mount_Cameroon_view_from_Buea_%28Soppo%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mount Cameroon",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mount_Cameroon"
  },
  "history-cf": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Dzanga_Sangha_Entry_Point%2C_Central_African_Republic.jpg/960px-Dzanga_Sangha_Entry_Point%2C_Central_African_Republic.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Dzanga-Sangha Special Reserve",
    "sourceUrl": "https://en.wikipedia.org/wiki/Dzanga-Sangha_Special_Reserve"
  },
  "history-td": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Building_of_National_Assembly_DJAMENA.jpg/960px-Building_of_National_Assembly_DJAMENA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "N'Djamena",
    "sourceUrl": "https://en.wikipedia.org/wiki/N%27Djamena"
  },
  "history-cg": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Les_lieux_de_Brazzaville_03.jpg/960px-Les_lieux_de_Brazzaville_03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Brazzaville",
    "sourceUrl": "https://en.wikipedia.org/wiki/Brazzaville"
  },
  "history-cd": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/La_Gombe%2C_Kinshasa%2C_RDC_%28cropped%29.jpg/960px-La_Gombe%2C_Kinshasa%2C_RDC_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kinshasa",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kinshasa"
  },
  "history-ci": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/02/Notre_dame_de_la_paix_yamoussoukro_by_felix_krohn.jpg/960px-Notre_dame_de_la_paix_yamoussoukro_by_felix_krohn.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Basilica of Our Lady of Peace",
    "sourceUrl": "https://en.wikipedia.org/wiki/Basilica_of_Our_Lady_of_Peace"
  },
  "history-gq": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Nationalpark_Monte_Al%C3%A9n_%28Tafel%29.jpg/960px-Nationalpark_Monte_Al%C3%A9n_%28Tafel%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Monte Alén National Park",
    "sourceUrl": "https://en.wikipedia.org/wiki/Monte_Al%C3%A9n_National_Park"
  },
  "history-sz": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Mbabane_%286035476964%29.jpg/960px-Mbabane_%286035476964%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mbabane",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mbabane"
  },
  "history-et": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Aksum-107529.jpg/960px-Aksum-107529.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Axum",
    "sourceUrl": "https://en.wikipedia.org/wiki/Axum"
  },
  "history-ga": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Libreville_frond_de_mer.jpg/960px-Libreville_frond_de_mer.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Libreville",
    "sourceUrl": "https://en.wikipedia.org/wiki/Libreville"
  },
  "history-gm": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Gambia_abuko_001.jpg/960px-Gambia_abuko_001.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Abuko Nature Reserve",
    "sourceUrl": "https://en.wikipedia.org/wiki/Abuko_Nature_Reserve"
  },
  "history-gh": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3a/Ashant_architecture.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Asante Traditional Buildings",
    "sourceUrl": "https://en.wikipedia.org/wiki/Asante_Traditional_Buildings"
  },
  "history-gn": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Ville_de_Conaky.jpg/960px-Ville_de_Conaky.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Conakry",
    "sourceUrl": "https://en.wikipedia.org/wiki/Conakry"
  },
  "history-gw": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/L%27Archipel_des_Bijagos_vu_par_Sentinel_2.jpg/960px-L%27Archipel_des_Bijagos_vu_par_Sentinel_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Bijagós Islands",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bijag%C3%B3s_Islands"
  },
  "history-ke": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Sunset_and_clouds_over_Maasai_Mara_savanna_landscape%2C_Kenya.jpg/960px-Sunset_and_clouds_over_Maasai_Mara_savanna_landscape%2C_Kenya.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Maasai Mara",
    "sourceUrl": "https://en.wikipedia.org/wiki/Maasai_Mara"
  },
  "history-ls": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Maletsunyanefalls.JPG/960px-Maletsunyanefalls.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Maletsunyane Falls",
    "sourceUrl": "https://en.wikipedia.org/wiki/Maletsunyane_Falls"
  },
  "history-lr": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Liberia%2C_Africa_-_panoramio_%28256%29.jpg/960px-Liberia%2C_Africa_-_panoramio_%28256%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Monrovia",
    "sourceUrl": "https://en.wikipedia.org/wiki/Monrovia"
  },
  "history-mg": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Adansonia_grandidieri_Pat_Hooper.jpg/960px-Adansonia_grandidieri_Pat_Hooper.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Avenue of the Baobabs",
    "sourceUrl": "https://en.wikipedia.org/wiki/Avenue_of_the_Baobabs"
  },
  "history-mw": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Chongoni_rock_art.jpg/960px-Chongoni_rock_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Chongoni Rock Art Area",
    "sourceUrl": "https://en.wikipedia.org/wiki/Chongoni_Rock_Art_Area"
  },
  "history-ml": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Donkeys%2C_Timbuktu.jpg/960px-Donkeys%2C_Timbuktu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Timbuktu",
    "sourceUrl": "https://en.wikipedia.org/wiki/Timbuktu"
  },
  "history-mu": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Aapravasi_Ghat_Museum%2C_Mauritius_%2841%29.jpg/960px-Aapravasi_Ghat_Museum%2C_Mauritius_%2841%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Aapravasi Ghat",
    "sourceUrl": "https://en.wikipedia.org/wiki/Aapravasi_Ghat"
  },
  "history-yt": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Mamoudzou_%2810029936275%29.jpg/960px-Mamoudzou_%2810029936275%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mamoudzou",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mamoudzou"
  },
  "history-mz": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/ISS059-E-92404_-_View_of_Mozambique.jpg/960px-ISS059-E-92404_-_View_of_Mozambique.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Bazaruto Archipelago",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bazaruto_Archipelago"
  },
  "history-na": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Christ_Church_in_Windhoek%2C_Namibia.jpg/960px-Christ_Church_in_Windhoek%2C_Namibia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Windhoek",
    "sourceUrl": "https://en.wikipedia.org/wiki/Windhoek"
  },
  "history-ne": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Niger%2C_Agadez_%2828%29%2C_grand_mosque%2C_old_city.jpg/960px-Niger%2C_Agadez_%2828%29%2C_grand_mosque%2C_old_city.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Historic Centre of Agadez",
    "sourceUrl": "https://en.wikipedia.org/wiki/Historic_Centre_of_Agadez"
  },
  "history-rw": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/High_Angle_View_Of_Kigali_City_Street_on_November_29%2C_2018._Emmanuel_Kwizera.jpg/960px-High_Angle_View_Of_Kigali_City_Street_on_November_29%2C_2018._Emmanuel_Kwizera.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kigali",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kigali"
  },
  "history-sh": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Jamestownzuniga.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Jamestown",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jamestown"
  },
  "history-st": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/2012SaoTome-8_%288042889363%29.jpg/960px-2012SaoTome-8_%288042889363%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "São Tomé",
    "sourceUrl": "https://en.wikipedia.org/wiki/S%C3%A3o_Tom%C3%A9"
  },
  "history-sn": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Ile-de-goree.jpg/960px-Ile-de-goree.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Gorée",
    "sourceUrl": "https://en.wikipedia.org/wiki/Gor%C3%A9e"
  },
  "history-sc": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/0/04/Seychelles_History_Museum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "History of Seychelles",
    "sourceUrl": "https://en.wikipedia.org/wiki/History_of_Seychelles"
  },
  "history-sl": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Freetown_SPOT_1094.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Bunce Island",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bunce_Island"
  },
  "history-za": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/d/de/MapungubweHill.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Kingdom of Mapungubwe",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kingdom_of_Mapungubwe"
  },
  "history-ss": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/John_Garang_Mausoleum_Square_in_Juba.JPG/960px-John_Garang_Mausoleum_Square_in_Juba.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Juba",
    "sourceUrl": "https://en.wikipedia.org/wiki/Juba"
  },
  "history-tz": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Kilimanjaro_from_Amboseli.jpg/960px-Kilimanjaro_from_Amboseli.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mount Kilimanjaro",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mount_Kilimanjaro"
  },
  "history-tg": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Togo_Taberma_house_02.jpg/960px-Togo_Taberma_house_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Koutammakou",
    "sourceUrl": "https://en.wikipedia.org/wiki/Koutammakou"
  },
  "history-ug": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Bwindi_Impenetrable_National_Park_desde_el_Broadbill_Forest_Camp_20190925_085152.jpg/960px-Bwindi_Impenetrable_National_Park_desde_el_Broadbill_Forest_Camp_20190925_085152.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Bwindi Impenetrable Forest",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bwindi_Impenetrable_Forest"
  },
  "history-zm": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_04.jpg/960px-Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_04.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Victoria Falls",
    "sourceUrl": "https://en.wikipedia.org/wiki/Victoria_Falls"
  },
  "history-aw": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/en/f/f8/Sightings_in_Oranjestad.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Oranjestad",
    "sourceUrl": "https://en.wikipedia.org/wiki/Oranjestad"
  },
  "history-bb": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Bridgetown_aerial.JPG/960px-Bridgetown_aerial.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Bridgetown",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bridgetown"
  },
  "history-bz": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/National_Assembly_Building%2C_Belize.png/960px-National_Assembly_Building%2C_Belize.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Belmopan",
    "sourceUrl": "https://en.wikipedia.org/wiki/Belmopan"
  },
  "history-bm": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/The_Summer_Ils.jpg/960px-The_Summer_Ils.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "History of Bermuda",
    "sourceUrl": "https://en.wikipedia.org/wiki/History_of_Bermuda"
  },
  "history-vg": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Roadtown%2C_Tortola.jpg/960px-Roadtown%2C_Tortola.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Road Town",
    "sourceUrl": "https://en.wikipedia.org/wiki/Road_Town"
  },
  "history-ca": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Authentic_Viking_recreation.jpg/960px-Authentic_Viking_recreation.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "L'Anse aux Meadows",
    "sourceUrl": "https://en.wikipedia.org/wiki/L%27Anse_aux_Meadows"
  },
  "history-cr": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Costa_Rica_precolombina._Aldea.JPG/960px-Costa_Rica_precolombina._Aldea.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "History of Costa Rica",
    "sourceUrl": "https://en.wikipedia.org/wiki/History_of_Costa_Rica"
  },
  "history-cu": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/DJI_0197_crp_wiki.jpg/960px-DJI_0197_crp_wiki.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Havana",
    "sourceUrl": "https://en.wikipedia.org/wiki/Havana"
  },
  "history-cw": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Handelskade_in_Willemstad.jpg/960px-Handelskade_in_Willemstad.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Willemstad",
    "sourceUrl": "https://en.wikipedia.org/wiki/Willemstad"
  },
  "history-dm": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Roseau_Dominica.jpg/960px-Roseau_Dominica.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Roseau",
    "sourceUrl": "https://en.wikipedia.org/wiki/Roseau"
  },
  "history-do": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Fortaleza_Ozama_CCSD_11_2017_7145.jpg/960px-Fortaleza_Ozama_CCSD_11_2017_7145.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Santo Domingo",
    "sourceUrl": "https://en.wikipedia.org/wiki/Santo_Domingo"
  },
  "history-sv": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/ES_Joya_Ceren_05_2012_Estructura_9_Area_2_Tamazcal_wide_angle_1479.JPG/960px-ES_Joya_Ceren_05_2012_Estructura_9_Area_2_Tamazcal_wide_angle_1479.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Joya de Cerén",
    "sourceUrl": "https://en.wikipedia.org/wiki/Joya_de_Cer%C3%A9n"
  },
  "history-gl": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Nuuk%2C_Greenland_skyline_aerial_view.jpg/960px-Nuuk%2C_Greenland_skyline_aerial_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Nuuk",
    "sourceUrl": "https://en.wikipedia.org/wiki/Nuuk"
  },
  "history-gp": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Monts_Cara%C3%AFbes_depuis_le_Fort_Louis_Delgr%C3%A8s_%C3%A0_Basse-Terre.jpg/960px-Monts_Cara%C3%AFbes_depuis_le_Fort_Louis_Delgr%C3%A8s_%C3%A0_Basse-Terre.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Basse-Terre",
    "sourceUrl": "https://en.wikipedia.org/wiki/Basse-Terre"
  },
  "history-gt": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Ciudad_de_Guatemala%2C_CA.jpg/960px-Ciudad_de_Guatemala%2C_CA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Guatemala City",
    "sourceUrl": "https://en.wikipedia.org/wiki/Guatemala_City"
  },
  "history-ht": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/US_Navy_100221-N-5787K-002_An_aerial_view_of_the_logistical_area_near_the_port_in_Port-au-Prince_%28cropped2%29.jpg/960px-US_Navy_100221-N-5787K-002_An_aerial_view_of_the_logistical_area_near_the_port_in_Port-au-Prince_%28cropped2%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Port-au-Prince",
    "sourceUrl": "https://en.wikipedia.org/wiki/Port-au-Prince"
  },
  "history-hn": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Tegucigalpa_downtown_panoramic_2026.jpg/960px-Tegucigalpa_downtown_panoramic_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Tegucigalpa",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tegucigalpa"
  },
  "history-mq": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Fort-de-france-harbor.jpg/960px-Fort-de-france-harbor.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Fort-de-France",
    "sourceUrl": "https://en.wikipedia.org/wiki/Fort-de-France"
  },
  "history-mx": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Sobrevuelos_CDMX_HJ2A4913_%2825514321687%29_%28cropped%29.jpg/960px-Sobrevuelos_CDMX_HJ2A4913_%2825514321687%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mexico City",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mexico_City"
  },
  "history-ms": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Plymouth_City.JPG/960px-Plymouth_City.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Plymouth",
    "sourceUrl": "https://en.wikipedia.org/wiki/Plymouth"
  },
  "history-ni": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Ruinas_leon_viejo36.jpg/960px-Ruinas_leon_viejo36.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "León Viejo",
    "sourceUrl": "https://en.wikipedia.org/wiki/Le%C3%B3n_Viejo"
  },
  "history-pa": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Torre_de_panama_viejo.jpg/960px-Torre_de_panama_viejo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Panamá Viejo",
    "sourceUrl": "https://en.wikipedia.org/wiki/Panam%C3%A1_Viejo"
  },
  "history-pr": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Pascaerte_van%27t_e%C3%BFlant_St._Juan_de_Puerto_Rico_en_de_andere_resterende_Caribes_e%C3%BFlanden_van_Anguilla_tot_Spagnola_-_btv1b531034861.jpg/960px-Pascaerte_van%27t_e%C3%BFlant_St._Juan_de_Puerto_Rico_en_de_andere_resterende_Caribes_e%C3%BFlanden_van_Anguilla_tot_Spagnola_-_btv1b531034861.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "History of Puerto Rico",
    "sourceUrl": "https://en.wikipedia.org/wiki/History_of_Puerto_Rico"
  },
  "history-bl": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Gustavia_Harbor%2C_Saint-Barth%C3%A9lemy.jpg/960px-Gustavia_Harbor%2C_Saint-Barth%C3%A9lemy.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Gustavia",
    "sourceUrl": "https://en.wikipedia.org/wiki/Gustavia"
  },
  "history-kn": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/BrimstoneHill01.jpg/960px-BrimstoneHill01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Brimstone Hill Fortress National Park",
    "sourceUrl": "https://en.wikipedia.org/wiki/Brimstone_Hill_Fortress_National_Park"
  },
  "history-lc": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Pitons-aerial.jpg/960px-Pitons-aerial.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Pitons (Saint Lucia)",
    "sourceUrl": "https://en.wikipedia.org/wiki/Pitons_(Saint_Lucia)"
  },
  "history-vc": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Kingstown.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Kingstown",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kingstown"
  },
  "history-tt": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/e/eb/POS_at_night_Skyline.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Port of Spain",
    "sourceUrl": "https://en.wikipedia.org/wiki/Port_of_Spain"
  },
  "history-tc": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Cockburn_Town.jpg/960px-Cockburn_Town.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Cockburn Town",
    "sourceUrl": "https://en.wikipedia.org/wiki/Cockburn_Town"
  },
  "history-us": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/12-07-13-washington-by-RalfR-08.jpg/960px-12-07-13-washington-by-RalfR-08.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Washington, D.C.",
    "sourceUrl": "https://en.wikipedia.org/wiki/Washington,_D.C."
  },
  "history-ar": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg/960px-Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Iguazu Falls",
    "sourceUrl": "https://en.wikipedia.org/wiki/Iguazu_Falls"
  },
  "history-bo": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Sucre%2C_Capital_de_Bolivia.jpg/960px-Sucre%2C_Capital_de_Bolivia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Sucre",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sucre"
  },
  "history-br": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Planalto_Central_%28cropped%29.jpg/960px-Planalto_Central_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Brasília",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bras%C3%ADlia"
  },
  "history-cl": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Torres_del_Paine_y_cuernos_del_Paine%2C_montaje.jpg/960px-Torres_del_Paine_y_cuernos_del_Paine%2C_montaje.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Torres del Paine National Park",
    "sourceUrl": "https://en.wikipedia.org/wiki/Torres_del_Paine_National_Park"
  },
  "history-co": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/CIUDAD_PERDIDA_2.jpg/960px-CIUDAD_PERDIDA_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Ciudad Perdida",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ciudad_Perdida"
  },
  "history-ec": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Lobo_marino_%28Zalophus_californianus_wollebaeki%29%2C_Punta_Pitt%2C_isla_de_San_Crist%C3%B3bal%2C_islas_Gal%C3%A1pagos%2C_Ecuador%2C_2015-07-24%2C_DD_11.JPG/960px-Lobo_marino_%28Zalophus_californianus_wollebaeki%29%2C_Punta_Pitt%2C_isla_de_San_Crist%C3%B3bal%2C_islas_Gal%C3%A1pagos%2C_Ecuador%2C_2015-07-24%2C_DD_11.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Galápagos Islands",
    "sourceUrl": "https://en.wikipedia.org/wiki/Gal%C3%A1pagos_Islands"
  },
  "history-gf": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Cayenne_place_des_palmistes_rue_de_Remire_2013.jpg/960px-Cayenne_place_des_palmistes_rue_de_Remire_2013.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Cayenne",
    "sourceUrl": "https://en.wikipedia.org/wiki/Cayenne"
  },
  "history-gy": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/GuyanaKaieteurFalls2004.jpg/960px-GuyanaKaieteurFalls2004.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kaieteur Falls",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kaieteur_Falls"
  },
  "history-py": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Palacio_de_los_L%C3%B3pez_Asunci%C3%B3n_2.jpg/960px-Palacio_de_los_L%C3%B3pez_Asunci%C3%B3n_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Asunción",
    "sourceUrl": "https://en.wikipedia.org/wiki/Asunci%C3%B3n"
  },
  "history-pe": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Bas%C3%ADlica_Catedral_Metropolitana_de_Lima_%28cropped%29.jpg/960px-Bas%C3%ADlica_Catedral_Metropolitana_de_Lima_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Lima",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lima"
  },
  "history-uy": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/PALACIO_LEGISLATIVO_01.JPG/960px-PALACIO_LEGISLATIVO_01.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Montevideo",
    "sourceUrl": "https://en.wikipedia.org/wiki/Montevideo"
  },
  "history-ve": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e9/SaltoAngel1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Angel Falls",
    "sourceUrl": "https://en.wikipedia.org/wiki/Angel_Falls"
  },
  "history-as": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/AmericanSamoaLegislatureBuilding.jpg/960px-AmericanSamoaLegislatureBuilding.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Pago Pago, American Samoa",
    "sourceUrl": "https://en.wikipedia.org/wiki/Pago_Pago,_American_Samoa"
  },
  "history-au": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Canberra_panorama_from_Mount_Ainslie.jpg/960px-Canberra_panorama_from_Mount_Ainslie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Canberra",
    "sourceUrl": "https://en.wikipedia.org/wiki/Canberra"
  },
  "history-ck": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Para_O_Tane_Palace%2C_Rarotonga%2C_Cook_Islands.jpg/960px-Para_O_Tane_Palace%2C_Rarotonga%2C_Cook_Islands.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Avarua",
    "sourceUrl": "https://en.wikipedia.org/wiki/Avarua"
  },
  "history-fj": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/2/28/A177%2C_Sigatoka_Sand_Dunes_National_Park%2C_Viti_Levu%2C_Fiji%2C_2007.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Sigatoka Sand Dunes",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sigatoka_Sand_Dunes"
  },
  "history-pf": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Papeete_-_Marina_Taina.JPG/960px-Papeete_-_Marina_Taina.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Papeete",
    "sourceUrl": "https://en.wikipedia.org/wiki/Papeete"
  },
  "history-gu": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Hagatna_from_Fort_Santa_Agueda.JPG/960px-Hagatna_from_Fort_Santa_Agueda.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Hagåtña, Guam",
    "sourceUrl": "https://en.wikipedia.org/wiki/Hag%C3%A5t%C3%B1a,_Guam"
  },
  "history-ki": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/South_Tarawa_from_the_air.jpg/960px-South_Tarawa_from_the_air.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "South Tarawa",
    "sourceUrl": "https://en.wikipedia.org/wiki/South_Tarawa"
  },
  "history-mh": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Eneko_Islet_02.JPG/960px-Eneko_Islet_02.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Majuro",
    "sourceUrl": "https://en.wikipedia.org/wiki/Majuro"
  },
  "history-nr": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Parliament_%2815403802091%29.jpg/960px-Parliament_%2815403802091%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Yaren",
    "sourceUrl": "https://en.wikipedia.org/wiki/Yaren"
  },
  "history-nc": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/View_over_Noumea.jpg/960px-View_over_Noumea.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Nouméa",
    "sourceUrl": "https://en.wikipedia.org/wiki/Noum%C3%A9a"
  },
  "history-nz": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Milford_Sound_%28New_Zealand%29.JPG/960px-Milford_Sound_%28New_Zealand%29.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Milford Sound",
    "sourceUrl": "https://en.wikipedia.org/wiki/Milford_Sound"
  },
  "history-nu": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Alofi_Visitor_Information_Centre.jpg/960px-Alofi_Visitor_Information_Centre.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Alofi",
    "sourceUrl": "https://en.wikipedia.org/wiki/Alofi"
  },
  "history-mp": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/2/27/Saipan_at_Night.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Saipan, Northern Mariana Islands",
    "sourceUrl": "https://en.wikipedia.org/wiki/Saipan,_Northern_Mariana_Islands"
  },
  "history-pw": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/8/8f/Capitol%2C_Melekeok%2C_Palau.jpg/960px-Capitol%2C_Melekeok%2C_Palau.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Ngerulmud",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ngerulmud"
  },
  "history-pg": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Kuk_New_Guinea_2002.jpg/960px-Kuk_New_Guinea_2002.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kuk Swamp",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kuk_Swamp"
  },
  "history-ws": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/View_from_Pulemelei_Mound_-_Samoa.jpg/960px-View_from_Pulemelei_Mound_-_Samoa.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Pulemelei Mound",
    "sourceUrl": "https://en.wikipedia.org/wiki/Pulemelei_Mound"
  },
  "history-sb": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Vangunu_Island_NASA.jpg/960px-Vangunu_Island_NASA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Marovo Lagoon",
    "sourceUrl": "https://en.wikipedia.org/wiki/Marovo_Lagoon"
  },
  "history-tk": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Fakaofo_Atoll.jpg/960px-Fakaofo_Atoll.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Fakaofo",
    "sourceUrl": "https://en.wikipedia.org/wiki/Fakaofo"
  },
  "history-to": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Royal_Palace%2C_Nuku%27alofa%2C_Nov_18.jpg/960px-Royal_Palace%2C_Nuku%27alofa%2C_Nov_18.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Nukuʻalofa",
    "sourceUrl": "https://en.wikipedia.org/wiki/Nuku%CA%BBalofa"
  },
  "history-tv": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Funafuti_airport_-_Fiji_Airways.jpg/960px-Funafuti_airport_-_Fiji_Airways.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Funafuti",
    "sourceUrl": "https://en.wikipedia.org/wiki/Funafuti"
  },
  "history-vu": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Fele%27s_Cave.jpg/960px-Fele%27s_Cave.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Roi Mata",
    "sourceUrl": "https://en.wikipedia.org/wiki/Roi_Mata"
  },
  "history-wf": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/287_Place_Sagato_Soane_le_lendemain_de_la_f%C3%AAte_du_territoire_2017_%2836269295603%29.jpg/960px-287_Place_Sagato_Soane_le_lendemain_de_la_f%C3%AAte_du_territoire_2017_%2836269295603%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mata Utu",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mata_Utu"
  },
  "history-ai": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/La_Loire_%C3%A0_La_Bohalle_par_Cramos.JPG/960px-La_Loire_%C3%A0_La_Bohalle_par_Cramos.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Loire",
    "sourceUrl": "https://en.wikipedia.org/wiki/Loire"
  },
  "history-ag": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Nelson%27s_Dockyard.jpg/960px-Nelson%27s_Dockyard.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Nelson's Dockyard",
    "sourceUrl": "https://en.wikipedia.org/wiki/Nelson%27s_Dockyard"
  },
  "history-bs": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Estatua_de_Ag%C3%BCeyban%C3%A1_II%2C_El_Bravo%2C_en_el_Parque_Monumento_a_Ag%C3%BCeyban%C3%A1_II%2C_El_Bravo%2C_en_Ponce%2C_Puerto_Rico_%28DSC02672C%29.jpg/960px-Estatua_de_Ag%C3%BCeyban%C3%A1_II%2C_El_Bravo%2C_en_el_Parque_Monumento_a_Ag%C3%BCeyban%C3%A1_II%2C_El_Bravo%2C_en_Ponce%2C_Puerto_Rico_%28DSC02672C%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Taíno",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ta%C3%ADno"
  },
  "history-ky": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/South_Channel_Fort.jpg/960px-South_Channel_Fort.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "South Channel Fort",
    "sourceUrl": "https://en.wikipedia.org/wiki/South_Channel_Fort"
  },
  "history-gd": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Main_Mt._Rich_Petroglyph.jpg/960px-Main_Mt._Rich_Petroglyph.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Mt. Rich Petroglyphs",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mt._Rich_Petroglyphs"
  },
  "history-mf": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Coevorden.jpg/960px-Coevorden.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "List of bastion forts",
    "sourceUrl": "https://en.wikipedia.org/wiki/List_of_bastion_forts"
  },
  "history-pm": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Citadel_hill.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Military history of Nova Scotia",
    "sourceUrl": "https://en.wikipedia.org/wiki/Military_history_of_Nova_Scotia"
  },
  "history-sx": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/5/57/Vasco_Da_Gama.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Age of Discovery",
    "sourceUrl": "https://en.wikipedia.org/wiki/Age_of_Discovery"
  },
  "history-vi": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/DSC_9425_%288091112286%29.jpg/960px-DSC_9425_%288091112286%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Wassaw Island",
    "sourceUrl": "https://en.wikipedia.org/wiki/Wassaw_Island"
  },
  "history-fk": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/5/50/Magic_and_Gracie_off_Castle_Garden.jpg/960px-Magic_and_Gracie_off_Castle_Garden.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Maritime history",
    "sourceUrl": "https://en.wikipedia.org/wiki/Maritime_history"
  },
  "site-carthage": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Antonine_Baths_at_Carthage.jpg/960px-Antonine_Baths_at_Carthage.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Baths of Antoninus",
    "sourceUrl": "https://en.wikipedia.org/wiki/Baths_of_Antoninus"
  },
  "tribe-tamim": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c5/%D9%82%D8%B5%D8%B1_%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85_%2868771%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Qasr Ibrahim",
    "sourceUrl": "https://en.wikipedia.org/wiki/Qasr_Ibrahim"
  },
  "history-ye": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%B4%D8%A8%D8%A7%D9%85_%D8%AD%D8%B6%D8%B1%D9%85%D9%88%D8%AA.jpg/960px-%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%B4%D8%A8%D8%A7%D9%85_%D8%AD%D8%B6%D8%B1%D9%85%D9%88%D8%AA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Shibam",
    "sourceUrl": "https://en.wikipedia.org/wiki/Shibam"
  },
  "history-sa": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Masmak_Fort_%2812753717253%29.jpg/960px-Masmak_Fort_%2812753717253%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Al Masmak Palace",
    "sourceUrl": "https://en.wikipedia.org/wiki/Al_Masmak_Palace"
  },
  "history-mr": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/OuadaneOldTown1.jpg/960px-OuadaneOldTown1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Ouadane",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ouadane"
  },
  "history-so": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/9/98/Fakr_Ud_Din_Mosque.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Fakhr al-Din Mosque",
    "sourceUrl": "https://en.wikipedia.org/wiki/Fakhr_al-Din_Mosque"
  },
  "history-km": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Moroni-Harbour.jpg/960px-Moroni-Harbour.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Moroni, Comoros",
    "sourceUrl": "https://en.wikipedia.org/wiki/Moroni,_Comoros"
  },
  "history-gg": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Castle_Cornet%2C_Guernsey.jpg/960px-Castle_Cornet%2C_Guernsey.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Castle Cornet",
    "sourceUrl": "https://en.wikipedia.org/wiki/Castle_Cornet"
  },
  "history-nl": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/KinderdijkMolens02.jpg/960px-KinderdijkMolens02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Kinderdijk",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kinderdijk"
  },
  "history-es": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Sevilla-2-2_%2848040287512%29-edit.jpg/960px-Sevilla-2-2_%2848040287512%29-edit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Alcázar of Seville",
    "sourceUrl": "https://en.wikipedia.org/wiki/Alc%C3%A1zar_of_Seville"
  },
  "history-ng": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Sukur2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Sukur",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sukur"
  },
  "history-re": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Piton_de_la_Fournaise%2C_R%C3%A9union_Island_%28High_Resolution%29.jpg/960px-Piton_de_la_Fournaise%2C_R%C3%A9union_Island_%28High_Resolution%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Piton de la Fournaise",
    "sourceUrl": "https://en.wikipedia.org/wiki/Piton_de_la_Fournaise"
  },
  "history-fo": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Tinganes_57.jpg/960px-Tinganes_57.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Tinganes",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tinganes"
  },
  "history-jm": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Aerial_view_of_Port_Royal_Jamaica.JPG/960px-Aerial_view_of_Port_Royal_Jamaica.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Port Royal",
    "sourceUrl": "https://en.wikipedia.org/wiki/Port_Royal"
  },
  "history-fm": {
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Pohnpei_Island.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "wikiTitle": "Pohnpei",
    "sourceUrl": "https://en.wikipedia.org/wiki/Pohnpei"
  },
  "history-er": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Great_Mosque_%288351473351%29.jpg/960px-Great_Mosque_%288351473351%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Great Mosque of Asmara",
    "sourceUrl": "https://en.wikipedia.org/wiki/Great_Mosque_of_Asmara"
  },
  "history-sr": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Sint-Petrus-en-Pauluskathedraal.jpg/960px-Sint-Petrus-en-Pauluskathedraal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Saint Peter and Paul Cathedral, Paramaribo",
    "sourceUrl": "https://en.wikipedia.org/wiki/Saint_Peter_and_Paul_Cathedral,_Paramaribo"
  },
  "history-zw": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/ZW_Khami_Ruins.JPG/960px-ZW_Khami_Ruins.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "Khami",
    "sourceUrl": "https://en.wikipedia.org/wiki/Khami"
  },
  "site-diriyah": {
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/At-Turaif_District.jpg/960px-At-Turaif_District.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "wikiTitle": "حي الطريف (At-Turaif, Diriyah)",
    "sourceUrl": "https://ar.wikipedia.org/wiki/%D8%AD%D9%8A_%D8%A7%D9%84%D8%B7%D8%B1%D9%8A%D9%81"
  }
};
