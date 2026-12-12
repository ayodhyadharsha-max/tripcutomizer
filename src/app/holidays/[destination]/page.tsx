import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllCatalogPackages } from '@/data/packageCatalog';
import { fetchAllPackagesFromSupabase, getServerCustomPackages } from '@/lib/serverPackageStore';
import { getAllProgrammaticPackages } from '@/data/programmaticPackages';
import { HolidayListingView } from '@/components/holidays/HolidayListingView';
import { AEODirectAnswerBox } from '@/components/holidays/AEODirectAnswerBox';
import { toPackageListingSummary } from '@/lib/packageUtils';

export const revalidate = 300;

function matchPackagesForDestination(rawSlug: string, allCatalog: ReturnType<typeof getAllCatalogPackages>) {
  const slugTokens = rawSlug.split('-');
  const isIntlSlug = [
    'international', 'europe', 'switzerland', 'swiss', 'zurich', 'lucerne', 'interlaken', 'engelberg', 'zermatt', 'st-moritz', 'montreux', 'geneva', 'chur', 'lugano', 'leysin', 'lausanne',
    'france', 'paris', 'lyon', 'reims', 'strasbourg', 'ajaccio', 'corsica', 'chambery', 'rouen', 'lourdes', 'andorra',
    'london', 'united-kingdom', 'scotland', 'england', 'britain', 'edinburgh', 'glasgow', 'manchester', 'birmingham', 'coventry', 'durham', 'inverness', 'windermere', 'cardiff', 'liverpool', 'belfast', 'dublin', 'cork', 'limerick', 'galway', 'ireland',
    'germany', 'mannheim', 'berlin', 'frankfurt', 'munich', 'cologne', 'freiburg', 'hannover', 'dusseldorf', 'stuttgart',
    'austria', 'innsbruck', 'salzburg', 'vienna', 'hungary', 'budapest', 'belgium', 'brussels', 'netherlands', 'amsterdam',
    'italy', 'vatican', 'rome', 'florence', 'venice', 'milan', 'naples', 'sorrento', 'padova', 'siena', 'genoa', 'verona', 'arezzo', 'perugia', 'chiasso',
    'prague', 'czech', 'spain', 'madrid', 'barcelona', 'girona', 'valencia', 'granada', 'seville', 'zaragoza', 'ibiza', 'tenerife', 'portugal', 'lisbon', 'porto', 'albufeira', 'evora', 'fatima',
    'athens', 'mykonos', 'santorini', 'kalambaka', 'istanbul', 'balkans', 'croatia', 'zagreb', 'dubrovnik', 'sarajevo', 'tirana', 'ohrid',
    'scandinavia', 'nordic', 'norway', 'sweden', 'finland', 'iceland', 'denmark', 'estonia', 'lapland', 'oslo', 'tromso', 'bergen', 'bodo', 'svolvaer', 'voss', 'geilo', 'stavanger', 'narvik', 'kiruna', 'stockholm', 'helsinki', 'rovaniemi', 'saariselka', 'oulu', 'turku', 'copenhagen', 'aarhus', 'reykjavik', 'akureyri', 'myvatn', 'egilsstadir', 'tallinn', 'dubai',
    'abu-dhabi', 'sharjah', 'ras-al-khaimah', 'fujairah', 'al-ain', 'yas-island',
    'oman', 'muscat', 'jabal-akhdar', 'nizwa', 'wahiba', 'qatar', 'doha', 'alula', 'saudi-arabia', 'jeddah', 'riyadh', 'abha',
    'cairo', 'egypt', 'nile-river', 'hurghada', 'luxor', 'aswan', 'alexandria', 'esna', 'abu-simbel', 'bali', 'indonesia', 'ubud', 'seminyak', 'kuta', 'nusa-penida', 'nusa-lembongan', 'gili', 'lombok', 'komodo', 'canggu', 'hong-kong', 'macau', 'shenzhen', 'china', 'shanghai', 'beijing', 'thailand', 'phuket', 'krabi', 'phi-phi', 'pattaya', 'bangkok', 'hua-hin', 'khao-lak', 'koh-samui', 'koh-samet', 'ko-lanta', 'chiang-mai', 'chiang-rai', 'laos', 'luang-prabang', 'singapore', 'singapore-cruise', 'maldives', 'hulhumale', 'maafushi', 'south-ari-atoll',
    'georgia', 'tbilisi', 'batumi', 'gudauri', 'borjomi', 'kutaisi', 'japan', 'tokyo', 'osaka', 'kyoto', 'hiroshima', 'hakone', 'sapporo', 'fukuoka', 'nagoya', 'kanazawa', 'takayama', 'kawaguchiko', 'hokkaido', 'kobe', 'mount-koya', 'matsumoto', 'hamamatsu', 'otaru', 'asahikawa', 'sendai', 'morioka', 'odawara', 'nagano', 'okayama', 'matsuyama', 'toyama', 'ikaho', 'kyushu', 'tohoku',
    'south-korea', 'korea', 'seoul', 'busan', 'jeju', 'daegu', 'taiwan', 'taipei', 'malaysia',
    'kuala-lumpur', 'genting', 'langkawi', 'penang', 'johor-bahru', 'port-dickson', 'cameron-highlands', 'kota-kinabalu', 'perth', 'vietnam', 'hanoi', 'da-nang', 'danang', 'ho-chi-minh-city', 'ho-chi-minh', 'saigon', 'phu-quoc', 'ha-long', 'halong', 'hoi-an', 'sapa', 'dalat', 'hue', 'cambodia', 'siem-reap', 'phnom-penh', 'angkor-wat', 'pak-beng', 'vientiane', 'vang-vieng', 'philippines', 'manila', 'cebu', 'boracay', 'bohol', 'puerto-princesa', 'el-nido', 'palawan', 'nepal', 'kathmandu', 'pokhara', 'nagarkot', 'chitwan', 'muktinath', 'armenia', 'yerevan',
    'azerbaijan', 'baku', 'gabala', 'sheki', 'almaty', 'kazakhstan', 'tashkent', 'samarkand', 'bukhara', 'uzbekistan', 'south-africa', 'southafrica',
    'kruger', 'kruger-national-park', 'kenya', 'tanzania', 'morocco', 'zimbabwe', 'africa', 'nairobi', 'masai-mara', 'amboseli', 'lake-naivasha', 'lake-elementaita', 'lake-nakuru', 'mt-kenya', 'tsavo', 'diani-beach', 'samburu', 'ol-pejeta', 'aberdare', 'serengeti', 'ngorongoro', 'arusha', 'zanzibar', 'johannesburg', 'sun-city', 'port-elizabeth', 'cape-town', 'mossel-bay', 'victoria-falls', 'marrakech', 'casablanca', 'tangier', 'rabat', 'safi', 'agadir',
    'jordan', 'amman', 'petra', 'dead-sea', 'wadi-rum', 'aqaba', 'jerash',
    'cappadocia', 'antalya', 'kusadasi', 'marmaris', 'nigde', 'ankara', 'safranbolu', 'konya', 'pamukkale', 'ephesus',
    'australia', 'sydney', 'melbourne', 'gold-coast', 'cairns', 'brisbane', 'canberra', 'hamilton-island', 'byron-bay', 'tangalooma', 'sunshine-coast', 'yarra-valley', 'phillip-island', 'mornington', 'geelong', 'hunter-valley', 'port-stephens', 'kiama', 'wollongong', 'coffs-harbour', 'alice-springs', 'perth', 'new-zealand', 'auckland', 'rotorua', 'queenstown', 'twizel', 'christchurch', 'wellington', 'fiji', 'nadi', 'denarau', 'denarau-island', 'turkey', 'greece', 'mauritius', 'seychelles', 'mahe-island', 'praslin', 'praslin-island',
    'sri-lanka', 'colombo', 'kandy', 'bentota', 'nuwara-eliya', 'yala', 'galle', 'mirissa', 'sigiriya', 'dambulla', 'negombo', 'trincomalee', 'anuradhapura',
    'canada', 'toronto', 'niagara-falls', 'ottawa', 'montreal', 'quebec', 'vancouver', 'banff', 'lake-louise', 'jasper', 'whistler', 'victoria', 'yellowknife', 'bhutan', 'thimphu', 'thimpu', 'paro', 'punakha', 'phuentsholing',
    'united-states', 'america', 'california', 'florida', 'hawaii', 'east-coast', 'west-coast', 'new-york', 'washington-dc', 'harrisburg', 'las-vegas', 'los-angeles', 'san-luis-obispo', 'san-francisco', 'orlando', 'philadelphia', 'honolulu', 'miami', 'chicago', 'seattle', 'new-orleans', 'san-diego', 'anaheim', 'buena-park', 'boston',
    'antarctica', 'ushuaia', 'south-georgia', 'falkland', 'russia', 'moscow', 'st-petersburg', 'murmansk', 'kazan', 'irkutsk', 'lake-baikal', 'sochi',
    'south-america', 'brazil', 'rio-de-janeiro', 'iguazu', 'manaus', 'salvador', 'peru', 'lima', 'cusco', 'sacred-valley', 'machu-picchu', 'puno', 'lake-titicaca',
    'argentina', 'buenos-aires', 'mendoza', 'el-calafate', 'patagonia', 'bariloche', 'chile', 'santiago', 'atacama', 'easter-island', 'torres-del-paine', 'vina-del-mar',
    'mexico', 'mexico-city', 'cancun', 'riviera-maya', 'tulum', 'oaxaca', 'los-cabos', 'costa-rica', 'san-jose', 'arenal', 'monteverde', 'manuel-antonio', 'cuba', 'havana', 'varadero', 'vinales', 'bahamas', 'nassau', 'exuma', 'jamaica', 'montego-bay', 'ocho-rios',
    'poland', 'warsaw', 'krakow', 'gdansk', 'wroclaw', 'romania', 'bucharest', 'brasov', 'transylvania', 'bulgaria', 'sofia', 'plovdiv', 'slovakia', 'bratislava', 'slovenia', 'ljubljana', 'bled', 'montenegro', 'kotor', 'budva', 'split', 'hvar', 'plitvice',
    'kyrgyzstan', 'bishkek', 'issyk-kul', 'karakol', 'mongolia', 'ulaanbaatar', 'gobi-desert', 'terelj', 'tajikistan', 'dushanbe', 'pamir',
    'namibia', 'windhoek', 'sossusvlei', 'etosha', 'botswana', 'okavango', 'chobe', 'maun', 'madagascar', 'antananarivo', 'nosy-be', 'morondava', 'tunisia', 'tunis', 'hammamet', 'douz', 'ethiopia', 'addis-ababa', 'lalibela', 'gondar',
    'chefchaouen', 'essaouira', 'waitomo', 'milford-sound', 'mount-cook', 'wanaka', 'franz-josef', 'paihia', 'mamanuca', 'coral-coast', 'yasawa',
    'jiufen', 'sun-moon-lake', 'taroko', 'alishan', 'kaohsiung', 'kenting', 'xian', 'guilin', 'zhangjiajie', 'chengdu', 'lake-sevan', 'dilijan', 'tatev', 'gyumri'
  ].some((s) => rawSlug.includes(s)) || ['uk', 'uae', 'nz', 'usa', 'nice', 'wales', 'fes', 'george'].some((code) => slugTokens.includes(code));

  const isDomesticSlug = [
    'india', 'auli', 'chopta', 'tungnath', 'deoria-tal', 'nainital', 'manali', 'shimla', 'kashmir', 'srinagar', 'gulmarg', 'pahalgam', 'sonmarg', 'patnitop',
    'leh', 'ladakh', 'nubra', 'nubra-valley', 'pangong', 'pangong-tso', 'tso-moriri', 'hanle', 'zanskar', 'kargil', 'khardungla', 'ayodhya', 'varanasi', 'kedarnath', 'badrinath', 'gangotri', 'yamunotri', 'char-dham', 'valley-of-flowers', 'hemkund',
    'rajasthan', 'jaipur', 'udaipur', 'jodhpur', 'jaisalmer', 'mount-abu', 'mountabu', 'pushkar', 'ajmer', 'ranthambore', 'ranthambhore', 'kumbhalgarh', 'kumbalgarh', 'khatu', 'khatu-shyam', 'khatushyam', 'jawai', 'bikaner', 'chittorgarh', 'nathdwara', 'neemrana', 'sariska', 'alwar', 'bharatpur', 'goa', 'kerala', 'munnar', 'alleppey', 'alappuzha', 'thekkady', 'wayanad', 'kovalam', 'poovar', 'varkala', 'kumarakom', 'cochin', 'kochi', 'athirappilly', 'guruvayur', 'guruvayoor', 'trivandrum', 'thiruvananthapuram', 'marari', 'vagamon', 'bekal', 'coorg',
    'meghalaya', 'shillong', 'kaziranga', 'sikkim', 'darjeeling', 'kutch', 'dwarka',
    'somnath', 'amritsar', 'puri', 'rameshwaram', 'tirupati', 'shirdi', 'vaishno-devi', 'jammu', 'katra',
    'himachal', 'uttarakhand', 'gujarat', 'up', 'uttar-pradesh', 'north-east', 'himalayas',
    'mathura', 'vrindavan', 'ayodhya-varanasi', 'mathura-vrindavan', 'prayagraj', 'kashi', 'agra', 'lucknow', 'gorakhpur', 'mukteshwar', 'kushinagar', 'deoghar', 'tamilnadu', 'tamil-nadu', 'coonoor', 'puducherry', 'pondicherry', 'yercaud', 'vellore', 'tiruchirappalli', 'mahabalipuram', 'kanchipuram', 'south-india', 'karnataka',
    'coorg', 'chikmagalur', 'sakleshpur', 'bangalore', 'bengaluru', 'murudeshwar', 'gokarna',
    'maharashtra', 'wildlife', 'andaman', 'nicobar', 'port-blair', 'portblair', 'havelock', 'swaraj-dweep', 'neil-island', 'neilisland', 'shaheed-dweep', 'baratang', 'ross-island', 'ooty', 'kodaikanal', 'madurai', 'kanyakumari',
    'mysore', 'kabini', 'hampi', 'spiti', 'kaza', 'kinnaur', 'kalpa', 'chitkul', 'chandratal', 'tirthan', 'jibhi', 'shoja', 'barot', 'dharamshala', 'dalhousie', 'kasol', 'rishikesh',
    'mussoorie', 'haridwar', 'lansdowne', 'chakrata', 'binsar', 'lonavala', 'mahabaleshwar', 'andhra', 'andhra-pradesh', 'visakhapatnam', 'vizag', 'araku', 'lambasingi', 'gandikota', 'vijayawada', 'hyderabad', 'telangana', 'warangal', 'srisailam',
    'madhya-pradesh', 'mp', 'kanha', 'bandhavgarh', 'chitrakoot', 'khajuraho', 'panna', 'jabalpur',
    'odisha', 'orissa', 'bhubaneswar', 'konark', 'chilika', 'mizoram', 'aizawl', 'reiek', 'champhai', 'cherrapunji', 'dawki', 'mawlynnong',
    'punjab', 'amritsar', 'chandigarh', 'ludhiana', 'patiala', 'tripura', 'agartala', 'unakoti', 'neermahal', 'assam', 'guwahati', 'majuli', 'manas',
    'bihar', 'patna', 'bodh-gaya', 'rajgir', 'nalanda', 'jharkhand', 'ranchi', 'netarhat', 'betla', 'patratu', 'jamshedpur',
    'chhattisgarh', 'raipur', 'jagdalpur', 'chitrakote', 'bastar', 'mainpat', 'manipur', 'imphal', 'loktak', 'nagaland', 'kohima', 'dimapur', 'dzukou', 'khonoma', 'haryana', 'kurukshetra', 'morni', 'morni-hills', 'damdama', 'pinjore',
    'west-bengal', 'kolkata', 'digha', 'mandarmani', 'tajpur', 'sundarbans', 'shantiniketan', 'bishnupur', 'dooars', 'siliguri', 'kalimpong', 'bengal', 'gangtok', 'pelling', 'lachung', 'lachen', 'zuluk', 'namchi', 'kurseong', 'gurudongmar', 'yumthang', 'nathula',
    'delhi', 'new-delhi', 'newdelhi', 'gurgaon', 'gurugram', 'ncr', 'noida', 'lakshadweep', 'agatti', 'bangaram', 'thinnakara', 'kavaratti', 'minicoy', 'kadmat', 'daman', 'diu', 'daman-and-diu', 'daman-diu', 'silvassa', 'dadra', 'corbett', 'jim-corbett', 'ranikhet', 'kausani', 'almora', 'kainchi-dham', 'kainchidham', 'dehradun', 'dhanaulti', 'landour',
    'pachmarhi', 'ujjain', 'omkareshwar', 'orchha', 'maheshwar', 'mandu', 'bhedaghat', 'indore', 'bhopal', 'sanchi', 'gwalior', 'kuno', 'chanderi', 'pench',
    'ajanta', 'ellora', 'ajanta-ellora', 'aurangabad', 'nashik', 'lonar', 'trimbakeshwar', 'bhandardara', 'tarkarli', 'ganpatipule', 'kolhapur', 'badami', 'pattadakal', 'udupi', 'dandeli', 'jog-falls', 'agumbe',
    'statue-of-unity', 'kevadia', 'saputara', 'vadodara', 'dholavira', 'mandvi', 'gopalpur', 'daringbadi', 'simlipal',
    'doodhpathri', 'gurez', 'bhaderwah', 'lolab', 'bangus', 'yousmarg', 'kasauli', 'bir-billing', 'bir', 'khajjiar',
    'ziro', 'tawang', 'bum-la', 'chettinad', 'karaikudi', 'sarnath', 'dudhwa', 'chaukori', 'munsiyari',
    'himachal-pradesh', 'jammu-and-kashmir', 'dadra-and-nagar-haveli', 'dadra-and-nagar-haveli-and-daman-and-diu', 'andaman-and-nicobar', 'andaman-nicobar'
  ].some((s) => rawSlug.includes(s));

  const STATE_UT_CANONICAL_MAP: Record<string, string> = {
    'andhra-pradesh': 'andhra-pradesh', 'andhra': 'andhra-pradesh',
    'arunachal-pradesh': 'arunachal-pradesh', 'arunachal': 'arunachal-pradesh',
    'assam': 'assam',
    'bihar': 'bihar',
    'chhattisgarh': 'chhattisgarh',
    'goa': 'goa',
    'gujarat': 'gujarat',
    'haryana': 'haryana',
    'himachal-pradesh': 'himachal-pradesh', 'himachal': 'himachal-pradesh',
    'jharkhand': 'jharkhand',
    'karnataka': 'karnataka',
    'kerala': 'kerala',
    'madhya-pradesh': 'madhya-pradesh', 'mp': 'madhya-pradesh',
    'maharashtra': 'maharashtra',
    'manipur': 'manipur',
    'meghalaya': 'meghalaya',
    'mizoram': 'mizoram',
    'nagaland': 'nagaland',
    'odisha': 'odisha', 'orissa': 'odisha',
    'punjab': 'punjab',
    'rajasthan': 'rajasthan',
    'sikkim': 'sikkim',
    'tamil-nadu': 'tamil-nadu', 'tamilnadu': 'tamil-nadu',
    'telangana': 'telangana',
    'tripura': 'tripura',
    'uttar-pradesh': 'uttar-pradesh', 'up': 'uttar-pradesh',
    'uttarakhand': 'uttarakhand', 'uk': 'uttarakhand',
    'west-bengal': 'west-bengal', 'bengal': 'west-bengal',
    'andaman': 'andaman', 'andaman-and-nicobar': 'andaman', 'andaman-nicobar': 'andaman', 'nicobar': 'andaman',
    'chandigarh': 'chandigarh',
    'daman-and-diu': 'daman-and-diu', 'daman-diu': 'daman-and-diu', 'dadra-and-nagar-haveli': 'daman-and-diu', 'dadra-and-nagar-haveli-and-daman-and-diu': 'daman-and-diu',
    'delhi': 'delhi', 'new-delhi': 'delhi', 'newdelhi': 'delhi', 'ncr': 'delhi',
    'jammu-and-kashmir': 'jammu-and-kashmir', 'kashmir': 'jammu-and-kashmir', 'jammu': 'jammu-and-kashmir',
    'ladakh': 'ladakh',
    'lakshadweep': 'lakshadweep',
    'puducherry': 'puducherry', 'pondicherry': 'puducherry', 'pondy': 'puducherry',
  };
  const canonicalStateSlug = STATE_UT_CANONICAL_MAP[rawSlug];

  return allCatalog.filter((p) => {
    // Strictly isolate international vs domestic routes
    if (isIntlSlug && !p.isInternational) return false;
    if (isDomesticSlug && p.isInternational) return false;

    const dSlug = p.destinationSlug.toLowerCase();
    const dest = p.destination.toLowerCase();
    const name = p.name.toLowerCase();
    const region = p.region.toLowerCase();
    const country = p.country.toLowerCase();
    const state = (p.state || '').toLowerCase();
    const stateSlug = (p.stateSlug || '').toLowerCase();

    // Direct Category match
    if (rawSlug === 'international' && p.isInternational) return true;
    if (rawSlug === 'india' && !p.isInternational) return true;

    // Cross-state & City-to-State / UT Rollup Match (e.g., Ujjain -> MP, Gorakhpur + Patna -> UP & Bihar)
    if (canonicalStateSlug && !p.isInternational) {
      if (p.coveredStateSlugs && p.coveredStateSlugs.includes(canonicalStateSlug)) {
        return true;
      }
      if (stateSlug === canonicalStateSlug) {
        return true;
      }
    }

    // 1. Ayodhya & Varanasi multi-city package matching
    if (rawSlug === 'ayodhya-varanasi' || rawSlug === 'varanasi-ayodhya') {
      if (dSlug === 'ayodhya' || dSlug === 'varanasi' || dest.includes('ayodhya') || dest.includes('varanasi') || name.includes('ayodhya') || name.includes('varanasi')) return true;
    }

    // 2. Mathura & Vrindavan pilgrimage matching
    if (rawSlug === 'mathura-vrindavan' || rawSlug === 'vrindavan-mathura' || rawSlug === 'mathura' || rawSlug === 'vrindavan') {
      if (dSlug === 'mathura' || dest.includes('mathura') || dest.includes('vrindavan') || name.includes('mathura') || name.includes('vrindavan') || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes('mathura') || c.toLowerCase().includes('vrindavan')))) return true;
    }

    // 3. Europe, Switzerland, Italy, France, UK & Schengen Countries/Cities
    const EURO_COUNTRY_SLUGS = ['europe', 'switzerland', 'italy', 'france', 'united-kingdom', 'uk', 'scotland', 'england', 'wales', 'britain', 'netherlands', 'belgium', 'germany', 'austria', 'czech-republic', 'hungary', 'spain', 'portugal', 'ireland', 'andorra', 'greece', 'turkey', 'croatia', 'balkans', 'scandinavia', 'norway', 'sweden', 'finland', 'iceland', 'denmark', 'estonia', 'poland', 'romania', 'bulgaria', 'slovakia', 'slovenia', 'montenegro', 'bosnia', 'albania', 'north-macedonia'];
    const SWISS_CITIES = ['zurich', 'lucerne', 'interlaken', 'engelberg', 'zermatt', 'st-moritz', 'montreux', 'geneva', 'chur', 'lugano', 'leysin', 'lausanne', 'jungfraujoch', 'bern'];
    const ITALY_CITIES = ['rome', 'florence', 'venice', 'milan', 'naples', 'sorrento', 'padova', 'siena', 'genoa', 'verona', 'arezzo', 'perugia', 'chiasso'];
    const UK_CITIES = ['london', 'liverpool', 'manchester', 'edinburgh', 'glasgow', 'inverness', 'coventry', 'durham', 'windermere', 'cardiff', 'birmingham', 'belfast'];
    const IRELAND_CITIES = ['dublin', 'cork', 'limerick', 'galway', 'belfast'];
    const FRANCE_CITIES = ['paris', 'nice', 'reims', 'strasbourg', 'ajaccio', 'lyon', 'chambery', 'rouen', 'tours', 'lourdes'];
    const PORTUGAL_CITIES = ['lisbon', 'porto', 'albufeira', 'evora', 'fatima'];
    const SPAIN_CITIES = ['madrid', 'barcelona', 'girona-costa-brava', 'girona', 'valencia', 'granada', 'seville', 'zaragoza', 'ibiza', 'tenerife'];
    const GERMANY_CITIES = ['mannheim', 'berlin', 'frankfurt', 'munich', 'cologne', 'freiburg', 'hannover', 'dusseldorf', 'stuttgart'];
    const GREECE_CITIES = ['athens', 'mykonos', 'santorini', 'kalambaka'];
    const BALKAN_CITIES = ['zagreb', 'sarajevo', 'dubrovnik', 'tirana', 'ohrid'];
    const NORDIC_CITIES = ['oslo', 'tromso', 'bergen', 'bodo', 'svolvaer', 'voss', 'geilo', 'stavanger', 'narvik', 'kiruna', 'stockholm', 'helsinki', 'rovaniemi', 'saariselka-lapland', 'saariselka', 'oulu', 'turku', 'copenhagen', 'aarhus', 'reykjavik', 'akureyri', 'myvatn', 'egilsstadir', 'tallinn'];
    const EURO_CITIES = [
      ...SWISS_CITIES, ...ITALY_CITIES, ...UK_CITIES, ...IRELAND_CITIES, ...FRANCE_CITIES, ...PORTUGAL_CITIES, ...SPAIN_CITIES, ...GERMANY_CITIES, ...GREECE_CITIES, ...BALKAN_CITIES, ...NORDIC_CITIES,
      'dublin', 'amsterdam', 'brussels', 'innsbruck', 'salzburg', 'vienna', 'prague', 'budapest', 'istanbul', 'andorra'
    ];
    if (rawSlug === 'europe') {
      if (
        dSlug === 'europe' || region.includes('europe') ||
        (p.coveredStateSlugs && p.coveredStateSlugs.some(s => EURO_COUNTRY_SLUGS.includes(s)))
      ) return true;
    }
    if (rawSlug === 'switzerland' || rawSlug === 'swiss') {
      if (
        dSlug === 'switzerland' || dSlug === 'europe' || country.includes('switzerland') ||
        dest.includes('switzerland') || name.includes('swiss') || name.includes('switzerland') ||
        (p.coveredStateSlugs && p.coveredStateSlugs.includes('switzerland')) ||
        (p.citySlugs && SWISS_CITIES.some(c => p.citySlugs!.includes(c)))
      ) return true;
    }
    if (rawSlug === 'italy') {
      if (
        dSlug === 'italy' || country.includes('italy') || dest.includes('italy') || name.includes('italy') || name.includes('italian') ||
        (p.coveredStateSlugs && p.coveredStateSlugs.includes('italy')) ||
        (p.citySlugs && ITALY_CITIES.some(c => p.citySlugs!.includes(c)))
      ) return true;
    }
    if (['united-kingdom', 'uk', 'england', 'britain', 'great-britain', 'scotland', 'wales'].includes(rawSlug)) {
      const targetUk = rawSlug === 'scotland' ? ['edinburgh', 'glasgow', 'inverness'] : rawSlug === 'wales' ? ['cardiff'] : UK_CITIES;
      if (
        dSlug === 'united-kingdom' || country.includes('united kingdom') || name.includes('united kingdom') || name.includes('britain') || name.includes(rawSlug) ||
        (rawSlug !== 'scotland' && rawSlug !== 'wales' && p.coveredStateSlugs && p.coveredStateSlugs.includes('united-kingdom')) ||
        (p.citySlugs && targetUk.some(c => p.citySlugs!.includes(c)))
      ) return true;
    }
    if (['france', 'corsica', 'portugal', 'spain', 'ireland', 'netherlands', 'belgium', 'germany', 'austria', 'czech', 'czech-republic', 'hungary', 'croatia', 'balkans', 'vatican', 'andorra', 'scandinavia', 'nordic', 'norway', 'sweden', 'finland', 'iceland', 'denmark', 'estonia', 'lapland'].includes(rawSlug)) {
      const targetMap: Record<string, string[]> = {
        france: FRANCE_CITIES,
        corsica: ['ajaccio'],
        portugal: PORTUGAL_CITIES,
        spain: SPAIN_CITIES,
        ireland: IRELAND_CITIES,
        netherlands: ['amsterdam'],
        belgium: ['brussels'],
        germany: GERMANY_CITIES,
        austria: ['innsbruck', 'salzburg', 'vienna'],
        czech: ['prague'],
        'czech-republic': ['prague'],
        hungary: ['budapest'],
        croatia: ['zagreb', 'dubrovnik'],
        balkans: BALKAN_CITIES,
        andorra: ['andorra'],
        scandinavia: NORDIC_CITIES,
        nordic: NORDIC_CITIES,
        norway: ['oslo', 'tromso', 'bergen', 'bodo', 'svolvaer', 'voss', 'geilo', 'stavanger', 'narvik'],
        sweden: ['stockholm', 'kiruna'],
        finland: ['helsinki', 'rovaniemi', 'saariselka-lapland', 'saariselka', 'oulu', 'turku'],
        lapland: ['rovaniemi', 'saariselka-lapland', 'saariselka'],
        iceland: ['reykjavik', 'akureyri', 'myvatn', 'egilsstadir'],
        denmark: ['copenhagen', 'aarhus'],
        estonia: ['tallinn'],
      };
      const kwList = targetMap[rawSlug] || [rawSlug];
      if (
        dSlug === rawSlug || country.includes(rawSlug) || name.includes(rawSlug) ||
        (p.coveredStateSlugs && p.coveredStateSlugs.includes(rawSlug)) ||
        (p.citySlugs && kwList.some(c => p.citySlugs!.includes(c)))
      ) return true;
    }
    if (EURO_CITIES.includes(rawSlug)) {
      const cleanCityKw = rawSlug.replace(/-/g, ' ');
      if (
        dSlug === rawSlug || dest.includes(cleanCityKw) || name.includes(cleanCityKw) ||
        (p.citySlugs && p.citySlugs.includes(rawSlug)) ||
        (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(cleanCityKw)))
      ) return true;
    }

    // 4. East Asia (Japan, South Korea, Taiwan) & Canada
    const JAPAN_CITIES = ['tokyo', 'osaka', 'kyoto', 'hiroshima', 'hakone', 'sapporo', 'fukuoka', 'nagoya', 'kanazawa', 'takayama', 'kawaguchiko', 'hokkaido', 'kobe', 'mount-koya', 'matsumoto', 'hamamatsu', 'otaru', 'asahikawa', 'sendai', 'morioka', 'odawara', 'nagano', 'okayama', 'matsuyama', 'toyama', 'ikaho', 'kyushu', 'tohoku'];
    const KOREA_CITIES = ['seoul', 'busan', 'jeju', 'daegu'];
    const CANADA_CITIES = ['toronto', 'niagara-falls-ca', 'niagara-falls', 'ottawa', 'montreal', 'quebec-city', 'vancouver', 'banff'];
    if (['japan', ...JAPAN_CITIES].includes(rawSlug)) {
      if (rawSlug === 'japan') {
        if (dSlug === 'japan' || dest.includes('japan') || country.includes('japan') || name.includes('japan') || (p.coveredStateSlugs && p.coveredStateSlugs.includes('japan')) || (p.citySlugs && JAPAN_CITIES.some(c => p.citySlugs!.includes(c)))) return true;
      } else {
        const kw = rawSlug.replace(/-/g, ' ');
        if (dSlug === rawSlug || dest.includes(kw) || name.includes(kw) || (p.citySlugs && p.citySlugs.includes(rawSlug)) || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(kw)))) return true;
      }
    }
    if (['south-korea', 'korea', ...KOREA_CITIES].includes(rawSlug)) {
      if (rawSlug === 'south-korea' || rawSlug === 'korea') {
        if (dSlug === 'south-korea' || country.includes('korea') || dest.includes('korea') || name.includes('korea') || name.includes('seoul') || (p.coveredStateSlugs && p.coveredStateSlugs.includes('south-korea')) || (p.citySlugs && KOREA_CITIES.some(c => p.citySlugs!.includes(c)))) return true;
      } else {
        if (dSlug === rawSlug || dest.includes(rawSlug) || name.includes(rawSlug) || (p.citySlugs && p.citySlugs.includes(rawSlug)) || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(rawSlug)))) return true;
      }
    }
    if (rawSlug === 'taiwan' || rawSlug === 'taipei') {
      if (dSlug === 'taiwan' || country.includes('taiwan') || dest.includes('taiwan') || dest.includes('taipei') || name.includes('taiwan') || (p.coveredStateSlugs && p.coveredStateSlugs.includes('taiwan')) || (p.citySlugs && p.citySlugs.includes('taipei'))) return true;
    }
    if (['canada', ...CANADA_CITIES].includes(rawSlug)) {
      if (rawSlug === 'canada') {
        if (dSlug === 'canada' || country.includes('canada') || dest.includes('canada') || name.includes('canada') || (p.coveredStateSlugs && p.coveredStateSlugs.includes('canada'))) return true;
      } else {
        const kw = rawSlug.replace(/-/g, ' ');
        if (dSlug === rawSlug || dest.includes(kw) || name.includes(kw) || (p.citySlugs && p.citySlugs.includes(rawSlug)) || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(kw)))) return true;
      }
    }
    const USA_CITIES = ['new-york', 'washington-dc', 'harrisburg', 'niagara-falls-ny', 'niagara-falls', 'las-vegas', 'los-angeles', 'san-luis-obispo', 'san-francisco', 'orlando', 'philadelphia', 'honolulu', 'miami', 'chicago', 'seattle', 'new-orleans-la', 'new-orleans', 'san-diego', 'anaheim', 'buena-park', 'boston'];
    if (['usa', 'united-states', 'america', 'california', 'florida', 'hawaii', 'east-coast', 'west-coast', ...USA_CITIES].includes(rawSlug)) {
      if (['usa', 'united-states', 'america'].includes(rawSlug)) {
        if (dSlug === 'usa' || country.includes('usa') || country.includes('united states') || dest.includes('usa') || name.includes('usa') || (p.coveredStateSlugs && p.coveredStateSlugs.includes('usa')) || (p.citySlugs && USA_CITIES.some(c => p.citySlugs!.includes(c)))) return true;
      } else if (rawSlug === 'california') {
        if (name.includes('california') || name.includes('west coast') || (p.citySlugs && ['los-angeles', 'san-francisco', 'san-diego', 'san-luis-obispo', 'anaheim-buena-park'].some(c => p.citySlugs!.includes(c)))) return true;
      } else if (rawSlug === 'florida') {
        if (name.includes('florida') || (p.citySlugs && ['orlando', 'miami'].some(c => p.citySlugs!.includes(c)))) return true;
      } else if (rawSlug === 'hawaii') {
        if (name.includes('hawai') || (p.citySlugs && p.citySlugs.includes('honolulu'))) return true;
      } else {
        const kw = rawSlug.replace(/-/g, ' ');
        if (dSlug === rawSlug || dest.includes(kw) || name.includes(kw) || (p.citySlugs && p.citySlugs.some(c => c.includes(rawSlug))) || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(kw)))) return true;
      }
    }

    // 5. Africa (Kenya, Tanzania, Morocco, South Africa & Victoria Falls)
    const AFRICA_CITIES = [
      'nairobi', 'masai-mara', 'lake-naivasha', 'amboseli', 'lake-elementaita', 'lake-nakuru', 'mt-kenya', 'tsavo-west', 'diani-beach', 'samburu', 'ol-pejeta-conservancy', 'aberdare-national-park',
      'serengeti', 'ngorongoro', 'arusha', 'zanzibar',
      'johannesburg', 'sun-city', 'port-elizabeth', 'george', 'cape-town', 'mossel-bay', 'kruger-national-park', 'victoria-falls',
      'marrakech', 'casablanca', 'fes', 'tangier', 'rabat', 'safi', 'agadir'
    ];
    if (['africa', 'south-africa', 'southafrica', 'kruger', 'kenya', 'tanzania', 'morocco', 'zimbabwe', ...AFRICA_CITIES].includes(rawSlug)) {
      const targetAfricaKey = rawSlug === 'southafrica' || rawSlug === 'kruger' ? 'south-africa' : rawSlug.replace(/-/g, ' ');
      if (rawSlug === 'africa') {
        if (region.includes('africa') || (p.coveredStateSlugs && p.coveredStateSlugs.some(s => ['kenya', 'tanzania', 'morocco', 'south-africa', 'zimbabwe', 'egypt'].includes(s)))) return true;
      } else if (['south-africa', 'southafrica', 'kruger', 'kenya', 'tanzania', 'morocco', 'zimbabwe'].includes(rawSlug)) {
        const stSlug = rawSlug === 'southafrica' || rawSlug === 'kruger' ? 'south-africa' : rawSlug;
        if (
          dSlug === stSlug || country.includes(stSlug.replace(/-/g, ' ')) || dest.includes(stSlug.replace(/-/g, ' ')) || name.includes(stSlug.replace(/-/g, ' ')) ||
          (p.coveredStateSlugs && p.coveredStateSlugs.includes(stSlug))
        ) return true;
      } else {
        if (
          dSlug === rawSlug || dest.includes(targetAfricaKey) || name.includes(targetAfricaKey) ||
          (p.citySlugs && p.citySlugs.includes(rawSlug)) ||
          (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(targetAfricaKey)))
        ) return true;
      }
    }

    // 6. Greece, Turkey & Mediterranean
    const TURKEY_CITIES = ['istanbul', 'cappadocia', 'antalya', 'kusadasi', 'marmaris', 'nigde', 'ankara', 'safranbolu', 'konya', 'pamukkale', 'ephesus'];
    if (rawSlug === 'greece') {
      if (
        dSlug === 'greece' || country.includes('greece') || dest.includes('greece') || name.includes('greece') ||
        (p.coveredStateSlugs && p.coveredStateSlugs.includes('greece')) ||
        (p.citySlugs && ['athens', 'mykonos', 'santorini', 'kalambaka'].some(c => p.citySlugs!.includes(c)))
      ) return true;
    }
    if (['turkey', 'turkey-greece', ...TURKEY_CITIES].includes(rawSlug)) {
      const cleanTrKw = rawSlug.replace(/-/g, ' ');
      if (rawSlug === 'turkey' || rawSlug === 'turkey-greece') {
        if (
          dSlug === 'turkey' || country.includes('turkey') || country.includes('turkiye') || dest.includes('turkey') || name.includes('turkey') || name.includes('turkiye') || name.includes('turkish') ||
          (rawSlug === 'turkey-greece' && (country.includes('greece') || dSlug === 'greece')) ||
          (p.coveredStateSlugs && p.coveredStateSlugs.includes('turkey')) ||
          (p.citySlugs && TURKEY_CITIES.some(c => p.citySlugs!.includes(c)))
        ) return true;
      } else {
        if (
          dSlug === rawSlug || dest.includes(cleanTrKw) || name.includes(cleanTrKw) ||
          (p.citySlugs && p.citySlugs.includes(rawSlug)) ||
          (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(cleanTrKw)))
        ) return true;
      }
    }

    // 7. Australia, New Zealand & Fiji
    const AUSTRALIA_CITIES = [
      'sydney', 'melbourne', 'gold-coast', 'cairns', 'brisbane', 'canberra', 'hamilton-island',
      'byron-bay', 'tangalooma', 'sunshine-coast', 'yarra-valley', 'phillip-island', 'mornington',
      'geelong', 'hunter-valley', 'port-stephens', 'kiama', 'wollongong', 'coffs-harbour',
      'alice-springs', 'perth',
    ];
    const NZ_CITIES = ['auckland', 'rotorua', 'queenstown', 'twizel', 'christchurch', 'wellington'];
    if (rawSlug === 'new-zealand' || rawSlug === 'nz' || NZ_CITIES.includes(rawSlug)) {
      const cleanNzKw = rawSlug === 'nz' ? 'new zealand' : rawSlug.replace(/-/g, ' ');
      if (rawSlug === 'new-zealand' || rawSlug === 'nz') {
        if (
          dSlug === 'new-zealand' ||
          country.includes('new zealand') ||
          dest.includes('new zealand') ||
          name.includes('new zealand') ||
          name.includes('nz ') ||
          (p.coveredStateSlugs && p.coveredStateSlugs.includes('new-zealand')) ||
          (p.citySlugs && NZ_CITIES.some((c) => p.citySlugs!.includes(c))) ||
          (p.coveredCities && p.coveredCities.some((c) => NZ_CITIES.some((nzC) => c.toLowerCase().includes(nzC))))
        ) return true;
      } else {
        if (
          dSlug === rawSlug ||
          dest.includes(cleanNzKw) ||
          name.includes(cleanNzKw) ||
          (p.citySlugs && p.citySlugs.includes(rawSlug)) ||
          (p.coveredCities && p.coveredCities.some((c) => c.toLowerCase().includes(cleanNzKw)))
        ) return true;
      }
    }
    if (rawSlug === 'australia' || AUSTRALIA_CITIES.includes(rawSlug)) {
      const cleanAusKw = rawSlug.replace(/-/g, ' ');
      if (rawSlug === 'australia') {
        if (
          dSlug === 'australia' ||
          country.includes('australia') ||
          dest.includes('australia') ||
          name.includes('australia') ||
          (p.coveredStateSlugs && p.coveredStateSlugs.includes('australia')) ||
          (p.citySlugs && AUSTRALIA_CITIES.some((c) => p.citySlugs!.includes(c)))
        ) return true;
      } else {
        if (
          dSlug === rawSlug ||
          dest.includes(cleanAusKw) ||
          name.includes(cleanAusKw) ||
          (p.citySlugs && p.citySlugs.includes(rawSlug)) ||
          (p.coveredCities && p.coveredCities.some((c) => c.toLowerCase().includes(cleanAusKw)))
        ) return true;
      }
    }
    if (['fiji', 'nadi', 'denarau', 'denarau-island'].includes(rawSlug)) {
      const cleanFijiKw = rawSlug.replace(/-/g, ' ');
      if (
        dSlug === 'fiji' ||
        country.includes('fiji') ||
        dest.includes('fiji') ||
        name.includes('fiji') ||
        dest.includes(cleanFijiKw) ||
        (p.citySlugs && (p.citySlugs.includes(rawSlug) || (rawSlug === 'denarau' && p.citySlugs.includes('denarau-island'))))
      ) return true;
    }
    if (['seychelles', 'mahe', 'mahe-island', 'praslin', 'praslin-island'].includes(rawSlug)) {
      const cleanSeyKw = rawSlug.replace(/-/g, ' ');
      if (
        dSlug === 'seychelles' ||
        country.includes('seychelles') ||
        dest.includes('seychelles') ||
        name.includes('seychelles') ||
        dest.includes(cleanSeyKw) ||
        (p.citySlugs && (
          p.citySlugs.includes(rawSlug) ||
          (rawSlug === 'mahe' && p.citySlugs.includes('mahe-island')) ||
          (rawSlug === 'praslin' && p.citySlugs.includes('praslin-island'))
        ))
      ) return true;
    }

    // 8. Nepal & Bhutan
    if (['bhutan', 'thimphu', 'thimpu', 'paro', 'punakha', 'phuentsholing'].includes(rawSlug)) {
      const normalizedBhutanSlug = rawSlug === 'thimpu' ? 'thimphu' : rawSlug;
      if (
        dSlug === 'bhutan' ||
        country.includes('bhutan') ||
        dest.includes('bhutan') ||
        name.includes('bhutan') ||
        (p.coveredStates && p.coveredStates.some((s) => s.toLowerCase().includes('bhutan'))) ||
        (p.citySlugs && p.citySlugs.includes(normalizedBhutanSlug)) ||
        (p.coveredCities && p.coveredCities.some((c) => c.toLowerCase().includes(normalizedBhutanSlug)))
      ) {
        return true;
      }
    }
    if (['nepal', 'kathmandu', 'pokhara', 'nagarkot', 'chitwan', 'muktinath'].includes(rawSlug)) {
      if (
        dSlug === 'nepal' ||
        country.includes('nepal') ||
        dest.includes('nepal') ||
        name.includes('nepal') ||
        (p.coveredStates && p.coveredStates.some((s) => s.toLowerCase().includes('nepal'))) ||
        (p.citySlugs && p.citySlugs.includes(rawSlug)) ||
        (p.coveredCities && p.coveredCities.some((c) => c.toLowerCase().includes(rawSlug)))
      ) {
        return true;
      }
    }

    // 9. Singapore & Malaysia
    if (['singapore', 'singapore-cruise', 'malaysia', 'kuala-lumpur', 'genting', 'langkawi', 'penang', 'johor-bahru', 'port-dickson', 'cameron-highlands', 'kota-kinabalu', 'perth'].includes(rawSlug)) {
      if (rawSlug === 'singapore') {
        if (
          dSlug === 'singapore' ||
          country.includes('singapore') ||
          dest.includes('singapore') ||
          name.includes('singapore') ||
          (p.citySlugs && (p.citySlugs.includes('singapore') || p.citySlugs.includes('singapore-cruise')))
        ) {
          return true;
        }
      } else if (rawSlug === 'malaysia') {
        if (
          dSlug === 'malaysia' ||
          country.includes('malaysia') ||
          dest.includes('malaysia') ||
          name.includes('malaysia') ||
          name.includes('kuala lumpur') ||
          name.includes('langkawi') ||
          (p.coveredStates && p.coveredStates.some((s) => s.toLowerCase().includes('malaysia'))) ||
          (p.citySlugs && ['kuala-lumpur', 'genting', 'langkawi', 'penang', 'johor-bahru', 'port-dickson', 'cameron-highlands', 'kota-kinabalu'].some((c) => p.citySlugs!.includes(c)))
        ) {
          return true;
        }
      } else {
        const cleanKeyword = rawSlug.replace(/-/g, ' ');
        if (
          dSlug === rawSlug ||
          dest.includes(cleanKeyword) ||
          name.includes(cleanKeyword) ||
          (p.citySlugs && p.citySlugs.includes(rawSlug))
        ) {
          return true;
        }
      }
    }

    // 10. Dubai, Abu Dhabi, Sharjah, Ras Al Khaimah, Fujairah, Al Ain, Oman, Qatar, Saudi Arabia & UAE Combos
    if (
      ['uae', 'dubai', 'abu-dhabi', 'sharjah', 'ras-al-khaimah', 'fujairah', 'al-ain', 'yas-island', 'oman', 'muscat', 'jabal-akhdar', 'nizwa', 'wahiba', 'qatar', 'doha', 'alula', 'saudi-arabia', 'jeddah', 'riyadh', 'abha', 'mauritius'].includes(rawSlug)
    ) {
      if (rawSlug === 'uae') {
        if (
          dSlug === 'uae' || dSlug === 'dubai' || country.includes('uae') ||
          dest.includes('dubai') || dest.includes('uae') || dest.includes('abu dhabi') ||
          dest.includes('sharjah') || dest.includes('ras al khaimah') || dest.includes('fujairah') ||
          (p.coveredStates && p.coveredStates.some((s) => s.toLowerCase().includes('uae') || s.toLowerCase().includes('emirates'))) ||
          (p.citySlugs && p.citySlugs.some((c) => ['dubai', 'abu-dhabi', 'sharjah', 'ras-al-khaimah', 'fujairah', 'al-ain'].includes(c)))
        ) {
          return true;
        }
      } else {
        const cleanKeyword = rawSlug.replace(/-/g, ' ');
        if (
          dSlug === rawSlug ||
          dest.includes(cleanKeyword) ||
          name.includes(cleanKeyword) ||
          country.includes(cleanKeyword) ||
          (p.coveredStateSlugs && p.coveredStateSlugs.includes(rawSlug)) ||
          (p.citySlugs && p.citySlugs.includes(rawSlug)) ||
          (rawSlug === 'yas-island' && (name.includes('yas island') || dest.includes('abu dhabi')))
        ) {
          return true;
        }
      }
    }

    // 10b. Thailand & Laos Cities/Islands
    if (
      ['thailand', 'phuket', 'krabi', 'phi-phi', 'pattaya', 'bangkok', 'hua-hin', 'khao-lak', 'koh-samui', 'koh-samet', 'ko-lanta', 'chiang-mai', 'chiang-rai', 'laos', 'luang-prabang'].includes(rawSlug)
    ) {
      if (rawSlug === 'thailand') {
        if (
          dSlug === 'thailand' ||
          country.includes('thailand') ||
          dest.includes('thailand') ||
          (p.coveredStates && p.coveredStates.some((s) => s.toLowerCase().includes('thailand'))) ||
          (p.citySlugs && ['phuket', 'krabi', 'bangkok', 'pattaya', 'koh-samui', 'chiang-mai'].some((c) => p.citySlugs!.includes(c)))
        ) {
          return true;
        }
      } else {
        const cleanKeyword = rawSlug.replace(/-/g, ' ');
        if (
          dSlug === rawSlug ||
          dest.includes(cleanKeyword) ||
          name.includes(cleanKeyword) ||
          country.includes(cleanKeyword) ||
          (p.citySlugs && p.citySlugs.includes(rawSlug))
        ) {
          return true;
        }
      }
    }

    // 10c. Bali & Indonesia Islands
    if (
      ['indonesia', 'bali', 'ubud', 'seminyak', 'kuta', 'nusa-penida', 'nusa-lembongan', 'gili', 'lombok', 'komodo', 'canggu'].includes(rawSlug)
    ) {
      if (rawSlug === 'indonesia' || rawSlug === 'bali') {
        if (
          dSlug === 'bali' ||
          country.includes('indonesia') ||
          dest.includes('bali') ||
          name.includes('bali') ||
          (p.coveredStates && p.coveredStates.some((s) => s.toLowerCase().includes('indonesia'))) ||
          (p.citySlugs && ['bali', 'ubud', 'seminyak', 'kuta', 'nusa-penida', 'canggu'].some((c) => p.citySlugs!.includes(c)))
        ) {
          return true;
        }
      } else {
        const cleanKeyword = rawSlug.replace(/-/g, ' ');
        if (
          dSlug === rawSlug ||
          dest.includes(cleanKeyword) ||
          name.includes(cleanKeyword) ||
          country.includes(cleanKeyword) ||
          (p.citySlugs && p.citySlugs.includes(rawSlug))
        ) {
          return true;
        }
      }
    }

    // 10j. Hong Kong, Macau & China
    if (['hong-kong', 'macau', 'shenzhen', 'china', 'shanghai', 'beijing'].includes(rawSlug)) {
      const kw = rawSlug.replace(/-/g, ' ');
      if (
        dSlug === rawSlug ||
        country.includes(kw) ||
        dest.includes(kw) ||
        name.includes(kw) ||
        (p.coveredStateSlugs && p.coveredStateSlugs.includes(rawSlug)) ||
        (p.citySlugs && p.citySlugs.includes(rawSlug)) ||
        (rawSlug === 'china' && p.citySlugs && ['beijing', 'shanghai', 'shenzhen'].some(c => p.citySlugs!.includes(c)))
      ) {
        return true;
      }
    }

    // 10d. Vietnam & Cambodia
    if (
      ['vietnam', 'hanoi', 'da-nang', 'danang', 'ho-chi-minh-city', 'ho-chi-minh', 'saigon', 'phu-quoc', 'ha-long', 'halong', 'hoi-an', 'sapa', 'dalat', 'hue', 'cambodia', 'siem-reap'].includes(rawSlug)
    ) {
      if (rawSlug === 'vietnam') {
        if (
          dSlug === 'vietnam' ||
          country.includes('vietnam') ||
          dest.includes('vietnam') ||
          name.includes('vietnam') ||
          (p.coveredStates && p.coveredStates.some((s) => s.toLowerCase().includes('vietnam'))) ||
          (p.citySlugs && ['hanoi', 'da-nang', 'ho-chi-minh-city', 'phu-quoc', 'hoi-an', 'ha-long', 'sapa', 'dalat', 'hue'].some((c) => p.citySlugs!.includes(c)))
        ) {
          return true;
        }
      } else {
        const cleanKeyword = rawSlug.replace(/-/g, ' ');
        if (
          dSlug === rawSlug ||
          dest.includes(cleanKeyword) ||
          name.includes(cleanKeyword) ||
          country.includes(cleanKeyword) ||
          (rawSlug === 'saigon' && ((p.citySlugs && p.citySlugs.includes('ho-chi-minh-city')) || dest.includes('ho chi minh'))) ||
          (rawSlug === 'ho-chi-minh' && (p.citySlugs && p.citySlugs.includes('ho-chi-minh-city'))) ||
          (rawSlug === 'danang' && (p.citySlugs && p.citySlugs.includes('da-nang'))) ||
          (rawSlug === 'halong' && (p.citySlugs && p.citySlugs.includes('ha-long'))) ||
          (p.citySlugs && p.citySlugs.includes(rawSlug))
        ) {
          return true;
        }
      }
    }

    // 10e. Laos & Cambodia
    if (['laos', 'luang-prabang', 'pak-beng', 'vientiane', 'vang-vieng', 'cambodia', 'siem-reap', 'phnom-penh', 'angkor-wat'].includes(rawSlug)) {
      if (rawSlug === 'laos') {
        if (
          dSlug === 'laos' ||
          country.includes('laos') ||
          dest.includes('laos') ||
          name.includes('laos') ||
          (p.coveredStates && p.coveredStates.some((s) => s.toLowerCase().includes('laos'))) ||
          (p.citySlugs && ['luang-prabang', 'pak-beng', 'vientiane', 'vang-vieng'].some((c) => p.citySlugs!.includes(c)))
        ) {
          return true;
        }
      } else if (rawSlug === 'cambodia' || rawSlug === 'angkor-wat') {
        if (
          dSlug === 'cambodia' ||
          country.includes('cambodia') ||
          dest.includes('cambodia') ||
          name.includes('cambodia') ||
          (p.coveredStates && p.coveredStates.some((s) => s.toLowerCase().includes('cambodia'))) ||
          (p.citySlugs && ['siem-reap', 'phnom-penh'].some((c) => p.citySlugs!.includes(c)))
        ) {
          return true;
        }
      } else {
        const cleanKeyword = rawSlug.replace(/-/g, ' ');
        if (
          dSlug === rawSlug ||
          dest.includes(cleanKeyword) ||
          name.includes(cleanKeyword) ||
          (p.citySlugs && p.citySlugs.includes(rawSlug))
        ) {
          return true;
        }
      }
    }

    // 10f. Philippines Islands
    if (['philippines', 'manila', 'cebu', 'boracay', 'bohol', 'puerto-princesa', 'el-nido', 'palawan'].includes(rawSlug)) {
      if (rawSlug === 'philippines' || rawSlug === 'palawan') {
        if (
          dSlug === 'philippines' ||
          country.includes('philippines') ||
          dest.includes('philippines') ||
          name.includes('philippines') ||
          (rawSlug === 'palawan' && (p.citySlugs && (p.citySlugs.includes('puerto-princesa') || p.citySlugs.includes('el-nido'))))
        ) {
          return true;
        }
      } else {
        const cleanKeyword = rawSlug.replace(/-/g, ' ');
        if (
          dSlug === rawSlug ||
          dest.includes(cleanKeyword) ||
          name.includes(cleanKeyword) ||
          (p.citySlugs && p.citySlugs.includes(rawSlug))
        ) {
          return true;
        }
      }
    }

    // 10g. Sri Lanka & Sri Lanka Cities
    if (
      ['sri-lanka', 'colombo', 'kandy', 'bentota', 'nuwara-eliya', 'yala', 'galle', 'mirissa', 'sigiriya', 'dambulla', 'negombo', 'trincomalee', 'anuradhapura'].includes(rawSlug)
    ) {
      if (rawSlug === 'sri-lanka') {
        if (
          dSlug === 'sri-lanka' ||
          country.includes('sri lanka') ||
          dest.includes('sri lanka') ||
          name.includes('sri lanka') ||
          (p.coveredStates && p.coveredStates.some((s) => s.toLowerCase().includes('sri lanka'))) ||
          (p.citySlugs && ['colombo', 'kandy', 'bentota', 'nuwara-eliya', 'yala', 'galle'].some((c) => p.citySlugs!.includes(c)))
        ) {
          return true;
        }
      } else {
        const cleanKeyword = rawSlug.replace(/-/g, ' ');
        if (
          dSlug === rawSlug ||
          dest.includes(cleanKeyword) ||
          name.includes(cleanKeyword) ||
          (p.citySlugs && p.citySlugs.includes(rawSlug)) ||
          (p.coveredCities && p.coveredCities.some((c) => c.toLowerCase().includes(cleanKeyword)))
        ) {
          return true;
        }
      }
    }

    // 10h. Egypt, Cairo, Nile River, Hurghada, Luxor & Aswan
    if (['egypt', 'cairo', 'nile-river', 'nile', 'hurghada', 'luxor', 'aswan', 'esna', 'alexandria', 'abu-simbel'].includes(rawSlug)) {
      if (rawSlug === 'egypt') {
        if (
          dSlug === 'egypt' || country.includes('egypt') || dest.includes('egypt') || name.includes('egypt') ||
          (p.coveredStates && p.coveredStates.some((s) => s.toLowerCase().includes('egypt')))
        ) return true;
      } else {
        const kw = rawSlug.replace(/-/g, ' ');
        if (
          dSlug === rawSlug || dest.includes(kw) || name.includes(kw) ||
          (p.citySlugs && (p.citySlugs.includes(rawSlug) || (rawSlug === 'nile' && p.citySlugs.includes('nile-river')))) ||
          (p.coveredCities && p.coveredCities.some((c) => c.toLowerCase().includes(kw)))
        ) return true;
      }
    }

    // 10i. Jordan (Amman, Petra, Dead Sea, Wadi Rum, Aqaba)
    if (['jordan', 'amman', 'petra', 'dead-sea', 'wadi-rum', 'aqaba', 'jerash'].includes(rawSlug)) {
      if (rawSlug === 'jordan') {
        if (dSlug === 'jordan' || country.includes('jordan') || dest.includes('jordan') || name.includes('jordan') || (p.coveredStateSlugs && p.coveredStateSlugs.includes('jordan'))) return true;
      } else {
        const kw = rawSlug.replace(/-/g, ' ');
        if (dSlug === rawSlug || dest.includes(kw) || name.includes(kw) || (p.citySlugs && p.citySlugs.includes(rawSlug)) || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(kw)))) return true;
      }
    }

    // 11. Caucasus & Central Asia (Azerbaijan, Georgia, Armenia, Kazakhstan, Uzbekistan)
    if (['azerbaijan', 'baku', 'gabala', 'sheki', 'georgia', 'tbilisi', 'batumi', 'gudauri', 'borjomi', 'kutaisi', 'armenia', 'yerevan', 'almaty', 'kazakhstan', 'tashkent', 'samarkand', 'bukhara', 'uzbekistan'].includes(rawSlug)) {
      if (rawSlug === 'azerbaijan' || rawSlug === 'baku') {
        if (dSlug === 'azerbaijan' || dSlug === 'baku' || country.includes('azerbaijan') || dest.includes('baku') || (p.citySlugs && p.citySlugs.includes('baku'))) return true;
      } else if (rawSlug === 'georgia' || rawSlug === 'tbilisi' || rawSlug === 'batumi' || rawSlug === 'gudauri' || rawSlug === 'borjomi' || rawSlug === 'kutaisi') {
        if (dSlug === 'georgia' || country.includes('georgia') || dest.includes(rawSlug) || (p.citySlugs && p.citySlugs.includes(rawSlug === 'georgia' ? 'tbilisi' : rawSlug))) return true;
      } else if (rawSlug === 'armenia' || rawSlug === 'yerevan') {
        if (dSlug === 'armenia' || country.includes('armenia') || dest.includes(rawSlug) || (p.citySlugs && p.citySlugs.includes('yerevan'))) return true;
      } else if (rawSlug === 'kazakhstan' || rawSlug === 'almaty') {
        if (dSlug === 'kazakhstan' || country.includes('kazakhstan') || dest.includes('almaty') || (p.citySlugs && p.citySlugs.includes('almaty'))) return true;
      } else if (rawSlug === 'uzbekistan' || rawSlug === 'tashkent' || rawSlug === 'samarkand' || rawSlug === 'bukhara') {
        if (dSlug === 'uzbekistan' || country.includes('uzbekistan') || dest.includes(rawSlug) || (p.citySlugs && p.citySlugs.includes(rawSlug === 'uzbekistan' ? 'tashkent' : rawSlug))) return true;
      } else {
        if (dest.includes(rawSlug) || name.includes(rawSlug) || (p.citySlugs && p.citySlugs.includes(rawSlug))) return true;
      }
    }

    // 11b. Polar, Russia, South America, Caribbean, Eastern Europe & Central/African Expansions
    const RUSSIA_CITIES = ['moscow', 'st-petersburg', 'murmansk', 'kazan', 'irkutsk', 'lake-baikal', 'sochi'];
    const ANTARCTICA_CITIES = ['antarctica', 'ushuaia', 'south-georgia', 'falkland-islands'];
    const BRAZIL_CITIES = ['rio-de-janeiro', 'iguazu-falls', 'manaus', 'salvador', 'sao-paulo'];
    const PERU_CITIES = ['lima', 'cusco', 'sacred-valley', 'machu-picchu', 'puno', 'lake-titicaca'];
    const ARGENTINA_CITIES = ['buenos-aires', 'mendoza', 'el-calafate', 'patagonia', 'bariloche'];
    const CHILE_CITIES = ['santiago', 'atacama', 'easter-island', 'torres-del-paine', 'vina-del-mar'];
    const MEXICO_CITIES = ['mexico-city', 'cancun', 'riviera-maya', 'tulum', 'oaxaca', 'los-cabos'];
    const CENTRAL_CARIB_CITIES = ['san-jose', 'arenal', 'monteverde', 'manuel-antonio', 'havana', 'varadero', 'vinales', 'nassau', 'exuma', 'montego-bay', 'ocho-rios'];
    const EAST_EURO_SLUGS = ['poland', 'warsaw', 'krakow', 'gdansk', 'wroclaw', 'romania', 'bucharest', 'brasov', 'transylvania', 'bulgaria', 'sofia', 'plovdiv', 'slovakia', 'bratislava', 'slovenia', 'ljubljana', 'bled', 'montenegro', 'kotor', 'budva', 'split', 'hvar', 'plitvice'];
    const NEW_CA_MN_SLUGS = ['kyrgyzstan', 'bishkek', 'issyk-kul', 'karakol', 'mongolia', 'ulaanbaatar', 'gobi-desert', 'terelj', 'tajikistan', 'dushanbe', 'pamir'];
    const NEW_AFRICA_SLUGS = ['namibia', 'windhoek', 'sossusvlei', 'etosha', 'botswana', 'okavango', 'chobe', 'maun', 'madagascar', 'antananarivo', 'nosy-be', 'morondava', 'tunisia', 'tunis', 'hammamet', 'douz', 'ethiopia', 'addis-ababa', 'lalibela', 'gondar', 'chefchaouen', 'essaouira'];
    const EXTRA_EXPANSION_SLUGS = [
      'antarctica', ...ANTARCTICA_CITIES, 'russia', ...RUSSIA_CITIES,
      'south-america', 'brazil', ...BRAZIL_CITIES, 'peru', ...PERU_CITIES, 'argentina', ...ARGENTINA_CITIES, 'chile', ...CHILE_CITIES,
      'mexico', ...MEXICO_CITIES, 'costa-rica', 'cuba', 'bahamas', 'jamaica', ...CENTRAL_CARIB_CITIES,
      ...EAST_EURO_SLUGS, ...NEW_CA_MN_SLUGS, ...NEW_AFRICA_SLUGS,
      'mamanuca', 'coral-coast', 'yasawa', 'jiufen', 'sun-moon-lake', 'taroko', 'alishan', 'kaohsiung', 'kenting',
      'xian', 'guilin', 'zhangjiajie', 'chengdu', 'lake-sevan', 'dilijan', 'tatev', 'gyumri',
      'waitomo', 'milford-sound', 'mount-cook', 'wanaka', 'franz-josef', 'paihia',
      'lake-louise', 'jasper', 'whistler', 'victoria', 'yellowknife',
    ];
    if (EXTRA_EXPANSION_SLUGS.includes(rawSlug)) {
      const kw = rawSlug.replace(/-/g, ' ');
      if (
        dSlug === rawSlug ||
        country.includes(kw) ||
        dest.includes(kw) ||
        name.includes(kw) ||
        (p.coveredStateSlugs && p.coveredStateSlugs.includes(rawSlug)) ||
        (p.citySlugs && p.citySlugs.includes(rawSlug)) ||
        (p.coveredCities && p.coveredCities.some((c) => c.toLowerCase().includes(kw))) ||
        (rawSlug === 'south-america' && p.region?.toLowerCase().includes('south america'))
      ) {
        return true;
      }
    }

    // Universal International Multi-Country Match (ensures multi-country trips show under EVERY covered country route)
    if (p.isInternational && isIntlSlug && p.coveredStateSlugs && p.coveredStateSlugs.includes(rawSlug)) {
      return true;
    }

    // 12. Uttarakhand Hill Stations, Char Dham & Excursions
    const ukCities = ['nainital', 'mussoorie', 'rishikesh', 'haridwar', 'auli', 'chopta', 'tungnath', 'deoria-tal', 'kedarnath', 'badrinath', 'gangotri', 'yamunotri', 'char-dham', 'valley-of-flowers', 'hemkund', 'corbett', 'jim-corbett', 'ranikhet', 'kausani', 'almora', 'mukteshwar', 'kainchi-dham', 'kainchidham', 'dehradun', 'dhanaulti', 'landour', 'lansdowne', 'chakrata', 'binsar'];
    if (ukCities.includes(rawSlug)) {
      const cleanSlug = rawSlug.replace(/-/g, '');
      const slugSpaced = rawSlug.replace(/-/g, ' ');
      if (rawSlug === 'corbett' || rawSlug === 'jim-corbett') {
        if (dest.includes('corbett') || name.includes('corbett') || p.slug.includes('corbett')) return true;
        if (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes('corbett'))) return true;
      }
      if (rawSlug === 'kainchi-dham' || rawSlug === 'kainchidham') {
        if (name.includes('kainchi') || p.slug.includes('kainchi')) return true;
        if (p.highlights && p.highlights.some(h => h.toLowerCase().includes('kainchi'))) return true;
        if (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '')).toLowerCase();
          return dt.includes('kainchi');
        })) return true;
      }
      if (
        dSlug === rawSlug || dSlug === cleanSlug || dest.includes(slugSpaced) || dest.includes(rawSlug) ||
        name.includes(slugSpaced) || name.includes(rawSlug) || p.slug.includes(cleanSlug) ||
        (p.citySlugs && (p.citySlugs.includes(rawSlug) || p.citySlugs.includes(cleanSlug))) ||
        (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(slugSpaced) || c.toLowerCase().includes(cleanSlug))) ||
        (p.highlights && p.highlights.some(h => h.toLowerCase().includes(slugSpaced) || h.toLowerCase().includes(cleanSlug))) ||
        (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return dt.includes(slugSpaced) || dt.includes(cleanSlug);
        }))
      ) return true;
    }

    // 13. Himachal Valleys & Hill Stations
    if (['manali', 'shimla', 'dharamshala', 'dalhousie', 'kasol'].includes(rawSlug)) {
      if (dSlug === 'himachal' || dest.includes('himachal') || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(rawSlug)))) return true;
    }
    const hpOffbeat = ['spiti', 'kaza', 'kinnaur', 'kalpa', 'chitkul', 'chandratal', 'tirthan', 'jibhi', 'shoja', 'barot'];
    if (hpOffbeat.includes(rawSlug)) {
      const sp = rawSlug.replace(/-/g, ' ');
      if (
        dSlug === rawSlug || dest.includes(sp) || name.includes(sp) || p.slug.includes(rawSlug) ||
        (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(sp))) ||
        (p.highlights && p.highlights.some(h => h.toLowerCase().includes(sp))) ||
        (p.itinerary && p.itinerary.some(day => ((day.title || '') + ' ' + (day.description || '')).toLowerCase().includes(sp)))
      ) return true;
    }

    // 14. Sacred Pilgrimages (Tirupati, Puri, Shirdi, Dwarka, Rameshwaram)
    if (rawSlug === 'tirupati' || rawSlug === 'puri') {
      if (dSlug.includes(rawSlug) || dest.includes(rawSlug) || name.includes(rawSlug) || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(rawSlug))) || (p.highlights && p.highlights.some(h => h.toLowerCase().includes(rawSlug)))) return true;
    }
    if (rawSlug === 'rameshwaram') {
      if (dSlug === 'tamilnadu' || dest.includes('rameshwaram') || name.includes('rameshwaram') || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes('rameshwaram')))) return true;
    }
    if (rawSlug === 'dwarka' || rawSlug === 'somnath') {
      if (dSlug === 'gujarat' || dSlug === 'char-dham' || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(rawSlug)))) return true;
    }
    if (rawSlug === 'shirdi') {
      if (dSlug === 'maharashtra' || dSlug === 'char-dham' || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes('shirdi')))) return true;
    }

    // 15. Andhra Pradesh & Telangana / Hyderabad
    const telanganaKeywords = ['telangana', 'hyderabad', 'warangal', 'srisailam', 'ramoji', 'nagarjunasagar'];
    if (telanganaKeywords.includes(rawSlug)) {
      if (
        state.includes('telangana') || stateSlug.includes('telangana') || dSlug === 'telangana' || dSlug === 'hyderabad' ||
        dest.includes(rawSlug) || name.includes(rawSlug) ||
        (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(rawSlug))) ||
        (p.highlights && p.highlights.some(h => h.toLowerCase().includes(rawSlug))) ||
        (p.itinerary && p.itinerary.some(day => ((day.title || '') + ' ' + (day.description || '')).toLowerCase().includes(rawSlug)))
      ) return true;
    }
    const apKeywords = ['andhra-pradesh', 'andhra', 'visakhapatnam', 'vizag', 'araku', 'lambasingi', 'gandikota', 'vijayawada', 'tirupati'];
    if (apKeywords.includes(rawSlug)) {
      const sp = rawSlug === 'andhra' ? 'andhra' : rawSlug.replace(/-/g, ' ');
      if (
        (rawSlug === 'andhra' || rawSlug === 'andhra-pradesh') &&
        (state.includes('andhra') || stateSlug.includes('andhra') || dSlug === 'andhra-pradesh' || dSlug === 'visakhapatnam' || dSlug === 'tirupati')
      ) return true;
      if (
        dest.includes(sp) || name.includes(sp) || p.slug.includes(rawSlug) ||
        (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(sp))) ||
        (p.highlights && p.highlights.some(h => h.toLowerCase().includes(sp))) ||
        (p.itinerary && p.itinerary.some(day => ((day.title || '') + ' ' + (day.description || '')).toLowerCase().includes(sp)))
      ) return true;
    }

    // 15B. Phase 1 New Indian States & City Routes (Chhattisgarh, Manipur, Nagaland, Haryana, Chandigarh, Jharkhand, Tripura, Mizoram, Bihar)
    const phase1GeoSlugs = [
      'chhattisgarh', 'raipur', 'jagdalpur', 'chitrakote', 'bastar', 'mainpat',
      'manipur', 'imphal', 'loktak',
      'nagaland', 'kohima', 'dimapur', 'dzukou', 'khonoma',
      'haryana', 'kurukshetra', 'morni', 'morni-hills', 'damdama', 'pinjore',
      'chandigarh',
      'jharkhand', 'ranchi', 'netarhat', 'betla', 'patratu', 'jamshedpur',
      'tripura', 'agartala', 'unakoti', 'neermahal',
      'mizoram', 'aizawl', 'reiek', 'champhai',
      'bihar', 'patna', 'bodh-gaya', 'rajgir', 'nalanda'
    ];
    if (phase1GeoSlugs.includes(rawSlug)) {
      const sp = rawSlug.replace(/-/g, ' ');
      if (
        dSlug === rawSlug || stateSlug === rawSlug || state.includes(sp) || dest.includes(sp) ||
        name.includes(sp) || p.slug.includes(rawSlug) ||
        (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(sp))) ||
        (p.highlights && p.highlights.some(h => h.toLowerCase().includes(sp))) ||
        (p.itinerary && p.itinerary.some(day => ((day.title || '') + ' ' + (day.description || '')).toLowerCase().includes(sp)))
      ) return true;
    }

    // 16. Madhya Pradesh, Pachmarhi, Ujjain, Omkareshwar, Khajuraho, Orchha, Kanha, Bandhavgarh, Gwalior
    const mpCities = ['kanha', 'bandhavgarh', 'pench', 'chitrakoot', 'khajuraho', 'pachmarhi', 'ujjain', 'omkareshwar', 'orchha', 'maheshwar', 'mandu', 'bhedaghat', 'indore', 'bhopal', 'sanchi', 'panna', 'jabalpur', 'gwalior', 'kuno', 'chanderi'];
    if (rawSlug === 'madhya-pradesh' || rawSlug === 'mp') {
      if (
        dSlug === 'madhya-pradesh' ||
        dest.includes('madhya pradesh') ||
        (p.stateSlug && p.stateSlug.includes('madhya-pradesh')) ||
        (p.state && p.state.toLowerCase().includes('madhya pradesh')) ||
        mpCities.some(c => name.includes(c) || dSlug.includes(c))
      ) return true;
    }
    if (mpCities.includes(rawSlug)) {
      if (
        dSlug === rawSlug || dSlug.includes(rawSlug) || dest.includes(rawSlug) || name.includes(rawSlug) || p.slug.includes(rawSlug) ||
        (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(rawSlug))) ||
        (p.highlights && p.highlights.some(h => h.toLowerCase().includes(rawSlug))) ||
        (p.itinerary && p.itinerary.some(day => ((day.title || '') + ' ' + (day.description || '')).toLowerCase().includes(rawSlug)))
      ) return true;
    }

    // 16B. Phase 2 & 3 City Routes
    const phase2GeoSlugs = [
      'ajanta-ellora', 'ajanta', 'ellora', 'aurangabad', 'nashik', 'lonar', 'trimbakeshwar', 'bhandardara', 'tarkarli', 'ganpatipule', 'kolhapur',
      'badami', 'pattadakal', 'udupi', 'dandeli', 'jog-falls', 'agumbe', 'chikmagalur', 'sakleshpur', 'kabini', 'bandipur',
      'statue-of-unity', 'kevadia', 'saputara', 'vadodara', 'dholavira', 'mandvi',
      'mandarmani', 'tajpur', 'shantiniketan', 'bishnupur', 'dooars', 'gopalpur', 'daringbadi', 'simlipal',
      'gurudongmar', 'yumthang', 'nathula', 'ziro', 'tawang', 'bum-la', 'majuli', 'kaziranga',
      'kasauli', 'bir-billing', 'bir', 'khajjiar', 'chettinad', 'karaikudi', 'yercaud', 'mahabalipuram', 'kanchipuram',
      'sarnath', 'dudhwa', 'chaukori', 'munsiyari', 'lucknow', 'prayagraj', 'kushinagar', 'mandawa'
    ];
    if (phase2GeoSlugs.includes(rawSlug)) {
      if (rawSlug === 'ajanta-ellora') {
        if (dSlug === 'ajanta-ellora' || name.includes('ajanta') || name.includes('ellora') || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes('ajanta') || c.toLowerCase().includes('ellora')))) return true;
      }
      const sp = rawSlug.replace(/-/g, ' ');
      if (
        dSlug === rawSlug || dest.includes(sp) || name.includes(sp) || p.slug.includes(rawSlug) ||
        (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(sp))) ||
        (p.highlights && p.highlights.some(h => h.toLowerCase().includes(sp))) ||
        (p.itinerary && p.itinerary.some(day => ((day.title || '') + ' ' + (day.description || '')).toLowerCase().includes(sp)))
      ) return true;
    }

    // 17. Maharashtra, Mumbai, Lonavala, Mahabaleshwar, Shirdi, Matheran, Alibaug, Tadoba
    if (
      rawSlug === 'maharashtra' ||
      rawSlug === 'mumbai' ||
      rawSlug === 'lonavala' ||
      rawSlug === 'mahabaleshwar' ||
      rawSlug === 'matheran' ||
      rawSlug === 'alibaug' ||
      rawSlug === 'tadoba' ||
      rawSlug === 'shirdi'
    ) {
      if (
        rawSlug === 'maharashtra' &&
        (dSlug === 'maharashtra' ||
          (p.stateSlug && p.stateSlug === 'maharashtra') ||
          (p.state && p.state.toLowerCase() === 'maharashtra') ||
          dest.includes('maharashtra'))
      ) {
        return true;
      }
      if (
        name.includes(rawSlug) ||
        dSlug.includes(rawSlug) ||
        (p.coveredCities && p.coveredCities.some((c) => c.toLowerCase().includes(rawSlug)))
      ) {
        return true;
      }
    }

    // Daman safeguard: prevent "daman" from matching "andaman"
    if (rawSlug === 'daman' && (dSlug.includes('andaman') || dest.includes('andaman') || name.includes('andaman'))) {
      return false;
    }

    // Direct Destination / Country / Multi-City Circuit Match
    if (
      dSlug === rawSlug ||
      dSlug.includes(rawSlug) ||
      dest.includes(rawSlug) ||
      country.includes(rawSlug) ||
      (p.citySlugs && p.citySlugs.includes(rawSlug)) ||
      (p.stateSlug && (p.stateSlug === rawSlug || p.stateSlug.includes(rawSlug))) ||
      (p.coveredCities && p.coveredCities.some((c) => c.toLowerCase().includes(rawSlug)))
    ) {
      return true;
    }

    // Match region only if not conflicting
    if (region.includes(rawSlug)) {
      return true;
    }

    // Name match ONLY if route type aligns
    if (name.includes(rawSlug) && (p.isInternational ? isIntlSlug : isDomesticSlug)) {
      return true;
    }

    // Regional & State aliases for mega menu links
    if (
      rawSlug === 'himachal' &&
      (dest.includes('manali') ||
        dest.includes('shimla') ||
        dest.includes('spiti') ||
        dest.includes('dharamshala') ||
        dest.includes('kasol') ||
        name.includes('himachal'))
    ) {
      return true;
    }

    if (
      rawSlug === 'uttarakhand' &&
      (dSlug === 'uttarakhand' ||
        dest.includes('uttarakhand') ||
        state.includes('uttarakhand') ||
        stateSlug.includes('uttarakhand') ||
        dest.includes('nainital') ||
        dest.includes('mussoorie') ||
        dest.includes('rishikesh') ||
        dest.includes('corbett') ||
        dest.includes('auli') ||
        dest.includes('chopta') ||
        dest.includes('char dham') ||
        dest.includes('ranikhet') ||
        dest.includes('kausani') ||
        name.includes('uttarakhand') ||
        name.includes('nainital') ||
        name.includes('mussoorie') ||
        name.includes('corbett') ||
        (p.coveredCities && p.coveredCities.some(c => ['nainital', 'mussoorie', 'corbett', 'rishikesh', 'ranikhet', 'kausani', 'haridwar', 'dehradun', 'dhanaulti', 'landour', 'auli', 'chopta', 'tungnath', 'kedarnath', 'badrinath', 'lansdowne', 'chakrata', 'binsar'].includes(c.toLowerCase()))))
    ) {
      return true;
    }

    if (
      rawSlug === 'kashmir' &&
      (dest.includes('kashmir') ||
        dest.includes('srinagar') ||
        dest.includes('gulmarg') ||
        dest.includes('pahalgam') ||
        dest.includes('sonmarg') ||
        name.includes('kashmir') ||
        (p.state && p.state.toLowerCase().includes('kashmir')))
    ) {
      return true;
    }

    if (['srinagar', 'gulmarg', 'pahalgam', 'sonmarg', 'patnitop', 'doodhpathri', 'gurez', 'bhaderwah', 'lolab', 'bangus', 'yousmarg'].includes(rawSlug)) {
      if (
        dSlug === rawSlug ||
        dest.includes(rawSlug) ||
        name.includes(rawSlug) ||
        (p.citySlugs && p.citySlugs.includes(rawSlug)) ||
        (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes(rawSlug))) ||
        (p.highlights && p.highlights.some(h => h.toLowerCase().includes(rawSlug))) ||
        (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return dt.includes(rawSlug);
        }))
      ) return true;
    }

    const rjKeywords = [
      'jaipur', 'udaipur', 'jodhpur', 'jaisalmer', 'mount-abu', 'mountabu',
      'pushkar', 'ajmer', 'ranthambore', 'ranthambhore', 'kumbhalgarh', 'kumbalgarh',
      'khatu', 'khatu-shyam', 'khatushyam', 'jawai', 'bikaner', 'chittorgarh',
      'nathdwara', 'neemrana', 'sariska', 'alwar', 'bharatpur', 'mandawa', 'shekhawati'
    ];
    const isRJStateSlug = (rawSlug === 'rajasthan');
    const isRJCitySlug = rjKeywords.some(kw => rawSlug === kw || rawSlug.replace(/-/g, '') === kw.replace(/-/g, ''));

    if (isRJStateSlug || isRJCitySlug) {
      const hasRJConnection = (
        state.includes('rajasthan') || stateSlug.includes('rajasthan') || dSlug === 'rajasthan' || dest.includes('rajasthan') ||
        rjKeywords.some(kw => dest.includes(kw) || name.includes(kw) || p.slug.includes(kw)) ||
        (p.highlights && p.highlights.some(h => rjKeywords.some(kw => h.toLowerCase().includes(kw)))) ||
        (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return rjKeywords.some(kw => dt.includes(kw));
        }))
      );

      if (isRJStateSlug && hasRJConnection) return true;

      if (isRJCitySlug) {
        const cleanSlug = rawSlug.replace(/-/g, '');
        const matchedKw = rjKeywords.find(kw => rawSlug === kw || cleanSlug === kw.replace(/-/g, '')) || rawSlug;
        const kwSpaced = matchedKw.replace(/-/g, ' ');
        if (dest.includes(kwSpaced) || dest.includes(matchedKw) || name.includes(kwSpaced) || name.includes(matchedKw) || p.slug.includes(matchedKw)) return true;
        if (p.highlights && p.highlights.some(h => h.toLowerCase().includes(kwSpaced) || h.toLowerCase().includes(matchedKw))) return true;
        if (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return dt.includes(kwSpaced) || dt.includes(matchedKw);
        })) return true;
        if (p.hotels && p.hotels.some(h => (h.city && (h.city.toLowerCase().includes(kwSpaced) || h.city.toLowerCase().includes(matchedKw))))) return true;
      }
    }

    const dlKeywords = ['delhi', 'new-delhi', 'newdelhi', 'gurgaon', 'gurugram', 'ncr', 'noida'];
    const isDLStateSlug = (rawSlug === 'delhi' || rawSlug === 'new-delhi' || rawSlug === 'newdelhi' || rawSlug === 'ncr');
    const isDLCitySlug = dlKeywords.some(kw => rawSlug === kw || rawSlug.replace(/-/g, '') === kw.replace(/-/g, ''));

    if (isDLStateSlug || isDLCitySlug) {
      const hasDLConnection = (
        state.includes('delhi') || stateSlug.includes('delhi') || dSlug === 'delhi' || dest.includes('delhi') ||
        dlKeywords.some(kw => dest.includes(kw) || name.includes(kw) || p.slug.includes(kw)) ||
        (p.highlights && p.highlights.some(h => dlKeywords.some(kw => h.toLowerCase().includes(kw)))) ||
        (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return dlKeywords.some(kw => dt.includes(kw));
        }))
      );

      if (isDLStateSlug && hasDLConnection) return true;

      if (isDLCitySlug) {
        const cleanSlug = rawSlug.replace(/-/g, '');
        const matchedKw = dlKeywords.find(kw => rawSlug === kw || cleanSlug === kw.replace(/-/g, '')) || rawSlug;
        const kwSpaced = matchedKw.replace(/-/g, ' ');
        if (dest.includes(kwSpaced) || dest.includes(matchedKw) || name.includes(kwSpaced) || name.includes(matchedKw) || p.slug.includes(matchedKw)) return true;
        if (p.highlights && p.highlights.some(h => h.toLowerCase().includes(kwSpaced) || h.toLowerCase().includes(matchedKw))) return true;
        if (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return dt.includes(kwSpaced) || dt.includes(matchedKw);
        })) return true;
        if (p.hotels && p.hotels.some(h => (h.city && (h.city.toLowerCase().includes(kwSpaced) || h.city.toLowerCase().includes(matchedKw))))) return true;
      }
    }


    const klKeywords = [
      'munnar', 'alleppey', 'alappuzha', 'thekkady', 'wayanad', 'kovalam', 'poovar',
      'varkala', 'kumarakom', 'cochin', 'kochi', 'athirappilly', 'guruvayur', 'guruvayoor',
      'trivandrum', 'thiruvananthapuram', 'marari', 'vagamon', 'bekal'
    ];
    const isKLStateSlug = (rawSlug === 'kerala');
    const isKLCitySlug = klKeywords.some(kw => rawSlug === kw || rawSlug.replace(/-/g, '') === kw.replace(/-/g, ''));

    if (isKLStateSlug || isKLCitySlug) {
      const hasKLConnection = (
        state.includes('kerala') || stateSlug.includes('kerala') || dSlug === 'kerala' || dest.includes('kerala') ||
        klKeywords.some(kw => dest.includes(kw) || name.includes(kw) || p.slug.includes(kw)) ||
        (p.highlights && p.highlights.some(h => klKeywords.some(kw => h.toLowerCase().includes(kw)))) ||
        (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return klKeywords.some(kw => dt.includes(kw));
        }))
      );

      if (isKLStateSlug && hasKLConnection) return true;

      if (isKLCitySlug) {
        const cleanSlug = rawSlug.replace(/-/g, '');
        const matchedKw = klKeywords.find(kw => rawSlug === kw || cleanSlug === kw.replace(/-/g, '')) || rawSlug;
        const kwSpaced = matchedKw.replace(/-/g, ' ');
        if (dest.includes(kwSpaced) || dest.includes(matchedKw) || name.includes(kwSpaced) || name.includes(matchedKw) || p.slug.includes(matchedKw)) return true;
        if (p.highlights && p.highlights.some(h => h.toLowerCase().includes(kwSpaced) || h.toLowerCase().includes(matchedKw))) return true;
        if (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return dt.includes(kwSpaced) || dt.includes(matchedKw);
        })) return true;
        if (p.hotels && p.hotels.some(h => (h.city && (h.city.toLowerCase().includes(kwSpaced) || h.city.toLowerCase().includes(matchedKw))))) return true;
      }
    }

    const anKeywords = [
      'andaman', 'nicobar', 'port-blair', 'portblair', 'havelock', 'swaraj-dweep',
      'neil-island', 'neilisland', 'shaheed-dweep', 'baratang', 'ross-island'
    ];
    const isANStateSlug = (rawSlug === 'andaman' || rawSlug === 'nicobar' || rawSlug === 'andaman-nicobar');
    const isANIslandSlug = anKeywords.some(kw => rawSlug === kw || rawSlug.replace(/-/g, '') === kw.replace(/-/g, ''));

    if (isANStateSlug || isANIslandSlug) {
      const hasANConnection = (
        state.includes('andaman') || stateSlug.includes('andaman') || dSlug === 'andaman' || dest.includes('andaman') ||
        anKeywords.some(kw => dest.includes(kw) || name.includes(kw) || p.slug.includes(kw)) ||
        (p.highlights && p.highlights.some(h => anKeywords.some(kw => h.toLowerCase().includes(kw)))) ||
        (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return anKeywords.some(kw => dt.includes(kw));
        }))
      );

      if (isANStateSlug && hasANConnection) return true;

      if (isANIslandSlug) {
        const cleanSlug = rawSlug.replace(/-/g, '');
        const matchedKw = anKeywords.find(kw => rawSlug === kw || cleanSlug === kw.replace(/-/g, '')) || rawSlug;
        const kwSpaced = matchedKw.replace(/-/g, ' ');
        if (dest.includes(kwSpaced) || dest.includes(matchedKw) || name.includes(kwSpaced) || name.includes(matchedKw) || p.slug.includes(matchedKw)) return true;
        if (p.highlights && p.highlights.some(h => h.toLowerCase().includes(kwSpaced) || h.toLowerCase().includes(matchedKw))) return true;
        if (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return dt.includes(kwSpaced) || dt.includes(matchedKw);
        })) return true;
        if (p.hotels && p.hotels.some(h => (h.city && (h.city.toLowerCase().includes(kwSpaced) || h.city.toLowerCase().includes(matchedKw))))) return true;
      }
    }

    const ldKeywords = [
      'ladakh', 'leh', 'nubra', 'nubra-valley', 'pangong', 'pangong-tso',
      'zanskar', 'kargil', 'khardungla', 'changla', 'diskit', 'hunder'
    ];
    const isLDStateSlug = (rawSlug === 'ladakh' || rawSlug === 'leh');
    const isLDCitySlug = ldKeywords.some(kw => rawSlug === kw || rawSlug.replace(/-/g, '') === kw.replace(/-/g, ''));

    if (isLDStateSlug || isLDCitySlug) {
      const hasLDConnection = (
        state.includes('ladakh') || stateSlug.includes('ladakh') || dSlug === 'ladakh' || dest.includes('ladakh') ||
        ldKeywords.some(kw => dest.includes(kw) || name.includes(kw) || p.slug.includes(kw)) ||
        (p.highlights && p.highlights.some(h => ldKeywords.some(kw => h.toLowerCase().includes(kw)))) ||
        (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return ldKeywords.some(kw => dt.includes(kw));
        }))
      );

      if (isLDStateSlug && hasLDConnection) return true;

      if (isLDCitySlug) {
        const cleanSlug = rawSlug.replace(/-/g, '');
        const matchedKw = ldKeywords.find(kw => rawSlug === kw || cleanSlug === kw.replace(/-/g, '')) || rawSlug;
        const kwSpaced = matchedKw.replace(/-/g, ' ');
        if (dest.includes(kwSpaced) || dest.includes(matchedKw) || name.includes(kwSpaced) || name.includes(matchedKw) || p.slug.includes(matchedKw)) return true;
        if (p.highlights && p.highlights.some(h => h.toLowerCase().includes(kwSpaced) || h.toLowerCase().includes(matchedKw))) return true;
        if (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return dt.includes(kwSpaced) || dt.includes(matchedKw);
        })) return true;
        if (p.hotels && p.hotels.some(h => (h.city && (h.city.toLowerCase().includes(kwSpaced) || h.city.toLowerCase().includes(matchedKw))))) return true;
      }
    }

    const jmKeywords = ['jammu', 'katra', 'vaishno-devi', 'vaishnodevi'];
    const isJMStateSlug = (rawSlug === 'jammu' || rawSlug === 'katra' || rawSlug === 'vaishno-devi' || rawSlug === 'vaishnodevi');

    if (isJMStateSlug) {
      if (
        state.includes('jammu') || stateSlug.includes('jammu') || dSlug === 'jammu' || dest.includes('jammu') ||
        jmKeywords.some(kw => dest.includes(kw) || name.includes(kw) || p.slug.includes(kw)) ||
        (p.highlights && p.highlights.some(h => jmKeywords.some(kw => h.toLowerCase().includes(kw)))) ||
        (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return jmKeywords.some(kw => dt.includes(kw));
        })) ||
        (p.hotels && p.hotels.some(h => (h.city && jmKeywords.some(kw => h.city.toLowerCase().includes(kw)))))
      ) return true;
    }

    const lkKeywords = ['lakshadweep', 'agatti', 'bangaram', 'thinnakara', 'kavaratti', 'minicoy', 'kadmat'];
    const isLKStateSlug = (rawSlug === 'lakshadweep');
    const isLKIslandSlug = lkKeywords.some(kw => rawSlug === kw || rawSlug.replace(/-/g, '') === kw.replace(/-/g, ''));

    if (isLKStateSlug || isLKIslandSlug) {
      const hasLKConnection = (
        state.includes('lakshadweep') || stateSlug.includes('lakshadweep') || dSlug === 'lakshadweep' || dest.includes('lakshadweep') ||
        lkKeywords.some(kw => dest.includes(kw) || name.includes(kw) || p.slug.includes(kw)) ||
        (p.highlights && p.highlights.some(h => lkKeywords.some(kw => h.toLowerCase().includes(kw)))) ||
        (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return lkKeywords.some(kw => dt.includes(kw));
        })) ||
        (p.hotels && p.hotels.some(h => (h.city && lkKeywords.some(kw => h.city.toLowerCase().includes(kw)))))
      );

      if (isLKStateSlug && hasLKConnection) return true;

      if (isLKIslandSlug) {
        const cleanSlug = rawSlug.replace(/-/g, '');
        const matchedKw = lkKeywords.find(kw => rawSlug === kw || cleanSlug === kw.replace(/-/g, '')) || rawSlug;
        const kwSpaced = matchedKw.replace(/-/g, ' ');
        if (dest.includes(kwSpaced) || dest.includes(matchedKw) || name.includes(kwSpaced) || name.includes(matchedKw) || p.slug.includes(matchedKw)) return true;
        if (p.highlights && p.highlights.some(h => h.toLowerCase().includes(kwSpaced) || h.toLowerCase().includes(matchedKw))) return true;
        if (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return dt.includes(kwSpaced) || dt.includes(matchedKw);
        })) return true;
        if (p.hotels && p.hotels.some(h => (h.city && (h.city.toLowerCase().includes(kwSpaced) || h.city.toLowerCase().includes(matchedKw))))) return true;
      }
    }

    const isUTUnionSlug = (rawSlug === 'daman-and-diu' || rawSlug === 'daman-diu');
    const isDamanSlug = (rawSlug === 'daman');
    const isDiuSlug = (rawSlug === 'diu');
    const isSilvassaSlug = (rawSlug === 'silvassa' || rawSlug === 'dadra');

    if (isUTUnionSlug || isDamanSlug || isDiuSlug || isSilvassaSlug) {
      if (dSlug.includes('andaman') || dest.includes('andaman') || name.includes('andaman')) {
        return false;
      }

      if (isUTUnionSlug) {
        if (state.includes('daman') || stateSlug.includes('daman') || dest.includes('daman') || dest.includes('diu') || dSlug === 'daman' || dSlug === 'diu') return true;
        if (name.includes('daman') || name.includes('diu')) return true;
      }

      if (isDamanSlug) {
        if (dSlug === 'daman' || dest.includes('daman') || (name.includes('daman') && !name.includes('andaman'))) return true;
        if (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes('daman'))) return true;
      }

      if (isDiuSlug) {
        if (dSlug === 'diu' || dest.includes('diu') || name.includes('diu')) return true;
        if (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes('diu'))) return true;
        if (p.highlights && p.highlights.some(h => h.toLowerCase().includes('diu'))) return true;
        if (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return dt.includes('diu');
        })) return true;
      }

      if (isSilvassaSlug) {
        if (dSlug === 'silvassa' || stateSlug.includes('dadra') || dest.includes('silvassa') || name.includes('silvassa') || (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes('silvassa')))) return true;
      }
    }

    const isPondicherrySlug = (rawSlug === 'puducherry' || rawSlug === 'pondicherry' || rawSlug === 'pondy');
    if (isPondicherrySlug) {
      if (
        dSlug === 'puducherry' || dSlug === 'pondicherry' ||
        dest.includes('puducherry') || dest.includes('pondicherry') ||
        state.includes('puducherry') || state.includes('pondicherry') ||
        stateSlug.includes('puducherry') || stateSlug.includes('pondicherry') ||
        name.includes('puducherry') || name.includes('pondicherry') ||
        (p.coveredCities && p.coveredCities.some(c => c.toLowerCase().includes('puducherry') || c.toLowerCase().includes('pondicherry'))) ||
        (p.highlights && p.highlights.some(h => h.toLowerCase().includes('puducherry') || h.toLowerCase().includes('pondicherry') || h.toLowerCase().includes('auroville') || h.toLowerCase().includes('aurobindo'))) ||
        (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return dt.includes('puducherry') || dt.includes('pondicherry') || dt.includes('auroville');
        }))
      ) return true;
    }

    if (
      (rawSlug === 'north-east' || rawSlug === 'northeast') &&
      ((p.coveredStateSlugs &&
        ['assam', 'meghalaya', 'arunachal-pradesh', 'nagaland', 'manipur', 'mizoram', 'tripura', 'sikkim'].some((s) =>
          p.coveredStateSlugs!.includes(s)
        )) ||
        ['assam', 'meghalaya', 'arunachal-pradesh', 'nagaland', 'manipur', 'mizoram', 'tripura', 'sikkim'].includes(stateSlug) ||
        dest.includes('meghalaya') ||
        dest.includes('kaziranga') ||
        dest.includes('tawang') ||
        dest.includes('sikkim') ||
        dest.includes('darjeeling') ||
        dest.includes('north east') ||
        region.includes('north-east'))
    ) {
      return true;
    }

    if (
      (rawSlug === 'gujarat' || rawSlug === 'kutch') &&
      (dest.includes('kutch') ||
        dest.includes('dwarka') ||
        dest.includes('statue') ||
        dest.includes('gir') ||
        dest.includes('gujarat'))
    ) {
      return true;
    }

    if (
      (rawSlug === 'up' || rawSlug === 'uttar-pradesh' || rawSlug === 'ayodhya' || rawSlug === 'varanasi' || rawSlug === 'kashi' || rawSlug === 'prayagraj' || rawSlug === 'mathura' || rawSlug === 'vrindavan' || rawSlug === 'agra' || rawSlug === 'lucknow' || rawSlug === 'gorakhpur' || rawSlug === 'chitrakoot' || rawSlug === 'mukteshwar' || rawSlug === 'kushinagar' || rawSlug === 'deoghar') &&
      (dest.includes('ayodhya') || dest.includes('varanasi') || dest.includes('lucknow') || dest.includes('mathura') || dest.includes('uttar pradesh') || dest.includes('agra') || dest.includes('prayagraj') || dest.includes('gorakhpur') || dest.includes('chitrakoot') || dest.includes('mukteshwar') || dest.includes('kushinagar') || dest.includes('deoghar') || dSlug === 'uttar-pradesh' || p.stateSlug === 'uttar-pradesh' || p.slug.includes('uttar-pradesh'))
    ) {
      if (rawSlug === 'up' || rawSlug === 'uttar-pradesh') return true;
      if (dest.includes(rawSlug) || name.includes(rawSlug) || p.slug.includes(rawSlug) || (rawSlug === 'kashi' && (dest.includes('varanasi') || name.includes('kashi') || name.includes('varanasi')))) return true;
    }

    const tnKeywords = ['ooty', 'kodaikanal', 'rameshwaram', 'madurai', 'kanyakumari', 'chennai', 'mahabalipuram', 'yercaud', 'coonoor', 'vellore', 'tiruchirappalli', 'kanchipuram', 'puducherry', 'pondicherry', 'dhanushkodi'];
    const isTNStateSlug = (rawSlug === 'tamilnadu' || rawSlug === 'tamil-nadu' || rawSlug === 'south-india');
    const isTNCitySlug = tnKeywords.includes(rawSlug);

    if (isTNStateSlug || isTNCitySlug) {
      const hasTNConnection = (
        state.includes('tamil') || stateSlug.includes('tamil') || dSlug === 'tamilnadu' || dSlug === 'south-india' ||
        tnKeywords.some(kw => dest.includes(kw) || name.includes(kw) || p.slug.includes(kw)) ||
        (p.highlights && p.highlights.some(h => tnKeywords.some(kw => h.toLowerCase().includes(kw)))) ||
        (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return tnKeywords.some(kw => dt.includes(kw));
        }))
      );

      if (isTNStateSlug && hasTNConnection) return true;

      if (isTNCitySlug) {
        const cityKey = rawSlug === 'pondicherry' ? 'puducherry' : rawSlug;
        if (dest.includes(cityKey) || name.includes(cityKey) || p.slug.includes(cityKey)) return true;
        if (p.highlights && p.highlights.some(h => h.toLowerCase().includes(cityKey))) return true;
        if (p.itinerary && p.itinerary.some(day => ((day.title || '') + ' ' + (day.description || '')).toLowerCase().includes(cityKey))) return true;
      }
    }

    const kaKeywords = ['coorg', 'chikmagalur', 'sakleshpur', 'bangalore', 'bengaluru', 'murudeshwar', 'gokarna', 'mysore', 'kabini', 'hampi'];
    if (rawSlug === 'karnataka') {
      if (
        state.includes('karnataka') || stateSlug.includes('karnataka') || dSlug === 'karnataka' ||
        kaKeywords.some(kw => dest.includes(kw) || name.includes(kw) || p.slug.includes(kw)) ||
        (p.highlights && p.highlights.some(h => kaKeywords.some(kw => h.toLowerCase().includes(kw)))) ||
        (p.itinerary && p.itinerary.some(day => {
          const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
          return kaKeywords.some(kw => dt.includes(kw));
        }))
      ) return true;
    }

    const wbKeywords = ['darjeeling', 'kalimpong', 'kurseong', 'siliguri', 'sundarbans', 'digha', 'kolkata', 'bengal'];
    const sikkimKeywords = ['gangtok', 'pelling', 'lachung', 'lachen', 'zuluk', 'namchi', 'sikkim', 'changu', 'gurudongmar', 'yumthang'];

    const isWBStateSlug = (rawSlug === 'west-bengal' || rawSlug === 'bengal');
    const isSikkimStateSlug = (rawSlug === 'sikkim' || rawSlug === 'north-east' || rawSlug === 'northeast');
    const isWBCitySlug = wbKeywords.includes(rawSlug);
    const isSikkimCitySlug = sikkimKeywords.includes(rawSlug);

    if (isWBStateSlug || isSikkimStateSlug || isWBCitySlug || isSikkimCitySlug) {
      if (isWBStateSlug) {
        if (
          state.includes('bengal') || stateSlug.includes('bengal') || dSlug === 'west-bengal' || dest.includes('bengal') ||
          wbKeywords.some(kw => dest.includes(kw) || name.includes(kw) || p.slug.includes(kw)) ||
          (p.highlights && p.highlights.some(h => wbKeywords.some(kw => h.toLowerCase().includes(kw)))) ||
          (p.itinerary && p.itinerary.some(day => {
            const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
            return wbKeywords.some(kw => dt.includes(kw));
          }))
        ) return true;
      }

      if (isSikkimStateSlug) {
        if (
          state.includes('sikkim') || stateSlug.includes('sikkim') || dSlug === 'sikkim' || dest.includes('sikkim') ||
          sikkimKeywords.some(kw => dest.includes(kw) || name.includes(kw) || p.slug.includes(kw)) ||
          (p.highlights && p.highlights.some(h => sikkimKeywords.some(kw => h.toLowerCase().includes(kw)))) ||
          (p.itinerary && p.itinerary.some(day => {
            const dt = ((day.title || '') + ' ' + (day.description || '') + ' ' + (day.hotel || '')).toLowerCase();
            return sikkimKeywords.some(kw => dt.includes(kw));
          }))
        ) return true;
      }

      if (isWBCitySlug || isSikkimCitySlug) {
        if (dest.includes(rawSlug) || name.includes(rawSlug) || p.slug.includes(rawSlug)) return true;
        if (p.highlights && p.highlights.some(h => h.toLowerCase().includes(rawSlug))) return true;
        if (p.itinerary && p.itinerary.some(day => ((day.title || '') + ' ' + (day.description || '')).toLowerCase().includes(rawSlug))) return true;
      }
    }

    // Direct match for MMT Sync bulk-uploaded packages
    if (p.batch_source === 'mmt_sync') {
      if (
        dSlug === rawSlug ||
        dSlug.includes(rawSlug) ||
        rawSlug.includes(dSlug) ||
        dest.includes(rawSlug) ||
        p.slug.includes(rawSlug) ||
        (p.stateSlug && p.stateSlug === rawSlug)
      ) {
        return true;
      }
    }

    // Additional international aliases
    if (
      (rawSlug === 'dubai' || rawSlug === 'uae') && p.isInternational &&
      (dest.includes('dubai') || dest.includes('uae') || name.includes('dubai') || p.id === 'pkg-intl-dubai')
    ) return true;

    if (
      (rawSlug === 'bali' || rawSlug === 'indonesia') && p.isInternational &&
      (dest.includes('bali') || dest.includes('indonesia') || name.includes('bali') || p.id === 'pkg-intl-bali')
    ) return true;

    if (
      rawSlug === 'thailand' && p.isInternational &&
      (dest.includes('thailand') || name.includes('thailand') || p.id === 'pkg-intl-thailand')
    ) return true;

    if (
      rawSlug === 'singapore' && p.isInternational &&
      (dest.includes('singapore') || name.includes('singapore') || p.id === 'pkg-intl-singapore')
    ) return true;

    if (
      ['maldives', 'male', 'hulhumale', 'maafushi', 'south-ari-atoll'].includes(rawSlug) && p.isInternational &&
      (dSlug === 'maldives' || country.includes('maldives') || dest.includes('maldives') || name.includes('maldives') || (p.citySlugs && p.citySlugs.includes(rawSlug)) || p.id === 'pkg-intl-maldives')
    ) return true;

    return false;
  });
}

