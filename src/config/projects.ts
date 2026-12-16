import type { Tab } from '../types'
import group0Icon from '../assets/icons/group0.svg'
import group1Icon from '../assets/icons/group1.svg'
import skillsIcon from '../assets/icons/skills.svg'

export const projects: Tab = {
  label: "Projects",
  sections: [
    {
      kind: "cards",
      title: "WebSites",
      icon: group0Icon,
      items: [
        {
          title: "Blog",
          description: "Tech blogs",
          href: "https://blog.xuxiny.top",
          image: "img/blog.svg"
        },
        {
          title: "Navigation",
          description: "Web collections",
          href: "https://nav.xuxiny.top",
          image: "img/nav.svg"
        },
        {
          title: "Time Progress",
          description: "Progress bar & Count down",
          href: "https://time.xuxiny.top",
          image: "img/time.svg"
        },
        {
          title: "Browsing Info",
          description: "Check your browswer & system info via UA",
          href: "https://info.xuxiny.top",
          image: "img/info.svg"
        }
      ]
    },
    {
      kind: "cards",
      title: "Projects",
      icon: group1Icon,
      items: [
        {
          title: "NCM Downloader",
          description: "A powerful NCM Donwloader that supports built-in metadata",
          href: "https://github.com/xxynet/NCM-Downloader",
          image: "img/music.svg"
        },
        {
          title: "HomePage",
          description: "An elegant personal honepage",
          href: "https://github.com/xxynet/HomePage",
          image: "img/home.svg"
        },
        {
          title: "KiraAI",
          description: "KiraAI, a modular, multi-platform AI virtual being that connects LLMs and social media",
          href: "https://github.com/xxynet/KiraAI",
          image: "img/star.svg"
        },
        {
          title: "device-status",
          description: "An elegant web page that displays your devices' status",
          href: "https://github.com/xxynet/device-status",
          image: "img/info.svg"
        }
      ]
    },
    {
      kind: "image",
      title: "Skills",
      icon: skillsIcon,
      desktop: "svg/skillPc.svg",
      mobile: "svg/skillWap.svg"
    }
  ]
}
