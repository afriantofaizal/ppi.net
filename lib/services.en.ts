import type { Content } from "@/lib/services"
import { checkLabel } from "@/lib/site"

/** Isi layanan dalam bahasa Inggris. Versi Indonesianya di `services.id.ts`, ubah keduanya bersamaan. */
export const en: Content = {
  services: {
    "fiber-optic": {
      name: "Fiber optic",
      brand: "PrimeSpeed",
      place: "Offices with many users",
      tagline: "For offices with heavy usage",
      title: "Fiber internet for heavy usage",
      intro:
        "Fiber Optic PrimeSpeed gives offices with many users high capacity and low delay. The signal is not affected by weather or electrical equipment.",
      about: {
        title: "What is fiber optic?",
        text: "Fiber optic is a network that sends data as light through thin strands of glass. Compared with copper cable, glass fiber carries more data, and the signal stays strong over long distances.",
      },
      fits: [
        "Head offices and buildings with many users",
        "Video meetings, cloud apps, and internet calls",
        "Large data transfers between branches",
      ],
      benefits: [
        {
          title: "High capacity",
          text: "Many people can use the same connection at the same time.",
        },
        {
          title: "Lowest delay",
          text: "Sound and picture in video meetings feel more immediate.",
        },
        {
          title: "Easy to upgrade",
          text: "Speed can go up as your needs grow, usually without laying new cable.",
        },
        {
          title: "Set up for your office",
          text: "Capacity and settings follow the number of users and the apps they use.",
        },
        {
          title: "Uses less energy",
          text: "Sending data as light takes less power than sending it over copper cable.",
        },
      ],
      prepare: [
        "Permission from the building management to run the cable",
        "Space for the equipment and a power supply",
      ],
      faq: [
        {
          q: "What if cable does not reach our building yet?",
          a: "Send us the address first so we can check. If cable has not reached you, wireless or V-SAT can take its place.",
        },
        {
          q: "Is a fiber connection secure by default?",
          a: "Optical fiber is hard to tap, but data security still depends on encryption and network settings. We have a network security service for that, SecureNet Solutions.",
        },
      ],
      request: {
        button: checkLabel.en,
        title: "Check fiber optic at your location",
        text: "Tell us the address or the name of the area. We first check whether fiber optic suits the location, then send you plan options and their cost.",
      },
      missing: ["speed options", "service guarantee (SLA)", "installation time"],
    },
    wireless: {
      name: "Wireless",
      brand: "WavesConnect Pro",
      place: "Branches that cable does not reach",
      tagline: "No cable to your building",
      title: "Internet to your building without a cable",
      intro:
        "WavesConnect Pro connects your office without digging or running cable along the road. Use it as your main connection or as a backup.",
      about: {
        title: "What is wireless internet?",
        text: "Wireless internet sends data over radio waves, with no cable to your building. An antenna on the roof or a pole receives the signal from the nearest transmitter, and the connection is then shared inside the building.",
      },
      fits: [
        "Branches that fiber does not reach yet",
        "Temporary offices and project sites",
        "A backup for when the main cable is cut",
      ],
      benefits: [
        {
          title: "Simple installation",
          text: "Most of the work is at the antenna, not along the road.",
        },
        {
          title: "Easy to move",
          text: "The equipment can come with you when the office or project moves.",
        },
        {
          title: "Works well as a backup",
          text: "It runs separately from the cable, so it does not go down when the cable has a problem.",
        },
        {
          title: "Fast enough for daily work",
          text: "It handles video meetings, cloud apps, and large downloads. Speed depends on the plan and the distance to the transmitter.",
        },
        {
          title: "Move freely around the office",
          text: "Combined with Wi-Fi, your team stays connected indoors and in outdoor areas within signal range.",
        },
        {
          title: "Easy to expand",
          text: "New devices and access points can be added as the office grows.",
        },
        {
          title: "Protected data",
          text: "The connection uses security protocols to protect the data passing through it.",
        },
        {
          title: "24/7 support",
          text: "You can reach our team at any time when there is a problem.",
        },
      ],
      prepare: [
        "A mounting point for the antenna on a roof or pole",
        "A clear view of the transmitter, with no buildings or trees in the way",
      ],
      faq: [
        {
          q: "Does rain affect the connection?",
          a: "Heavy rain can weaken the signal. How much depends on the distance and the frequency used, so we check this during the survey.",
        },
        {
          q: "How is this different from Wi-Fi?",
          a: "Wi-Fi shares a connection inside the building. Our wireless service brings the internet connection to the building.",
        },
      ],
      request: {
        button: checkLabel.en,
        title: "Check wireless at your location",
        text: "Tell us the address or the name of the area. We first check whether wireless suits the location, then send you plan options and their cost.",
      },
      missing: ["speed options", "range from the transmitter", "service guarantee (SLA)"],
    },
    "v-sat": {
      name: "V-SAT",
      brand: "GlobalLink",
      place: "Remote sites with no land network",
      tagline: "Satellite for remote sites",
      title: "Satellite internet for remote sites",
      intro:
        "V-SAT GlobalLink provides a connection with no cable and no tower nearby. It works for a single site or for many sites far apart.",
      about: {
        title: "What is V-SAT?",
        text: "V-SAT is a connection over satellite. A small dish antenna at your site sends and receives data directly from a satellite in orbit, for internet, data transfer, and other telecommunication services.",
      },
      fits: [
        "Mines, plantations, and projects in remote areas",
        "Branches on islands or in areas with no land network",
        "A backup that is separate from the land network",
      ],
      benefits: [
        {
          title: "Does not rely on a land network",
          text: "All it needs is power and open sky at the installation site.",
        },
        {
          title: "One setup for many sites",
          text: "Sites that are far apart can use the same equipment and settings.",
        },
        {
          title: "New sites are easy to add",
          text: "Each new site only needs its own antenna.",
        },
        {
          title: "Encrypted data",
          text: "Data is encrypted as it is sent, so it is not easy for others to read.",
        },
        {
          title: "24/7 technical support",
          text: "You can reach our technical team at any time, including for sites far from the city.",
        },
      ],
      prepare: [
        "An open space with a clear view of the sky",
        "A solid antenna mount and a power supply",
      ],
      faq: [
        {
          q: "Is V-SAT suitable for video meetings?",
          a: "Yes, but the delay is more noticeable than with fiber because the signal travels all the way to the satellite. For email, office apps, and site monitoring, this delay is rarely a problem.",
        },
        {
          q: "What happens in heavy rain?",
          a: "The signal can weaken for a while in very heavy rain, then recovers once the rain eases.",
        },
      ],
      request: {
        button: checkLabel.en,
        title: "Check V-SAT at your location",
        text: "Tell us the address or the name of the area. We first check whether V-SAT suits the location, then send you plan options and their cost.",
      },
      missing: ["satellite used", "speed options", "service guarantee (SLA)"],
    },
    smartconnect: {
      name: "Network equipment",
      brand: "SmartConnect Devices",
      tagline: "Routers and smart devices for the office",
      title: "Routers and smart devices for the office",
      intro:
        "A good connection still feels slow when the equipment in the office does not match it. SmartConnect Devices completes your network, from routers to IoT devices.",
      fits: [
        "New offices that have no network equipment yet",
        "Buildings with uneven Wi-Fi coverage",
        "Remote monitoring of rooms, machines, or assets",
      ],
      benefits: [
        {
          title: "Matched to your connection",
          text: "Equipment is chosen for your speed and number of users.",
        },
        {
          title: "One team to contact",
          text: "Connection and equipment are handled together, so problems are traced faster.",
        },
      ],
      prepare: ["A floor plan and a rough number of users", "A list of the equipment you already have"],
      faq: [
        {
          q: "Can we keep using our old equipment?",
          a: "Often, yes. Send us the brand and model, and we will help check whether it is still good enough.",
        },
      ],
      request: {
        button: "Ask for equipment advice",
        title: "Tell us about your office network",
        text: "A rough idea of the rooms, the number of users, and the equipment you already have is enough. We first check what is still good enough, then send you equipment options and their cost.",
        need: {
          topic: "advice on network equipment",
          label: "Your network today",
          placeholder: "Example: 2 floors, 40 people, weak Wi-Fi upstairs",
        },
      },
      missing: ["list of equipment brands and models", "warranty", "options to buy or rent"],
    },
    securenet: {
      name: "Network security",
      brand: "SecureNet Solutions",
      tagline: "Control who can enter your network",
      title: "Control who can enter your network",
      intro:
        "Every internet connection opens a way in. SecureNet Solutions helps you decide who and what is allowed through.",
      fits: [
        "Offices that store customer data",
        "Companies with several connected branches",
        "Teams that work outside the office",
      ],
      benefits: [
        {
          title: "Clear access",
          text: "Users and devices can only open what they need.",
        },
        {
          title: "Part of the connection",
          text: "Security is set up together with the network, not patched on later.",
        },
      ],
      prepare: ["An outline of the apps and data that need protection", "A list of branches and remote users"],
      faq: [
        {
          q: "Does this guarantee we will not be attacked?",
          a: "No service can guarantee that. The aim is to reduce the gaps and to respond faster when there is a problem.",
        },
      ],
      request: {
        button: "Ask for security advice",
        title: "Tell us what you need to protect",
        text: "A rough idea of your apps, your data, and how many branches you have is enough. We study it first, then send you security options and their cost.",
        need: {
          topic: "advice on network security",
          label: "Apps and data that need protection",
          placeholder: "Example: customer data, 3 branches, 10 people working from home",
        },
      },
      missing: ["included features", "how monitoring works", "response time"],
    },
  },
  groups: ["Internet connections", "Equipment and security"],
  comparison: [
    {
      label: "Best suited to",
      values: [
        "Head offices and buildings with many users",
        "Branches that cable does not reach, or a backup",
        "Mines, plantations, islands, and remote projects",
      ],
    },
    {
      label: "Signal path",
      values: ["Optical cable to the building", "Radio from the nearest transmitter", "Dish antenna to a satellite"],
    },
    {
      label: "Connection delay",
      values: ["Lowest", "Low", "Higher, because of the distance to the satellite"],
    },
    {
      label: "In heavy rain",
      values: ["Not affected", "Can drop", "Can weaken for a while"],
    },
    {
      label: "What to prepare",
      values: [
        "Permission to run cable to the building",
        "An antenna point with a clear view",
        "An open space facing the sky",
      ],
    },
  ],
}