export async function generateMetadata({ params }: { params: { destination: string } }): Promise<Metadata> {
  const rawSlug = params.destination.toLowerCase().trim();
  const destName = rawSlug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const { packages: dbPackages } = await fetchAllPackagesFromSupabase().catch(() => ({
    packages: getServerCustomPackages(),
  }));
  const allCatalog = dbPackages.length > 0 ? dbPackages : getAllCatalogPackages();
  const matched = matchPackagesForDestination(rawSlug, allCatalog);

  const minPrice = matched.length > 0
    ? Math.min(...matched.map((p) => Math.min(p.startingPrice || 14999, p.discountPrice || p.startingPrice || 14999)))
    : 14999;

  const rawHero = matched[0]?.heroImage || '/destinations/hero-holidays.jpg';
  const heroImg = rawHero.startsWith('http') ? rawHero : `https://www.tripcustomizer.com${rawHero}`;
  const packageCount = matched.length > 0 ? `${matched.length}+ Verified Itineraries` : 'Custom Itineraries';
  const title = `${destName} Tour Packages 2026: Starting @ ₹${minPrice.toLocaleString('en-IN')} | Trip Customizer`;
  const description = `Explore ${packageCount} for ${destName} holidays starting @ ₹${minPrice.toLocaleString('en-IN')}. Includes 4-star hotels, flights, private transfers, visa assistance & 24x7 support.`;
  const canonicalUrl = `https://www.tripcustomizer.com/holidays/${rawSlug}`;

  return {
    title,
    description,
    keywords: [
      `${destName} tour packages`,
      `${destName} holiday package`,
      `${destName} tourism 2026`,
      `${destName} honeymoon packages`,
      `customized ${destName} itinerary`,
      'Trip Customizer',
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'Trip Customizer',
      type: 'website',
      images: [
        {
          url: heroImg,
          width: 1200,
          height: 630,
          alt: `${destName} Holiday Packages`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [heroImg],
    },
  };
}

export default async function DestinationListingPage({ params }: { params: { destination: string } }) {
  const rawSlug = params.destination.toLowerCase().trim();
  const { packages: dbPackages } = await fetchAllPackagesFromSupabase().catch(() => ({
    packages: getServerCustomPackages(),
  }));
  const allCatalog = dbPackages.length > 0 ? dbPackages : getAllCatalogPackages();
  const matchedPackages = matchPackagesForDestination(rawSlug, allCatalog);

  if (matchedPackages.length === 0) {
    notFound();
  }

  const displayPackages = matchedPackages;
  const isIntlSlug = matchedPackages.some((p) => p.isInternational);

  const allProgPackages = getAllProgrammaticPackages();
  const destinationProgPackages = allProgPackages.filter(
    (p) =>
      p.destinationSlug === rawSlug ||
      rawSlug.includes(p.destinationSlug) ||
      p.slug.includes(rawSlug) ||
      (rawSlug === 'dubai' && p.slug.startsWith('dubai-')) ||
      (rawSlug === 'kashmir' && p.slug.startsWith('kashmir-')) ||
      (rawSlug === 'bali' && p.slug.startsWith('bali-')) ||
      (rawSlug === 'thailand' && p.slug.startsWith('thailand-')) ||
      (rawSlug === 'ayodhya' && p.slug.startsWith('ayodhya-')) ||
      (rawSlug === 'char-dham' && p.slug.startsWith('char-dham-')) ||
      (rawSlug === 'goa' && p.slug.startsWith('goa-')) ||
      (rawSlug === 'kerala' && p.slug.startsWith('kerala-'))
  );

  const destName = rawSlug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.tripcustomizer.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Holidays',
        item: 'https://www.tripcustomizer.com/holidays',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${destName} Tour Packages`,
        item: `https://www.tripcustomizer.com/holidays/${rawSlug}`,
      },
    ],
  };

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${destName} Holiday Tour Packages 2026`,
    numberOfItems: displayPackages.length,
    itemListElement: displayPackages.slice(0, 24).map((p, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: p.name,
      url: `https://www.tripcustomizer.com/holidays/${p.destinationSlug}/${p.slug}`,
    })),
  };

  const minPrice = displayPackages.length > 0
    ? Math.min(...displayPackages.map((p) => Math.min(p.startingPrice || 14999, p.discountPrice || p.startingPrice || 14999)))
    : 14999;
  const maxPrice = displayPackages.length > 0
    ? Math.max(...displayPackages.map((p) => Math.max(p.startingPrice || 55000, p.discountPrice || 55000)))
    : 55000;
  const recommendedDays = displayPackages.length > 0
    ? Math.round(displayPackages.reduce((acc, p) => acc + (p.durationDays || 5), 0) / displayPackages.length)
    : 5;

  const speakableWebPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `${destName} Tour Packages 2026: Customized Holiday & Travel Guide`,
    url: `https://www.tripcustomizer.com/holidays/${rawSlug}`,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2.aeo-question', '.speakable-content', '.aeo-answer'],
    },
  };

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How to Book and Customize a ${destName} Tour Package`,
    description: `Step-by-step guide to customizing and booking an all-inclusive ${destName} holiday package with flights, 4-star hotels, and transfers from India.`,
    totalTime: 'PT10M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Select Departure City and Travel Dates',
        text: 'Choose your preferred departure airport (Delhi, Mumbai, Ahmedabad, Bangalore, Kolkata, Pune) and travel dates.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Choose Hotel Category',
        text: 'Select 3-Star comfort, 4-Star deluxe, or 5-Star luxury resort accommodations with daily breakfast.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Personalize Sightseeing and Activities',
        text: 'Add private sightseeing tours, island excursions, desert safaris, or temple darshans according to your preferences.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Confirm with 5% GST Invoice',
        text: 'Receive your transparent quotation with guaranteed departure vouchers and 24x7 dedicated travel desk support.',
      },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `How much does a ${destName} tour package cost from India?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `A customized ${destName} tour package from India typically costs between ₹${minPrice.toLocaleString('en-IN')} to ₹${maxPrice.toLocaleString('en-IN')} per person for a ${recommendedDays} Days vacation. This price includes verified 4-star deluxe hotel accommodations, daily breakfast and dinner, private AC airport transfers, guided sightseeing excursions, and 24x7 dedicated travel desk support.`,
        },
      },
      {
        '@type': 'Question',
        name: `What is the best time to visit ${destName}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `The peak travel season for ${destName} is during pleasant weather months with clear skies suitable for outdoor sightseeing. Booking your holiday package 30 to 45 days in advance guarantees early-bird airfare discounts, preferred flight timings, and guaranteed room availability at top-rated 4-star and 5-star properties.`,
        },
      },
      {
        '@type': 'Question',
        name: `Are flights and visa assistance included in ${destName} packages?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes, all ${destName} tour packages booked on Trip Customizer can be bundled with confirmed round-trip flights departing from major Indian airports (Delhi, Mumbai, Ahmedabad, Kolkata, Bangalore). International itineraries include step-by-step visa assistance with 5% GST tax compliant invoicing.`,
        },
      },
      {
        '@type': 'Question',
        name: `Can I customize my ${destName} tour itinerary?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes, 100% of our ${destName} packages can be tailored to your preferred travel dates, duration, hotel rating, and custom sightseeing preferences via our 24x7 travel desk on WhatsApp at +91 7408763401.`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableWebPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Suspense fallback={<div className="min-h-screen bg-slate-900 py-20 text-center text-white font-bold">Loading holiday packages...</div>}>
        <HolidayListingView
          initialPackages={displayPackages.map(toPackageListingSummary)}
          title={`${destName} Tour Packages`}
          subtitle={`Explore handcrafted ${destName} holiday packages with flights, luxury hotels, private cabs & 24x7 travel support.`}
          badgeText={`${destName} Verified Itineraries`}
          defaultDestinationSlug={rawSlug}
        />
      </Suspense>

      {/* Server-Side Rendered Crawlable HTML Section for Googlebot Indexing & AI Search */}
      <section className="bg-slate-100 py-12 border-t border-slate-200 text-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <header className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-950 mb-2">
              {destName} Tour Packages 2026: Customized Holiday & Travel Guide
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-4xl leading-relaxed">
              Plan your dream vacation to {destName} with Trip Customizer. Our handcrafted {destName} holiday packages include 4-star deluxe hotel stays, daily breakfast & dinner, private AC airport transfers, guided sightseeing tours, and 24x7 travel desk support.
            </p>
          </header>

          {/* AEO Direct Answer Box (Optimized for Featured Snippets Position 0 & Voice Search) */}
          <AEODirectAnswerBox
            destName={destName}
            destinationSlug={rawSlug}
            isInternational={isIntlSlug}
            minPrice={minPrice}
            maxPrice={maxPrice}
            recommendedDays={recommendedDays}
          />

          {/* Pricing Table for Featured Snippets */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8 overflow-x-auto">
            <h2 className="text-lg font-bold text-slate-950 mb-4">
              Best Selling {destName} Tour Packages & Starting Price List 2026
            </h2>
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-extrabold uppercase tracking-wider">
                  <th className="p-3">Package Name</th>
                  <th className="p-3">Duration</th>
                  <th className="p-3">Hotel Category</th>
                  <th className="p-3">Starting Price</th>
                  <th className="p-3">Inclusions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {displayPackages.slice(0, 25).map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3 font-bold text-slate-900">{p.name}</td>
                    <td className="p-3 whitespace-nowrap">{p.durationDays}D / {p.durationNights}N</td>
                    <td className="p-3 whitespace-nowrap">{p.hotelCategory || '4-Star Deluxe'}</td>
                    <td className="p-3 font-extrabold text-emerald-600 whitespace-nowrap">₹{(Math.min(p.startingPrice || 14999, p.discountPrice || p.startingPrice || 14999)).toLocaleString('en-IN')}</td>
                    <td className="p-3">{p.inclusions ? p.inclusions.slice(0, 3).join(', ') : 'Hotels, Breakfast, Cabs'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* City Departures & Programmatic Hub Links for Internal Link Equity */}
          {destinationProgPackages.length > 0 && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
              <h2 className="text-base sm:text-lg font-bold text-slate-950 mb-2">
                Popular City Departures for {destName} Tour Packages 2026
              </h2>
              <p className="text-xs text-slate-600 mb-4">
                Explore customized itineraries with direct flights, private airport transfers, and 4-star hotel stays departing from your city:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {destinationProgPackages.map((prog) => (
                  <Link
                    key={prog.slug}
                    href={`/packages/${prog.slug}`}
                    className="p-3.5 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50/50 transition-all group block text-left shadow-2xs"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-slate-900 group-hover:text-brand-700">
                      <span>{prog.departureCity.city} Departure</span>
                      <span className="text-emerald-600">₹{(Math.min(prog.startingPrice, prog.discountPrice || prog.startingPrice)).toLocaleString('en-IN')}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 line-clamp-1 font-medium">{prog.h1}</p>
                    <span className="text-[10px] text-brand-600 font-bold mt-1.5 inline-block group-hover:underline">View Itinerary & Book &rarr;</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Travel Guide & FAQs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
              <h2 className="text-base font-bold text-slate-950">
                Key Highlights & Sightseeing in {destName}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Whether you are traveling for a romantic honeymoon, a family vacation, or a spiritual pilgrimage, {destName} offers iconic landmarks, cultural heritage, and scenic landscapes. Customize your daily itinerary with our senior travel desk.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-slate-700 font-medium">
                <li>Customized day-by-day itineraries tailored to your budget</li>
                <li>Private AC cabs for airport transfers and local sightseeing</li>
                <li>Flexible booking policy with 5% GST tax compliance invoice</li>
                <li>24/7 dedicated travel manager support throughout the tour</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
              <h2 className="text-base font-bold text-slate-950">
                Frequently Asked Questions (FAQs) - {destName} Travel
              </h2>
              <div className="space-y-3">
                <div>
                  <h3 className="font-bold text-slate-900">What is the best time to visit {destName}?</h3>
                  <p className="text-slate-600 text-xs mt-0.5">The peak travel season is during pleasant weather months. Contact our desk for month-by-month climate recommendations.</p>
                </div>
                <div className="border-t border-slate-100 pt-2">
                  <h3 className="font-bold text-slate-900">Are flights and meals included in {destName} packages?</h3>
                  <p className="text-slate-600 text-xs mt-0.5">Yes, all packages offer customizable options including round-trip flight bookings, daily breakfast, and dinner buffet options.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
