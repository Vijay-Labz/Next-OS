// @brahm-sitekit v1: this page is generated from the content block below.
// Edit the words in place, or ask the Studio to change them. Layout and styling live in src/components/Sections.jsx.
import './Home.css'
import Sections from '../components/Sections.jsx'

/* @content */
const content = {
  "sections": [
    {
      "type": "hero",
      "eyebrow": "Building Intelligent Solutions for Tomorrow",
      "title": "Run your whole workflow from one calm place",
      "subtitle": "Next-OS brings planning, collaboration and reporting together so your team ships faster with less noise.",
      "primary": {
        "label": "Start free trial",
        "to": "/contact"
      },
      "secondary": {
        "label": "Talk to sales",
        "to": "/contact"
      },
      "note": "",
      "variant": "split",
      "highlights": [
        "One shared workspace",
        "Automation that saves hours",
        "Reports you can act on",
        "Security by default"
      ],
      "stats": [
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
        }
      ]
    },
    {
      "type": "logos",
      "title": "Trusted by teams at",
      "items": [
        "Acme Co",
        "Globex",
        "Initech",
        "Umbrella",
        "Hooli",
        "Stark & Co"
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
        },
        {
          "icon": "shield",
          "title": "Efficient automation tools",
          "text": "Single sign-on, audit logs and encryption at rest come with every plan."
        },
        {
          "icon": "users",
          "title": "Built for teams",
          "text": "Roles, comments and approvals keep everyone aligned without extra meetings."
        },
        {
          "icon": "globe",
          "title": "Works with your tools",
          "text": "Connect the apps you already use with a few clicks and no code."
        }
      ],
      "columns": 3
    },
    {
      "type": "steps",
      "eyebrow": "How it works",
      "title": "Up and running in three steps",
      "subtitle": "",
      "items": [
        {
          "title": "Connect your tools",
          "text": "Import projects from the apps you already use in a few minutes."
        },
        {
          "title": "Set up your workflow",
          "text": "Pick a template, invite the team and tailor the stages to fit."
        },
        {
          "title": "Watch it run",
          "text": "Automations and dashboards keep everyone moving and informed."
        }
      ]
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
      "type": "testimonials",
      "eyebrow": "Loved by customers",
      "title": "What people say",
      "subtitle": "",
      "items": [
        {
          "quote": "We replaced three tools with Next-OS and our weekly status meeting is now ten minutes long.",
          "name": "Priya Nair",
          "role": "Head of Operations"
        },
        {
          "quote": "Setup took an afternoon. The reports finally show what is actually blocking us.",
          "name": "Marcus Lee",
          "role": "Engineering Manager"
        },
        {
          "quote": "Our whole team adopted it without a single training session.",
          "name": "Elena Rossi",
          "role": "Founder"
        }
      ]
    },
    {
      "type": "cta",
      "title": "Ready to try Next-OS?",
      "text": "Join today. It takes a minute to get started.",
      "primary": {
        "label": "Start free trial",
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

export default function Home() {
  return (
    <div className="home">
      <Sections items={content.sections} />
    </div>
  )
}
