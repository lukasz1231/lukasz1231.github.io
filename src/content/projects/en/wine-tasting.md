---
title: "Wine-Tasting Web Application"
translationKey: "wine-tasting"
locale: "en"
routeSlug: "wine-tasting"
order: 3
featured: true
summary: "Bachelor's thesis (in progress): backend for a wine-tasting web application built with ASP.NET Core Web API, featuring two-factor authentication (2FA), email notifications, and media handling."
role: "Backend Developer (B.Sc. thesis)"
period: "2026 - in progress"
status: "In progress"
statusKind: "in-progress"
stack:
  - "C#"
  - "ASP.NET Core Web API"
  - "Entity Framework Core"
  - "ASP.NET Core Identity (2FA)"
  - "Relational DB"
  - "wwwroot"
diagram: "wine-tasting"
diagramCaption: "Web client communicates over REST/JSON with ASP.NET Core Web API backed by Identity (2FA Authenticator), EF Core, SMTP notifications, and wwwroot media storage."
liveUrl: null
githubUrl: null # TODO: paste real repository URL if made public after thesis defense
codeVisibility: "private-thesis"
seoDescription: "Ongoing bachelor's thesis - backend for a wine-tasting web app built with ASP.NET Core Web API, EF Core, ASP.NET Core Identity with 2FA (Authenticator), SMTP, and wwwroot file handling."
---

## Context & Thesis Goal

This project is being developed as my **B.Sc. thesis** in Computer Science at Bialystok University of Technology (7th semester). As the **Backend Developer**, I own the server-side layer of a web application supporting wine-tasting workflows - covering user accounts and security, relational data modeling, email notifications, and media file management.

## Current Backend Architecture

The backend is built with **C# / ASP.NET Core Web API**, exposing a REST/JSON interface to the browser client:

- **ASP.NET Core Identity + 2FA (Authenticator):** user registration, login flows, and **two-factor authentication** using authenticator apps,
- **Entity Framework Core + relational database:** domain entity modeling, relational mapping, and schema management,
- **email notifications (SMTP):** sending transactional emails tied to key account and application events,
- **media handling (`wwwroot`):** storing and serving files associated with application records.

## Key Technical Focus Areas

### Two-Factor Authentication with ASP.NET Core Identity

Integrating **2FA (Authenticator)** into a REST API meant aligning ASP.NET Core Identity's built-in flows with clear API endpoints - covering enrollment, one-time code verification, and consistent access protection across routes.

### File & Media Management (`wwwroot`)

Handling uploaded files through `wwwroot` involved keeping physical storage organized while storing file references and metadata cleanly in the relational database.

## Status & Next Steps

This thesis project is currently **in progress**. Once completed and defended, I will update this page with final engineering takeaways, completed scope, and a repository link if the code is published.