import { useEffect, useRef, useState } from 'react';
import ayodhyaSunrise from './assets/ayodhya-sunrise.jpg';
import bharatImage from './assets/bharat.jpg';
import bhajanKirtan from './assets/bhajan-kirtan.jpg';
import dharmaSymbol from './assets/dharma-symbol.jpg';
import hanumanDevotion from './assets/hanuman-devotion.jpg';
import hanumanLeap from './assets/hanuman-leap.jpg';
import lakshmanImage from './assets/lakshman.jpg';
import lankaDahan from './assets/lanka-dahan.jpg';
import mataSitaImage from './assets/mata-sita.jpg';
import prasadDistribution from './assets/prasad-distribution.jpg';
import ramChildhood from './assets/ram-childhood.jpg';
import ramDarbar from './assets/ram-darbar.jpg';
import ramHanumanMeet from './assets/ram-hanuman-meet.jpg';
import ramJanm from './assets/ram-janm.jpg';
import ramNavamiPuja from './assets/ram-navami-puja.jpg';
import ramRajyaIdeal from './assets/ram-rajya-ideal.jpg';
import ramRajya from './assets/ram-rajya.jpg';
import ramRavanWar from './assets/ram-ravan-war.jpg';
import ramReturnAyodhya from './assets/ram-return-ayodhya.jpg';
import ramSetu from './assets/ram-setu.jpg';
import ramValues from './assets/ram-values.jpg';
import ramVanvas from './assets/ram-vanvas.jpg';
import ramayanPath from './assets/ramayan-path.jpg';
import ravanVadh from './assets/ravan-vadh.jpg';
import shabariBerries from './assets/shabari-berries.jpg';
import shabariImage from './assets/shabari.jpg';
import sitaHaran from './assets/sita-haran.jpg';
import sitaSwayamvar from './assets/sita-swayamvar.jpg';
import tadkaVadh from './assets/tadka-vadh.jpg';
import templeDecoration from './assets/temple-decoration.jpg';
import vibhishanImage from './assets/vibhishan.jpg';
import ramBhajanTrack from './assets/ram-bhajan-source.mp3';

const MUSIC_START_SECONDS = 10;

