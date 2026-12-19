---
title: "Aplikacja webowa wspierająca degustację wina"
translationKey: "wine-tasting"
locale: "pl"
routeSlug: "degustacja-wina"
order: 3
featured: true
summary: "Praca inżynierska (w trakcie realizacji): backend aplikacji webowej w ASP.NET Core Web API z uwierzytelnianiem dwuskładnikowym 2FA (Authenticator), powiadomieniami e-mail i obsługą multimediów."
role: "Backend Developer (praca inżynierska)"
period: "2026 - w trakcie realizacji"
status: "W trakcie realizacji"
statusKind: "in-progress"
stack:
  - "C#"
  - "ASP.NET Core Web API"
  - "Entity Framework Core"
  - "ASP.NET Core Identity (2FA)"
  - "Baza relacyjna"
  - "wwwroot"
diagram: "wine-tasting"
diagramCaption: "Klient webowy komunikuje się przez REST/JSON z ASP.NET Core Web API korzystającym z Identity (2FA Authenticator), EF Core, powiadomień SMTP i przechowywania plików w wwwroot."
liveUrl: null
githubUrl: null # TODO: wklej realny link do repo, jeśli zdecydujesz się je upublicznić po obronie
codeVisibility: "private-thesis"
seoDescription: "Praca inżynierska w trakcie realizacji - backend aplikacji webowej wspierającej degustację wina w ASP.NET Core Web API z EF Core, Identity (2FA Authenticator), SMTP i obsługą plików."
---

## Cel i kontekst pracy inżynierskiej

Projekt powstaje w ramach mojej **pracy inżynierskiej** na kierunku Informatyka (Politechnika Białostocka, VII semestr). Jako **Backend Developer** odpowiadam za warstwę serwerową aplikacji webowej wspierającej proces degustacji wina - od zarządzania kontami użytkowników i bezpieczeństwa logowania, przez model danych w relacyjnej bazie, po wysyłkę powiadomień oraz obsługę plików graficznych i multimediów.

## Aktualna architektura backendu

Warstwa serwerowa opiera się na ekosystemie **C# / ASP.NET Core Web API** i komunikuje się z klientem webowym przez interfejs REST/JSON:

- **ASP.NET Core Identity + 2FA (Authenticator):** rejestracja, logowanie oraz wsparcie dla **uwierzytelniania dwuskładnikowego** opartego o aplikacje uwierzytelniające (Authenticator),
- **Entity Framework Core + relacyjna baza danych:** modelowanie encji domenowych, powiązań między użytkownikami i wpisami oraz migracje schematu bazy,
- **powiadomienia e-mail (SMTP):** obsługa komunikacji mailowej towarzyszącej kluczowym zdarzeniom konta i aplikacji,
- **zarządzanie multimediami (`wwwroot`):** zapis i serwowanie plików powiązanych z treściami aplikacji.

## Kluczowe zagadnienia techniczne

### Uwierzytelnianie dwuskładnikowe w ASP.NET Core Identity

Wdrażanie **2FA (Authenticator)** wymagało poprawnego spięcia mechanizmów ASP.NET Core Identity z przepływem REST API - tak, aby konfiguracja składnika, weryfikacja kodów jednorazowych i ochrona punktów końcowych były spójne i przejrzyste dla warstwy klienckiej.

### Obsługa plików i multimediów (`wwwroot`)

W ramach backendu obsługiwane jest przechowywanie i udostępnianie plików multimedialnych poprzez katalog `wwwroot`, z naciskiem na porządek w ścieżkach zapisu oraz oddzielenie metadanych przechowywanych w relacyjnej bazie od samych plików na dysku.

## Status i dalsze kierunki

Praca jest **w trakcie realizacji** - po ukończeniu i obronie projektu zaktualizuję opis o końcowe wnioski techniczne, zfinalizowany zakres funkcji oraz ewentualny link do repozytorium.