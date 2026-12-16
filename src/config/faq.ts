import type { Tab } from '../types'
import faqIcon from '../assets/icons/faq.svg'

export const faq: Tab = {
  label: "FAQ",
  sections: [
    {
      kind: "faq",
      title: "FAQ",
      icon: faqIcon,
      items: [
        {
          question: "When did you start programming?",
          answer: [
            "I started programming with ",
            {
              text: "Scratch",
              style: "highlight"
            },
            " when i was in elementary school (unfortunately all the projects i had made got lost :(. and learned ",
            {
              text: "Python",
              style: "highlight"
            },
            " & ",
            {
              text: "Frontend",
              style: "highlight"
            },
            " during the summer vacation before entering middle school. deployed my first ever website on Sep. 20 2021 (it was a blog)"
          ]
        },
        {
          question: "What have you been up to lately?",
          answer: [
            "I've been building ",
            {
              text: "KiraAI",
              href: "https://github.com/KiraAI-Dev/KiraAI"
            },
            ", an open-source project that lets you create AI characters and chat with them on IM platforms & forums, etc. You can give each character a distinct personality and use plugins to expand capabilities of your AI character."
          ]
        }
      ]
    }
  ]
}
