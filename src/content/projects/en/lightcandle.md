---
title: "LightCandle - B2C E-Commerce Backend"
translationKey: "lightcandle"
locale: "en"
routeSlug: "lightcandle"
order: 1
featured: true
summary: "End-to-end backend for the live commercial online store lightcandle.pl - relational database design, PayU and Apaczka integrations, email notifications, and Docker/Nginx deployment."
role: "Backend Developer (sole owner of the server-side layer)"
period: "Feb 2026 – May 2026"
status: "In production"
statusKind: "production"
stack:
  - "C#"
  - "ASP.NET Core Web API"
  - "Entity Framework Core"
  - "PostgreSQL"
  - "PayU (sandbox)"
  - "Apaczka API"
  - "Docker"
  - "Nginx"
diagram: "lightcandle"
diagramCaption: "Frontend ↔ Nginx (Reverse Proxy) ↔ ASP.NET Core Web API running with Docker, connected to PostgreSQL, PayU (sandbox), Apaczka API, and SMTP."
liveUrl: "https://lightcandle.pl/"
githubUrl: null # TODO: paste verified public Case Study repository URL if you want it linked
codeVisibility: "private-commercial"
seoDescription: "Case study of the commercial B2C e-commerce backend for LightCandle (lightcandle.pl) - ASP.NET Core Web API, Entity Framework Core, PostgreSQL, PayU, Apaczka API, Docker, and Nginx."
---

## Project Context & Goal

This engagement focused on designing and shipping the complete backend for **LightCandle** (`lightcandle.pl`), a live B2C online store. The goal was to deliver a reliable order lifecycle - connecting product catalog, checkout, payment handling, shipping, and customer email updates - through a clear REST API built in close coordination with the frontend developer.

## Scope & Data Modeling

Before writing endpoints, I gathered the **business requirements** and mapped core user flows with **UML use-case diagrams**. From there, I designed the relational schema in **PostgreSQL**, built persistence with **Entity Framework Core**, and exposed application logic via **ASP.NET Core Web API**.

Key deliverables included:

- relational database design and REST API contracts aligned with the frontend,
- order-processing flows linking orders, payments, and shipment tracking,
- **automated email notifications** (SMTP) triggered across the order workflow,
- ongoing **collaboration with the frontend developer** on endpoint behavior and response shapes,
- setting up a deployment environment with **Docker** and **Nginx** as a reverse proxy.

## Key Engineering Challenges

### Direct Apaczka API Integration with Incomplete Documentation

The most demanding part of the build was integrating directly with the **Apaczka courier API**. Because the documentation left gaps around edge cases and response structures, I had to validate behavior methodically against real payloads:

- inspecting actual API responses to verify field formats and endpoint behavior,
- designing an explicit **shipment status mapping** from the courier's external statuses into consistent store domain states,
- keeping courier-specific contract details isolated from core order logic so provider quirks do not leak across the codebase.

### PayU Payments Integration & Sandbox Testing

For payment handling, I integrated **PayU** and exercised transaction workflows in the **sandbox environment**. Testing state transitions in isolation helped verify how payment outcomes update order state before moving the store live.

### Deployment with Docker & Nginx

The backend runs inside a **Docker**-based deployment setup behind **Nginx** acting as a reverse proxy in front of ASP.NET Core Web API. This kept routing and runtime configuration cleanly separated from application code.

## Takeaways & What I Would Improve

- **Capture third-party payloads early:** when working with incomplete API docs like Apaczka's, keeping sanitized sample payloads and targeted mapping tests speeds up debugging significantly.
- **Keep integration boundaries crisp:** separating domain logic from external adapters (PayU, Apaczka, SMTP) keeps a live store much easier to maintain.
- **Strict environment separation:** switching between sandbox testing and live deployment reinforced the value of keeping secrets and environment-specific settings strictly outside source control.