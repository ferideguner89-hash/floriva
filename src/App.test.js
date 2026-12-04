import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import App from "./App";
import { createFlorivaStore } from "./Redux/Store";
import { demoAccounts, demoSessionKey } from "./Redux/AuthRouter/demoSession";
import { katalogStorageKey, kataloguGuncelle } from "./Redux/katalog";
import { sepetStorageKey, sepetiDegistir, sepetKayitlari, sepetOzeti } from "./Redux/sepet";
import { demoSiparisOlustur, demoSiparisDurumuDegistir, sepetImzasi } from "./Redux/siparis";
import { ticaretStorageKey } from "./Redux/ticaretKaydi";
import { siparisIstatistikleri } from "./Redux/siparisIstatistikleri";
import { duyuruDeposu, icerikDeposu } from "./Redux/duyuruDeposu";
import { florivaIletisim } from "./components/Floriva/florivaIletisim";
import FlorivaGrafigi from "./components/Floriva/AdminPage/Chart/FlorivaGrafigi";

jest.mock("sweetalert2", () => ({ fire: jest.fn() }));
// jsdom cannot draw the admin Chart.js canvases. Test their data separately.
jest.mock("react-chartjs-2", () => {
  const grafik = (tur) => ({ data, ...props }) => (
    <div {...props} data-tur={tur} data-seri={JSON.stringify(data)} />
  );
  return { Bar: grafik("bar"), Line: grafik("line"), Pie: grafik("pie"), PolarArea: grafik("polar"), Radar: grafik("radar") };
});
jest.mock("./Redux/duyuruDeposu", () => ({ duyuruDeposu: jest.fn(), icerikDeposu: jest.fn() }));

beforeEach(() => {
  let duyuruKayitlari;
  duyuruDeposu.mockImplementation(async (degistir) => {
    if (degistir) duyuruKayitlari = degistir(duyuruKayitlari);
    return duyuruKayitlari;
  });
  const icerikKayitlari = new Map();
  icerikDeposu.mockImplementation(async (anahtar, degistir) => {
    if (degistir) icerikKayitlari.set(anahtar, degistir(icerikKayitlari.get(anahtar)));
    return icerikKayitlari.get(anahtar);
  });
  for (const key of [demoSessionKey, "token", "selected-theme", katalogStorageKey, sepetStorageKey, ticaretStorageKey, "floriva.duyurular.v1"]) {
    window.localStorage.removeItem(key);
  }
  window.sessionStorage.removeItem(demoSessionKey);
  jest.spyOn(window, "scrollTo").mockImplementation(() => {});
});

afterEach(() => jest.restoreAllMocks());

function florivaAc(adres, ekIcerik) {
  return render(
    <Provider store={createFlorivaStore()}>
      <MemoryRouter initialEntries={[adres]}>
        <App />
        {ekIcerik}
      </MemoryRouter>
    </Provider>
  );
}

test("önceki tema tercihi yüklenir ve yeni tercih sayfa yeniden açıldığında korunur", () => {
  window.localStorage.setItem("selected-theme", "dark");
  const katalog = florivaAc("/products");
  expect(document.body).toHaveClass("dark-theme");
  fireEvent.click(screen.getByRole("button", { name: "Açık temaya geç" }));
  expect(window.localStorage.getItem("selected-theme")).toBe("light");
  katalog.unmount();

  florivaAc("/products");
  expect(document.body).not.toHaveClass("dark-theme");
  expect(screen.getByRole("button", { name: "Koyu temaya geç" })).toBeInTheDocument();
});

function TestGezinmesi() {
  const navigate = useNavigate();
  return <button onClick={() => navigate(-1)}>Önceki adres</button>;
}

test("ana yönetim menüsünde beş bölüm vardır ve geri gezinme ürün işlemini korur", () => {
  adminOturumu();
  florivaAc("/admin?bolum=urunler&islem=stok", <TestGezinmesi />);
  const menu = within(screen.getByRole("navigation", { name: "Yönetim bölümleri" }));
  const bolumler = ["Genel Bakış", "Ürün Yönetimi", "Duyuru Yönetimi", "İçerik Yönetimi", "Sipariş Yönetimi"];
  expect(menu.getAllByRole("button")).toHaveLength(bolumler.length);
  bolumler.forEach((name) => expect(menu.getByRole("button", { name })).toBeInTheDocument());
  expect(screen.getByRole("img", { name: "Stok adedi" })).toHaveAttribute("data-tur", "bar");
  expect(menu.getByRole("button", { name: "Ürün Yönetimi" })).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(menu.getByRole("button", { name: "Genel Bakış" }));
  expect(screen.getAllByRole("img")).toHaveLength(2);
  fireEvent.click(screen.getByRole("button", { name: "Önceki adres" }));
  expect(screen.getByRole("link", { name: "Stok Yönetimi" })).toHaveAttribute("aria-current", "page");
});

test("ürün listesinde stok düzenlenir ve ürün yönetiminde güncel değer görünür", () => {
  adminOturumu();
  florivaAc("/admin?bolum=urunler");
  fireEvent.click(screen.getByRole("link", { name: "Monstera ürününü düzenle" }));
  expect(screen.getByRole("heading", { name: "Ürün Yönetimi" })).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Stok Adedi"), { target: { value: "41" } });
  fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));
  expect(screen.getByRole("status")).toHaveTextContent("Ürün güncellendi.");
  fireEvent.click(screen.getByRole("link", { name: "Ürün Listesine Dön" }));
  const satir = screen.getByRole("row", { name: /Monstera/ });
  expect(within(satir).getByRole("cell", { name: "41" })).toBeInTheDocument();
});

test("geçersiz yönetim bölümü genel bakışı açar", () => {
  adminOturumu();
  florivaAc("/admin?bolum=bilinmeyen");
  expect(screen.getByRole("heading", { name: "Genel Bakış" })).toBeInTheDocument();
});

test("grafikler Floriva satırlarından doğru ölçümü ve grafik türünü kullanır", () => {
  const satirlar = [{ ad: "Kasım", adet: 2, tutar: 520 }, { ad: "Aralık", adet: 0, tutar: 0 }];
  const turler = { cubuk: "bar", cizgi: "line", pasta: "pie", kutupsal: "polar", radar: "radar" };
  render(Object.keys(turler).map((tur) => (
    <FlorivaGrafigi key={tur} tur={tur} satirlar={satirlar} olcum="tutar" baslik={tur} renkler={["green"]} />
  )));

  for (const [tur, beklenen] of Object.entries(turler)) {
    const grafik = screen.getByRole("img", { name: tur });
    expect(grafik).toHaveAttribute("data-tur", beklenen);
    expect(JSON.parse(grafik.getAttribute("data-seri"))).toMatchObject({
      labels: ["Kasım", "Aralık"], datasets: [{ data: [520, 0], backgroundColor: ["green"] }],
    });
  }
});

test("Sayılarla Floriva grafikleri Redux kataloğundaki ürün ve rehber kayıtlarını kullanır", () => {
  florivaAc("/sayilarla-floriva");
  const grafikler = [...document.querySelectorAll('[role="img"][aria-label]')];
  expect(grafikler).toHaveLength(2);
  const kategori = grafikler.find((grafik) => grafik.getAttribute("aria-label") === "Kategorilere göre ürün sayısı");
  const rehber = grafikler.find((grafik) => grafik.getAttribute("aria-label") === "Bakım rehberlerinin konu dağılımı");
  expect(JSON.parse(kategori.getAttribute("data-seri")).labels).toEqual(["Çiçek Buketleri", "Saksı Bitkileri", "Sukulent ve Kaktüsler"]);
  expect(JSON.parse(kategori.getAttribute("data-seri")).datasets[0].data.every((adet) => adet > 0)).toBe(true);
  expect(JSON.parse(rehber.getAttribute("data-seri")).datasets[0].data).toEqual([1, 1, 1]);
});

