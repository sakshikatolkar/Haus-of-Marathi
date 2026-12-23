/**
 * The renting steps, written in English, Marathi and Hindi.
 * "How to rent" always shows two languages together: English with Marathi
 * by default, or the chosen language with English underneath.
 */
export interface Tri { en: string; mr: string; hi: string }
export interface Step { icon: 'hanger' | 'calendar' | 'check' | 'sparkle' | 'whatsapp' | 'truck' | 'return'; title: Tri; text: Tri }

/** Short version (homepage and the top of the How to rent page). */
export const shortSteps: Step[] = [
  {
    icon: 'hanger',
    title: { en: 'Choose', mr: 'निवडा', hi: 'चुनें' },
    text: {
      en: 'Browse clothing and accessories here, on Instagram or at the boutique. Add what you love to your rental bag.',
      mr: 'इथे, Instagram वर किंवा बुटीकमध्ये कपडे आणि दागिने पाहा. आवडलेले Rental bag मध्ये टाका.',
      hi: 'यहाँ, Instagram पर या बुटीक में कपड़े और ज्वेलरी देखें. जो पसंद आए, उसे Rental bag में डालें.',
    },
  },
  {
    icon: 'calendar',
    title: { en: 'Pick your dates', mr: 'तारखा निवडा', hi: 'तारीख चुनें' },
    text: {
      en: 'Tell us when you need it. Send your request online or on WhatsApp. No payment is needed now.',
      mr: 'कधी हवे ते सांगा. तुमची विनंती ऑनलाइन किंवा WhatsApp वर पाठवा. आत्ता पैसे भरायची गरज नाही.',
      hi: 'बताइए कब चाहिए. अपनी रिक्वेस्ट ऑनलाइन या WhatsApp पर भेजें. अभी कोई पेमेंट नहीं करना है.',
    },
  },
  {
    icon: 'check',
    title: { en: 'We confirm', mr: 'आम्ही खात्री करतो', hi: 'हम कन्फर्म करते हैं' },
    text: {
      en: 'We check availability and call or message you to confirm, and to arrange payment, fitting and pickup.',
      mr: 'वस्तू उपलब्ध आहे का ते पाहून आम्ही तुम्हाला फोन किंवा मेसेज करतो, आणि पैसे, फिटिंग व पिकअप ठरवतो.',
      hi: 'उपलब्धता देखकर हम आपको कॉल या मैसेज करते हैं, और पेमेंट, फिटिंग व पिकअप तय करते हैं.',
    },
  },
  {
    icon: 'sparkle',
    title: { en: 'Celebrate, then return', mr: 'आनंद घ्या, मग परत करा', hi: 'जश्न मनाएँ, फिर लौटाएँ' },
    text: {
      en: 'Wear it, love it, take photos, and bring it back on the agreed date.',
      mr: 'घाला, मिरवा, फोटो काढा आणि ठरलेल्या दिवशी परत आणा.',
      hi: 'पहनें, फोटो खिंचवाएँ, और तय तारीख पर वापस ले आएँ.',
    },
  },
];

