// @brahm-sitekit v1: this page is generated from the content block below.
// Edit the words in place, or ask the Studio to change them. Layout and styling live in src/components/Sections.jsx.
import './About.css'
import Sections from '../components/Sections.jsx'

/* @content */
const content = {
  "sections": [
    {
      "type": "pagehead",
      "eyebrow": "About us",
      "title": "The people behind Next-OS",
      "subtitle": "We are a small team with a simple goal: make the work easier for the people who depend on it."
    },
    {
      "type": "story",
      "eyebrow": "Our story",
      "title": "Why we started",
      "paragraphs": [
        "Next-OS began with a simple frustration: the tools and services on offer were more complicated than the problems they solved. We set out to build something clearer.",
        "Today we are a small, independent team. We answer our own support email, ship improvements every week, and make decisions in the open.",
        "Our promise is simple. We will be honest about what we do well, fix things quickly when we miss, and keep getting better."
      ],
      "highlights": [
        "Independent and customer funded",
        "Real people answer every message",
        "Improvements shipped every week"
      ]
    },
    {
      "type": "features",
      "eyebrow": "Why Next-OS",
      "title": "Everything you need, nothing you don't",
      "subtitle": "",
      "items": [
        {
          "icon": "layers",
          "title": "Innovative AI solutions",
          "text": "Plans, tasks and files live together, so nobody hunts for the latest version."
        },
        {
          "icon": "bolt",
          "title": "Reliable software development",
          "text": "Repeat work runs itself with rules you set once and trust every day."
        },
        {
          "icon": "chart",
          "title": "Advanced web development",
          "text": "Live dashboards show progress and blockers before they become problems."
        }
      ],
      "columns": 3
    },
    {
      "type": "stats",
      "title": "",
      "items": [
        {
          "value": "12,000+",
          "label": "Teams onboarded"
        },
        {
          "value": "38%",
          "label": "Faster delivery"
        },
        {
          "value": "99.99%",
          "label": "Uptime"
        },
        {
          "value": "4.8/5",
          "label": "Average rating"
        }
      ]
    },
    {
      "type": "team",
      "eyebrow": "Team",
      "title": "The people behind it",
      "subtitle": "",
      "items": [
        {
          "name": "Maya Chen",
          "role": "Co-founder and CEO",
          "bio": "Spent a decade building products people enjoy using."
        },
        {
          "name": "Samir Patel",
          "role": "Co-founder and CTO",
          "bio": "Engineer who cares about reliability and clear code."
        },
        {
          "name": "Olivia Brooks",
          "role": "Head of Design",
          "bio": "Leads our design system and everything you see."
        },
        {
          "name": "Diego Fernandez",
          "role": "Customer Success",
          "bio": "Makes sure every customer gets real results."
        }
      ]
    },
    {
      "type": "timeline",
      "eyebrow": "Journey",
      "title": "How we got here",
      "subtitle": "",
      "items": [
        {
          "year": "2019",
          "title": "The idea",
          "text": "Next-OS started as a small side project to fix a problem the founders kept running into."
        },
        {
          "year": "2021",
          "title": "First customers",
          "text": "We opened to the public and grew almost entirely through word of mouth."
        },
        {
          "year": "2023",
          "title": "Growing the team",
          "text": "The team doubled and we shipped the features customers asked for most."
        },
        {
          "year": "Today",
          "title": "Still learning",
          "text": "We keep listening, improving and staying independent."
        }
      ]
    },
    {
      "type": "cta",
      "title": "Ready to try Next-OS?",
      "text": "Join today. It takes a minute to get started.",
      "primary": {
        "label": "Get started",
        "to": "/contact"
      },
      "secondary": {
        "label": "Talk to sales",
        "to": "/contact"
      }
    }
  ]
}
/* @end */

export default function About() {
  return (
    <div className="about">
      <Sections items={content.sections} />
    </div>
  )
}
