/**
 * WEDDING INVITATION CONFIGURATION & DATA SOURCE
 * 
 * Official Wedding Details for Nikhil & Hinal
 * Family: Shri Mukeshbhai Manilal Rathod & Smt. Induben Mukeshbhai Rathod
 * Venue: Galodiya, Khedbrahma, Sabarkantha, Gujarat (Jaan to Navi Metral)
 * Wedding Date: Tuesday, 26th January 2027
 */

export interface CeremonyEvent {
  id: string;
  title: string;
  subTitle: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  icon: "om" | "sparkles" | "music" | "sun" | "ring" | "utensils" | "heart";
  specialNote?: string;
  calendarEvent: {
    title: string;
    description: string;
    location: string;
    startDate: string;
    endDate: string;
  };
}

export interface WeddingData {
  couple: {
    bride: {
      firstName: string;
      fullName: string;
      fatherName: string;
      motherName: string;
      grandParents?: string;
      role: string;
    };
    groom: {
      firstName: string;
      fullName: string;
      fatherName: string;
      motherName: string;
      grandParents?: string;
      role: string;
    };
    monogram: string;
    hashtag: string;
    auspiciousSymbol: string;
    tagline: string;
    gujaratiBlessing: string;
    familyGreeting: string;
  };
  theDate: {
    weddingDateISO: string;
    formattedDisplayDate: string;
    scratchCard: {
      day: string;
      month: string;
      year: string;
      label: string;
    };
  };
  venue: {
    name: string;
    hall: string;
    city: string;
    taluka: string;
    district: string;
    state: string;
    fullAddress: string;
    processionRoute: string;
    googleMapsEmbedUrl: string;
    googleMapsNavigationUrl: string;
    venuePhoto: string;
    contactPhone: string;
  };
  ceremonies: CeremonyEvent[];
  rsvp: {
    contactPerson1: string;
    phone1: string;
    whatsapp1: string;
    contactPerson2?: string;
    phone2?: string;
    whatsapp2?: string;
    deadline: string;
    mealOptions: string[];
  };
  music: {
    audioUrl: string;
    trackTitle: string;
    artist: string;
  };
  loveStory?: Array<{
    phase: string;
    date: string;
    description: string;
  }>;
}

