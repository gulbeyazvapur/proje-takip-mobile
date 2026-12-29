# Mobile Project and Task Tracker

A React Native and Expo app written in TypeScript for teams to assign tasks, track progress, and review work. Employees can check their assignments, update checklists, and leave comments. Team leads and administrators have role-specific views for managing projects and users.

## Try the demo

From the repository root, run:

```sh
npm install
cp .env.example .env
npm run start
```

Set `EXPO_PUBLIC_USE_MOCK_API=true` in `.env` before starting Expo to explore the app without a backend. The Turkish guide below lists the demo accounts and explains how to connect to a real API.

## Proje Takip Mobil İstemci

React Native + Expo + TypeScript ile geliştirilmiş proje/görev takip uygulamasıdır. İş paketleri FP-00–FP-21 sırasına göre uygulanmıştır.

## Özellikler

- Admin, Lider ve Çalışan rolleri
- Güvenli token saklama (`expo-secure-store`)
- Expo Router korumalı ve rol farkındalıklı rotalar
- TanStack Query cache, mutation ve optimistic rollback
- Bende bugün, görev detayı, checklist, yorum, görev oluşturma
- Proje panosu ve inceleme kuyruğu
- Bildirim akışı, tercih ekranı ve push/deep link altyapısı
- Admin kullanıcı/proje yönetimi
- Mock API ile backend olmadan demo

## Kurulum

```bash
npm install
cp .env.example .env
npm run start
```

Windows + Android emulator için gerçek backend adresi çoğunlukla:

```env
EXPO_PUBLIC_API_URL=http://10.0.2.2:5000/api
EXPO_PUBLIC_USE_MOCK_API=false
```

Fiziksel telefonda bilgisayarın yerel ağ IP adresini kullanın.

## Demo hesapları

Parola bütün hesaplarda `123456`:

- `admin@demo.com`
- `lider@demo.com`
- `calisan@demo.com`

## Kalite komutları

```bash
npm run lint
npm run type-check
npm test
npm run api:generate
```

## EAS Build

```bash
npx eas-cli login
npx eas-cli build:configure
npx eas-cli build --profile preview --platform android
npx eas-cli build --profile preview --platform ios
```

Push bildirimleri için `EXPO_PUBLIC_EAS_PROJECT_ID` ve platform kimlik bilgileri gerekir.

## Backend entegrasyonu

Backend Swagger/OpenAPI çıktısını `openapi/openapi.json` dosyasına koyun ve:

```bash
npm run api:generate
```

Ardından `src/features/*/api.ts` dosyalarındaki endpoint sözleşmelerini üretilen tiplerle eşleştirin.

## Bilinen sınırlar

- Sürükle-bırak, gelişmiş offline mutation kuyruğu, çoklu dil ve SignalR MVP dışıdır.
- Push bildirimi yalnız fiziksel cihaz ve doğru EAS yapılandırmasıyla doğrulanabilir.
- Mock modunda tokenlar demo amaçlı imzasız JWT biçimindedir; gerçek güvenlik backend’dedir.
