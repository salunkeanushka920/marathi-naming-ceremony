/**
 * ====================================================================
 * बारसे व नामकरण सोहळा निमंत्रण पत्र - कस्टमायझेशन कॉन्फिगरेशन
 * (Marathi Naming Ceremony Central Configuration File)
 * ====================================================================
 */

window.invitationConfig = {
  // पालकांचे नाव व निमंत्रक परिवार (Parents & Family Information)
  parents: {
    fatherName: "श्री. संतोष सुर्वे",
    motherName: "सौ. अश्लेषा संतोष सुर्वे",
    familyTitle: "सुर्वे परिवार",
    photo: "./assets/parents.jpg",
    invitationGreeting: "आमच्या लाडक्या बाळाच्या नामकरण सोहळ्यास आपण सहकुटुंब उपस्थित राहून आमच्या आनंदात सहभागी व्हावे, ही नम्र विनंती.",
    specialPhrase: "अव्युक्ताच्या लाडक्या भावाच्या बारशाला नक्की या!"
  },

  // आजी-आजोबांची नावे (Grandparents Information)
  grandparents: {
    showSection: true,
    paternalGrandmother: "सौ. सुरेखा बालकृष्ण सुर्वे",
    paternalGrandfather: "श्री. बालकृष्ण सुर्वे",
    paternal: "श्री. बालकृष्ण सुर्वे व सौ. सुरेखा बालकृष्ण सुर्वे",
    maternalGrandmother: "सौ. अनिता हांदे",
    maternalGrandfather: "श्री. आनंद हांदे",
    maternal: "श्री. आनंद हांदे व सौ. अनिता हांदे"
  },

  // सोहळ्याची मुख्य तारीख, वेळ आणि ठिकाण (Event Details)
  event: {
    title: "बारशाचे निमंत्रण",
    subtitle: "नामकरण सोहळा",
    // लाइव्ह काउंटडाऊन (Countdown Timer) साठी तारीख (ISO Format: 28 August 2026 at 5:00 PM)
    isoTargetDate: "2026-08-28T17:00:00",
    displayDate: "२८ ऑगस्ट २०२६",
    displayDay: "शुक्रवार",
    displayTime: "संध्याकाळी ५ वाजल्यापासून",
    venueName: "समाज मंदिर हॉल",
    venueSubtitle: "जुहू कोळीवाडा",
    fullAddress: "समाज मंदिर हॉल, जुहू कोळीवाडा, होली क्रॉस हायस्कूल समोर",
    streetAddress: "होली क्रॉस हायस्कूल समोर",
    // Google Maps लिंक
    googleMapsLink: "https://maps.app.goo.gl/n1oTpSfjYtqoSqgf8?g_st=aw",
    // मॅप एम्बेडेड आयफ्रेम स्रोत
    googleMapsEmbedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.218524602283!2d72.8258212!3d19.0940388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9b68e555555%3A0x123456789abcdef!2sSamaj%20Mandir%20Hall%20Juhu%20Koliwada!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
  },

  // भावनाप्रधान संदेश (Emotional Marathi Message)
  ceremonyDescription: "आमच्या चिमुकल्याच्या आयुष्यातील एका सुंदर नव्या पर्वाची सुरुवात होत आहे. या आनंदाच्या क्षणी आपण उपस्थित राहून आपल्या शुभेच्छांचा आशीर्वाद द्यावा, हीच मनापासून इच्छा.",

  // संपर्क माहिती (Contact Numbers)
  contacts: [
    {
      name: "संतोष सुर्वे",
      phone: "+91 96193 68494",
      rawPhone: "+919619368494"
    },
    {
      name: "अश्लेषा सुर्वे",
      phone: "+91 97685 48759",
      rawPhone: "+919768548759"
    }
  ],

  // शेवटचा सस्नेह निरोप संदेश (Footer Closing Message)
  closingMessage: "आपल्या उपस्थितीने आमचा आनंद द्विगुणित होईल.",
  closingSignOff: "सस्नेह शुभेच्छांसह",

  // संगीत सेटिंग्ज (Audio Settings)
  audio: {
    customMp3Url: "",
    autoSynth: true
  }
};
