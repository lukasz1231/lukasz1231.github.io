---
title: "Workai - AI Chatbot for Microsoft Teams"
translationKey: "workai"
locale: "en"
routeSlug: "workai"
order: 2
featured: true
summary: "Internship project delivering an AI chatbot for Microsoft Teams to support employee time tracking and task logging, secured with Microsoft Entra ID (Azure AD)."
role: "AI / .NET Developer Intern (owned end-to-end under mentor guidance)"
period: "Aug 2025 – Sep 2025"
status: "Internship completed"
statusKind: "completed"
stack:
  - "C#"
  - ".NET"
  - "Microsoft Teams"
  - "Microsoft Bot Framework"
  - "AI Services"
  - "Microsoft Entra ID (Azure AD)"
diagram: "workai"
diagramCaption: "Users in Microsoft Teams interact with the bot built on Microsoft Bot Framework, connected to Microsoft Entra ID (Azure AD), AI services, and time-tracking workflow logic."
liveUrl: null
githubUrl: null # TODO: paste verified public Case Study repository URL if you want it linked
codeVisibility: "private-internship"
seoDescription: "Case study from my internship at Workai (Białystok) - an AI chatbot for Microsoft Teams supporting employee time tracking with Microsoft Bot Framework and Microsoft Entra ID."
---

## Project Context & Goal

During my on-site internship at **Workai** in Białystok (Aug 2025 – Sep 2025), I was tasked with **designing and building - under mentor supervision - an AI chatbot for Microsoft Teams**. The goal was to make employee time tracking and task logging easier directly inside the communication tool the team already uses daily.

## Architecture & Scope

The solution connected a conversational bot inside Microsoft 365 with enterprise identity and AI services:

- **Microsoft Bot Framework (C# / .NET):** handling incoming user messages and orchestrating conversation flow within **Microsoft Teams**,
- **Microsoft Entra ID (Azure AD):** setting up user authentication and identity management so every time-tracking action mapped to the correct corporate account,
- **AI services integration:** leveraging AI capabilities to help interpret user input and support time-management workflows.

## Key Engineering Challenges

### Working Within Enterprise Identity (Microsoft Entra ID)

Internal Microsoft Teams apps must tie every action cleanly to a verified corporate identity via **Microsoft Entra ID (Azure AD)**. Getting the authentication flow and cloud identity boundaries right early was essential before connecting any time-tracking operations.

### Conversation Flow Paired with AI Services

Chat interfaces behave differently from rigid web forms - users naturally type free-form requests. Designing the bot in **Microsoft Bot Framework** meant combining predictable conversation handling with AI-assisted interpretation so actions remained clear and controllable before recording work time.

### End-to-End Ownership Under Mentorship

The internship let me experience the full development cycle of an internal business tool: scoping the problem, structuring the integration across .NET and Azure services, implementing the bot, and iterating through technical feedback from a mentor.

## Takeaways

- **Design identity first:** in Microsoft 365 integrations, resolving Microsoft Entra ID authentication early keeps the rest of the bot architecture far simpler.
- **Keep AI-assisted actions predictable:** pairing conversational AI with deterministic validation makes time-tracking workflows reliable for end users.
- **Hands-on enterprise context:** strengthened my practical grounding across .NET, Microsoft Teams, Entra ID, and working directly with English technical documentation.