test("demo oturumundaki hesap ve rol eşleşmezse yönetim ekranı açılmaz", () => {
  window.sessionStorage.setItem(demoSessionKey, JSON.stringify({ id: "demo-user", role: "admin" }));
  florivaAc("/admin?bolum=urunler&islem=stok");
  expect(screen.getByRole("heading", { name: "Giriş Yap" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Stok Yönetimi" })).not.toBeInTheDocument();
});

test("hesap menüsü sipariş sayfasında Escape ile kapanır ve odağı açan düğmeye döndürür", async () => {
  window.sessionStorage.setItem(demoSessionKey, JSON.stringify({ id: "demo-user", role: "user" }));
  florivaAc("/user#siparislerim");
  const dugme = screen.getByRole("button", { name: "Hesap menüsü" });
  act(() => dugme.focus());
  fireEvent.click(dugme);
  const panel = screen.getByRole("dialog", { name: "Hesap menüsü" });
  expect(dugme).toHaveAttribute("aria-expanded", "true");
  fireEvent.keyDown(panel, { key: "Escape" });
  await waitFor(() => expect(panel).not.toBeInTheDocument());
  expect(dugme).toHaveFocus();
});

test("mobil menü Escape ve rota değişiminde kapanır", () => {
  florivaAc("/");
  const nav = within(screen.getByRole("navigation", { name: "Ana gezinme" }));
  const menu = nav.getByRole("button", { name: "Ana menü" });
  fireEvent.click(menu);
  expect(menu).toHaveAttribute("aria-expanded", "true");
  const urunler = nav.getByRole("button", { name: "Ürünlerimiz" });
  fireEvent.click(urunler);
  const buketler = nav.getByRole("link", { name: "Çiçek Buketleri" });
  fireEvent.keyDown(buketler, { key: "Escape" });
  expect(urunler).toHaveFocus();
  expect(urunler).toHaveAttribute("aria-expanded", "false");
  fireEvent.keyDown(urunler, { key: "Escape" });
  expect(menu).toHaveFocus();
  fireEvent.click(menu);
  fireEvent.click(nav.getByRole("link", { name: "İletişim" }));
  expect(screen.getByRole("heading", { level: 1, name: "İletişim" })).toBeInTheDocument();
  expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("ana menü katalog, duyurular ve istatistik sayfalarına erişim verir", () => {
  florivaAc("/");
  const nav = within(screen.getByRole("navigation", { name: "Ana gezinme" }));
  fireEvent.click(nav.getByRole("button", { name: "Ürünlerimiz" }));
  expect(nav.getByRole("link", { name: "Tüm Ürünler" })).toHaveAttribute("href", "/products");
  fireEvent.click(nav.getByRole("button", { name: "Floriva" }));
  expect(nav.getByRole("link", { name: "Duyurular ve Kampanyalar" })).toHaveAttribute("href", "/duyurular");
  expect(nav.getByRole("link", { name: "Sayılarla Floriva" })).toHaveAttribute("href", "/sayilarla-floriva");
});

test("slider başlangıçta en az üç ürün sunar, otomatik ilerler ve görünen ürünü açar", () => {
  jest.useFakeTimers();
  try {
    florivaAc("/");
    const slider = within(screen.getByRole("region", { name: "Öne Çıkan Buketler" }));
    expect(slider.getByText(/^1 \/ [3-9]/)).toBeInTheDocument();
    act(() => jest.advanceTimersByTime(5000));
    expect(slider.getByText(/^2 \/ [3-9]/)).toBeInTheDocument();
    const urun = slider.getByRole("heading", { level: 3 }).textContent;
    expect(slider.getByRole("link", { name: `${urun} ürün detayını aç` })).toHaveAttribute("href", expect.stringMatching(/^\/urun\//));
    expect(within(slider.getByRole("heading", { level: 3 })).getByRole("link", { name: urun })).toHaveAttribute("href", expect.stringMatching(/^\/urun\//));
    fireEvent.click(slider.getByRole("link", { name: "Ürünü İncele" }));
    expect(screen.getByRole("heading", { level: 1, name: urun })).toBeInTheDocument();
  } finally {
    jest.useRealTimers();
  }
});

test("bilinmeyen sayfa ortak header ve footer ile 404 ekranını açar", () => {
  florivaAc("/adminEditProduct/bilinmeyen/ek");
  expect(screen.getByRole("heading", { level: 1, name: "404 · Sayfa bulunamadı" })).toBeInTheDocument();
  expect(screen.getByRole("navigation", { name: "Ana gezinme" }).closest("header")).toBeInTheDocument();
  expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: "Ana Sayfaya Dön" }));
  expect(screen.getByRole("heading", { level: 1, name: /Güzel Bitkiler/ })).toBeInTheDocument();
});

test("kurumsal editör sayfaların varsayılan içeriklerini gösterir ve taslağı geri alır", async () => {
  adminOturumu();
  florivaAc("/admin");
  fireEvent.click(screen.getByRole("button", { name: "İçerik Yönetimi" }));
  const secim = screen.getByLabelText("Düzenlenecek sayfa");
  expect(within(secim).getAllByRole("option")).toHaveLength(8);
  expect(await screen.findByLabelText("Başlık")).toHaveValue("Biz kimiz,\nneden Floriva?");
  fireEvent.change(screen.getByLabelText("Başlık"), { target: { value: "Taslak başlık" } });
  fireEvent.click(screen.getByRole("button", { name: "Vazgeç" }));
  expect(screen.getByLabelText("Başlık")).toHaveValue("Biz kimiz,\nneden Floriva?");
  for (const [id, baslik] of [["hakkimizda", "Hakkımızda"], ["misyon", "Misyon & Vizyon"], ["birimler", "Birimlerimiz"], ["iletisim", "İletişim"]]) {
    fireEvent.change(secim, { target: { value: id } });
    expect(screen.getByLabelText("Başlık")).toHaveValue(baslik);
  }
  expect(screen.getByLabelText("Firma adresi")).toHaveValue(florivaIletisim.adres);
  for (const [id, baslik] of [["bakimSulama", "Sulama Rehberi"], ["bakimIsik", "Işık İhtiyacı"], ["bakimMevsim", "Mevsimsel Bakım"]]) {
    fireEvent.change(secim, { target: { value: id } });
    expect(screen.getByLabelText("Başlık")).toHaveValue(baslik);
    expect(screen.getByLabelText("Metin")).toBeInTheDocument();
  }
});

test("bakım rehberi düzenlemeleri ziyaretçi sayfasına ve sosyal URL'ler güvenli şekilde footer'a yansır", async () => {
  adminOturumu();
  const admin = florivaAc("/admin");
  fireEvent.click(screen.getByRole("button", { name: "İçerik Yönetimi" }));
  const secim = screen.getByLabelText("Düzenlenecek sayfa");
  fireEvent.change(secim, { target: { value: "bakimSulama" } });
  fireEvent.change(await screen.findByLabelText("Başlık"), { target: { value: "Yeni Sulama Başlığı" } });
  fireEvent.change(screen.getByLabelText("Metin"), { target: { value: "Düzenlenmiş sulama metni." } });
  fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));
  await screen.findByText("Sayfa içeriği kaydedildi.");
  fireEvent.change(secim, { target: { value: "iletisim" } });
  fireEvent.change(await screen.findByLabelText("Instagram URL"), { target: { value: "http://example.com" } });
  fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("https://");
  fireEvent.change(screen.getByLabelText("Instagram URL"), { target: { value: "https://www.instagram.com/" } });
  fireEvent.change(screen.getByLabelText("Facebook URL"), { target: { value: "" } });
  fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));
  await screen.findByText("Sayfa içeriği kaydedildi.");
  admin.unmount();

  florivaAc("/sulama-rehberi");
  expect(await screen.findByRole("heading", { name: "Yeni Sulama Başlığı" })).toBeInTheDocument();
  expect(screen.getByText("Düzenlenmiş sulama metni.")).toBeInTheDocument();
  const footer = within(screen.getByRole("contentinfo"));
  const instagram = footer.getByRole("link", { name: "Instagram" });
  expect(instagram).toHaveAttribute("href", "https://www.instagram.com/");
  expect(instagram).toHaveAttribute("target", "_blank");
  expect(instagram).toHaveAttribute("rel", "noopener noreferrer");
  expect(footer.queryByText("Facebook")).not.toBeInTheDocument();
});

test("birim ve iletişim değişiklikleri yenilemede korunur ve yalnızca onaylanan sayfa sıfırlanır", async () => {
  adminOturumu();
  const admin = florivaAc("/admin");
  fireEvent.click(screen.getByRole("button", { name: "İçerik Yönetimi" }));
  const secim = screen.getByLabelText("Düzenlenecek sayfa");
  fireEvent.change(secim, { target: { value: "birimler" } });
  fireEvent.change(await screen.findByLabelText("Başlık"), { target: { value: "Floriva ekipleri" } });
  fireEvent.change(screen.getByLabelText("Kart 1 metni"), { target: { value: "Yeni aranjman açıklaması." } });
  fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));
  await screen.findByText("Sayfa içeriği kaydedildi.");
  fireEvent.change(secim, { target: { value: "iletisim" } });
  fireEvent.change(screen.getByLabelText("Firma adresi"), { target: { value: "Yeni demo adresi" } });
  fireEvent.change(screen.getByLabelText("Demo harita konumu"), { target: { value: "İzmit, Kocaeli" } });
  fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));
  await screen.findByText("Sayfa içeriği kaydedildi.");
  admin.unmount();

  const birimler = florivaAc("/birimler");
  expect(await screen.findByRole("heading", { name: "Floriva ekipleri" })).toBeInTheDocument();
  expect(document.getElementById("cicek-tasarim")).toHaveTextContent("Yeni aranjman açıklaması.");
  birimler.unmount();
  const iletisim = florivaAc("/contact");
  await screen.findByTitle("Örnek konum · İzmit, Kocaeli");
  expect(within(screen.getByRole("contentinfo")).getByText(/Yeni demo adresi/)).toBeInTheDocument();
  iletisim.unmount();

  const geriDonus = florivaAc("/admin");
  fireEvent.click(screen.getByRole("button", { name: "İçerik Yönetimi" }));
  fireEvent.change(screen.getByLabelText("Düzenlenecek sayfa"), { target: { value: "iletisim" } });
  expect(await screen.findByLabelText("Firma adresi")).toHaveValue("Yeni demo adresi");
  jest.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
  const sifirla = screen.getByRole("button", { name: "Varsayılan içeriğe dön" });
  fireEvent.click(sifirla);
  expect(screen.getByLabelText("Firma adresi")).toHaveValue("Yeni demo adresi");
  fireEvent.click(sifirla);
  await screen.findByText("Varsayılan içerik geri yüklendi.");
  expect(screen.getByLabelText("Firma adresi")).toHaveValue(florivaIletisim.adres);
  geriDonus.unmount();
  florivaAc("/birimler");
  expect(await screen.findByRole("heading", { name: "Floriva ekipleri" })).toBeInTheDocument();
});