const translations = {
  hi: {
    brand: 'श्रीराम जी कथा',
    nav: {
      story: 'कथा',
      characters: 'पात्र',
      values: 'आदर्श',
      bhajan: 'भजन',
      festival: 'उत्सव'
    },
    toggle: {
      hi: 'हिंदी',
      en: 'English'
    },
    hero: {
      eyebrow: 'राम नवमी विशेष',
      title: 'श्रीराम जी की कथा और भक्ति को समर्पित एक विशेष उत्सव-पृष्ठ',
      description:
        'यह वेबसाइट अब आपके द्वारा जोड़ी गई वास्तविक छवियों के अनुरूप तैयार की गई है। प्रत्येक छवि पूर्ण रूप से दिखाई देगी, कहीं भी कटेगी नहीं, और संपूर्ण अनुभव हिंदी तथा अंग्रेज़ी दोनों में उपलब्ध है।',
      primary: 'पूर्ण कथा पढ़ें',
      secondary: 'भजन सुनें',
      panelLabel: 'आज का भाव',
      panelTitle: 'मर्यादा, भक्ति और प्रकाश',
      panelText:
        'यह पृष्ठ रामनवमी के लिए एक सुगढ़, भावपूर्ण और पूर्णतः अनुकूल अनुभव है, जहाँ श्रीराम जी के जन्म से रामराज्य तक की यात्रा छवियों और कथा के साथ प्रस्तुत की गई है।',
      mantras: ['श्रीराम जय राम जय जय राम', 'सीताराम, सीताराम', 'जय श्रीराम']
    },
    heroKicker: 'जय श्रीराम',
    heroPillars: ['मर्यादा का आदर्श', 'भक्ति का स्पंदन', 'रामराज्य की ज्योति'],
    storyHeading: {
      kicker: 'पूर्ण कथा',
      title: 'श्रीराम जी के जन्म से रामराज्य तक',
      text: 'यह चित्रमय समयरेखा रामायण की प्रमुख घटनाओं को सहज, संक्षिप्त और भावपूर्ण रूप में प्रस्तुत करती है, ताकि यह पृष्ठ ज्ञानवर्धक भी रहे और भक्तिमय भी।'
    },
    stories: [
      {
        phase: 'अवतार की शुरुआत',
        title: 'श्रीराम जी का जन्म',
        summary:
          'राजा दशरथ के पुत्रेष्टि यज्ञ के उपरांत माता कौशल्या के गर्भ से श्रीराम जी का जन्म होता है। रामनवमी इसी दिव्य अवतरण का पावन उत्सव है।',
        detail:
          'इस क्षण को धर्म की पुनर्स्थापना, करुणा की स्थापना और आदर्श नेतृत्व के अवतरण के रूप में देखा जाता है।',
        takeaway: 'जब समाज को दिशा चाहिए होती है, तब आदर्श व्यक्तित्व अवतरित होते हैं।'
      },
      {
        phase: 'बालकांड',
        title: 'बाल्यकाल और शिक्षा',
        summary:
          'गुरु वशिष्ठ के सान्निध्य में श्रीराम जी ने शास्त्र, शस्त्र, नीति और विनम्रता का ज्ञान प्राप्त किया। आगे चलकर विश्वामित्र जी उन्हें यज्ञ की रक्षा के लिए साथ ले गए।',
        detail:
          'बाल्यकाल से ही श्रीराम जी का स्वभाव संतुलित, अनुशासित और लोकहितकारी दिखाई देता है।',
        takeaway: 'शक्ति तभी मंगलकारी है जब वह मर्यादा में हो।'
      },
      {
        phase: 'धर्म रक्षा',
        title: 'ताड़का वध',
        summary:
          'विश्वामित्र जी के साथ जाते हुए श्रीराम जी ताड़का और अन्य विघ्नकारी राक्षसों का अंत करते हैं तथा ऋषियों के यज्ञ की रक्षा करते हैं।',
        detail:
          'यह केवल युद्ध नहीं, बल्कि धर्मरक्षा के लिए शक्ति के उचित प्रयोग का श्रेष्ठ उदाहरण है।',
        takeaway: 'बल का सर्वोत्तम उपयोग रक्षा में है, अन्याय में नहीं।'
      },
      {
        phase: 'मिथिला प्रसंग',
        title: 'सीता जी का स्वयंवर',
        summary:
          'राजा जनक के दरबार में श्रीराम जी शिवधनुष उठाकर प्रत्यंचा चढ़ाते हैं और सीता जी का स्वयंवर संपन्न होता है।',
        detail:
          'श्रीराम जी और सीता जी का मिलन भारतीय परंपरा में आदर्श दांपत्य, शील और समर्पण का प्रतीक माना जाता है।',
        takeaway: 'महानता के साथ विनम्रता हो, तभी उसका तेज पूर्ण होता है।'
      },
      {
        phase: 'वनगमन',
        title: 'श्रीराम जी का वनवास',
        summary:
          'कैकेयी के वरदानों के कारण श्रीराम जी चौदह वर्ष का वनवास स्वीकार करते हैं। सीता जी और लक्ष्मण जी भी उनके साथ वन को प्रस्थान करते हैं।',
        detail:
          'राजसिंहासन छोड़कर वचन और मर्यादा को चुनना श्रीराम जी के चरित्र की सबसे बड़ी विशेषता है।',
        takeaway: 'सत्य सुविधा से बड़ा होता है।'
      },
      {
        phase: 'अरण्यकांड',
        title: 'सीता जी का हरण',
        summary:
          'वनवास के दौरान रावण छलपूर्वक सीता जी का हरण कर लेता है। यहीं से कथा व्यक्तिगत पीड़ा से धर्मयुद्ध की दिशा में आगे बढ़ती है।',
        detail:
          'श्रीराम जी का विरह, जटायु की वीरता और सीता जी की खोज इस कथा को गहरी मानवीय संवेदना प्रदान करती है।',
        takeaway: 'दुःख भी धर्ममार्गी को रोक नहीं सकता।'
      },
      {
        phase: 'भक्ति और मैत्री',
        title: 'हनुमान जी से मिलन',
        summary:
          'सीता जी की खोज में श्रीराम जी की भेंट हनुमान जी से होती है, जो उन्हें सुग्रीव से मिलाते हैं और वानर सेना का मार्ग प्रशस्त करते हैं।',
        detail:
          'यहीं से रामकथा में भक्ति, सेवा और नेतृत्व का अद्भुत संगम दिखाई देता है।',
          takeaway: 'सच्चा सेवक वही है जो संकट में मार्ग बना दे।'
      },
      {
        phase: 'समर्पण की उड़ान',
        title: 'शबरी जी और हनुमान जी का भाव',
        summary:
          'शबरी जी की भक्ति और हनुमान जी का समर्पण, रामकथा के सबसे हृदयस्पर्शी प्रसंगों में गिने जाते हैं।',
        detail:
          'श्रीराम जी का प्रेम सामाजिक स्थिति नहीं, हृदय की सच्चाई को देखता है।',
        takeaway: 'भक्ति में सरलता सबसे बड़ा आभूषण है।'
      },
      {
        phase: 'लंका की दिशा',
        title: 'रामसेतु निर्माण',
        summary:
          'समुद्र पर सेतु निर्माण केवल युद्ध की तैयारी नहीं, बल्कि सामूहिक विश्वास और असंभव को संभव करने का प्रतीक है।',
        detail:
          'श्रीराम जी के नेतृत्व में प्रत्येक सहयोगी अपनी सामर्थ्य से बढ़कर योगदान देता है।',
        takeaway: 'एकजुट संकल्प चमत्कार रच सकता है।'
      },
      {
        phase: 'वीरता',
        title: 'हनुमान जी का पराक्रम',
        summary:
          'लंका की खोज, अशोक वाटिका, संदेश पहुँचाना और दहन का प्रसंग हनुमान जी की बुद्धि, शक्ति और समर्पण को प्रकट करता है।',
        detail:
          'श्रीराम जी के कार्य में लगा हुआ मन असंभव दूरी भी पार कर लेता है।',
        takeaway: 'भक्ति व्यक्ति को सामर्थ्य देती है।'
      },
      {
        phase: 'धर्मयुद्ध',
        title: 'रावण के साथ धर्मयुद्ध',
        summary:
          'लंका में श्रीराम जी की सेना और रावण की सेना के बीच भीषण युद्ध होता है। यह केवल शक्ति-संघर्ष नहीं, बल्कि धर्म और अधर्म का निर्णायक क्षण है।',
        detail:
          'विभीषण जी का श्रीराम जी की शरण में आना दिखाता है कि सत्य को चुनने वाला प्रत्येक व्यक्ति आदर का अधिकारी है।',
        takeaway: 'धर्म का पक्ष लेने के लिए जन्म नहीं, निर्णय महत्वपूर्ण है।'
      },
      {
        phase: 'अंतिम विजय',
        title: 'रावण वध और रामराज्य',
        summary:
          'रावण वध के बाद श्रीराम जी अयोध्या लौटते हैं और रामराज्य की स्थापना होती है, जहाँ न्याय, करुणा और लोककल्याण केंद्र में रहते हैं।',
        detail:
          'रामराज्य केवल शासन का स्वरूप नहीं, बल्कि नैतिक और लोकहितकारी व्यवस्था का आदर्श है।',
        takeaway: 'श्रेष्ठ नेतृत्व वही है जिसमें शक्ति के साथ करुणा भी हो।'
      }
    ],
    charactersHeading: {
      kicker: 'प्रमुख पात्र',
      title: 'वे पात्र जो श्रीराम जी की कथा को पूर्ण बनाते हैं',
      text: 'इन सभी चित्रों को लंबवत विन्यास में इस प्रकार रखा गया है कि उनका भाव और स्वरूप पूर्ण रूप से दिखाई दे।'
    },
    characters: [
      {
        name: 'माता सीता जी',
        role: 'धैर्य और शील',
        text: 'सीता जी करुणा, आत्मबल और गरिमा की प्रतिमा हैं। विपत्ति में भी उनका धैर्य अडिग बना रहता है।'
      },
      {
        name: 'लक्ष्मण जी',
        role: 'सेवा और सजगता',
        text: 'लक्ष्मण जी का जीवन निःस्वार्थ सेवा, समर्पण और निरंतर सजगता का उत्कृष्ट उदाहरण है।'
      },
      {
        name: 'भरत जी',
        role: 'त्याग और धर्मनिष्ठा',
        text: 'भरत जी दिखाते हैं कि सच्चा प्रेम अधिकार नहीं माँगता, बल्कि धर्म की रक्षा करता है।'
      },
      {
        name: 'शबरी जी',
        role: 'सरल भक्ति',
        text: 'शबरी जी का प्रसंग बताता है कि ईश्वर तक पहुँचने का मार्ग निष्कपट प्रेम और सरल भक्ति से होकर जाता है।'
      },
      {
        name: 'हनुमान जी',
        role: 'भक्ति में शक्ति',
        text: 'हनुमान जी में बल, बुद्धि, विनम्रता और सम्पूर्ण समर्पण का अद्भुत संतुलन दिखाई देता है।'
      },
      {
        name: 'विभीषण जी',
        role: 'सत्य का चयन',
        text: 'परिवार और राज्य से ऊपर सत्य को चुनना विभीषण जी के चरित्र का केंद्रीय संदेश है।'
      }
    ],
    valuesHeading: {
      kicker: 'जीवन संदेश',
      title: 'श्रीराम जी से क्या सीखें',
      text: 'यह खंड रामकथा के आदर्शों को जीवन-मूल्यों से जोड़ता है और संक्षेप में उनके गहरे संदेश को सामने रखता है।'
    },
    values: [
      'मर्यादा: प्रत्येक संबंध की अपनी गरिमा होती है, और श्रीराम जी उसे निभाने के सर्वोच्च आदर्श हैं।',
      'धैर्य: कठिनतम समय में भी श्रीराम जी आवेश नहीं, संतुलन का मार्ग चुनते हैं।',
      'करुणा: शरण में आए विभीषण जी को स्वीकार करना श्रीराम जी के करुणामय नेतृत्व का प्रमाण है।',
      'नेतृत्व: श्रीराम जी दूसरों को दबाकर नहीं, साथ लेकर आगे बढ़ते हैं।',
      'लोककल्याण: रामराज्य का आदर्श न्यायपूर्ण, सुरक्षित और उत्तरदायी समाज की प्रेरणा देता है।'
    ],
    bhajanHeading: {
      kicker: 'भजन और पाठ',
      title: 'मंत्र, पाठ और भक्ति का अनुभूति-खंड',
      text: 'यहाँ मंत्र-पाठ के साथ भक्ति-चित्र भी दिए गए हैं, ताकि वातावरण अधिक श्रद्धामय और सुंदर लगे।'
    },
    musicPlayer: {
      kicker: 'विशेष भजन',
      title: 'भक्ति लहर',
      text: 'इस भजन का प्ले बटन दबाते ही ध्वनि हमेशा आरंभ के दस सेकंड छोड़कर आगे से प्रारंभ होगी, ताकि सीधे मुख्य भाग सुना जा सके।',
      track: 'रम रम रटत रटत',
      note: 'जब भजन बजेगा, साथ में लयबद्ध तरंगें भी चलेंगी।',
      play: 'भजन चलाएँ',
      pause: 'भजन रोकें'
    },
    chants: [
      {
        id: 'ram',
        title: 'राम नाम जप',
        line: 'श्रीराम जय राम जय जय राम',
        note: 'शांत जप, ध्यान और सामूहिक भजन के लिए उपयुक्त।'
      },
      {
        id: 'sita-ram',
        title: 'सीताराम स्मरण',
        line: 'सीताराम, सीताराम, कहिए जग में सीताराम',
        note: 'करुणा, दांपत्य आदर्श और स्नेह के भाव के लिए उपयुक्त।'
      },
      {
        id: 'jay',
        title: 'जयघोष',
        line: 'जय श्रीराम, जय श्रीराम, जय जय श्रीराम',
        note: 'आरती, शोभायात्रा और उत्सव के उल्लासपूर्ण वातावरण के लिए।'
      }
    ],
    chantButtons: {
      play: 'सुनें',
      stop: 'रोकें',
      unsupported: 'यह सुविधा उपलब्ध नहीं'
    },
    festivalHeading: {
      kicker: 'उत्सव मार्गदर्शिका',
      title: 'रामनवमी कैसे मनाएँ',
      text: 'पूजन, पाठ, सजावट, भजन और प्रसाद के इन चरणों को क्रमबद्ध रूप में रखा गया है, ताकि पूरा उत्सव-संस्कार सहज रूप से समझ में आए।'
    },
    festival: [
      {
        title: 'मंदिर और घर की सजावट',
        text: 'दीप, फूल, आम्र-पल्लव और केसरिया रंगों से सजावट कर वातावरण को पवित्र बनाया जाता है.'
      },
      {
        title: 'राम नवमी पूजा',
        text: 'दोपहर के पावन समय श्रीराम जी के जन्म का स्मरण कर आरती, शंख और जयघोष के साथ पूजा की जाती है।'
      },
      {
        title: 'रामायण पाठ',
        text: 'बालकांड, सुंदरकांड या श्रीराम जी के जन्म-प्रसंग का पाठ उत्सव को आध्यात्मिक गहराई देता है।'
      },
      {
        title: 'भजन और कीर्तन',
        text: 'सामूहिक भजन और नामजप से उत्सव में ऊर्जा, भक्ति और आनंद का वातावरण बनता है।'
      },
      {
        title: 'प्रसाद वितरण',
        text: 'फल, पंचामृत, मिश्री, हलवा या खीर जैसे सात्विक प्रसाद श्रद्धा के साथ वितरित किए जाते हैं।'
      }
    ],
    footer: {
      kicker: 'समापन',
      title: 'श्रीराम जी की कथा केवल पढ़ने की नहीं, जीवन में उतारने की परंपरा है',
      text: 'यह पृष्ठ अब अधिक संतुलित रूप, स्पष्ट भाषा और भक्तिपूर्ण प्रस्तुति के साथ तैयार है, ताकि पढ़ते समय श्रद्धा और सौंदर्य दोनों का अनुभव हो।'
    }
  },
  en: {
    brand: 'Shri Ram Katha',
    nav: {
      story: 'Story',
      characters: 'Characters',
      values: 'Values',
      bhajan: 'Bhajans',
      festival: 'Festival'
    },
    toggle: {
      hi: 'हिंदी',
      en: 'English'
    },
    hero: {
      eyebrow: 'Ram Navami Special',
      title: 'A refined devotional experience dedicated to the life and grace of Shri Ram',
      description:
        'This page now presents your Ram Navami collection with a more polished devotional tone, fully visible imagery and a cleaner bilingual experience built for both reverence and readability.',
      primary: 'Read the sacred journey',
      secondary: 'Play the bhajan',
      panelLabel: 'Sacred Mood',
      panelTitle: 'Grace, devotion and radiant calm',
      panelText:
        'The experience now brings together story, imagery and devotion in a calmer and more premium presentation, from the divine birth of Shri Ram to the ideal vision of Ram Rajya.',
      mantras: ['Shri Ram Jai Ram Jai Jai Ram', 'Sita Ram, Sita Ram', 'Jai Shri Ram']
    },
    heroKicker: 'Jai Shri Ram',
    heroPillars: ['Grace of maryada', 'Rhythm of devotion', 'Light of Ram Rajya'],
    storyHeading: {
      kicker: 'Full Narrative',
      title: 'From the birth of Shri Ram to Ram Rajya',
      text: 'This visual narrative traces the major moments of the Ramayana through a composed sequence of story cards, keeping the page devotional, readable and dignified.'
    },
    stories: [
      {
        phase: 'Divine Beginning',
        title: 'Birth of Ram',
        summary:
          'After King Dasharatha performs the sacred yajna for progeny, Shri Ram is born to Queen Kaushalya. Ram Navami celebrates this divine birth.',
        detail:
          'The moment is seen as the descent of ideal leadership and the restoration of dharma in human life.',
        takeaway: 'When society needs direction, ideal beings take birth.'
      },
      {
        phase: 'Bala Kanda',
        title: 'Childhood and learning',
        summary:
          'Under Guru Vashishtha, Ram learns scripture, warfare, ethics and humility. Later, Vishwamitra takes him to protect sacred rituals.',
        detail:
          'Even in childhood, Ram is shown as balanced, disciplined and deeply aligned with the welfare of others.',
        takeaway: 'Strength becomes beautiful only when guided by restraint.'
      },
      {
        phase: 'Protection of Dharma',
        title: 'Defeat of Tadaka',
        summary:
          'While accompanying Vishwamitra, Ram destroys forces that disturb the sages and protects their sacrifice.',
        detail:
          'This is not merely a battle scene, but an example of righteous use of power.',
        takeaway: 'Power is at its best when used to protect, not to dominate.'
      },
      {
        phase: 'Mithila Episode',
        title: 'Sita Swayamvar',
        summary:
          'In King Janaka’s court, Ram lifts and strings Shiva’s bow, completing the challenge and winning Sita’s hand in marriage.',
        detail:
          'The union of Ram and Sita symbolizes dignity, devotion, grace and sacred companionship.',
        takeaway: 'Greatness shines fully only when joined with humility.'
      },
      {
        phase: 'Exile',
        title: 'Ram in the forest',
        summary:
          'Because of Kaikeyi’s boons, Ram accepts fourteen years of exile. Sita and Lakshman choose to accompany him.',
        detail:
          'Leaving the throne in order to preserve truth and duty defines the foundation of Ram’s character.',
        takeaway: 'Truth stands above comfort.'
      },
      {
        phase: 'Aranya Kanda',
        title: 'The abduction of Sita',
        summary:
          'During exile, Ravana abducts Sita through deception. From here the story moves from personal grief to a righteous war.',
        detail:
          'Ram’s sorrow, Jatayu’s courage and the search for Sita bring deep emotional power to the epic.',
        takeaway: 'Suffering cannot stop one who walks the path of dharma.'
      },
      {
        phase: 'Devotion and Alliance',
        title: 'Meeting Hanuman',
        summary:
          'In the search for Sita, Ram meets Hanuman, who leads him to Sugriva and opens the path to the Vanara alliance.',
        detail:
          'This moment reveals one of the greatest relationships of devotion, service and trust in the epic.',
        takeaway: 'A true devotee becomes a path-maker in crisis.'
      },
      {
        phase: 'Devotional Depth',
        title: 'Shabari and Hanuman',
        summary:
          'The devotion of Shabari and the surrender of Hanuman are among the most moving episodes in the Ramayana.',
        detail:
          'Ram responds not to status, but to sincerity of heart.',
        takeaway: 'Simplicity is the finest ornament of devotion.'
      },
      {
        phase: 'Toward Lanka',
        title: 'Building the bridge',
        summary:
          'The construction of Ram Setu represents collective faith, disciplined action and the courage to attempt the impossible.',
        detail:
          'Under Ram’s leadership, each ally contributes beyond expectation.',
        takeaway: 'Shared resolve can create miracles.'
      },
      {
        phase: 'Heroic Devotion',
        title: 'Hanuman’s leap and valor',
        summary:
          'Hanuman’s crossing to Lanka, his search, message and fiery act of courage reveal strength guided by devotion and wisdom.',
        detail:
          'A mind surrendered to divine service can cross any distance.',
        takeaway: 'Devotion gives capacity.'
      },
      {
        phase: 'War of Dharma',
        title: 'Battle against Ravana',
        summary:
          'The war in Lanka is not merely military conflict, but the decisive confrontation between righteousness and arrogance.',
        detail:
          'Vibhishana’s refuge with Ram shows that truth belongs to those who choose it.',
        takeaway: 'What matters is not birth, but the decision to stand with dharma.'
      },
      {
        phase: 'Final Victory',
        title: 'Ravana’s fall and Ram Rajya',
        summary:
          'After Ravana’s defeat, Ram returns to Ayodhya and establishes Ram Rajya, where justice, compassion and welfare stand at the center.',
        detail:
          'Ram Rajya is not only political order, but the ideal of moral governance.',
        takeaway: 'The highest leadership combines strength with compassion.'
      }
    ],
    charactersHeading: {
      kicker: 'Key Characters',
      title: 'The noble figures who complete the Ramayana',
      text: 'Each portrait is presented with care so the emotional presence of every character remains intact and visually graceful.'
    },
    characters: [
      {
        name: 'Mata Sita',
        role: 'Grace and resilience',
        text: 'Sita embodies dignity, inner strength and sacred compassion. Her endurance in adversity remains deeply inspiring.'
      },
      {
        name: 'Lakshman',
        role: 'Service and vigilance',
        text: 'Lakshman represents selfless service and unwavering alertness in the protection of Ram and Sita.'
      },
      {
        name: 'Bharat',
        role: 'Renunciation and loyalty',
        text: 'Bharat proves that true love does not seek power; it protects righteousness.'
      },
      {
        name: 'Shabari',
        role: 'Pure devotion',
        text: 'Shabari’s episode shows that the path to the divine lies through sincerity and simple love.'
      },
      {
        name: 'Hanuman',
        role: 'Strength in devotion',
        text: 'Hanuman holds power, intelligence, humility and total surrender in perfect balance.'
      },
      {
        name: 'Vibhishana',
        role: 'Choosing truth',
        text: 'Vibhishana’s story reminds us that truth must be chosen even against family or worldly pressure.'
      }
    ],
    valuesHeading: {
      kicker: 'Life Lessons',
      title: 'What Shri Ram teaches us',
      text: 'These reflections draw the timeless values of the Ramayana into everyday life through concise, contemplative teachings.'
    },
    values: [
      'Dignity: Every relationship has a sacred discipline, and Ram is the highest example of honoring it.',
      'Patience: Even in the hardest moments, Ram chooses balance over impulse.',
      'Compassion: Accepting Vibhishana in refuge reveals Ram’s merciful leadership.',
      'Leadership: Ram leads by bringing people together, not by overpowering them.',
      'Public welfare: Ram Rajya represents a just, safe and accountable society.'
    ],
    bhajanHeading: {
      kicker: 'Bhajans and Recitation',
      title: 'Bhajan, recitation and devotional listening',
      text: 'This section combines spoken chant cards with a featured bhajan player so the page feels more prayerful, immersive and alive.'
    },
    musicPlayer: {
      kicker: 'Featured Bhajan',
      title: 'Devotional Wave',
      text: 'Whenever you start this track, it automatically begins after the first ten seconds so playback always lands directly in the stronger musical portion.',
      track: 'Rama Rama Ratte Ratte',
      note: 'While the bhajan plays, the animated wave responds with a live devotional rhythm.',
      play: 'Play bhajan',
      pause: 'Pause bhajan'
    },
    chants: [
      {
        id: 'ram',
        title: 'Ram Naam Jap',
        line: 'Shri Ram Jai Ram Jai Jai Ram',
        note: 'Good for calm repetition, meditation and group chanting.'
      },
      {
        id: 'sita-ram',
        title: 'Sita Ram Smaran',
        line: 'Sita Ram, Sita Ram, say Sita Ram in the world',
        note: 'Best for a mood of compassion, love and sacred companionship.'
      },
      {
        id: 'jay',
        title: 'Festival Jaighosh',
        line: 'Jai Shri Ram, Jai Shri Ram, Jai Jai Shri Ram',
        note: 'Ideal for aarti, festive gatherings and celebration moments.'
      }
    ],
    chantButtons: {
      play: 'Play',
      stop: 'Stop',
      unsupported: 'Browser unsupported'
    },
    festivalHeading: {
      kicker: 'Festival Guide',
      title: 'How to celebrate Ram Navami',
      text: 'Decoration, worship, recitation, bhajans and prasad are arranged here in image-backed cards so the full celebration flow is easy to understand.'
    },
    festival: [
      {
        title: 'Temple and home decoration',
        text: 'Decorate with lamps, flowers, mango leaves and saffron tones to create a sacred atmosphere.'
      },
      {
        title: 'Ram Navami worship',
        text: 'At the sacred midday hour, perform puja with aarti, conch and chants remembering the birth of Shri Ram.'
      },
      {
        title: 'Ramayana recitation',
        text: 'Reading Bala Kanda, Sundara Kanda or the birth episodes adds spiritual depth to the festival.'
      },
      {
        title: 'Bhajan and kirtan',
        text: 'Group singing and naam-jap fill the celebration with devotion, rhythm and joy.'
      },
      {
        title: 'Prasad distribution',
        text: 'Offer and share fruit, panchamrit, mishri, halwa or kheer as sacred prasad.'
      }
    ],
    footer: {
      kicker: 'Closing Thought',
      title: 'The story of Ram is meant not only to be read, but to be lived',
      text: 'The website is now image-aware, bilingual and responsive. If you want, the next step can be a multi-page version, gallery lightbox or real audio files.'
    }
  }
};