export const weddingData: WeddingData = {
  couple: {
    bride: {
      firstName: "Hinal",
      fullName: "Hinal Darji",
      fatherName: "Shri Rakeshbhai Chhaganlal Darji",
      motherName: "Smt. Nitaben Rakeshbhai Darji",
      grandParents: "Late Shri Chhaganlal Darji Pariwar",
      role: "The Bride",
    },
    groom: {
      firstName: "Nikhil",
      fullName: "Nikhil Rathod",
      fatherName: "Shri Mukeshbhai Manilal Rathod",
      motherName: "Smt. Induben Mukeshbhai Rathod",
      role: "The Groom",
    },
    monogram: "H & N",
    hashtag: "#JabNikhilMetHinal",
    auspiciousSymbol: "|| श्री गणेशाय नमः ||",
    tagline: "cordially invite you to the wedding of our son",
    gujaratiBlessing: "સ્નેહાધીન (Yours Affectionately)",
    familyGreeting: "Shri Mukeshbhai Manilal Rathod and Smt. Induben Mukeshbhai Rathod cordially invite you and your family to grace the auspicious wedding ceremonies of our beloved son Nikhil with Hinal (Daughter of Shri Rakeshbhai Chhaganlal Darji and Smt. Nitaben Rakeshbhai Darji).",
  },

  theDate: {
    weddingDateISO: "2027-01-26T10:00:00+05:30",
    formattedDisplayDate: "Tuesday, 26th January 2027",
    scratchCard: {
      day: "26",
      month: "JANUARY",
      year: "2027",
      label: "✦ Scratch to reveal the wedding date ✦",
    },
  },

  venue: {
    name: "Galodiya",
    hall: "Khedbrahma, Sabarkantha, GJ",
    city: "Galodiya",
    taluka: "Khedbrahma",
    district: "Sabarkantha",
    state: "Gujarat",
    fullAddress: "Galodiya, Khedbrahma, Sabarkantha, Gujarat",
    processionRoute: "The wedding procession will proceed from Galodiya to Navi Metral",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=Galodiya,+Khedbrahma,+Sabarkantha,+Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed",
    googleMapsNavigationUrl: "https://www.google.com/maps/search/?api=1&query=Galodiya%2C+Khedbrahma%2C+Sabarkantha%2C+Gujarat",
    venuePhoto: "https://images.unsplash.com/photo-1545232979-fbf68fe9b1af?auto=format&fit=crop&w=1000&q=80",
    contactPhone: "+91 98765 43210",
  },

  ceremonies: [
    {
      id: "ganesh-sthapana",
      title: "1. Ganesh Sthapana (Pooja)",
      subTitle: "Divine Invocations & Auspicious Beginnings",
      date: "Sunday, 24th January 2027",
      time: "10:00 AM",
      venue: "Galodiya, Khedbrahma, Sabarkantha, Gujarat",
      description: "Seeking the divine blessings of Lord Ganesha for an auspicious start to all wedding ceremonies.",
      icon: "om",
      calendarEvent: {
        title: "Ganesh Sthapana (Pooja) - Nikhil & Hinal",
        description: "Auspicious blessings and prayer ceremony",
        location: "Galodiya, Khedbrahma, Sabarkantha, Gujarat",
        startDate: "2027-01-24T10:00:00",
        endDate: "2027-01-24T12:00:00",
      },
    },
    {
      id: "varghodo",
      title: "2. Varghodo",
      subTitle: "Traditional Festive Royal Procession",
      date: "Sunday, 24th January 2027",
      time: "03:00 PM",
      venue: "Galodiya, Khedbrahma, Sabarkantha, Gujarat",
      description: "The grand Gujarati Varghodo procession celebrated with joyful folk music, traditional dhol beats, and blessings.",
      icon: "sparkles",
      calendarEvent: {
        title: "Varghodo - Nikhil & Hinal",
        description: "Royal procession and folk celebrations",
        location: "Galodiya, Khedbrahma, Sabarkantha, Gujarat",
        startDate: "2027-01-24T15:00:00",
        endDate: "2027-01-24T17:30:00",
      },
    },
    {
      id: "dinner-ceremony",
      title: "3. Dinner / Meal Ceremony",
      subTitle: "Festive Preeti Bhojan (Mahaprasad)",
      date: "Sunday, 24th January 2027",
      time: "07:00 PM",
      venue: "Galodiya, Khedbrahma, Sabarkantha, Gujarat",
      description: "Join us for a sumptuous traditional festive dinner feast with family, relatives, and close friends.",
      icon: "utensils",
      calendarEvent: {
        title: "Dinner / Meal Ceremony - Nikhil & Hinal",
        description: "Traditional Preeti Bhojan evening feast",
        location: "Galodiya, Khedbrahma, Sabarkantha, Gujarat",
        startDate: "2027-01-24T19:00:00",
        endDate: "2027-01-24T21:00:00",
      },
    },
    {
      id: "haldi",
      title: "4. Haldi Ceremony (Pithi)",
      subTitle: "Auspicious Turmeric Blessings & Joyful Radiance",
      date: "Sunday, 24th January 2027",
      time: "09:00 PM",
      venue: "Galodiya, Khedbrahma, Sabarkantha, Gujarat",
      description: "An auspicious evening of sacred turmeric blessings, joyful folk songs, laughter, and warmth with family and friends.",
      icon: "sun",
      calendarEvent: {
        title: "Haldi Ceremony - Nikhil & Hinal",
        description: "Auspicious Pithi & Haldi celebration",
        location: "Galodiya, Khedbrahma, Sabarkantha, Gujarat",
        startDate: "2027-01-24T21:00:00",
        endDate: "2027-01-24T23:00:00",
      },
    },
    {
      id: "wedding-procession",
      title: "5. Wedding Procession (Jaan)",
      subTitle: "Galodiya to Navi Metral • Royal Barat",
      date: "Tuesday, 26th January 2027",
      time: "10:00 AM",
      venue: "Galodiya to Navi Metral",
      description: "The grand wedding procession (Jaan) will depart from Galodiya to Navi Metral at 10:00 AM with joyful dhol beats and celebrations.",
      specialNote: "The wedding procession (Jaan) will proceed from Galodiya to Navi Metral at 10:00 AM.",
      icon: "sparkles",
      calendarEvent: {
        title: "Wedding Procession (Jaan) - Nikhil & Hinal",
        description: "Jaan procession from Galodiya to Navi Metral at 10:00 AM",
        location: "Galodiya to Navi Metral, Khedbrahma, GJ",
        startDate: "2027-01-26T10:00:00",
        endDate: "2027-01-26T12:30:00",
      },
    },
    {
      id: "hast-melap",
      title: "6. Hast Melap",
      subTitle: "Auspicious Muhurat • Sacred Varmala & Pheras",
      date: "Tuesday, 26th January 2027",
      time: "12:40 PM",
      venue: "Navi Metral Primary School, SH9, Khedbrahma, GJ",
      description: "The auspicious Hast Melap ceremony at 12:40 PM, followed by sacred Varmala, seven holy pheras, and heartfelt blessings.",
      specialNote: "Auspicious Hast Melap Muhurat at 12:40 PM in Navi Metral.",
      icon: "ring",
      calendarEvent: {
        title: "Hast Melap Ceremony - Nikhil & Hinal",
        description: "Auspicious Hast Melap Muhurat at 12:40 PM & sacred Pheras",
        location: "Navi Metral Primary School, SH9, Khedbrahma, GJ",
        startDate: "2027-01-26T12:40:00",
        endDate: "2027-01-26T16:00:00",
      },
    },
  ],

  rsvp: {
    contactPerson1: "Shri Mukeshbhai Rathod",
    phone1: "+91 98765 43210",
    whatsapp1: "919876543210",
    contactPerson2: "Smt. Induben Rathod",
    phone2: "+91 91234 56789",
    whatsapp2: "919123456789",
    deadline: "15th January 2027",
    mealOptions: ["Pure Vegetarian", "Jain Food", "Swaminarayan", "Standard"],
  },

  music: {
    audioUrl: "/audio/kudmayi-wedding-tune.mp3",
    trackTitle: "Kudmayi (Wedding Tune) - Rocky Aur Rani",
    artist: "Shahid Mallya & Pritam",
  },

  loveStory: [
    {
      phase: "The First Hello",
      date: "November 2023",
      description: "What was meant to be a quick conversation blossomed into hours of discovering shared dreams, mutual respect, and an unspoken spark.",
    },
    {
      phase: "The Proposal",
      date: "February 2025",
      description: "Under a blanket of stars overlooking the gentle ocean breeze, Nikhil asked Hinal to be his forever companion, and through happy tears, she said YES!",
    },
    {
      phase: "Two Families, One Heart",
      date: "January 2027",
      description: "Surrounded by our dearest parents, family, and lifelong friends, we unite our souls under the sacred holy fire.",
    },
  ],
};