test.each([
  ["tanitim", "/", "Başlık", "Floriva tanıtım başlığı"],
  ["misyon", "/mission-vision", "Değerler bölümü başlığı", "Floriva ilkeleri"],
])("%s başlığı ziyaretçiye güncel içerikle gösterilir", async (id, yol, alan, yeni) => {
  adminOturumu();
  const admin = florivaAc("/admin");
  fireEvent.click(screen.getByRole("button", { name: "İçerik Yönetimi" }));
  fireEvent.change(screen.getByLabelText("Düzenlenecek sayfa"), { target: { value: id } });
  fireEvent.change(await screen.findByLabelText(alan), { target: { value: yeni } });
  fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));
  await screen.findByText("Sayfa içeriği kaydedildi.");
  admin.unmount();
  florivaAc(yol);
  expect(await screen.findByRole("heading", { name: yeni })).toBeInTheDocument();
});

test("Hakkımızda görsel yüklemesi doğrulanır ve yenilenen mağazada gösterilir", async () => {
  const oncekiOlustur = URL.createObjectURL;
  const oncekiKaldir = URL.revokeObjectURL;
  URL.createObjectURL = jest.fn(() => "blob:kurumsal-gorsel");
  URL.revokeObjectURL = jest.fn();
  try {
    adminOturumu();
    const admin = florivaAc("/admin");
    fireEvent.click(screen.getByRole("button", { name: "İçerik Yönetimi" }));
    fireEvent.change(screen.getByLabelText("Düzenlenecek sayfa"), { target: { value: "hakkimizda" } });
    const alan = await screen.findByLabelText("Görsel yükle");
    fireEvent.change(alan, { target: { files: [new File(["metin"], "yanlis.txt", { type: "text/plain" })] } });
    expect(screen.getByRole("alert")).toHaveTextContent("izin verilen biçimler");
    fireEvent.change(alan, { target: { files: [new File(["png"], "atolye.png", { type: "image/png" })] } });
    fireEvent.change(screen.getByLabelText("Görsel alternatif metni"), { target: { value: "Floriva atölyesi" } });
    fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));
    await screen.findByText("Sayfa içeriği kaydedildi.");
    admin.unmount();
    const ziyaretci = florivaAc("/about");
    await waitFor(() => expect(screen.getByRole("img", { name: "Floriva atölyesi" })).toHaveAttribute("src", "blob:kurumsal-gorsel"));
    ziyaretci.unmount();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:kurumsal-gorsel");
  } finally {
    cleanup();
    URL.createObjectURL = oncekiOlustur;
    URL.revokeObjectURL = oncekiKaldir;
  }
});

