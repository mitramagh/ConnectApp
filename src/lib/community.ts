export const onboardingSteps = [
  {
    title: "Choose your city",
    description: "Start with the local community you actually want to join, then narrow by neighborhood or language.",
  },
  {
    title: "Set your comfort level",
    description: "Pick whether you want group events, introductions, or a quieter feed with slower connection.",
  },
  {
    title: "Share what matters",
    description: "Add interests, routines, and the kind of support you want so people can approach you respectfully.",
  },
];

export type ProfileState = {
  name: string;
  age: string;
  city: string;
  languages: string;
  comfortLevel: string;
  connectionStyle: string;
  bio: string;
  interests: string[];
};

export type FeedPost = {
  id: string;
  author: string;
  location: string;
  mood: string;
  message: string;
  tags: string[];
  saves: number;
  savedByYou: boolean;
};

export type EventItem = {
  id: string;
  title: string;
  city: string;
  date: string;
  description: string;
  attendees: number;
  joinedByYou: boolean;
  category: string;
};

export type AppState = {
  onboardingComplete: boolean;
  profile: ProfileState;
  feed: FeedPost[];
  events: EventItem[];
};

export const defaultProfile: ProfileState = {
  name: "Samira",
  age: "33",
  city: "Toronto",
  languages: "English, Arabic",
  comfortLevel: "Small groups",
  connectionStyle: "Friends and events",
  bio: "New in town, loves weekend hikes and cooking for friends.",
  interests: ["walking", "cooking", "museum visits", "music nights", "language exchange"],
};

export const defaultAppState: AppState = {
  onboardingComplete: true,
  profile: defaultProfile,
  feed: [
    {
      id: "amina-walk",
      author: "Amina",
      location: "North York",
      mood: "Looking for friends",
      message: "I’m new here and trying to find a recurring walking group. If anyone likes early Saturday walks, I’d love to join.",
      tags: ["walking", "weekends", "small groups"],
      saves: 14,
      savedByYou: false,
    },
    {
      id: "daniel-dumplings",
      author: "Daniel",
      location: "Downtown",
      mood: "Open to events",
      message: "Cooking for one gets old. I’m sharing a dumpling night idea for people who want company and easy conversation.",
      tags: ["food", "local", "beginner friendly"],
      saves: 22,
      savedByYou: true,
    },
    {
      id: "mina-museum",
      author: "Mina",
      location: "Scarborough",
      mood: "Quietly active",
      message: "I prefer calmer spaces, so I’m looking for museum visits and tea meetups instead of big crowds.",
      tags: ["culture", "low pressure", "weekday"],
      saves: 9,
      savedByYou: false,
    },
  ],
  events: [
    {
      id: "sunday-kitchen-circle",
      title: "Sunday Kitchen Circle",
      city: "Toronto",
      date: "Jun 23",
      description: "A small, hosted dinner where everyone brings one dish or ingredient and leaves with new contacts.",
      attendees: 18,
      joinedByYou: false,
      category: "Dinner circle",
    },
    {
      id: "neighborhood-walk-coffee",
      title: "Neighborhood Walk + Coffee",
      city: "Toronto",
      date: "Jun 25",
      description: "A relaxed walk for newcomers and long-time residents who want one-on-one conversation without pressure.",
      attendees: 11,
      joinedByYou: true,
      category: "Walk and talk",
    },
    {
      id: "multilingual-film-night",
      title: "Multilingual Film Night",
      city: "Mississauga",
      date: "Jun 27",
      description: "Shared subtitles, shared snacks, and a slower social rhythm for people who do better in calm settings.",
      attendees: 24,
      joinedByYou: false,
      category: "Culture night",
    },
  ],
};

export const communityPrinciples = [
  {
    title: "Private by default",
    description: "A profile starts narrow and only reveals more when you decide it should.",
  },
  {
    title: "Real people, real context",
    description: "Members join around shared city life, routines, and events rather than vague swiping.",
  },
  {
    title: "Easy exits",
    description: "Mute, report, or leave a conversation without friction if something feels off.",
  },
];

export const communityFeed = [
  {
    author: "Amina",
    location: "North York",
    mood: "Looking for friends",
    message: "I’m new here and trying to find a recurring walking group. If anyone likes early Saturday walks, I’d love to join.",
    tags: ["walking", "weekends", "small groups"],
  },
  {
    author: "Daniel",
    location: "Downtown",
    mood: "Open to events",
    message: "Cooking for one gets old. I’m sharing a dumpling night idea for people who want company and easy conversation.",
    tags: ["food", "local", "beginner friendly"],
  },
  {
    author: "Mina",
    location: "Scarborough",
    mood: "Quietly active",
    message: "I prefer calmer spaces, so I’m looking for museum visits and tea meetups instead of big crowds.",
    tags: ["culture", "low pressure", "weekday"],
  },
];

export const upcomingEvents = [
  {
    title: "Sunday Kitchen Circle",
    city: "Toronto",
    date: "Jun 23",
    description: "A small, hosted dinner where everyone brings one dish or ingredient and leaves with new contacts.",
    attendees: 18,
  },
  {
    title: "Neighborhood Walk + Coffee",
    city: "Toronto",
    date: "Jun 25",
    description: "A relaxed walk for newcomers and long-time residents who want one-on-one conversation without pressure.",
    attendees: 11,
  },
  {
    title: "Multilingual Film Night",
    city: "Mississauga",
    date: "Jun 27",
    description: "Shared subtitles, shared snacks, and a slower social rhythm for people who do better in calm settings.",
    attendees: 24,
  },
];

export const communityPathways = [
  {
    title: "Onboarding",
    description: "Pick a city, set comfort levels, and shape your visibility before you interact.",
  },
  {
    title: "Feed",
    description: "See low-pressure posts that make local friendship easier to start.",
  },
  {
    title: "Events",
    description: "Join hosted gatherings and recurring circles built around shared routines.",
  },
  {
    title: "Profile",
    description: "Control how much you reveal and what kinds of connections you want.",
  },
  {
    title: "Safety",
    description: "Report, mute, block, and review community guidelines from one place.",
  },
];