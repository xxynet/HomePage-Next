import type { Tab } from '../types'
import introIcon from '../assets/icons/intro.svg'

export const intro: Tab = {
  label: "Intro",
  sections: [
    {
      kind: "article",
      title: "Introduction",
      icon: introIcon,
      blocks: [
        {
          kind: "paragraph",
          text: [
            "Hi, I'm Caleb, really into tech & programming & language, exploring various fields. i..."
          ]
        },
        {
          kind: "list",
          items: [
            [
              "create easy-to-use software"
            ],
            [
              "make open source projects on ",
              {
                text: "Github",
                href: "https://github.com/xxynet"
              }
            ],
            [
              "build AI character & agent project: ",
              {
                text: "KiraAI",
                href: "https://github.com/KiraAI-Dev/KiraAI"
              }
            ],
            [
              "am learning languages"
            ],
            [
              "and more..."
            ]
          ]
        },
        {
          kind: "heading",
          text: [
            "MY INTERESTS"
          ]
        },
        {
          kind: "list",
          items: [
            [
              "web development"
            ],
            [
              "coding in Python"
            ],
            [
              "AI"
            ],
            [
              "language learning"
            ]
          ]
        }
      ]
    }
  ]
}