const storyImages = [
  ramJanm,
  ramChildhood,
  tadkaVadh,
  sitaSwayamvar,
  ramVanvas,
  sitaHaran,
  ramHanumanMeet,
  shabariBerries,
  ramSetu,
  hanumanLeap,
  ramRavanWar,
  ravanVadh
];

const characterImages = [
  mataSitaImage,
  lakshmanImage,
  bharatImage,
  shabariImage,
  hanumanDevotion,
  vibhishanImage
];

const festivalImages = [
  templeDecoration,
  ramNavamiPuja,
  ramayanPath,
  bhajanKirtan,
  prasadDistribution
];

const supportingGallery = [ayodhyaSunrise, ramDarbar, dharmaSymbol, ramValues, lankaDahan, ramRajyaIdeal, ramReturnAyodhya, ramRajya];

function canSpeak() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

export default function App() {
  const [language, setLanguage] = useState('hi');
  const [activeChant, setActiveChant] = useState(null);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef(null);
  const content = translations[language];

  useEffect(() => {
    document.documentElement.lang = language === 'hi' ? 'hi' : 'en';
  }, [language]);

  useEffect(() => {
    setVoiceSupported(canSpeak());

    return () => {
      if (canSpeak()) {
        window.speechSynthesis.cancel();
      }

      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return undefined;
    }

    const handlePlay = () => setIsMusicPlaying(true);
    const handlePause = () => setIsMusicPlaying(false);
    const handleEnded = () => setIsMusicPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const handlePlayChant = (chant) => {
    if (!canSpeak()) {
      return;
    }

    window.speechSynthesis.cancel();

    if (activeChant === chant.id) {
      setActiveChant(null);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(chant.line);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.88;
    utterance.pitch = 1;
    utterance.onend = () => setActiveChant(null);
    utterance.onerror = () => setActiveChant(null);

    setActiveChant(chant.id);
    window.speechSynthesis.speak(utterance);
  };

  const playBhajanFromOffset = () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    const startPlayback = () => {
      const startAt =
        Number.isFinite(audio.duration) && audio.duration > MUSIC_START_SECONDS
          ? MUSIC_START_SECONDS
          : 0;

      audio.currentTime = startAt;
      const playPromise = audio.play();

      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsMusicPlaying(false);
        });
      }
    };

    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      startPlayback();
      return;
    }

    const handleLoadedMetadata = () => {
      startPlayback();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.load();
  };

  const pauseBhajan = () => {
    if (!audioRef.current) {
      return;
    }

    audioRef.current.pause();
  };

  return (
    <div className="page-shell">
      <div className="sun-glow" aria-hidden="true" />
      <div className="lotus-grid" aria-hidden="true" />

      <header className="topbar">
        <div>
          <p className="eyebrow">{content.hero.eyebrow}</p>
          <h1>{content.brand}</h1>
        </div>

        <div className="toolbar">
          <nav className="nav">
            <a href="#story">{content.nav.story}</a>
            <a href="#characters">{content.nav.characters}</a>
            <a href="#values">{content.nav.values}</a>
            <a href="#bhajan">{content.nav.bhajan}</a>
            <a href="#festival">{content.nav.festival}</a>
          </nav>

          <div className="language-toggle" aria-label="Language toggle">
            <button
              type="button"
              className={language === 'hi' ? 'is-active' : ''}
              onClick={() => setLanguage('hi')}
            >
              {content.toggle.hi}
            </button>
            <button
              type="button"
              className={language === 'en' ? 'is-active' : ''}
              onClick={() => setLanguage('en')}
            >
              {content.toggle.en}
            </button>
          </div>

          <div className="top-music-control">
            <span className="top-music-label">{content.nav.bhajan}</span>
            <div className="top-music-actions">
              <button type="button" className="top-music-button is-primary" onClick={playBhajanFromOffset}>
                {content.musicPlayer.play}
              </button>
              <button type="button" className="top-music-button" onClick={pauseBhajan}>
                {content.musicPlayer.pause}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="app">
        <section className="hero-card">
          <div className="hero-copy">
            <p className="section-kicker">{content.heroKicker}</p>
            <h2>{content.hero.title}</h2>
            <p className="lead">{content.hero.description}</p>

            <div className="hero-pillars">
              {content.heroPillars.map((pillar) => (
                <span key={pillar}>{pillar}</span>
              ))}
            </div>

            <div className="hero-actions">
              <a className="button primary" href="#story">
                {content.hero.primary}
              </a>
              <a className="button secondary" href="#bhajan">
                {content.hero.secondary}
              </a>
            </div>
          </div>

          <div className="hero-visual-card">
            <div className="media-shell hero-media-shell hero-frame wide">
              <img src={ramDarbar} alt="Ram Darbar" />
            </div>

            <div className={`hero-wave-card ${isMusicPlaying ? 'is-playing' : ''}`}>
              <div className="hero-wave-copy">
                <p className="section-kicker">{content.musicPlayer.kicker}</p>
                <h3>{content.musicPlayer.title}</h3>
                <p>{content.musicPlayer.note}</p>
              </div>

              <div className="wave-visualizer" aria-hidden="true">
                {Array.from({ length: 12 }).map((_, index) => (
                  <span key={index} style={{ animationDelay: `${index * 0.08}s` }} />
                ))}
              </div>
            </div>

            <aside className="hero-panel hero-message-panel">
              <span className="panel-label">{content.hero.panelLabel}</span>
              <h3>{content.hero.panelTitle}</h3>
              <p>{content.hero.panelText}</p>

              <div className="mantra-box">
                {content.hero.mantras.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
            </aside>
          </div>

          <audio ref={audioRef} preload="none" src={ramBhajanTrack} />
        </section>

        <section id="story" className="story-section">
          <div className="section-heading">
            <p className="section-kicker">{content.storyHeading.kicker}</p>
            <h2>{content.storyHeading.title}</h2>
            <p>{content.storyHeading.text}</p>
          </div>

          <div className="timeline">
            {content.stories.map((story, index) => (
              <article key={story.title} className="timeline-card image-story-card">
                <div className="timeline-number">{String(index + 1).padStart(2, '0')}</div>
                <div className="timeline-content">
                  <div className="media-shell wide story-media">
                    <img src={storyImages[index]} alt={story.title} />
                  </div>
                  <p className="chapter-phase">{story.phase}</p>
                  <h3>{story.title}</h3>
                  <p>{story.summary}</p>
                  <p>{story.detail}</p>
                  <strong>{story.takeaway}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="characters" className="characters-section">
          <div className="section-heading">
            <p className="section-kicker">{content.charactersHeading.kicker}</p>
            <h2>{content.charactersHeading.title}</h2>
            <p>{content.charactersHeading.text}</p>
          </div>

          <div className="character-grid">
            {content.characters.map((character, index) => (
              <article key={character.name} className="character-card portrait-card">
                <div className="media-shell portrait">
                  <img src={characterImages[index]} alt={character.name} />
                </div>
                <p className="character-role">{character.role}</p>
                <h3>{character.name}</h3>
                <p>{character.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="values" className="values-section">
          <div className="section-heading">
            <p className="section-kicker">{content.valuesHeading.kicker}</p>
            <h2>{content.valuesHeading.title}</h2>
            <p>{content.valuesHeading.text}</p>
          </div>

          <div className="values-layout">
            <div className="values-card">
              {content.values.map((value) => (
                <p key={value}>{value}</p>
              ))}
            </div>

            <div className="values-visuals">
              <div className="media-shell wide">
                <img src={ramValues} alt="Ram values" />
              </div>
              <div className="media-shell wide">
                <img src={dharmaSymbol} alt="Dharma symbol" />
              </div>
            </div>
          </div>
        </section>

        <section id="bhajan" className="bhajan-section">
          <div className="section-heading">
            <p className="section-kicker">{content.bhajanHeading.kicker}</p>
            <h2>{content.bhajanHeading.title}</h2>
            <p>{content.bhajanHeading.text}</p>
          </div>

          <div className="bhajan-layout">
            <div className="bhajan-grid">
              {content.chants.map((chant, index) => (
                <article key={chant.id} className="bhajan-card">
                  <div className="media-shell wide mini-media">
                    <img src={supportingGallery[index]} alt={chant.title} />
                  </div>
                  <h3>{chant.title}</h3>
                  <p className="chant-line">{chant.line}</p>
                  <p>{chant.note}</p>
                  <button
                    type="button"
                    className={`chant-button ${activeChant === chant.id ? 'is-active' : ''}`}
                    onClick={() => handlePlayChant(chant)}
                    disabled={!voiceSupported}
                  >
                    {voiceSupported
                      ? activeChant === chant.id
                        ? content.chantButtons.stop
                        : content.chantButtons.play
                      : content.chantButtons.unsupported}
                  </button>
                </article>
              ))}
            </div>

            <div className="supporting-gallery">
              {supportingGallery.slice(3).map((image, index) => (
                <div key={image} className="media-shell wide gallery-tile">
                  <img src={image} alt={`Ram gallery ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="festival" className="festival-section">
          <div className="section-heading">
            <p className="section-kicker">{content.festivalHeading.kicker}</p>
            <h2>{content.festivalHeading.title}</h2>
            <p>{content.festivalHeading.text}</p>
          </div>

          <div className="guide-grid">
            {content.festival.map((item, index) => (
              <article key={item.title} className="guide-card">
                <div className="media-shell wide mini-media">
                  <img src={festivalImages[index]} alt={item.title} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="closing-banner">
          <p className="section-kicker">{content.footer.kicker}</p>
          <h2>{content.footer.title}</h2>
          <p>{content.footer.text}</p>
        </section>
      </main>
    </div>
  );
}
