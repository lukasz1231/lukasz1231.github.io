---
title: "LightCandle - backend sklepu B2C"
translationKey: "lightcandle"
locale: "pl"
routeSlug: "lightcandle"
order: 1
featured: true
summary: "Kompletny backend działającego komercyjnego sklepu internetowego lightcandle.pl - modelowanie bazy danych, integracje PayU i Apaczka, powiadomienia e-mail oraz wdrożenie w oparciu o Docker i Nginx."
role: "Backend Developer (samodzielna realizacja warstwy serwerowej)"
period: "02.2026 – 05.2026"
status: "Wdrożony na produkcji"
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
diagramCaption: "Komunikacja Frontend ↔ Nginx (Reverse Proxy) ↔ ASP.NET Core Web API w środowisku Docker z bazą PostgreSQL oraz integracjami PayU (sandbox), Apaczka API i SMTP."
liveUrl: "https://lightcandle.pl/"
githubUrl: null # TODO: wklej realny link do publicznego repozytorium Case Study (jeśli ma być podlinkowane)
codeVisibility: "private-commercial"
seoDescription: "Case study backendu komercyjnego sklepu B2C LightCandle (lightcandle.pl) - ASP.NET Core Web API, Entity Framework Core, PostgreSQL, integracje PayU i Apaczka, Docker i Nginx."
---

## Cel i kontekst biznesowy

Projekt polegał na zaprojektowaniu i wdrożeniu od podstaw kompletnego backendu dla działającego sklepu internetowego **LightCandle** (`lightcandle.pl`), obsługującego sprzedaż B2C. Po stronie biznesowej kluczowe było stworzenie spójnego przepływu zamówień - od katalogu produktów i koszyka, przez płatności i wysyłkę, aż po informowanie klienta o zmianach statusu - przy zachowaniu jasnego kontraktu API do współpracy z frontend developerem.

## Zakres odpowiedzialności i projekt danych

Prace rozpocząłem od **analizy wymagań biznesowych** i rozpisania kluczowych scenariuszy działania sklepu z pomocą **diagramów przypadków użycia (UML)**. Na tej podstawie zaprojektowałem relacyjny model danych w **PostgreSQL** oraz warstwę dostępu do danych w **Entity Framework Core**, a logikę aplikacji wystawiłem jako **ASP.NET Core Web API**.

W zakres projektu weszły m.in.:

- zaprojektowanie schematu relacyjnej bazy danych i kontraktów REST API uzgodnionych z warstwą frontendową,
- obsługa procesów zakupowych i powiązań między zamówieniami, płatnościami oraz przesyłkami,
- **system powiadomień e-mail** (SMTP) informujących o przebiegu realizacji zamówienia,
- bieżąca **współpraca z frontend developerem** przy integracji endpointów i dopasowaniu modeli odpowiedzi,
- przygotowanie środowiska wdrożeniowego opartego o **Docker** oraz **Nginx** w roli reverse proxy.

## Kluczowe wyzwania techniczne

### Integracja z API operatora Apaczka na podstawie niepełnej dokumentacji

Najbardziej wymagającą częścią była bezpośrednia integracja z zewnętrznym **API operatora kurierskiego Apaczka**. Dokumentacja nie opisywała kompletnie wszystkich przypadków brzegowych i struktur odpowiedzi, dlatego wymagało to metodycznej pracy z żądaniami i odpowiedziami API:

- weryfikacji faktycznych formatów pól oraz zachowania endpointów na rzeczywistych odpowiedziach serwera,
- zaprojektowania własnego **mapowania statusów przesyłek** z formatu zewnętrznego operatora na spójne statusy domenowe sklepu,
- odizolowania logiki komunikacji z API przewoźnika od głównej logiki zamówień, aby nie wyciekały szczegóły kontraktu dostawcy do reszty aplikacji.

### Integracja płatności PayU i testy w środowisku sandbox

W ramach obsługi transakcji zaimplementowałem integrację z bramką **PayU**, weryfikując przepływy płatności w **środowisku sandbox**. Pozwoliło to przećwiczyć scenariusze zmiany stanów transakcji i spójnie powiązać wynik płatności ze statusem zamówienia przed przeniesieniem rozwiązania na produkcję.

### Wdrożenie w Docker i Nginx

Aplikacja została uruchomiona w środowisku kontenerowym z wykorzystaniem **Dockera** oraz serwera **Nginx** jako warstwy proxy przed ASP.NET Core Web API. Dzięki temu konfiguracja wejścia sieciowego i uruchamiania usługi była oddzielona od samego kodu aplikacji.

## Wnioski i co zrobiłbym lepiej

- **Wcześniejsze spisywanie kontraktów dla zewnętrznych API:** przy integracjach z niepełną dokumentacją (takich jak Apaczka) szybkie przygotowanie małego zestawu zapisanych przykładowych payloadów oraz testów mapowania statusów oszczędza dużo czasu przy poprawkach.
- **Rozdzielenie odpowiedzialności modułów:** wyraźna granica między logiką domenową, warstwą integracji (PayU, Apaczka, SMTP) i kontrolerami API ułatwia utrzymanie i debugowanie produkcyjnego sklepu.
- **Świadome zarządzanie konfiguracją:** praca ze środowiskiem sandbox oraz konteneryzacją utrwaliła znaczenie oddzielenia sekretów i konfiguracji środowiskowej od repozytorium kodu.