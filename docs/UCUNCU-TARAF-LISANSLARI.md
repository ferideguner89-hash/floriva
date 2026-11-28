# Üçüncü taraf kaynakları ve lisanslar

## Tarihsel kaynak ve güncel arayüz

Floriva, Ankit Kumar’ın Gardenium projesinden başladı. İlk kaynak ağaçlarından biri `769f6ab` olarak kaydedildi. Gardenium ve Bedimcode’un Responsive Plants Website çalışması geliştirme geçmişi için anılmaya devam eder.

Ana stil dosyası, gezinme, alt bilgi, ana sayfa tanıtımı, sipariş adımları, özellik kartları, katalog kartları ve yönetim panelleri güncel ağaçta Floriva için bağımsız olarak yazıldı. Kaynakla yapılan karşılaştırmada satır dizileri eşleşen başlangıç ve performans ölçüm kodu Create React App altyapısından geliyor. Create React App MIT lisanslıdır. Gardenium ve Bedimcode için yeniden dağıtım izni doğrulanmadı. Eski commit’lerdeki kaynaklar ve görseller kendi izin durumlarına tabidir. [Gardenium](https://github.com/ankitsimari/Gardenium) · [Bedimcode](https://github.com/bedimcode/responsive-plants-website) · [Create React App lisansı](https://github.com/react/create-react-app/blob/v5.0.1/LICENSE)

Yeni arayüzde açık lisanslı hazır arayüz bileşenleri olarak Bootstrap 5.3.2 ızgarası, form kontrolleri, tablolar ve yardımcı sınıflar ile Material UI Drawer ve Button kullanılır. Floriva’nın sayfa tasarımları projeye özgüdür. Bileşen tabanlı yaklaşımın dersin hazır şablon şartı için kabulü öğretim elemanının değerlendirmesine bağlıdır. [Bootstrap lisansı](https://getbootstrap.com/docs/5.3/about/license/) · [Material UI lisansı](https://github.com/mui/material-ui/blob/v5.14.16/LICENSE)

## CSS, simgeler ve hizmetler

| Kaynak | Lisans ve kullanım |
| --- | --- |
| Bootstrap 5.3.2 | MIT. Sürümü ve SRI değeri sabitlenmiş CSS kullanılır. [Lisans](https://raw.githubusercontent.com/twbs/bootstrap/v5.3.2/LICENSE) |
| Remix Icon 2.5.0 | Apache-2.0. CDN üzerinden yüklenen simge yazı tipi. [Bu sürümün lisansı](https://cdn.jsdelivr.net/npm/remixicon@2.5.0/License) |
| React Icons 4.11.0 | Paket kodu MIT. Uygulamada kullanılan simge kümelerinin ayrı koşulları aşağıdadır. [Sürüm kaynakları](https://github.com/react-icons/react-icons/tree/v4.11.0) |
| Bootstrap Icons 1.10.3 | MIT. [Lisans](https://github.com/twbs/icons/blob/main/LICENSE) |
| Ant Design Icons 4.2.1 | MIT. [Lisans](https://github.com/ant-design/ant-design-icons/blob/master/LICENSE) |
| Tabler Icons 2.7.0 | MIT. [Lisans](https://github.com/tabler/tabler-icons/blob/v2.7.0/LICENSE) |
| Phosphor Icons 2.0.2 | MIT. [Lisans](https://github.com/phosphor-icons/core/blob/main/LICENSE) |
| Material Design Icons | Apache-2.0. [Sabit kaynak sürümünün lisansı](https://github.com/google/material-design-icons/blob/511eea577b/LICENSE) |
| Font Awesome Free 5.15.4 | Kullanılan SVG simgeleri CC BY 4.0. Font Awesome / Fonticons, Inc. kaynaklıdır. Geometri değiştirilmeden React Icons bileşenleri olarak kullanılır. [Lisans](https://github.com/FortAwesome/Font-Awesome/blob/5.15.4/LICENSE.txt) |

Gövde metni yerel sistem yazı tiplerini kullanır. Başlıklarda Poppins SemiBold ve Bold yerel olarak sunulur. Yazı tipi SIL Open Font License 1.1 kapsamındadır. [Poppins lisansı](../public/poppins-OFL.txt) Google Maps iletişim sayfasına harici hizmet olarak gömülür. README rozetleri Shields.io üzerinden gösterilir. Bunlar kaynak ağacına kopyalanmış program kodu değildir.

## npm paketleri

Doğrudan bağımlılıklar ve üretim derlemesindeki kaynak haritalarında görülen paketler aşağıdadır. Sürüm, lisans bildirimi ve metinleri kurulu paketlerden kontrol edildi. Derleme ve test araçlarının geçişli bağımlılıkları için sürüm kaydı `package-lock.json` dosyasındadır. [Üçüncü taraf lisans metinleri](../public/third-party-notices.txt) üretim çıktısına da kopyalanır.

| Paket | Sürüm | Lisans | Kullanım | Kaynak |
| --- | --- | --- | --- | --- |
| `@babel/runtime` | 7.23.2 | MIT | Üretim paketi | [Proje](https://github.com/babel/babel) |
| `@emotion/cache` | 11.11.0 | MIT | Üretim paketi | [Proje](https://github.com/emotion-js/emotion/tree/main/packages/cache) |
| `@emotion/hash` | 0.9.1 | MIT | Üretim paketi | [Proje](https://github.com/emotion-js/emotion/tree/main/packages/hash) |
| `@emotion/is-prop-valid` | 1.2.1 | MIT | Üretim paketi | [Proje](https://github.com/emotion-js/emotion/tree/main/packages/is-prop-valid) |
| `@emotion/memoize` | 0.8.1 | MIT | Üretim paketi | [Proje](https://github.com/emotion-js/emotion/tree/main/packages/memoize) |
| `@emotion/react` | 11.11.1 | MIT | Üretim paketi | [Proje](https://github.com/emotion-js/emotion/tree/main/packages/react) |
| `@emotion/serialize` | 1.1.2 | MIT | Üretim paketi | [Proje](https://github.com/emotion-js/emotion/tree/main/packages/serialize) |
| `@emotion/sheet` | 1.2.2 | MIT | Üretim paketi | [Proje](https://github.com/emotion-js/emotion/tree/main/packages/sheet) |
| `@emotion/styled` | 11.11.0 | MIT | Üretim paketi | [Proje](https://github.com/emotion-js/emotion/tree/main/packages/styled) |
| `@emotion/unitless` | 0.8.1 | MIT | Üretim paketi | [Proje](https://github.com/emotion-js/emotion/tree/main/packages/unitless) |
| `@emotion/use-insertion-effect-with-fallbacks` | 1.0.1 | MIT | Üretim paketi | [Proje](https://github.com/emotion-js/emotion/tree/main/packages/use-insertion-effect-with-fallbacks) |
| `@emotion/utils` | 1.2.1 | MIT | Üretim paketi | [Proje](https://github.com/emotion-js/emotion/tree/main/packages/utils) |
| `@kurkle/color` | 0.3.2 | MIT | Üretim paketi | [Proje](https://github.com/kurkle/color) |
| `@mui/base` | 5.0.0-beta.22 | MIT | Üretim paketi | [Proje](https://github.com/mui/material-ui) |
| `@mui/icons-material` | 5.14.16 | MIT | Doğrudan bağımlılık | [Proje](https://github.com/mui/material-ui) |
| `@mui/joy` | 5.0.0-beta.13 | MIT | Doğrudan bağımlılık | [Proje](https://github.com/mui/material-ui) |
| `@mui/material` | 5.14.16 | MIT | Üretim paketi | [Proje](https://github.com/mui/material-ui) |
| `@mui/styled-engine` | 5.14.16 | MIT | Üretim paketi | [Proje](https://github.com/mui/material-ui) |
| `@mui/system` | 5.14.16 | MIT | Üretim paketi | [Proje](https://github.com/mui/material-ui) |
| `@mui/utils` | 5.14.16 | MIT | Üretim paketi | [Proje](https://github.com/mui/material-ui) |
| `@remix-run/router` | 1.11.0 | MIT | Üretim paketi | [Proje](https://github.com/remix-run/react-router) |
| `@testing-library/jest-dom` | 5.17.0 | MIT | Doğrudan bağımlılık | [Proje](https://github.com/testing-library/jest-dom) |
| `@testing-library/react` | 13.4.0 | MIT | Doğrudan bağımlılık | [Proje](https://github.com/testing-library/react-testing-library) |
| `@testing-library/user-event` | 13.5.0 | MIT | Doğrudan bağımlılık | [Proje](https://github.com/testing-library/user-event) |
| `chart.js` | 4.4.0 | MIT | Üretim paketi | [Proje](https://github.com/chartjs/Chart.js) |
| `clsx` | 2.0.0 | MIT | Üretim paketi | npm paketi |
| `hoist-non-react-statics` | 3.3.2 | BSD-3-Clause | Üretim paketi | [Proje](https://github.com/mridgway/hoist-non-react-statics) |
| `react` | 18.2.0 | MIT | Üretim paketi | [Proje](https://github.com/facebook/react) |
| `react-chartjs-2` | 5.2.0 | MIT | Üretim paketi | [Proje](https://github.com/reactchartjs/react-chartjs-2) |
| `react-dom` | 18.2.0 | MIT | Üretim paketi | [Proje](https://github.com/facebook/react) |
| `react-icons` | 4.11.0 | MIT | Üretim paketi | npm paketi |
| `react-is` | 16.13.1 | MIT | Üretim paketi | [Proje](https://github.com/facebook/react) |
| `react-is` | 18.2.0 | MIT | Üretim paketi | [Proje](https://github.com/facebook/react) |
| `react-redux` | 8.1.3 | MIT | Üretim paketi | npm paketi |
| `react-router` | 6.18.0 | MIT | Üretim paketi | [Proje](https://github.com/remix-run/react-router) |
| `react-router-dom` | 6.18.0 | MIT | Üretim paketi | [Proje](https://github.com/remix-run/react-router) |
| `react-scripts` | 5.0.1 | MIT | Doğrudan bağımlılık | [Proje](https://github.com/facebook/create-react-app) |
| `react-transition-group` | 4.4.5 | BSD-3-Clause | Üretim paketi | [Proje](https://github.com/reactjs/react-transition-group) |
| `redux` | 4.2.1 | MIT | Üretim paketi | npm paketi |
| `redux-thunk` | 2.4.2 | MIT | Üretim paketi | npm paketi |
| `scheduler` | 0.23.0 | MIT | Üretim paketi | [Proje](https://github.com/facebook/react) |
| `shallowequal` | 1.1.0 | MIT | Üretim paketi | npm paketi |
| `styled-components` | 6.1.0 | MIT | Üretim paketi | [Proje](https://github.com/styled-components/styled-components) |
| `stylis` | 4.2.0 | MIT | Üretim paketi | [Proje](https://github.com/thysultan/stylis.js) |
| `stylis` | 4.3.0 | MIT | Üretim paketi | [Proje](https://github.com/thysultan/stylis.js) |
| `sweetalert2` | 11.9.0 | MIT | Üretim paketi | npm paketi |
| `tslib` | 2.6.2 | 0BSD | Üretim paketi | [Proje](https://github.com/Microsoft/tslib) |
| `use-sync-external-store` | 1.2.0 | MIT | Üretim paketi | [Proje](https://github.com/facebook/react) |
| `web-vitals` | 2.1.4 | Apache-2.0 | Üretim paketi | [Proje](https://github.com/GoogleChrome/web-vitals) |
