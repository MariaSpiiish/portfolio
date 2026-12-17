import type { TranslationKey } from "../localization/translations";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faEnvelope } from "@fortawesome/free-regular-svg-icons";

export const about: string =
  "Runner  -  Traveller  -  WebDev  -  Teacher  -  Explorer";

export const stack = {
  frontend: [
    "HTML",
    "CSS",
    "SCSS",
    "TypeScript",
    "React",
    "Fable",
    "Feliz",
    "Elmish",
    "Bulma",
    "Tailwind CSS",
  ],
  backend: ["F#", ".NET", "MongoDB", "EventStoreDB", "NextJS", "PostgreSQL"],
  techs: [
    "Git",
    "REST API",
    "Event Sourcing",
    "BEM",
    "Core Web Vitals",
    "English C1",
    "Français B1",
  ],
};

type VideoData = {
  titleKey: TranslationKey;
  date: string;
  url: string;
  link?: string | undefined;
  id: string;
}[];

export const videoData: VideoData = [
  {
    titleKey: "bidflowtoTitle",
    date: "11/2024 - 12/2026",
    url: new URL(`../assets/videos/bidflow-to.mp4`, import.meta.url).href,
    link: "https://byraneffecta.se/",
    id: "bidflowto",
  },
  {
    titleKey: "bidflowboTitle",
    date: "11/2024 - 12/2026",
    url: new URL(`../assets/videos/bidflow-bo.mp4`, import.meta.url).href,
    id: "bidflowbo",
  },
  {
    titleKey: "letstalkTitle",
    date: "08/2024",
    url: new URL(`../assets/videos/lets-talk.mp4`, import.meta.url).href,
    link: "https://mariaspiiish.github.io/lets-talk",
    id: "letstalk",
  },
  {
    titleKey: "landingTitle",
    date: "06/2024",
    url: new URL(`../assets/videos/landing.mp4`, import.meta.url).href,
    link: "https://mariaspiiish.github.io/landing/",
    id: "landing",
  },
  {
    titleKey: "fastnotifyTitle",
    date: "02/2023 - 08/2023",
    url: new URL(`../assets/videos/fastnotify.mp4`, import.meta.url).href,
    id: "fastnotify",
  },
  {
    titleKey: "yandexTitle",
    date: "11/2022",
    url: new URL(`../assets/videos/movies.mp4`, import.meta.url).href,
    link: "https://github.com/MariaSpiiish/react-mesto-api-full",
    id: "yandex",
  },
];

type ProjectData = {
  id: string;
  contentKey: TranslationKey;
}[];

export const projectData: ProjectData = [
  {
    id: "bidflowto",
    contentKey: "bidflowtoContent",
  },
  {
    id: "bidflowbo",
    contentKey: "bidflowboContent",
  },
  {
    id: "letstalk",
    contentKey: "letstalkContent",
  },
  {
    id: "landing",
    contentKey: "landingContent",
  },
  {
    id: "fastnotify",
    contentKey: "fastnotifyContent",
  },
  {
    id: "yandex",
    contentKey: "yandexContent",
  },
];

type ContactsData = {
  id: string;
  text?: string | undefined;
  icon: JSX.Element | string;
  link?: string | undefined;
}[];

export const contactsData: ContactsData = [
  {
    id: "git",
    icon: new URL(`../assets/github-mark.svg`, import.meta.url).href,
    link: "https://github.com/MariaSpiiish",
  },
  {
    id: "tg",
    icon: (
      <FontAwesomeIcon
        icon={faPaperPlane}
        style={{ fontSize: "20px", marginTop: "2.5px", color: "#24292f" }}
      />
    ),
    link: "https://t.me/MariaLaps",
  },
  {
    id: "gmail",
    text: "mariaspiiish@gmail.com",
    icon: (
      <FontAwesomeIcon
        icon={faEnvelope}
        style={{ fontSize: "20px", marginTop: "2.5px", color: "#24292f" }}
      />
    ),
  },
];

const yandex = new URL(`../assets/yandex.jpg`, import.meta.url).href;
const ielts = new URL(`../assets/ielts.jpg`, import.meta.url).href;
const cs50 = new URL(`../assets/CS50x.png`, import.meta.url).href;
const college = new URL(`../assets/education.jpg`, import.meta.url).href;

export const slides = [cs50, yandex, college, ielts];