test("duyuru ekleme ve düzenleme yenilenen mağazaya, ana sayfaya ve duyuru modalına yansır", async () => {
  adminOturumu();
  const admin = florivaAc("/admin");
  fireEvent.click(screen.getByRole("button", { name: "Duyuru Yönetimi" }));
  expect(screen.getAllByRole("button", { name: /^Düzenle:/ })).toHaveLength(6);
  fireEvent.click(screen.getByRole("button", { name: "Yeni Duyuru Ekle" }));
  fireEvent.change(screen.getByLabelText("Başlık"), { target: { value: "Serada açık gün" } });
  fireEvent.change(screen.getByLabelText("İçerik"), { target: { value: "Ziyaret programı duyuruldu." } });
  fireEvent.change(screen.getByLabelText("Tarih"), { target: { value: "2026-12-02" } });

  const pdf = screen.getByLabelText("PDF dosyası");
  fireEvent.change(pdf, { target: { files: [new File(["metin"], "yanlis.txt", { type: "text/plain" })] } });
  expect(screen.getByRole("alert")).toHaveTextContent("izin verilen biçimler");
  fireEvent.change(pdf, { target: { files: [new File([new Uint8Array(10 * 1024 * 1024 + 1)], "buyuk.pdf", { type: "application/pdf" })] } });
  expect(screen.getByRole("alert")).toHaveTextContent("10 MB sınırını aşamaz");
  fireEvent.change(pdf, { target: { files: [new File(["%PDF-1.5"], "program.pdf", { type: "application/pdf" })] } });
  fireEvent.change(screen.getByLabelText("Word dosyası"), { target: { files: [new File(["word"], "program.docx")] } });
  fireEvent.change(screen.getByLabelText("Resim"), { target: { files: [new File(["png"], "sera.png", { type: "image/png" })] } });
  expect(screen.getByText("program.pdf")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Duyuruyu Kaydet" }));
  await screen.findByText("Duyuru kaydedildi.");
  expect(screen.getByRole("heading", { name: "Serada açık gün" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Düzenle: Serada açık gün" }));
  expect(screen.getAllByText("program.docx")).toHaveLength(2);
  fireEvent.click(screen.getByRole("button", { name: "Word dosyası kaldır" }));
  expect(screen.getByText("Duyuruyu düzenle")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Word dosyası"), { target: { files: [new File(["word"], "ziyaret.doc")] } });
  fireEvent.change(screen.getByLabelText("Başlık"), { target: { value: "Serada açık gün programı" } });
  fireEvent.click(screen.getByRole("button", { name: "Duyuruyu Kaydet" }));
  await screen.findByText("Duyuru kaydedildi.");
  expect(screen.getByRole("heading", { name: "Serada açık gün programı" })).toBeInTheDocument();
  admin.unmount();

  const createUrl = URL.createObjectURL;
  const revokeUrl = URL.revokeObjectURL;
  const dialogProto = document.createElement("dialog").constructor.prototype;
  const showModal = dialogProto.showModal;
  const close = dialogProto.close;
  URL.createObjectURL = jest.fn((blob) => `blob:duyuru-${blob.type}`);
  URL.revokeObjectURL = jest.fn();
  dialogProto.showModal = function () { this.setAttribute("open", ""); };
  dialogProto.close = function () { this.removeAttribute("open"); };
  try {
    const anaSayfa = florivaAc("/");
    const bolum = screen.getByRole("region", { name: "Duyurular ve Kampanyalar" });
    const yeni = await within(bolum).findByRole("button", { name: "Serada açık gün programı" });
    expect(within(bolum).getAllByRole("button")).toHaveLength(5);
    expect(within(bolum).getAllByRole("button")[0]).toBe(yeni);
    expect(within(bolum).getByRole("link", { name: "Daha Fazla" })).toHaveAttribute("href", "/duyurular");
    anaSayfa.unmount();
    const arsiv = florivaAc("/duyurular");
    fireEvent.click(await screen.findByRole("button", { name: "Serada açık gün programı" }));
    const modal = screen.getByRole("dialog");
    expect(within(modal).getByText("Ziyaret programı duyuruldu.")).toBeInTheDocument();
    expect(within(modal).getByRole("img")).toHaveAttribute("src", "blob:duyuru-image/png");
    expect(within(modal).getByRole("link", { name: /program.pdf/ })).toHaveAttribute("href", "blob:duyuru-application/pdf");
    expect(within(modal).getByRole("link", { name: /ziyaret.doc/ })).toHaveAttribute("download", "ziyaret.doc");
    expect(within(modal).queryByRole("link", { name: /program.docx/ })).not.toBeInTheDocument();
    fireEvent.click(within(modal).getByRole("button", { name: "Duyuruyu kapat" }));
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:duyuru-application/pdf");
    arsiv.unmount();
  } finally {
    URL.createObjectURL = createUrl;
    URL.revokeObjectURL = revokeUrl;
    dialogProto.showModal = showModal;
    dialogProto.close = close;
  }
});

test("duyuru silme onay ister ve beş duyuru sınırını korur", async () => {
  adminOturumu();
  const onay = jest.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
  const admin = florivaAc("/admin");
  fireEvent.click(screen.getByRole("button", { name: "Duyuru Yönetimi" }));
  const sil = screen.getByRole("button", { name: "Sil: Buketiniz için ilk gün bakım önerileri" });
  fireEvent.click(sil);
  expect(onay).toHaveBeenCalledTimes(1);
  expect(sil).toBeInTheDocument();
  fireEvent.click(sil);
  await screen.findByText("Duyuru silindi.");
  expect(sil).not.toBeInTheDocument();
  expect(screen.getAllByRole("button", { name: /^Sil:/ })).toHaveLength(5);
  screen.getAllByRole("button", { name: /^Sil:/ }).forEach((dugme) => expect(dugme).toBeDisabled());
  admin.unmount();
  florivaAc("/duyurular");
  await waitFor(() => expect(screen.queryByRole("button", { name: "Buketiniz için ilk gün bakım önerileri" })).not.toBeInTheDocument());
});

test("ana sayfadaki slider, vitrin ve duyurular görünür", () => {
  florivaAc("/");
  expect(screen.getByRole("heading", { name: "Öne Çıkan Buketler" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Ürünlerimizi Keşfedin" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Duyurular ve Kampanyalar" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: "Aloe Vera ürününü incele" }));
  expect(screen.getByRole("heading", { level: 1, name: "Aloe Vera" })).toBeInTheDocument();
  expect(screen.getByText("379 TL")).toBeInTheDocument();
});

test("doğrudan ürün adresi mevcut buket detayını açar", () => {
  florivaAc("/urun/askin-atesi");
  expect(screen.getByRole("heading", { name: "Aşkın Ateşi" })).toBeInTheDocument();
  expect(screen.getByText("799 TL")).toBeInTheDocument();
});

test("örnek adres ve harita aynı konumu gösterir, form örnek alıcıyla taslak hazırlar", () => {
  florivaAc("/contact");
  const footer = within(screen.getByRole("contentinfo"));
  const konum = "İzmit Saat Kulesi, Kemalpaşa, 41200 İzmit/Kocaeli";
  expect(footer.getByText(konum)).toBeInTheDocument();
  expect(footer.getByText("+90 (000) 000 00 00")).toBeInTheDocument();
  expect(footer.getByText("iletisim@floriva.example")).toBeInTheDocument();
  expect(footer.queryByText(/Floriva bir eğitim projesidir/)).not.toBeInTheDocument();
  expect(footer.getByText("© 2026 Floriva")).toBeInTheDocument();
  expect(footer.getByText(/Tasarım ve Geliştirme: Feride Güner/)).toBeInTheDocument();
  const sosyalAdresler = {
    Instagram: "https://www.instagram.com/",
    Facebook: "https://www.facebook.com/",
    Pinterest: "https://www.pinterest.com/",
  };
  Object.entries(sosyalAdresler).forEach(([ad, url]) => {
    expect(footer.getByRole("link", { name: ad })).toHaveAttribute("href", url);
    expect(footer.getByRole("link", { name: ad })).toHaveAttribute("target", "_blank");
    expect(footer.getByRole("link", { name: ad })).toHaveAttribute("rel", "noopener noreferrer");
  });
  const harita = screen.getByTitle(`Örnek konum · ${konum}`);
  expect(new URL(harita.src).searchParams.get("q")).toBe(konum);
  const haritaBaglantisi = screen.getByRole("link", { name: /Konumu Google Haritalar’da aç/ });
  expect(new URL(haritaBaglantisi.href).searchParams.get("query")).toBe(konum);
  fireEvent.change(screen.getByLabelText("Başlık"), { target: { value: "Bakım & destek" } });
  fireEvent.change(screen.getByLabelText("Mesaj"), { target: { value: "Orkide için bilgi." } });
  fireEvent.click(screen.getByRole("button", { name: "E-posta Taslağı Hazırla" }));
  expect(screen.getByRole("link", { name: "E-posta uygulamasını aç" })).toHaveAttribute(
    "href", "mailto:iletisim@floriva.example?subject=Bak%C4%B1m%20%26%20destek&body=Orkide%20i%C3%A7in%20bilgi."
  );
});

test("ortak firma ayarları footer, harita ve e-posta taslağına yansır", () => {
  const onceki = { ...florivaIletisim };
  Object.assign(florivaIletisim, {
    demo: false,
    adres: "Test adresi, İzmit",
    telefon: "+90 (555) 000 00 00",
    musteriIliskileriEposta: "destek+test@example.invalid",
    sosyalMedya: [{ ad: "Instagram", url: "https://example.invalid/floriva" }],
    tasarimci: "Test Tasarımcı",
  });
  try {
    florivaAc("/contact");
    const footer = within(screen.getByRole("contentinfo"));
    expect(footer.getByText(/Test adresi, İzmit/)).toBeInTheDocument();
    expect(footer.getByText(/Test Tasarımcı/)).toBeInTheDocument();
    expect(footer.getByRole("link", { name: "+90 (555) 000 00 00" })).toHaveAttribute("href", "tel:+905550000000");
    expect(footer.getByRole("link", { name: "Instagram" })).toHaveAttribute("href", "https://example.invalid/floriva");
    const harita = screen.getByTitle("Floriva konumu · Test adresi, İzmit");
    expect(new URL(harita.src).searchParams.get("q")).toBe(florivaIletisim.adres);
    fireEvent.change(screen.getByLabelText("Başlık"), { target: { value: "Soru" } });
    fireEvent.change(screen.getByLabelText("Mesaj"), { target: { value: "Yardım" } });
    fireEvent.click(screen.getByRole("button", { name: "E-posta Taslağı Hazırla" }));
    expect(screen.getByRole("link", { name: "E-posta uygulamasını aç" })).toHaveAttribute(
      "href", "mailto:destek%2Btest@example.invalid?subject=Soru&body=Yard%C4%B1m"
    );
  } finally {
    Object.assign(florivaIletisim, onceki);
  }
});

function gorunenFiyatlar(container) {
  return [...container.querySelectorAll(".product__price")].map(({ textContent }) =>
    Number(textContent.replace(" TL", "").replace(/\./g, "").replace(",", "."))
  );
}

test("katalog fiyatları sayfalar arasında sıralar ve sıralama değişince başa döner", () => {
  const { container } = florivaAc("/products");
  fireEvent.click(screen.getByLabelText("Azalan"));
  const ilkSayfa = gorunenFiyatlar(container);
  expect(ilkSayfa).toHaveLength(6);
  expect(ilkSayfa).toEqual([...ilkSayfa].sort((a, b) => b - a));
  fireEvent.click(screen.getByRole("button", { name: "Sonraki" }));
  const ikinciSayfa = gorunenFiyatlar(container);
  expect(ikinciSayfa).toHaveLength(6);
  expect(ikinciSayfa).toEqual([...ikinciSayfa].sort((a, b) => b - a));
  expect(ikinciSayfa[0]).toBeLessThanOrEqual(ilkSayfa[5]);
  fireEvent.click(screen.getByRole("button", { name: "Sonraki" }));
  const sonSayfa = gorunenFiyatlar(container);
  expect(sonSayfa).toHaveLength(4);
  expect(sonSayfa).toEqual([...sonSayfa].sort((a, b) => b - a));
  expect(sonSayfa[0]).toBeLessThanOrEqual(ikinciSayfa[5]);
  expect(screen.getByRole("button", { name: "Sonraki" })).toBeDisabled();
  fireEvent.click(screen.getByLabelText("Artan"));
  expect(screen.getByRole("button", { name: "Önceki" })).toBeDisabled();
  expect(gorunenFiyatlar(container)).toEqual([199, 219, 229, 249, 299, 349]);
});

test("kategori filtresi ve fiyat sıralaması birlikte çalışır, detay aynı fiyatı gösterir", () => {
  const { container } = florivaAc("/products?order=desc&page=2");
  fireEvent.click(screen.getByLabelText("Çiçek Buketleri"));
  expect(gorunenFiyatlar(container)).toEqual([849, 799, 599, 449]);
  expect(screen.queryByRole("button", { name: "Sonraki" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: "Lilyum Zarafeti ürününü incele" }));
  expect(screen.getByRole("heading", { level: 1, name: "Lilyum Zarafeti" })).toBeInTheDocument();
  expect(screen.getByText("849 TL")).toBeInTheDocument();
});

test("mobil seçiciler aynı filtre mantığını kullanır", () => {
  const { container } = florivaAc("/products");
  fireEvent.change(screen.getByLabelText("Kategori filtresi"), { target: { value: "succulents" } });
  fireEvent.change(screen.getByLabelText("Fiyat sıralaması"), { target: { value: "asc" } });
  expect(gorunenFiyatlar(container)).toEqual([199, 219, 249, 299, 349, 379]);
});

test("eski ürün rotası eşleşen yerel ürünün detayını açar", () => {
  florivaAc("/signlePage/askin-atesi");
  expect(screen.getByRole("heading", { name: "Aşkın Ateşi" })).toBeInTheDocument();
  expect(screen.getByText("799 TL")).toBeInTheDocument();
});

test("eski kimlik yerel katalogda bulunamazsa ziyaretçi kataloğa yönlendirilir", () => {
  florivaAc("/signlePage/eski-aloe");
  expect(screen.getByText(/Gösterilen fiyatlar örnektir/)).toBeInTheDocument();
});

function demoGiris(email, password) {
  fireEvent.change(screen.getByRole("textbox", { name: "E-posta" }), { target: { value: email } });
  fireEvent.change(screen.getByLabelText("Şifre"), { target: { value: password } });
  fireEvent.click(screen.getByRole("button", { name: "Giriş Yap" }));
}

test.each(["/admin", "/adminEditProduct/demo", "/user"])(
  "oturumsuz ziyaretçi %s adresinden girişe yönlendirilir",
  (adres) => {
    florivaAc(adres);
    expect(screen.getByRole("heading", { name: "Giriş Yap" })).toBeInTheDocument();
    expect(screen.queryByText("Toplam Sipariş")).not.toBeInTheDocument();
  }
);

test("yanlış şifre yönetici oturumu açmaz ve Türkçe hata gösterir", async () => {
  const admin = demoAccounts.find(({ role }) => role === "admin");
  florivaAc("/loginPage");
  demoGiris(admin.email, "yanlis-sifre");
  expect(screen.getByRole("button", { name: "Giriş yapılıyor…" })).toBeDisabled();
  expect(await screen.findByRole("alert")).toHaveTextContent("E-posta adresi veya şifre hatalı.");
  expect(window.sessionStorage.getItem(demoSessionKey)).toBeNull();
});

test("yönetici girişi, yenileme ve panelden çıkış çalışır", async () => {
  const admin = demoAccounts.find(({ role }) => role === "admin");
  window.localStorage.setItem("token", "eski-demo-token");
  const giris = florivaAc("/admin");
  demoGiris(admin.email, admin.password);
  expect(await screen.findByText("Toplam Sipariş")).toBeInTheDocument();
  expect(JSON.parse(window.sessionStorage.getItem(demoSessionKey))).toEqual({ id: admin.id, role: "admin" });
  expect(window.localStorage.getItem("token")).toBeNull();
  giris.unmount();

  const yenileme = florivaAc("/admin");
  expect(screen.getByText("Toplam Sipariş")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Çıkış Yap" }));
  expect(screen.getByRole("link", { name: "Giriş Yap" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Öne Çıkan Buketler" })).toBeInTheDocument();
  expect(window.sessionStorage.getItem(demoSessionKey)).toBeNull();
  yenileme.unmount();

  florivaAc("/admin");
  expect(screen.getByRole("heading", { name: "Giriş Yap" })).toBeInTheDocument();
  expect(screen.queryByText("Toplam Sipariş")).not.toBeInTheDocument();
});

test("normal kullanıcı hesap sayfasına gider, iki admin rotasına erişemez ve çıkabilir", async () => {
  const user = demoAccounts.find(({ role }) => role === "user");
  const giris = florivaAc("/loginPage");
  demoGiris(user.email, user.password);
  expect(await screen.findByRole("heading", { name: "Hesabım" })).toBeInTheDocument();
  expect(screen.getByText(/Floriva Kullanıcısı/)).toBeInTheDocument();
  giris.unmount();

  const admin = florivaAc("/admin");
  expect(screen.getByRole("heading", { name: "Hesabım" })).toBeInTheDocument();
  expect(screen.queryByText("Toplam Sipariş")).not.toBeInTheDocument();
  admin.unmount();

  florivaAc("/adminEditProduct/demo");
  expect(screen.getByRole("heading", { name: "Hesabım" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Çıkış Yap" }));
  expect(screen.getByRole("link", { name: "Giriş Yap" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Öne Çıkan Buketler" })).toBeInTheDocument();
  expect(window.sessionStorage.getItem(demoSessionKey)).toBeNull();
});

function adminOturumu() {
  window.sessionStorage.setItem(demoSessionKey, JSON.stringify({ id: "demo-admin", role: "admin" }));
}

test("yeni ürün doğrulanır, kaydedilir ve ziyaretçi kataloğunda kendi detayını açar", () => {
  adminOturumu();
  const panel = florivaAc("/admin");
  fireEvent.click(screen.getByRole("button", { name: "Ürün Yönetimi" }));
  fireEvent.click(screen.getByRole("link", { name: "Ürün Ekle" }));
  fireEvent.click(screen.getByRole("button", { name: "Ürünü Kaydet" }));
  expect(screen.getByRole("alert")).toHaveTextContent("zorunludur");

  fireEvent.change(screen.getByLabelText("Ürün Adı"), { target: { value: "Demo Lale Saksısı" } });
  fireEvent.click(screen.getByLabelText("Çiçek Buketleri"));
  fireEvent.change(screen.getByLabelText("Fiyat (TL)"), { target: { value: "0" } });
  fireEvent.change(screen.getByLabelText("Açıklama"), { target: { value: "Test açıklaması." } });
  fireEvent.change(screen.getByLabelText("Ürün Özellikleri"), { target: { value: "Renk: Pembe" } });
  fireEvent.change(screen.getByLabelText("Stok Adedi"), { target: { value: "3" } });
  fireEvent.change(screen.getByLabelText("Ürün Görseli"), { target: { value: "pembe-dusler" } });
  fireEvent.click(screen.getByRole("button", { name: "Ürünü Kaydet" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Fiyat sıfırdan büyük");
  fireEvent.change(screen.getByLabelText("Fiyat (TL)"), { target: { value: "189.5" } });
  fireEvent.change(screen.getByLabelText("Stok Adedi"), { target: { value: "-1" } });
  fireEvent.click(screen.getByRole("button", { name: "Ürünü Kaydet" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Stok adedi");
  fireEvent.change(screen.getByLabelText("Stok Adedi"), { target: { value: "3" } });
  fireEvent.click(screen.getByRole("button", { name: "Ürünü Kaydet" }));
  expect(screen.getByRole("status")).toHaveTextContent("Ürün kaydedildi.");
  const saved = JSON.parse(window.localStorage.getItem(katalogStorageKey)).find(({ ad }) => ad === "Demo Lale Saksısı");
  expect(saved).toMatchObject({ fiyat: 189.5, stok: 3, gorselId: "pembe-dusler" });
  expect(saved).not.toHaveProperty("gorsel");
  panel.unmount();

  window.sessionStorage.removeItem(demoSessionKey);
  const kategori = florivaAc("/cicek-buketleri");
  expect(screen.getByRole("heading", { name: "Demo Lale Saksısı" })).toBeInTheDocument();
  kategori.unmount();

  const { container } = florivaAc("/products?category=flowers&order=asc");
  expect(gorunenFiyatlar(container)).toEqual([189.5, 449, 599, 799, 849]);
  fireEvent.click(screen.getByRole("link", { name: "Demo Lale Saksısı ürününü incele" }));
  expect(screen.getByRole("heading", { level: 1, name: "Demo Lale Saksısı" })).toBeInTheDocument();
  expect(screen.getByText("189,5 TL")).toBeInTheDocument();
  expect(screen.getByText("Pembe")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Sepete Ekle" }));
  fireEvent.click(screen.getByRole("link", { name: "Sepetimi Gör" }));
  expect(screen.getByText("Genel Toplam: 189,5 TL")).toBeInTheDocument();
});

test("doğrudan düzenleme adresi açılır ve yeni fiyat yenilemede korunur", () => {
  adminOturumu();
  const form = florivaAc("/adminEditProduct/askin-atesi");
  expect(screen.getByRole("heading", { name: "Ürün Yönetimi" })).toBeInTheDocument();
  expect(screen.getByLabelText("Ürün Adı")).toHaveValue("Aşkın Ateşi");
  fireEvent.change(screen.getByLabelText("Fiyat (TL)"), { target: { value: "825" } });
  fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));
  expect(screen.getByRole("status")).toHaveTextContent("Ürün güncellendi.");
  form.unmount();

  const home = florivaAc("/");
  expect(within(home.container.querySelector(".floriva-slider")).getByText("825 TL")).toBeInTheDocument();
  home.unmount();

  florivaAc("/urun/askin-atesi");
  expect(screen.getByText("825 TL")).toBeInTheDocument();
});

test("yayın durumu ve silme onayı ziyaretçi görünümünü günceller", async () => {
  adminOturumu();
  const panel = florivaAc("/admin");
  fireEvent.click(screen.getByRole("button", { name: "Ürün Yönetimi" }));
  const satir = screen.getByRole("row", { name: /Beyaz Orkide/ });
  Swal.fire.mockResolvedValueOnce({ isConfirmed: false });
  fireEvent.click(within(satir).getByRole("button", { name: "Beyaz Orkide ürününü sil" }));
  await waitFor(() => expect(Swal.fire).toHaveBeenCalledWith(expect.objectContaining({ cancelButtonText: "İptal" })));
  expect(satir).toBeInTheDocument();
  fireEvent.click(within(satir).getByRole("button", { name: "Yayından Kaldır" }));
  expect(within(satir).getByText("Yayında değil")).toBeInTheDocument();
  const gizli = florivaAc("/urun/beyaz-orkide");
  expect(screen.getByRole("heading", { name: "Ürün bulunamadı veya yayında değil" })).toBeInTheDocument();
  gizli.unmount();

  Swal.fire.mockResolvedValueOnce({ isConfirmed: true });
  fireEvent.click(within(satir).getByRole("button", { name: "Beyaz Orkide ürününü sil" }));
  await waitFor(() => expect(screen.queryByRole("row", { name: /Beyaz Orkide/ })).not.toBeInTheDocument());
  panel.unmount();
  florivaAc("/adminEditProduct/beyaz-orkide");
  expect(screen.getByRole("heading", { name: "Ürün bulunamadı" })).toBeInTheDocument();
});

test("eski boş stoklu başlangıç kataloğu demo stoğu alır, düzenlenmiş kayıtlar korunur", () => {
  createFlorivaStore();
  const eski = JSON.parse(window.localStorage.getItem(katalogStorageKey)).map(({ demoStokSurumu, ...urun }) => ({ ...urun, stok: 0 }));
  window.localStorage.setItem(katalogStorageKey, JSON.stringify(eski));
  expect(createFlorivaStore().getState().KatalogReducer.find(({ id }) => id === "monstera").stok).toBe(8);
  const duzenlenen = eski.map((urun) => urun.id === "monstera" ? { ...urun, fiyat: 950 } : urun);
  window.localStorage.setItem(katalogStorageKey, JSON.stringify(duzenlenen));
  expect(createFlorivaStore().getState().KatalogReducer.find(({ id }) => id === "monstera")).toMatchObject({ stok: 0, fiyat: 950 });
});

test("Monstera aynı sepette birleşir, toplam ve adet işlemleri yenilemede korunur", () => {
  const detail = florivaAc("/urun/monstera");
  expect(within(detail.container.querySelector("main")).getByRole("link", { name: "Saksı Bitkileri" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Sepete Ekle" }));
  expect(screen.getByText("Monstera sepete eklendi.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Sepete Ekle" }));
  expect(JSON.parse(window.localStorage.getItem(sepetStorageKey)).guest).toEqual([{ id: "monstera", adet: 2 }]);
  fireEvent.click(screen.getByRole("link", { name: "Sepetim", exact: true }));
  expect(screen.getByText("Genel Toplam: 1.798 TL")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Monstera adedini artır" }));
  expect(screen.getByText("Genel Toplam: 2.697 TL")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Monstera adedini azalt" }));
  detail.unmount();

  florivaAc("/cart");
  expect(screen.getByText("Genel Toplam: 1.798 TL")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: "Sipariş Özeti" }));
  expect(screen.getByRole("rowheader", { name: "Monstera" })).toBeInTheDocument();
  expect(screen.getByText(/ödeme alınmaz/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: "Sepetime Dön" }));
  fireEvent.click(screen.getByRole("button", { name: "Monstera sepetten kaldır" }));
  expect(screen.getByRole("heading", { name: "Sepetiniz boş" })).toBeInTheDocument();
});

test("katalog simgesi sepete ekler ve demo hesaplarının sepetleri karışmaz", () => {
  const guest = florivaAc("/products?category=houseplants");
  fireEvent.click(screen.getByRole("button", { name: "Monstera sepete ekle" }));
  guest.unmount();
  adminOturumu();
  const admin = florivaAc("/cart");
  expect(screen.getByText("Sepetiniz boş")).toBeInTheDocument();
  admin.unmount();
  window.sessionStorage.setItem(demoSessionKey, JSON.stringify({ id: "demo-user", role: "user" }));
  const normal = florivaAc("/cart");
  expect(screen.getByText("Sepetiniz boş")).toBeInTheDocument();
  normal.unmount();
  window.sessionStorage.removeItem(demoSessionKey);
  florivaAc("/cart");
  expect(screen.getByText("Genel Toplam: 899 TL")).toBeInTheDocument();
});

test("admin fiyat, stok ve yayın durumu değişiklikleri sepete ve özete uygulanır", () => {
  const detail = florivaAc("/urun/monstera");
  fireEvent.click(screen.getByRole("button", { name: "Sepete Ekle" }));
  detail.unmount();
  adminOturumu();
  const form = florivaAc("/adminEditProduct/monstera");
  fireEvent.change(screen.getByLabelText("Fiyat (TL)"), { target: { value: "999" } });
  fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));
  form.unmount();
  window.sessionStorage.removeItem(demoSessionKey);
  const cart = florivaAc("/cart");
  expect(screen.getByText("Genel Toplam: 999 TL")).toBeInTheDocument();
  cart.unmount();

  adminOturumu();
  const admin = florivaAc("/adminEditProduct/monstera");
  fireEvent.change(screen.getByLabelText("Stok Adedi"), { target: { value: "0" } });
  fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));
  admin.unmount();
  const stokYok = florivaAc("/urun/monstera");
  expect(screen.getByRole("button", { name: "Sepete Ekle" })).toBeDisabled();
  expect(screen.getByText("Stokta yok.")).toBeInTheDocument();
  stokYok.unmount();

  window.sessionStorage.removeItem(demoSessionKey);
  const stokSepeti = florivaAc("/cart");
  expect(screen.getByText("Yetersiz stok. Mevcut stok: 0 adet.")).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Sipariş Özeti" })).not.toBeInTheDocument();
  stokSepeti.unmount();

  adminOturumu();
  const yayin = florivaAc("/adminEditProduct/monstera");
  fireEvent.click(screen.getByLabelText("Yayında"));
  fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));
  yayin.unmount();
  window.sessionStorage.removeItem(demoSessionKey);
  const son = florivaAc("/cart");
  expect(screen.getByText("Ürün silinmiş veya yayından kaldırılmış.")).toBeInTheDocument();
  expect(screen.getByText("Genel Toplam: 0 TL")).toBeInTheDocument();
  son.unmount();

  florivaAc("/payment");
  expect(screen.getByText("Sepetinizde önizlemeye uygun ürün bulunmuyor.")).toBeInTheDocument();
});

function normalOturum() {
  window.sessionStorage.setItem(demoSessionKey, JSON.stringify({ id: "demo-user", role: "user" }));
}

function siparisImzasi(store) {
  const state = store.getState();
  return sepetImzasi(sepetOzeti(sepetKayitlari(state), state.KatalogReducer).uygunSatirlar);
}

test("ziyaretçi sepeti girişten sonra korunur ve onaylanan demo sipariş hesabında görünür", async () => {
  const guest = florivaAc("/urun/monstera");
  fireEvent.click(screen.getByRole("button", { name: "Sepete Ekle" }));
  fireEvent.click(screen.getByRole("link", { name: "Sepetimi Gör" }));
  fireEvent.click(screen.getByRole("link", { name: "Sipariş Özeti" }));
  fireEvent.click(screen.getByRole("link", { name: "Giriş Yap ve Devam Et" }));
  const user = demoAccounts.find(({ role }) => role === "user");
  demoGiris(user.email, user.password);

  fireEvent.change(await screen.findByLabelText("Örnek teslimat noktası"), { target: { value: "okul" } });
  const submit = screen.getByRole("button", { name: "Siparişi Oluştur" });
  expect(submit).toBeDisabled();
  fireEvent.click(screen.getByLabelText("Sipariş içeriğini onaylıyorum."));
  fireEvent.click(submit);
  fireEvent.click(submit);
  expect(screen.getByRole("heading", { name: "Sipariş kaydı oluşturuldu" })).toBeInTheDocument();

  const kayit = JSON.parse(window.localStorage.getItem(ticaretStorageKey));
  expect(kayit.siparisler).toHaveLength(1);
  expect(kayit.siparisler[0]).toMatchObject({
    kullaniciId: "demo-user", durum: "bekliyor", toplam: 899,
    kalemler: [{ urunId: "monstera", birimFiyat: 899, adet: 1, araToplam: 899 }],
  });
  expect(kayit.sepetler.guest).toEqual([]);
  expect(kayit.sepetler["demo-user"]).toEqual([]);
  expect(kayit.urunler.find(({ id }) => id === "monstera").stok).toBe(7);
  fireEvent.click(screen.getByRole("link", { name: "Siparişlerime Git" }));
  expect(screen.getByRole("heading", { name: "Siparişlerim" })).toBeInTheDocument();
  expect(screen.getByText(/Bekliyor.*899 TL/)).toBeInTheDocument();
  guest.unmount();
  florivaAc("/user");
  expect(screen.getByRole("heading", { name: "Siparişlerim" })).toBeInTheDocument();
  expect(screen.getByText(/Bekliyor.*899 TL/)).toBeInTheDocument();
});

test("admin durum değiştirir, fiyat geçmişi sabit kalır ve iptal stoğu yalnızca bir kez iade eder", () => {
  normalOturum();
  const store = createFlorivaStore();
  store.dispatch(sepetiDegistir("monstera", 2));
  const imza = siparisImzasi(store);
  const { siparis } = store.dispatch(demoSiparisOlustur("magaza", true, imza));
  expect(store.dispatch(demoSiparisOlustur("magaza", true, imza)).hata).toMatch(/uygun ürün yok/);
  expect(store.dispatch(demoSiparisDurumuDegistir(siparis.id, "iptal"))).toMatch(/yönetici/);

  adminOturumu();
  const adminStore = createFlorivaStore();
  adminStore.dispatch(kataloguGuncelle((urunler) => urunler.map((urun) =>
    urun.id === "monstera" ? { ...urun, fiyat: 1200 } : urun
  )));
  const panel = florivaAc("/admin");
  expect(screen.getByText("Toplam Sipariş")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Sipariş Yönetimi" }));
  expect(screen.getByRole("rowheader", { name: siparis.id })).toBeInTheDocument();
  expect(screen.getByText("1.798 TL")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Yeni sipariş durumu"), { target: { value: "hazirlaniyor" } });
  fireEvent.click(screen.getByRole("button", { name: "Durumu Kaydet" }));
  expect(screen.getByRole("cell", { name: "Hazırlanıyor" })).toBeInTheDocument();
  panel.unmount();

  normalOturum();
  const profile = florivaAc("/user");
  expect(screen.getByText(/Hazırlanıyor.*1\.798 TL/)).toBeInTheDocument();
  profile.unmount();
  adminOturumu();
  const admin = createFlorivaStore();
  expect(admin.dispatch(demoSiparisDurumuDegistir(siparis.id, "iptal"))).toBe("");
  expect(admin.dispatch(demoSiparisDurumuDegistir(siparis.id, "iptal"))).toMatch(/izin verilmiyor/);
  expect(admin.getState().KatalogReducer.find(({ id }) => id === "monstera").stok).toBe(8);
  expect(admin.getState().SiparisReducer[0]).toMatchObject({ durum: "iptal", toplam: 1798 });
});

test("stok değişince yeni sipariş kaydedilmez ve teslim durumundan iptal yapılamaz", () => {
  normalOturum();
  const userStore = createFlorivaStore();
  userStore.dispatch(sepetiDegistir("monstera", 2));
  const imza = siparisImzasi(userStore);
  adminOturumu();
  const admin = createFlorivaStore();
  admin.dispatch(kataloguGuncelle((urunler) => urunler.map((urun) =>
    urun.id === "monstera" ? { ...urun, stok: 1 } : urun
  )));
  expect(userStore.dispatch(demoSiparisOlustur("okul", true, imza)).hata).toMatch(/Stok yetersiz/);
  expect(window.localStorage.getItem(ticaretStorageKey)).toBeNull();

  userStore.dispatch(sepetiDegistir("monstera", -1));
  normalOturum();
  const refreshedUser = createFlorivaStore();
  const { siparis } = refreshedUser.dispatch(demoSiparisOlustur("okul", true, siparisImzasi(refreshedUser)));
  expect(admin.dispatch(demoSiparisDurumuDegistir(siparis.id, "hazirlaniyor"))).toBe("");
  expect(admin.dispatch(demoSiparisDurumuDegistir(siparis.id, "kargoda"))).toBe("");
  expect(admin.dispatch(demoSiparisDurumuDegistir(siparis.id, "teslim"))).toBe("");
  expect(admin.dispatch(demoSiparisDurumuDegistir(siparis.id, "iptal"))).toMatch(/izin verilmiyor/);
  expect(admin.getState().KatalogReducer.find(({ id }) => id === "monstera").stok).toBe(0);
});

test("hesap menüsündeki sipariş bağlantısı güncel geçmişi açar ve yeniden girişte korur", async () => {
  normalOturum();
  const sayfa = florivaAc("/");
  const yeni = createFlorivaStore();
  yeni.dispatch(sepetiDegistir("monstera", 1));
  const { siparis } = yeni.dispatch(demoSiparisOlustur("okul", true, siparisImzasi(yeni)));

  fireEvent.click(screen.getByRole("button", { name: "Hesap menüsü" }));
  const link = await screen.findByRole("link", { name: "Siparişlerim" });
  fireEvent.keyDown(link, { key: "Enter" });
  expect(link).toBeInTheDocument();
  fireEvent.click(link);
  expect(await screen.findByRole("heading", { name: `Sipariş ${siparis.id}` })).toBeInTheDocument();
  expect(screen.getByText("Monstera × 1")).toBeInTheDocument();

  fireEvent.click(within(sayfa.container.querySelector("main")).getByRole("button", { name: "Çıkış Yap" }));
  fireEvent.click(screen.getByRole("link", { name: "Giriş Yap" }));
  const user = demoAccounts.find(({ role }) => role === "user");
  demoGiris(user.email, user.password);
  expect(await screen.findByRole("heading", { name: `Sipariş ${siparis.id}` })).toBeInTheDocument();
});

test("hesabı eşleşmeyen siparişler kullanıcıya atanmaz ve yönetimde bildirilir", () => {
  normalOturum();
  const store = createFlorivaStore();
  store.dispatch(sepetiDegistir("monstera", 1));
  const { siparis } = store.dispatch(demoSiparisOlustur("okul", true, siparisImzasi(store)));
  const kayit = JSON.parse(window.localStorage.getItem(ticaretStorageKey));
  kayit.siparisler.push(
    { ...siparis, id: "ESKI-EKSIK", kullaniciId: undefined },
    { ...siparis, id: "ESKI-FARKLI", kullaniciId: "baska-hesap" }
  );
  window.localStorage.setItem(ticaretStorageKey, JSON.stringify(kayit));

  const profil = florivaAc("/user");
  expect(screen.getByRole("heading", { name: `Sipariş ${siparis.id}` })).toBeInTheDocument();
  expect(screen.queryByText(/ESKI-/)).not.toBeInTheDocument();
  profil.unmount();

  adminOturumu();
  florivaAc("/admin");
  expect(screen.getByText("Toplam Sipariş").parentElement).toHaveTextContent("3");
  expect(screen.getByText("Toplam Stok Adedi").parentElement).toHaveTextContent("127");
  expect(screen.getAllByRole("img")).toHaveLength(3);
  const satisGrafigi = screen.getByRole("img", { name: "Aylık sipariş tutarı (TL, iptal hariç)" });
  expect(JSON.parse(satisGrafigi.getAttribute("data-seri")).datasets[0].data).toEqual([2697]);

  fireEvent.click(screen.getByRole("button", { name: "Sipariş Yönetimi" }));
  expect(screen.getByRole("status")).toHaveTextContent("2 sipariş kayıtlı bir hesapla eşleşmiyor");
  expect(screen.getAllByText("Hesap eşleşmedi")).toHaveLength(2);
  expect(screen.getByRole("rowheader", { name: "ESKI-EKSIK" })).toBeInTheDocument();
});

test("sipariş ölçümleri gerçek kayıtları gruplayıp iptalleri tutar ve adetlerden çıkarır", () => {
  const kalemler = [{ urunId: "monstera", ad: "Monstera", adet: 2, kategoriler: ["houseplants", "succulents"] }];
  const sonuc = siparisIstatistikleri([
    { tarih: "2026-11-03T12:00:00Z", durum: "iptal", toplam: 200, kalemler },
    { tarih: "2026-11-05T12:00:00Z", durum: "bekliyor", toplam: 600, kalemler },
    { tarih: "2026-10-05T12:00:00Z", durum: "teslim", toplam: 500, kalemler },
  ]);
  expect(sonuc.aylar.map(({ adet, tutar }) => ({ adet, tutar }))).toEqual([{ adet: 1, tutar: 500 }, { adet: 2, tutar: 600 }]);
  expect(sonuc.toplam).toBe(1100);
  expect(sonuc.bekleyen).toBe(1);
  expect(sonuc.kategoriler).toEqual([{ id: "houseplants", adet: 4 }]);
  expect(sonuc.urunler).toEqual([{ ad: "Monstera", adet: 4 }]);
});

test.each(["admin", "user"])("bağımsız sekme eski kalıcı %s oturumunu yüklemez", (role) => {
  const hesap = demoAccounts.find((account) => account.role === role);
  window.localStorage.setItem(demoSessionKey, JSON.stringify({ id: hesap.id, role }));
  window.localStorage.setItem("token", "eski-token");
  const { container } = florivaAc("/");
  expect(screen.getByRole("heading", { name: "Öne Çıkan Buketler" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Giriş Yap" })).toHaveAttribute("href", "/loginPage");
  expect(screen.queryByRole("button", { name: "Hesap menüsü" })).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Yönetim Paneli" })).not.toBeInTheDocument();
  expect(container.querySelector(".MuiBackdrop-root")).toBeNull();
  expect(window.localStorage.getItem(demoSessionKey)).toBeNull();
  expect(window.localStorage.getItem("token")).toBeNull();
});

test("yönetici ziyaretçi sayfalarını müşteri menüsü olmadan açabilir", () => {
  adminOturumu();
  const sayfa = florivaAc("/products");
  expect(screen.getByText(/Gösterilen fiyatlar örnektir/)).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Hesap menüsü" })).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Yönetim Paneli" })).toHaveAttribute("href", "/admin");
  sayfa.unmount();
  florivaAc("/user");
  expect(screen.getByText("Toplam Sipariş")).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Hesabım" })).not.toBeInTheDocument();
});

test("oturum kapanırken katalog, stok, sipariş, sepet ve duyuru verileri korunur", () => {
  normalOturum();
  const store = createFlorivaStore();
  store.dispatch(sepetiDegistir("monstera", 1));
  store.dispatch(demoSiparisOlustur("okul", true, siparisImzasi(store)));
  store.dispatch(sepetiDegistir("monstera", 1));
  window.localStorage.setItem("floriva.duyurular.v1", JSON.stringify([{ id: "korunan-duyuru" }]));
  const anahtarlar = [katalogStorageKey, sepetStorageKey, ticaretStorageKey, "floriva.duyurular.v1"];
  const onceki = anahtarlar.map((key) => window.localStorage.getItem(key));
  florivaAc("/user");
  expect(screen.getByText("Monstera × 1")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Çıkış Yap" }));
  expect(screen.getByRole("link", { name: "Giriş Yap" })).toBeInTheDocument();
  expect(window.sessionStorage.getItem(demoSessionKey)).toBeNull();
  expect(anahtarlar.map((key) => window.localStorage.getItem(key))).toEqual(onceki);
});

test("eski giriş bağlantısı boş formu açar, hesap bilgileri gösterilmez ve şifre görünürlüğü değiştirilebilir", () => {
  florivaAc("/loginPage?demo=1");
  expect(screen.getByRole("heading", { name: "Floriva'ya Hoş Geldiniz" })).toBeInTheDocument();
  const email = screen.getByPlaceholderText("E-posta adresiniz");
  const password = screen.getByPlaceholderText("Şifreniz");
  expect(email).toHaveValue("");
  expect(password).toHaveValue("");
  for (const hesap of demoAccounts) {
    expect(screen.queryByText(hesap.email)).not.toBeInTheDocument();
    expect(screen.queryByText(hesap.password)).not.toBeInTheDocument();
  }
  expect(screen.queryByRole("button", { name: "Demo Hesapları" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Giriş Yap" }));
  expect(screen.getByRole("alert")).toHaveTextContent("E-posta adresinizi ve şifrenizi girin.");
  fireEvent.change(email, { target: { value: "gecersiz" } });
  fireEvent.change(password, { target: { value: "kontrol" } });
  fireEvent.click(screen.getByRole("button", { name: "Giriş Yap" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Geçerli bir e-posta adresi girin.");
  fireEvent.click(screen.getByRole("button", { name: "Şifreyi göster" }));
  expect(password).toHaveAttribute("type", "text");
  fireEvent.click(screen.getByRole("button", { name: "Şifreyi gizle" }));
  expect(password).toHaveAttribute("type", "password");
});

test("destek ekranı hazır ve özel tutarları ödeme almadan önizler", () => {
  jest.spyOn(window.HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  florivaAc("/donation");
  expect(screen.getByRole("heading", { name: "Bir Fidan, Bir Gelecek" })).toBeInTheDocument();
  const destek = screen.getByRole("button", { name: "Desteğimi Görüntüle" });
  fireEvent.click(screen.getByRole("radio", { name: "250 TL" }));
  fireEvent.click(destek);
  expect(screen.getByRole("status")).toHaveTextContent("Destek önizlemeniz: 250 TL.");
  expect(screen.getByText(/örnek amaçlıdır; ödeme alınmaz/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("radio", { name: "Özel tutar" }));
  fireEvent.change(screen.getByLabelText("Özel tutar (TL)"), { target: { value: "175" } });
  fireEvent.click(destek);
  expect(screen.getByRole("status")).toHaveTextContent("Destek önizlemeniz: 175 TL.");
});
