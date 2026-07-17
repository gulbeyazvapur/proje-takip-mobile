# Frontend MVP Kararları

- Stil altyapısı: Tipli React Native `StyleSheet` + merkezi tema tokenları.
- Dil: MVP boyunca yalnız Türkçe.
- Proje panosu: Sekmeli kolon görünümü; sürükle-bırak MVP dışında.
- Çevrimdışı destek: TanStack Query cache ile sınırlı; kuyruklu mutation yok.
- Kayıt: Self-register yok; kullanıcılar admin tarafından oluşturulur/davet edilir.
- Lider görünürlüğü: Yalnız üyesi olduğu projeler ve bu projelerin üyeleri.
- Admin: Tüm yönetim ekranlarını görür; kesin kaynak yetkisi backend tarafından belirlenir.
- API tipleri: `openapi/openapi.json` üzerinden `npm run api:generate` ile üretilir.
- Backend hazır değilken demo: `EXPO_PUBLIC_USE_MOCK_API=true` ile yerel mock katmanı kullanılır.
- Push: Expo Push Service; fiziksel cihaz ve EAS project ID üretim öncesi zorunludur.
