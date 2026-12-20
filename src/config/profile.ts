import type { Site } from '../types'
import menuIcon from '../assets/icons/menu.svg'
import locationIcon from '../assets/icons/location.svg'
import workIcon from '../assets/icons/work.svg'
import gitHubIcon from '../assets/icons/GitHub.svg'
import twitterIcon from '../assets/icons/Twitter.svg'
import bilibiliIcon from '../assets/icons/Bilibili.svg'
import emailIcon from '../assets/icons/Email.svg'
import sponsorIcon from '../assets/icons/Sponsor.svg'

export const profile: Site['profile'] = {
  avatar: "https://github.com/xxynet.png", // URL or path relative to public/ (e.g. "img/avatar.png")
  label: "Profile",
  menuIcon: menuIcon,
  facts: [
    {
      icon: locationIcon,
      text: "127.0.0.1"
    },
    {
      icon: workIcon,
      text: "Unknown"
    }
  ],
  countdown: true,
  tags: [
    "Developer",
    "Student",
    "Python",
    "AI",
    "Frontend",
    "English",
    "Japanese"
  ],
  timeline: [
    {
      date: "Future",
      text: "To be continued"
    },
    {
      date: "2025-06-26",
      text: "New design of light mode"
    },
    {
      date: "2024-03-16",
      text: "Switched to new homepage"
    },
    {
      date: "2021-09-20",
      text: "Built my blog"
    }
  ]
}

export const header: Site['header'] = {
  welcome: [
    "Hello, I'm ",
    {
      text: "Caleb XXY",
      style: "gradient"
    }
  ],
  lines: [
    [
      "👦 ",
      {
        text: "Full Stack",
        style: "accent"
      },
      " Developer"
    ],
    [
      "📝 Your time is ",
      {
        text: "limited",
        style: "badge"
      },
      ", so don't waste ",
      {
        text: "time",
        style: "badge"
      },
      " living someone else's life"
    ]
  ],
  links: [
    {
      label: "Github",
      showLabel: true,
      icon: gitHubIcon,
      hover: "var(--icon-1-hover-color)",
      href: "https://github.com/xxynet"
    },
    {
      label: "Twitter",
      showLabel: false,
      icon: twitterIcon,
      hover: "var(--icon-2-hover-color)",
      href: "https://twitter.com/intent/user?user_id=1564057561996832770"
    },
    {
      label: "Bilibili",
      showLabel: false,
      icon: bilibiliIcon,
      hover: "var(--icon-3-hover-color)",
      href: "https://space.bilibili.com/626885218"
    },
    {
      label: "Email",
      showLabel: false,
      icon: emailIcon,
      hover: "var(--icon-4-hover-color)",
      href: "mailto:contact@xuxiny.top"
    },
    {
      label: "Sponsor",
      showLabel: false,
      icon: sponsorIcon,
      hover: "var(--icon-5-hover-color)",
      href: "https://sponsor.xuxiny.top"
    }
  ],
  banner: {
    light: "svg/snake-Light.svg",
    dark: "svg/snake-Dark.svg",
    alt: "Contribution graph"
  }
}
