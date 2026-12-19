/* Couple and event details, shared by the invitation and the admin page */
export const INVITATION = {
  couple: {
    bride: "යේශානි",
    groom: "රජිත",
    brideFull: "යේශානි සඳුනිකා",
    groomFull: "රජිත හංසමාල්",
    brideParents: "රුවන් මුණසිංහ මහතාගේ සහ ප්‍රියංගිකා වීරකෝන් මහත්මියගේ",
    groomParents: "රංජිත් ප්‍රනාන්දු මහතාගේ සහ ප්‍රසිලා පීරිස් මහත්මියගේ",
  },
  date: {
    displayNumeric: "18 . 01 . 2027",
    displayLong: "වර්ෂ 2027 ක් වූ ජනවාරි මස 18 වන දින",
    countdownTarget: "2027-01-18T11:20:00+05:30",
  },
  time: {
    signing: "පෙ.ව. 11:20",
  },
  venue: {
    name: "Hotel Sanushi",
    city: "Attanagalla",
    address: "Pasyala - Attanagalla Road, Attanagalla",
    mapQuery: "Hotel Sanushi, Attanagalla, Sri Lanka",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Hotel%20Sanushi%2C%20Attanagalla%2C%20Sri%20Lanka",
  },
  rsvpContacts: [
    { name: "රජිත", phone: "+39 327 548 6826" },
    { name: "යේශානි", phone: "+94 74 260 3289" },
  ],
} as const;

/* Google Apps Script Web App link (ends in /exec) that saves RSVPs and wishes */
export const googleScriptUrl: string = "https://script.google.com/macros/s/AKfycbxUGeomexY58LmDbtIkElTcG5f6XTrzIorEX15LlRYQQnrSNGbBZO6k4gialPF83sAo/exec";