/** Full version (How to rent page). */
export const fullSteps: Step[] = [
  {
    icon: 'hanger',
    title: { en: 'Choose your pieces', mr: 'तुमचे कपडे आणि दागिने निवडा', hi: 'अपने कपड़े और ज्वेलरी चुनें' },
    text: {
      en: 'Browse clothing and accessories on this website, on our Instagram, or come and see everything at the boutique. Tap “Add to rental bag” on anything you like. You can add an outfit and its matching accessories together.',
      mr: 'या वेबसाइटवर, आमच्या Instagram वर किंवा बुटीकमध्ये येऊन सर्व पाहा. आवडलेल्या वस्तूवर “Add to rental bag” दाबा. ड्रेस आणि त्याला शोभणारे दागिने एकत्र घेता येतात.',
      hi: 'इस वेबसाइट पर, हमारे Instagram पर या बुटीक आकर सब कुछ देखें. पसंद की चीज़ पर “Add to rental bag” दबाएँ. ड्रेस और उसकी मैचिंग ज्वेलरी साथ में ले सकते हैं.',
    },
  },
  {
    icon: 'calendar',
    title: { en: 'Pick your dates', mr: 'तारखा निवडा', hi: 'तारीख चुनें' },
    text: {
      en: 'Choose the day you want to pick up the outfit and the day you will return it. Not sure yet? Just send a message and we will help you plan.',
      mr: 'कपडे कधी न्यायचे आणि कधी परत करायचे ते दिवस निवडा. अजून ठरले नाही? मेसेज करा, आम्ही मदत करू.',
      hi: 'कपड़े किस दिन ले जाने हैं और किस दिन लौटाने हैं, चुनें. अभी तय नहीं? बस मैसेज करें, हम मदद करेंगे.',
    },
  },
  {
    icon: 'whatsapp',
    title: { en: 'Send your request', mr: 'विनंती पाठवा', hi: 'रिक्वेस्ट भेजें' },
    text: {
      en: 'Fill in your name and number in the rental bag and press “Send request”. Your request opens in WhatsApp, ready to send to us. There is no payment on the website.',
      mr: 'Rental bag मध्ये तुमचे नाव आणि नंबर भरा आणि “Send request” दाबा. तुमची विनंती WhatsApp मध्ये उघडेल, फक्त पाठवा. वेबसाइटवर पैसे भरायचे नाहीत.',
      hi: 'Rental bag में अपना नाम और नंबर भरें और “Send request” दबाएँ. आपकी रिक्वेस्ट WhatsApp में खुलेगी, बस भेज दें. वेबसाइट पर कोई पेमेंट नहीं है.',
    },
  },
  {
    icon: 'check',
    title: { en: 'We confirm with you', mr: 'आम्ही तुमच्याशी बोलून खात्री करतो', hi: 'हम आपसे बात करके कन्फर्म करते हैं' },
    text: {
      en: 'One of us checks that your pieces are free on your dates, then calls or messages you. Your booking is only confirmed once we have spoken to you.',
      mr: 'तुमच्या तारखांना वस्तू उपलब्ध आहेत का ते आम्ही पाहतो आणि तुम्हाला फोन किंवा मेसेज करतो. आमच्याशी बोलणे झाल्यावरच बुकिंग पक्के होते.',
      hi: 'आपकी तारीखों पर चीज़ें खाली हैं या नहीं, यह देखकर हम आपको कॉल या मैसेज करते हैं. हमसे बात होने के बाद ही बुकिंग पक्की होती है.',
    },
  },
  {
    icon: 'truck',
    title: { en: 'Payment, fitting and pickup', mr: 'पैसे, फिटिंग आणि पिकअप', hi: 'पेमेंट, फिटिंग और पिकअप' },
    text: {
      en: 'We arrange the payment, the advance (security deposit), fitting and pickup or delivery with you directly.',
      mr: 'पैसे कसे भरायचे, ॲडव्हान्स (सुरक्षा ठेव), फिटिंग आणि पिकअप किंवा डिलिव्हरी हे सर्व आम्ही तुमच्याशी थेट ठरवतो.',
      hi: 'पेमेंट का तरीका, एडवांस (सिक्योरिटी डिपॉज़िट), फिटिंग और पिकअप या डिलीवरी हम आपसे सीधे तय करते हैं.',
    },
  },
  {
    icon: 'return',
    title: { en: 'Return after your celebration', mr: 'कार्यक्रमानंतर परत करा', hi: 'फंक्शन के बाद लौटाएँ' },
    text: {
      en: 'Bring the pieces back on the agreed date, and tell us how your celebration went!',
      mr: 'ठरलेल्या दिवशी वस्तू परत आणा, आणि तुमचा कार्यक्रम कसा झाला ते नक्की सांगा!',
      hi: 'तय तारीख पर चीज़ें वापस ले आएँ, और बताइए आपका फंक्शन कैसा रहा!',
    },
  },
];
