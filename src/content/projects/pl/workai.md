---
title: "Workai - chatbot AI dla Microsoft Teams"
translationKey: "workai"
locale: "pl"
routeSlug: "workai"
order: 2
featured: true
summary: "Stażowy projekt chatbota AI dla Microsoft Teams wspierającego rejestrację i zarządzanie czasem pracy pracowników, z uwierzytelnianiem przez Microsoft Entra ID (Azure AD)."
role: "Stażysta - AI / .NET Developer (samodzielna realizacja pod opieką mentora)"
period: "08.2025 – 09.2025"
status: "Staż ukończony"
statusKind: "completed"
stack:
  - "C#"
  - ".NET"
  - "Microsoft Teams"
  - "Microsoft Bot Framework"
  - "Usługi AI"
  - "Microsoft Entra ID (Azure AD)"
diagram: "workai"
diagramCaption: "Użytkownik w Microsoft Teams komunikuje się z aplikacją bota (Microsoft Bot Framework), połączoną z Microsoft Entra ID (Azure AD), usługami AI i logiką rejestracji czasu pracy."
liveUrl: null
githubUrl: null # TODO: wklej realny link do publicznego repozytorium Case Study (jeśli ma być podlinkowane)
codeVisibility: "private-internship"
seoDescription: "Case study stażu w Workai (Białystok) - chatbot AI dla Microsoft Teams do rejestracji czasu pracy zbudowany w Microsoft Bot Framework z uwierzytelnianiem Microsoft Entra ID."
---

## Cel i kontekst projektu

Podczas stacjonarnego stażu w **Workai** w Białymstoku (08.2025 – 09.2025) moim zadaniem było **samodzielne zaprojektowanie i wytworzenie - pod opieką mentora - chatbota AI dla Microsoft Teams**. Aplikacja miała usprawniać codzienne rejestrowanie i zarządzanie czasem pracy pracowników bezpośrednio z poziomu narzędzia, którego zespół używa na co dzień.

## Architektura i zakres prac

Projekt łączył warstwę konwersacyjną w ekosystemie Microsoft 365 z mechanizmami tożsamości i usługami AI:

- **Microsoft Bot Framework (C# / .NET):** obsługa wiadomości użytkowników oraz prowadzenie przepływu konwersacji wewnątrz **Microsoft Teams**,
- **Microsoft Entra ID (Azure AD):** konfiguracja uwierzytelniania i zarządzania tożsamością użytkowników, aby akcje rejestracji czasu pracy były powiązane z właściwym kontem firmowym,
- **integracja z usługami AI:** wykorzystanie komponentów AI do wspierania interpretacji poleceń pracowników i obsługi scenariuszy związanych z zarządzaniem czasem pracy.

## Kluczowe wyzwania techniczne

### Praca w ekosystemie tożsamości firmowej (Entra ID)

Zbudowanie narzędzia działającego w Microsoft Teams wymaga poprawnego połączenia sesji użytkownika z **Microsoft Entra ID (Azure AD)**. Najważniejszym elementem była spójna weryfikacja tożsamości przed wykonaniem operacji związanych z rejestracją czasu pracy oraz bezpieczne zarządzanie uprawnieniami dostępu do usług w środowisku chmurowym.

### Prowadzenie przepływu rozmowy i integracja usług AI

Interfejs czatu różni się od klasycznych formularzy webowych - wiadomości użytkowników nie zawsze są sztywno ustrukturyzowane. Wymagało to zaprojektowania przewidywalnego przepływu konwersacji w **Microsoft Bot Framework**, który łączy obsługę odpowiedzi użytkownika z wynikami zwracanymi przez usługi AI i kieruje je do logiki rejestracji czasu.

### Samodzielność projektowa pod opieką mentora

Staż dał mi okazję przejść przez pełny cykl pracy nad wewnętrznym narzędziem firmowym: od zrozumienia problemu i zaplanowania architektury, przez implementację integracji w .NET i chmurze Azure, po konsultacje techniczne z mentorem.

## Wnioski

- **Tożsamość od pierwszego dnia:** w integracjach dla Microsoft 365 wczesne zaplanowanie uwierzytelniania przez Microsoft Entra ID upraszcza całą dalszą architekturę bota.
- **Przewidywalność ponad złożoność:** przy łączeniu bota konwersacyjnego z usługami AI kluczowe jest jasne określenie przypadków, w których logika biznesowa waliduje i potwierdza akcję użytkownika.
- **Praca w realiach firmowych:** projekt utrwalił swobodę poruszania się w ekosystemie Microsoft (.NET, Teams, Entra ID, Azure) i czytania dokumentacji integracyjnej po angielsku.