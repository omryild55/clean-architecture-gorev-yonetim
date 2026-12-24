(() => {
  "use strict";

  const kokpitDurumu = {
    aktifSekme: "operasyon",
    gorunumModu: "kanban",
    baypasAktif: false,
    seciliBirim: "",
    mimariPanelAcik: true,
    tumGorevler: [],
    gorunenGorevler: [],
    sistemBilgisi: null,
    mimariOzet: null,
    astRaporu: null,
    izKayitlari: [],
    seciliIzId: null,
    logSeviyeFiltresi: "",
    logAramaMetni: "",
    canliIzlemeAcik: true,
    sonIslemIzi: null,
    kuralSonuclari: {},
    seciliKodDosyasi: "domain/entities/gorev.py",
    cekmeceGorevId: null,
    animasyonSayaci: 0,
  };

  const HASTANE_BIRIMLERI = {
    Biyomedikal: {
      ad: "Biyomedikal",
      ikon: "🩺",
      sablonlar: [
        { baslik: "Yoğun Bakım Hasta Monitörü Arızası", aciklama: "YBÜ-2 yatağındaki EKG/SpO2 monitöründe sinyal kesintisi; acil teknik müdahale ve kalibrasyon gerekli.", oncelik: "KRITIK", saat: 12 },
        { baslik: "Defibrilatör Periyodik Kalibrasyonu", aciklama: "Acil servis defibrilatör cihazının 6 aylık enerji çıkış testi ve teknik onay kaydı.", oncelik: "YUKSEK", saat: 48 },
        { baslik: "Ventilatör Oksijen Sensörü Bakımı", aciklama: "Solunum cihazı akış sensörü değişimi ve sızdırmazlık doğrulaması.", oncelik: "KRITIK", saat: 24 },
        { baslik: "İnfüzyon Pompası Yazılım & Doz Testi", aciklama: "Onkoloji servisi infüzyon pompalarının akış hassasiyeti kontrolü.", oncelik: "ORTA", saat: 72 },
      ],
    },
    Sterilizasyon: {
      ad: "Sterilizasyon",
      ikon: "🧪",
      sablonlar: [
        { baslik: "Ameliyathane Ortopedi Seti Otoklav Çevrimi", aciklama: "Salon-3 cerrahi setinin 134°C buhar sterilizasyonu, Bowie-Dick ve biyolojik indikatör onayı.", oncelik: "KRITIK", saat: 8 },
        { baslik: "Cerrahi Alet Paketleme & Barkodlama", aciklama: "KVC setlerinin çift katmanlı steril bariyer paketlemesi ve lot takibi.", oncelik: "YUKSEK", saat: 24 },
        { baslik: "Otoklav #2 Haftalık Çevrim Kontrolü", aciklama: "Basınç, sıcaklık grafiği ve vakum kaçak testi sonuçlarının arşivlenmesi.", oncelik: "ORTA", saat: 72 },
        { baslik: "Endoskopi Dezenfeksiyon Ünitesi Doğrulama", aciklama: "Yüksek düzey dezenfeksiyon solüsyonu konsantrasyon testi.", oncelik: "YUKSEK", saat: 36 },
      ],
    },
    Laboratuvar: {
      ad: "Laboratuvar",
      ikon: "🔬",
      sablonlar: [
        { baslik: "Acil Kan Gazı Numune Kabul & Önceliklendirme", aciklama: "Acil servisten gelen kritik biyokimya numunelerinin kabul ve hızlı analiz süreci.", oncelik: "KRITIK", saat: 6 },
        { baslik: "Biyokimya Otoanalizör Günlük Kalite Kontrol", aciklama: "İç kalite kontrol serumları ile sapma analizi ve cihaz onayı.", oncelik: "YUKSEK", saat: 24 },
        { baslik: "Hemolizli Numune Reddi ve Yeniden Talep", aciklama: "Uygunsuz tüp/hemoliz nedeniyle numune reddi kaydı ve servis bildirimi.", oncelik: "ORTA", saat: 18 },
        { baslik: "Mikrobiyoloji İnkübatör Sıcaklık Doğrulama", aciklama: "Kültür dolaplarının 37°C stabilite kontrolü ve sensör kaydı.", oncelik: "DUSUK", saat: 96 },
      ],
    },
    Eczane: {
      ad: "Eczane",
      ikon: "💊",
      sablonlar: [
        { baslik: "Soğuk Zincir Aşı & İnsülin Miat Kontrolü", aciklama: "2–8°C buzdolaplarındaki kritik ilaçların son kullanma tarihi ve ısı logu denetimi.", oncelik: "KRITIK", saat: 24 },
        { baslik: "Yoğun Bakım İlaç & Tıbbi Sarf Tedariki", aciklama: "Günlük YBÜ parenteral beslenme ve serum stok ikmal teslimatı.", oncelik: "YUKSEK", saat: 36 },
        { baslik: "Narkotik İlaç Kilitli Dolap Sayımı", aciklama: "Kırmızı/yeşil reçeteli ilaçların vardiya devir mutabakatı.", oncelik: "YUKSEK", saat: 24 },
        { baslik: "Poliklinik Sarf Malzeme Stok Güncellemesi", aciklama: "Enjektör, eldiven ve gazlı bez kritik eşik altı sipariş talebi.", oncelik: "ORTA", saat: 72 },
      ],
    },
    Tesis: {
      ad: "Tesis",
      ikon: "⚡",
      sablonlar: [
        { baslik: "Acil Jeneratör Yük Testi ve Yakıt Kontrolü", aciklama: "Elektrik kesintisinde 10 sn içinde devreye girme testi ve akü voltaj ölçümü.", oncelik: "KRITIK", saat: 24 },
        { baslik: "Ameliyathane HEPA Filtre & Basınç Dengesi", aciklama: "Pozitif basınç farkı ölçümü ve klima santrali bakım kaydı.", oncelik: "YUKSEK", saat: 48 },
        { baslik: "Medikal Gaz (Oksijen) Hattı Basınç Denetimi", aciklama: "Merkezi oksijen tankı ve kat manifold vanalarının sızdırmazlık kontrolü.", oncelik: "KRITIK", saat: 18 },
        { baslik: "B Blok Aydınlatma & Pano Termografik Kontrol", aciklama: "Elektrik dağıtım panolarında aşırı ısınma taraması.", oncelik: "ORTA", saat: 96 },
      ],
    },
    Destek: {
      ad: "Destek",
      ikon: "🧹",
      sablonlar: [
        { baslik: "Ameliyathane Vaka Sonrası Terminal Temizlik", aciklama: "Enfeksiyon kontrol protokolüne uygun yüzey dezenfeksiyonu ve oda hazırlığı.", oncelik: "YUKSEK", saat: 12 },
        { baslik: "Tıbbi Atık Toplama ve Geçici Depo Transferi", aciklama: "Kırmızı poşet ve kesici-delici kutuların tartım ve lisanslı transfer kaydı.", oncelik: "YUKSEK", saat: 24 },
        { baslik: "İzolasyon Odası Negatif Basınç & Alan Hazırlığı", aciklama: "Yeni hasta kabulü öncesi izolasyon odası ekipman ve hijyen onayı.", oncelik: "ORTA", saat: 24 },
        { baslik: "Poliklinik Bekleme Alanı Dezenfeksiyon Turu", aciklama: "Ortak temas yüzeylerinin periyodik hijyen kontrolü.", oncelik: "DUSUK", saat: 48 },
      ],
    },
  };

  function birimAyristir(baslik) {
    const eslesme = /^\[([^\]]+)\]\s*(.*)$/.exec(baslik || "");
    if (eslesme && HASTANE_BIRIMLERI[eslesme[1]]) {
      return { birim: eslesme[1], temizBaslik: eslesme[2] || baslik };
    }
    return { birim: null, temizBaslik: baslik || "" };
  }

  function korumaliEtiketliMi(g) {
    return String(g?.aciklama || "").includes("[KORUMALI]") || String(g?.baslik || "").includes("[KORUMALI]");
  }

  function korumaliMi(g) {
    if (g?.durum === "IPTAL_EDILDI") return false;
    return korumaliEtiketliMi(g) || (g?.oncelik === "KRITIK" && g?.durum === "DEVAM_EDIYOR");
  }

  function aciklamaTemizle(aciklama) {
    return String(aciklama || "").replace(/\[KORUMALI\]\s*/g, "").trim();
  }

  const COP_KUTUSU_ANAHTAR = "medops_cop_kutusu_v1";

  function copKutusunuOku() {
    try {
      const ham = localStorage.getItem(COP_KUTUSU_ANAHTAR);
      const liste = ham ? JSON.parse(ham) : [];
      return Array.isArray(liste) ? liste : [];
    } catch {
      return [];
    }
  }

  function copKutusunuKaydet(liste) {
    try {
      localStorage.setItem(COP_KUTUSU_ANAHTAR, JSON.stringify(liste.slice(0, 60)));
    } catch {}
    const rozet = document.getElementById("sekme-rozet-silinenler");
    if (rozet) rozet.textContent = liste.length;
  }

  function copKutusunaEkle(gorev, izId = "") {
    if (!gorev) return;
    const liste = copKutusunuOku();
    liste.unshift({
      copId: `cop_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      silinmeZamani: new Date().toISOString(),
      izId,
      gorev,
    });
    copKutusunuKaydet(liste);
    copKutusunuCiz();
  }

  function copKutusunuCiz() {
    const alan = document.getElementById("silinenler-izgara");
    const liste = copKutusunuOku();
    const rozet = document.getElementById("sekme-rozet-silinenler");
    if (rozet) rozet.textContent = liste.length;
    if (!alan) return;

    if (!liste.length) {
      alan.innerHTML = `<div class="bos-sutun">Çöp kutusu boş. Silinen iş emirleri burada görünür ve tek tıkla geri yüklenebilir.</div>`;
      return;
    }

    alan.innerHTML = liste
      .map((kayit) => {
        const g = kayit.gorev || {};
        const { birim, temizBaslik } = birimAyristir(g.baslik);
        return `
          <article class="gorev-karti">
            <div class="kart-ust-satir">
              <div class="kart-ust-sol">
                <span class="uuid-tag">#${htmlKacis(String(g.id || "").slice(0, 8))}</span>
                ${birimRozetiOlustur(birim)}
              </div>
              <div class="kart-ust-sag">
                ${durumRozetiOlustur(g.durum || "BEKLEMEDE")}
                ${oncelikRozetiOlustur(g.oncelik || "ORTA")}
              </div>
            </div>
            <h3 class="gorev-baslik">${htmlKacis(temizBaslik)}</h3>
            <p class="gorev-aciklama">${htmlKacis(aciklamaTemizle(g.aciklama) || "Açıklama girilmemiş.")}</p>
            <div class="kart-alt-meta">
              <span>Silinme: ${htmlKacis(tarihBicimle(kayit.silinmeZamani))}</span>
              ${kayit.izId ? `<span>${htmlKacis(kayit.izId)}</span>` : ""}
            </div>
            <div class="gorev-butonlar">
              <button type="button" class="btn btn-emerald btn-sm" data-cop-geri="${htmlKacis(kayit.copId)}">Geri Yükle</button>
              <button type="button" class="btn btn-rose btn-sm" data-cop-kaldir="${htmlKacis(kayit.copId)}">Kalıcı Kaldır</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  async function silinenGoreviGeriYukle(copId) {
    const liste = copKutusunuOku();
    const kayit = liste.find((x) => x.copId === copId);
    if (!kayit || !kayit.gorev) return;
    const g = kayit.gorev;

    let bitisIso = g.bitis_tarihi;
    if (!bitisIso || new Date(bitisIso).getTime() <= Date.now() + 60000) {
      bitisIso = new Date(Date.now() + 48 * 3600 * 1000).toISOString();
    }

    const res = await istekGonder("/api/v1/gorevler", {
      method: "POST",
      body: {
        baslik: g.baslik,
        aciklama: g.aciklama || "",
        oncelik: g.oncelik || "ORTA",
        bitis_tarihi: bitisIso,
      },
    });

    if (res.basarili && res.veri) {
      const yeniId = res.veri.id;
      if (g.durum === "DEVAM_EDIYOR") {
        await istekGonder(`/api/v1/gorevler/${yeniId}/durum`, { method: "PATCH", body: { yeni_durum: "DEVAM_EDIYOR" } }, true);
      } else if (g.durum === "TAMAMLANDI") {
        await istekGonder(`/api/v1/gorevler/${yeniId}/durum`, { method: "PATCH", body: { yeni_durum: "DEVAM_EDIYOR" } }, true);
        await istekGonder(`/api/v1/gorevler/${yeniId}/durum`, { method: "PATCH", body: { yeni_durum: "TAMAMLANDI" } }, true);
      } else if (g.durum === "IPTAL_EDILDI") {
        await istekGonder(`/api/v1/gorevler/${yeniId}/durum`, { method: "PATCH", body: { yeni_durum: "IPTAL_EDILDI" } }, true);
      }
      const kalan = liste.filter((x) => x.copId !== copId);
      copKutusunuKaydet(kalan);
      copKutusunuCiz();
      await gorevleriYukle(false);
      bildirimGoster("İş Emri Geri Yüklendi", `"${birimAyristir(g.baslik).temizBaslik}" panoya geri alındı.`, "ok", res.izId);
    } else {
      bildirimGoster("Geri Yükleme Başarısız", res.veri?.mesaj || "Kayıt geri yüklenemedi.", "err", res.izId);
    }
  }

  function birimRozetiOlustur(birim) {
    if (!birim || !HASTANE_BIRIMLERI[birim]) return "";
    const b = HASTANE_BIRIMLERI[birim];
    return `<span class="birim-rozet birim-${htmlKacis(birim)}">${htmlKacis(b.ad)}</span>`;
  }

  function durumAdimlariOlustur(durum) {
    if (durum === "IPTAL_EDILDI") {
      return `<div class="durum-adimlari"><span class="adim-oge">Beklemede</span><span class="adim-ok">›</span><span class="adim-oge iptal">✕ İptal Edildi (Terminal)</span></div>`;
    }
    const s1 = durum === "BEKLEMEDE" ? "aktif" : "gecti";
    const s2 = durum === "DEVAM_EDIYOR" ? "aktif" : durum === "TAMAMLANDI" ? "gecti" : "";
    const s3 = durum === "TAMAMLANDI" ? "gecti aktif" : "";
    const l1 = durum === "BEKLEMEDE" ? "● Beklemede" : "✓ Beklemede";
    const l2 = durum === "DEVAM_EDIYOR" ? "● Devam Ediyor" : durum === "TAMAMLANDI" ? "✓ Devam Ediyor" : "Devam Ediyor";
    const l3 = durum === "TAMAMLANDI" ? "✓ Tamamlandı" : "Tamamlandı";
    return `
      <div class="durum-adimlari">
        <span class="adim-oge ${s1}">${l1}</span>
        <span class="adim-ok">›</span>
        <span class="adim-oge ${s2}">${l2}</span>
        <span class="adim-ok">›</span>
        <span class="adim-oge ${s3}">${l3}</span>
      </div>
    `;
  }

  function sayfaBasliginiGuncelle() {
    const baslikEl = document.getElementById("aktif-gorunum-baslik");
    const altEl = document.getElementById("aktif-gorunum-alt");
    if (!baslikEl || !altEl) return;

    const sekme = kokpitDurumu.aktifSekme;
    if (sekme === "operasyon") {
      const b = kokpitDurumu.seciliBirim ? HASTANE_BIRIMLERI[kokpitDurumu.seciliBirim] : null;
      baslikEl.textContent = b ? `İş Emirleri — ${b.ad}` : "İş Emirleri — Tüm Birimler";
      altEl.textContent = b
        ? `${b.ad} birimine ait aktif, bekleyen ve tamamlanmış hastane iş emirleri`
        : "Hastane klinik ve teknik operasyon iş emri yönetimi";
    } else if (sekme === "akis") {
      baslikEl.textContent = "Katman Akışı & Trace İzleyici";
      altEl.textContent = "Canlı 4 halkalı Clean Architecture akışı, TR-... iz kodları ve Domain kural testleri";
    } else if (sekme === "kurallar") {
      baslikEl.textContent = "Domain İş Kuralları & 4×4 Durum Matrisi";
      altEl.textContent = "Durum geçiş kuralları, kilit ve silme koruması doğrulama laboratuvarı";
    } else if (sekme === "mimari") {
      baslikEl.textContent = "Clean Architecture, SOLID & AST Denetimi";
      altEl.textContent = "Bağımlılık yönü analizi, SOLID kod eşleştirmesi ve salt okunur kaynak okuyucu";
    } else if (sekme === "loglar") {
      baslikEl.textContent = "HTTP / JSON İzler & Depo Karşılaştırma";
      altEl.textContent = "SQLite ve In-Memory adaptör geçişi ile tüm istek/yanıt kayıtları";
    }
  }

  function birimSayaclariniGuncelle() {
    const tumu = kokpitDurumu.tumGorevler || [];
    const elTumu = document.getElementById("birim-say-tumu");
    if (elTumu) elTumu.textContent = tumu.length;
    Object.keys(HASTANE_BIRIMLERI).forEach((birimKey) => {
      const el = document.getElementById(`birim-say-${birimKey}`);
      if (el) {
        el.textContent = tumu.filter((g) => birimAyristir(g.baslik).birim === birimKey).length;
      }
    });
  }

  function sablonListesiniDoldur(birimKey) {
    const select = document.getElementById("form-sablon");
    if (!select) return;
    const b = HASTANE_BIRIMLERI[birimKey] || HASTANE_BIRIMLERI.Biyomedikal;
    select.innerHTML =
      `<option value="">— ${htmlKacis(b.ad)} standart iş emri seçin —</option>` +
      b.sablonlar
        .map((s, idx) => `<option value="${idx}">[${htmlKacis(s.oncelik)}] ${htmlKacis(s.baslik)}</option>`)
        .join("");
  }

  function htmlKacis(metin) {
    if (metin === null || metin === undefined) return "";
    return String(metin)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function tarihBicimle(iso) {
    if (!iso) return "Tarih yok";
    const tarih = new Date(iso);
    if (Number.isNaN(tarih.getTime())) return iso;
    return tarih.toLocaleString("tr-TR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function datetimeLocalFormatla(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const dolgu = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${dolgu(d.getMonth() + 1)}-${dolgu(d.getDate())}T${dolgu(d.getHours())}:${dolgu(d.getMinutes())}`;
  }

  function oncelikRozetiOlustur(oncelik) {
    const siniflar = { KRITIK: "kritik", YUKSEK: "yuksek", ORTA: "orta", DUSUK: "dusuk" };
    return `<span class="rozet ${siniflar[oncelik] || "orta"}">${htmlKacis(oncelik)}</span>`;
  }

  function durumRozetiOlustur(durum) {
    const siniflar = { BEKLEMEDE: "warn", DEVAM_EDIYOR: "info", TAMAMLANDI: "ok", IPTAL_EDILDI: "err" };
    return `<span class="rozet ${siniflar[durum] || "info"}">${htmlKacis(durum)}</span>`;
  }

  function uyariModaliKapat() {
    const modal = document.getElementById("uyari-modal");
    if (modal) modal.classList.remove("acik");
  }

  function bildirimGoster(baslik, mesaj, tip = "info", izEtiketi = "") {
    if (tip === "err") {
      const modal = document.getElementById("uyari-modal");
      if (modal) {
        document.getElementById("uyari-modal-baslik").textContent = baslik;
        document.getElementById("uyari-modal-mesaj").textContent = mesaj;
        const traceEl = document.getElementById("uyari-modal-trace");
        if (traceEl) {
          traceEl.textContent = izEtiketi || "DOMAIN_KURALI";
          traceEl.style.display = izEtiketi ? "inline-block" : "none";
        }
        modal.classList.add("acik");
        return;
      }
    }

    const yigin = document.getElementById("bildirim-yigini");
    yigin.innerHTML = "";
    const kart = document.createElement("div");
    kart.className = `bildirim-kart ${tip}`;
    kart.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
        <strong style="font-size:14px">${htmlKacis(baslik)}</strong>
        ${izEtiketi ? `<span class="uuid-tag">${htmlKacis(izEtiketi)}</span>` : ""}
      </div>
      <div style="font-size:13px;color:var(--text-muted);margin-top:4px">${htmlKacis(mesaj)}</div>
    `;
    yigin.prepend(kart);
    setTimeout(() => {
      kart.style.opacity = "0";
      kart.style.transition = "opacity 0.2s ease";
      setTimeout(() => kart.remove(), 220);
    }, 3800);
  }

  async function istekGonder(yol, secenekler = {}, pasif = false) {
    const ayar = { ...secenekler };
    let gonderilenGovde = null;
    if (ayar.body !== undefined) {
      gonderilenGovde = ayar.body;
      if (typeof ayar.body !== "string") {
        ayar.headers = {
          "Content-Type": "application/json",
          ...(ayar.headers || {}),
        };
        ayar.body = JSON.stringify(ayar.body);
      }
    }

    const yanit = await fetch(yol, ayar);
    let veri = null;
    if (yanit.status !== 204) {
      const ham = await yanit.text();
      if (ham) {
        try {
          veri = JSON.parse(ham);
        } catch {
          veri = ham;
        }
      }
    }

    const iz = {
      izId: yanit.headers.get("X-Trace-Id") || "—",
      sureMs: parseFloat(yanit.headers.get("X-Process-Time-Ms") || "0") || 0,
      aktifRepo: yanit.headers.get("X-Active-Repository") || "sqlite",
      depoSinifi: yanit.headers.get("X-Active-Repo-Class") || "SqliteGorevRepository",
      useCase: yanit.headers.get("X-Executed-UseCase") || `${ayar.method || "GET"} ${yol}`,
      domainIstisnaSinifi: yanit.headers.get("X-Domain-Exception"),
      domainHataKodu: yanit.headers.get("X-Domain-Error-Code") || veri?.hata_kodu || null,
      durumKodu: yanit.status,
      metot: ayar.method || "GET",
      yol,
      basarili: yanit.ok,
      istekGovdesi: gonderilenGovde,
      veri,
    };

    if (!pasif) {
      kokpitDurumu.sonIslemIzi = iz;
      katmanAkisiniCanlandir(iz);
      Promise.all([sistemBilgisiYukle(), izKayitlariniYukle(false)]).catch(() => {});
    }

    return iz;
  }

  function beklet(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function katmanAkisiniCanlandir(iz) {
    const mevcutTur = ++kokpitDurumu.animasyonSayaci;
    document.getElementById("akis-ozet-satir").textContent = `${iz.metot} ${iz.yol} -> ${iz.useCase}`;
    document.getElementById("akis-iz-rozeti").textContent = iz.izId;
    document.getElementById("akis-sure-rozet").textContent = `${iz.sureMs.toFixed(2)} ms`;

    const httpRozet = document.getElementById("akis-http-rozet");
    httpRozet.className = `rozet ${iz.basarili ? "ok" : "err"}`;
    httpRozet.textContent = `HTTP ${iz.durumKodu}${iz.domainHataKodu ? ` · ${iz.domainHataKodu}` : ""}`;

    const kisayolKod = document.getElementById("kisayol-iz-kod");
    const kisayolNokta = document.getElementById("kisayol-iz-nokta");
    const navHttp = document.getElementById("nav-son-http");
    if (kisayolKod) kisayolKod.textContent = `${iz.izId} · HTTP ${iz.durumKodu}`;
    if (kisayolNokta) kisayolNokta.classList.toggle("hata", !iz.basarili);
    if (navHttp) navHttp.textContent = `${iz.durumKodu}`;

    // Ana İş Emri Panosundaki Kompakt Yatay Canlı 4 Katman Şeridini Güncelle
    const panoSerit = document.getElementById("pano-canli-akis");
    const panoOzet = document.getElementById("pano-akis-ozet");
    const panoHttp = document.getElementById("pano-akis-http");
    const panoTrace = document.getElementById("pano-akis-trace");
    if (panoSerit) {
      panoSerit.classList.remove("durum-ok", "durum-hata");
      panoSerit.classList.add(iz.basarili ? "durum-ok" : "durum-hata");
    }
    if (panoOzet) panoOzet.textContent = `${iz.metot} ${iz.yol} → ${iz.useCase} (${iz.sureMs.toFixed(1)} ms)`;
    if (panoHttp) {
      panoHttp.className = `rozet ${iz.basarili ? "ok" : "err"}`;
      panoHttp.textContent = `HTTP ${iz.durumKodu}${iz.domainHataKodu ? ` · ${iz.domainHataKodu}` : ""}`;
    }
    if (panoTrace) panoTrace.textContent = iz.izId;

    let zincir;
    if (iz.domainHataKodu) {
      if (iz.domainHataKodu === "GOREV_BULUNAMADI") {
        zincir = [
          { halka: "Presentation", baslik: "4. Presentation: FastAPI Router", bilesen: `${iz.metot} ${iz.yol} · Global Handler`, durum: "ok", etiket: "GEÇTİ" },
          { halka: "Application", baslik: "3. Application: Use Case", bilesen: iz.useCase, durum: "ok", etiket: "GEÇTİ" },
          { halka: "Domain", baslik: "2. Domain: İstisna Fırlatıldı", bilesen: `${iz.domainIstisnaSinifi || "GorevBulunamadiHatasi"}`, durum: "ihlal", etiket: "DURDU" },
          { halka: "Infrastructure", baslik: "1. Infrastructure: Repository", bilesen: `${iz.depoSinifi} (Kayıt Bulunamadı)`, durum: "ok", etiket: "ARANDI" },
        ];
      } else {
        zincir = [
          { halka: "Presentation", baslik: "4. Presentation: FastAPI Router", bilesen: `${iz.metot} ${iz.yol} · Ham İstek Alındı`, durum: "ok", etiket: "GEÇTİ" },
          { halka: "Application", baslik: "3. Application: Use Case", bilesen: iz.useCase, durum: "ok", etiket: "GEÇTİ" },
          { halka: "Domain", baslik: "2. Domain: Gorev İş Kuralı İhlali!", bilesen: `${iz.domainIstisnaSinifi || "DomainHatasi"} (${iz.domainHataKodu})`, durum: "ihlal", etiket: "DURDURDU" },
          { halka: "Infrastructure", baslik: "1. Infrastructure: Repository Adaptörü", bilesen: `${iz.depoSinifi} — Veritabanı Yazımı Engellendi`, durum: "atlandi", etiket: "ENGELLENDİ" },
        ];
      }
    } else if (iz.durumKodu === 422) {
      zincir = [
        { halka: "Presentation", baslik: "4. Presentation: Pydantic Doğrulama", bilesen: "İstek Şeması Uyuşmazlığı (422)", durum: "ihlal", etiket: "RED" },
        { halka: "Application", baslik: "3. Application: Use Case", bilesen: "Çağrılmadı", durum: "atlandi", etiket: "ATLANDI" },
        { halka: "Domain", baslik: "2. Domain: Gorev Entity", bilesen: "Çağrılmadı", durum: "atlandi", etiket: "ATLANDI" },
        { halka: "Infrastructure", baslik: "1. Infrastructure: Repository", bilesen: "Çağrılmadı", durum: "atlandi", etiket: "ATLANDI" },
      ];
    } else {
      zincir = [
        { halka: "Presentation", baslik: "4. Presentation: FastAPI Router", bilesen: `${iz.metot} ${iz.yol}`, durum: "ok", etiket: "OK" },
        { halka: "Application", baslik: "3. Application: Use Case", bilesen: iz.useCase, durum: "ok", etiket: "OK" },
        { halka: "Domain", baslik: "2. Domain: Gorev Entity & İş Kuralı", bilesen: "Tüm iş kuralları ve değişmezler doğrulandı", durum: "ok", etiket: "OK" },
        { halka: "Infrastructure", baslik: "1. Infrastructure: Repository Adaptörü", bilesen: `${iz.depoSinifi} (${iz.aktifRepo})`, durum: "ok", etiket: "YAZILDI/OKUNDU" },
      ];
    }

    const kap = document.getElementById("halka-zincir");
    const okMetinleri = [
      "↓ Pydantic Şema -> UseCase Girdi DTO",
      "↓ UseCase -> Domain Entity / Değer Nesnesi Çağrısı",
      "↓ Soyut GorevRepositoryArayuzu Sözleşmesi (DIP)",
    ];

    kap.innerHTML = zincir
      .map((z, idx) => {
        const kutuHtml = `
          <div class="halka-kutu" id="akis-kutu-${idx}">
            <div class="halka-ust">
              <span class="halka-ad">${htmlKacis(z.baslik)}</span>
              <span class="rozet info" id="akis-rozet-${idx}">BEKLİYOR</span>
            </div>
            <div class="halka-bilesen">${htmlKacis(z.bilesen)}</div>
          </div>
        `;
        return idx < okMetinleri.length
          ? `${kutuHtml}<div class="halka-ok-isaret">${htmlKacis(okMetinleri[idx])}</div>`
          : kutuHtml;
      })
      .join("");

    const domainBaslikHaritasi = {
      GECERSIZ_DURUM_GECISI: "2. Domain · Durum Makinesi",
      KILITLI_GOREV: "2. Domain · Kilit Kuralı",
      KRITIK_GOREV_SILINEMEZ: "2. Domain · Silme Koruması",
      GECMIS_TARIH: "2. Domain · Geçmiş Tarih",
      GECERSIZ_BASLIK: "2. Domain · Başlık Kuralı",
      GOREV_BULUNAMADI: "2. Domain · Kayıt Kontrolü",
    };
    const miniAd2 = document.getElementById("mini-ad-2");
    if (miniAd2) {
      miniAd2.textContent = domainBaslikHaritasi[iz.domainHataKodu] || "2. Domain · Gorev Kuralları";
    }

    const nedenEl = document.getElementById("pano-akis-neden");
    if (nedenEl) {
      if (!iz.basarili) {
        const kuralEtiket = iz.domainIstisnaSinifi || iz.domainHataKodu || `HTTP ${iz.durumKodu}`;
        const mesaj = iz.veri?.mesaj || "İstek Domain kurallarına takıldığı için engellendi.";
        nedenEl.innerHTML = `<strong>Engelleme Nedeni (${htmlKacis(kuralEtiket)}):</strong> ${htmlKacis(mesaj)}`;
        nedenEl.style.display = "block";
      } else {
        nedenEl.style.display = "none";
        nedenEl.innerHTML = "";
      }
    }

    for (let i = 0; i < zincir.length; i++) {
      if (kokpitDurumu.animasyonSayaci !== mevcutTur) return;
      const kutu = document.getElementById(`akis-kutu-${i}`);
      const rozet = document.getElementById(`akis-rozet-${i}`);
      if (!kutu || !rozet) continue;

      kutu.classList.add("animasyon-aktif");
      await beklet(115);
      if (kokpitDurumu.animasyonSayaci !== mevcutTur) return;

      kutu.classList.remove("animasyon-aktif");
      kutu.classList.add(`durum-${zincir[i].durum}`);
      rozet.className = `rozet ${zincir[i].durum === "ok" ? "ok" : zincir[i].durum === "ihlal" ? "err" : "warn"}`;
      rozet.textContent = zincir[i].etiket;

      const miniKutu = document.getElementById(`mini-halka-${i}`);
      const miniDurum = document.getElementById(`mini-durum-${i}`);
      const miniDetay = document.getElementById(`mini-detay-${i}`);
      if (miniKutu) {
        miniKutu.className = `mini-halka ${zincir[i].durum}`;
      }
      if (miniDurum) {
        miniDurum.textContent = zincir[i].etiket;
      }
      if (miniDetay) {
        miniDetay.textContent = zincir[i].bilesen;
        miniDetay.title = zincir[i].bilesen;
      }
    }

    const istisnaKutu = document.getElementById("akis-istisna-alani");
    if (!iz.basarili) {
      istisnaKutu.className = "istisna-kutusu";
      istisnaKutu.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
          <strong style="font-size:12px;color:#be123c">Domain İstisnası -> Global Exception Handler</strong>
          <span class="rozet err">${htmlKacis(iz.domainIstisnaSinifi || "Doğrulama Hatası")} · HTTP ${iz.durumKodu}</span>
        </div>
        <div style="font-size:12px;color:#881337;margin-top:5px">${htmlKacis(iz.veri?.mesaj || "İstek Domain kurallarına takıldı.")}</div>
        <pre class="json-pre">${htmlKacis(JSON.stringify(iz.veri, null, 2))}</pre>
      `;
    } else {
      istisnaKutu.className = "istisna-kutusu basari";
      const ozetVeri = Array.isArray(iz.veri)
        ? { listelenen_gorev_sayisi: iz.veri.length, ornek_ilk_kayit: iz.veri[0] || null }
        : iz.veri || { durum: "HTTP 204 No Content (Silindi)" };
      istisnaKutu.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
          <strong style="font-size:12px;color:#047857">Başarılı Katman Tamamlaması</strong>
          <span class="rozet ok">HTTP ${iz.durumKodu} · ${htmlKacis(iz.depoSinifi)}</span>
        </div>
        <pre class="json-pre">${htmlKacis(JSON.stringify(ozetVeri, null, 2))}</pre>
      `;
    }
  }

  function sekmeGecisYap(sekmeAdi) {
    kokpitDurumu.aktifSekme = sekmeAdi;
    document.querySelectorAll(".sekme-btn").forEach((btn) => {
      btn.classList.toggle("aktif", btn.dataset.sekme === sekmeAdi);
    });
    document.querySelectorAll(".sekme-paneli").forEach((panel) => {
      panel.classList.toggle("aktif", panel.id === `sekme-${sekmeAdi}`);
    });
    sayfaBasliginiGuncelle();

    if (sekmeAdi === "kurallar") {
      fsmSayilariniGuncelle();
      durumMatrisiCiz();
      isKurallariKartlariniCiz();
    } else if (sekmeAdi === "mimari") {
      if (!kokpitDurumu.astRaporu) astDenetimiCalistir(false);
      else siralamaDiyagramiCiz();
    } else if (sekmeAdi === "loglar") {
      depoKarsilastirmaCiz();
      izKayitlariniYukle(true);
    }
  }

  async function sistemBilgisiYukle() {
    const iz = await istekGonder("/api/v1/sistem", {}, true);
    if (!iz.basarili || !iz.veri) return;
    const s = iz.veri;
    kokpitDurumu.sistemBilgisi = s;

    document.getElementById("ust-repo-etiket").textContent = String(s.aktif_repository).toUpperCase();
    document.getElementById("ust-depo-sinifi").textContent = `(${s.depo_sinifi || "SqliteGorevRepository"})`;
    document.getElementById("ust-istek-sayisi").textContent = s.toplam_istek;
    document.getElementById("ust-ihlal-sayisi").textContent = s.domain_ihlal_sayisi;
    document.getElementById("ust-calisma-suresi").textContent = `${Math.round(s.calisma_suresi_sn)}s`;

    const solDepo = document.getElementById("sol-depo-etiket");
    if (solDepo) solDepo.textContent = s.aktif_repository === "memory" ? "In-Memory" : "SQLite";

    document.getElementById("dip-sqlite-btn").classList.toggle("aktif", s.aktif_repository === "sqlite");
    document.getElementById("dip-memory-btn").classList.toggle("aktif", s.aktif_repository === "memory");
  }

  async function mimariOzetYukle() {
    const iz = await istekGonder("/api/v1/mimari/ozet", {}, true);
    if (!iz.basarili || !iz.veri) return;
    kokpitDurumu.mimariOzet = iz.veri;

    const t = iz.veri.test_ozeti;
    if (t) {
      document.getElementById("ust-test-ozeti").textContent =
        `${t.test_dosyasi} Dosya / ${t.test_fonksiyonu} Fonksiyon Yeşil`;
    }

    katmanDizinYapisiCiz();
    solidKartlariniCiz();
    isKurallariKartlariniCiz();
    durumMatrisiCiz();
    depoKarsilastirmaCiz();
  }

  async function depoAdaptoruDegistir(hedefRepo) {
    const iz = await istekGonder("/api/v1/sistem/depo-degistir", {
      method: "POST",
      body: { repo_tipi: hedefRepo },
    });
    if (iz.basarili && iz.veri) {
      bildirimGoster("DIP Adaptörü Değiştirildi", iz.veri.mesaj, "ok", iz.izId);
      await Promise.all([gorevleriYukle(false), mimariOzetYukle(), sistemBilgisiYukle()]);
    } else {
      bildirimGoster("Depo Hatası", iz.veri?.mesaj || "Adaptör değiştirilemedi.", "err", iz.izId);
    }
  }

  async function gorevleriYukle(sadeceFiltre = false) {
    const arama = document.getElementById("filtre-arama").value.trim();
    const durumFiltre = document.getElementById("filtre-durum").value;
    const oncelikFiltre = document.getElementById("filtre-oncelik").value;

    const params = new URLSearchParams();
    if (durumFiltre) params.set("durum", durumFiltre);
    if (oncelikFiltre) params.set("oncelik", oncelikFiltre);
    if (arama) params.set("arama", arama);
    const qs = params.toString();

    const tumIz = await istekGonder("/api/v1/gorevler", {}, Boolean(qs) || sadeceFiltre);
    if (tumIz.basarili && Array.isArray(tumIz.veri)) {
      kokpitDurumu.tumGorevler = tumIz.veri;
    }

    if (qs) {
      const filtreIz = await istekGonder(`/api/v1/gorevler?${qs}`, {}, false);
      kokpitDurumu.gorunenGorevler =
        filtreIz.basarili && Array.isArray(filtreIz.veri) ? filtreIz.veri : [];
    } else {
      kokpitDurumu.gorunenGorevler = kokpitDurumu.tumGorevler;
    }

    if (kokpitDurumu.seciliBirim) {
      kokpitDurumu.gorunenGorevler = kokpitDurumu.gorunenGorevler.filter(
        (g) => birimAyristir(g.baslik).birim === kokpitDurumu.seciliBirim
      );
    }

    kpiSayaclariniGuncelle();
    birimSayaclariniGuncelle();
    kanbanVeListeCiz();
    fsmSayilariniGuncelle();
    if (kokpitDurumu.cekmeceGorevId) {
      const mevcut = kokpitDurumu.tumGorevler.find((g) => g.id === kokpitDurumu.cekmeceGorevId);
      if (mevcut) gorevDetayCekmecesiAc(mevcut.id, false);
    }
  }

  function kpiSayaclariniGuncelle() {
    const liste = kokpitDurumu.tumGorevler;
    const say = (d) => liste.filter((g) => g.durum === d).length;
    document.getElementById("kpi-toplam").textContent = liste.length;
    document.getElementById("kpi-beklemede").textContent = say("BEKLEMEDE");
    document.getElementById("kpi-devam").textContent = say("DEVAM_EDIYOR");
    document.getElementById("kpi-tamamlandi").textContent = say("TAMAMLANDI");
    document.getElementById("kpi-iptal").textContent = say("IPTAL_EDILDI");
    document.getElementById("sekme-rozet-gorev").textContent = liste.length;
  }

  function gorevKartButonlari(g) {
    const parcalar = [];
    if (g.izinli_gecisler.includes("DEVAM_EDIYOR")) {
      parcalar.push(`<button type="button" class="btn btn-cyan btn-sm" data-islem="durum" data-id="${htmlKacis(g.id)}" data-hedef="DEVAM_EDIYOR">İşleme Al (Başlat)</button>`);
    }
    if (g.izinli_gecisler.includes("TAMAMLANDI")) {
      parcalar.push(`<button type="button" class="btn btn-emerald btn-sm" data-islem="durum" data-id="${htmlKacis(g.id)}" data-hedef="TAMAMLANDI">Tamamla</button>`);
    }
    if (g.izinli_gecisler.includes("BEKLEMEDE")) {
      parcalar.push(`<button type="button" class="btn btn-amber btn-sm" data-islem="durum" data-id="${htmlKacis(g.id)}" data-hedef="BEKLEMEDE">Beklemeye Al</button>`);
    }
    if (g.izinli_gecisler.includes("IPTAL_EDILDI")) {
      parcalar.push(`<button type="button" class="btn btn-sm" data-islem="durum" data-id="${htmlKacis(g.id)}" data-hedef="IPTAL_EDILDI">İptal</button>`);
    }

    if (g.durum === "BEKLEMEDE") {
      parcalar.push(`<button type="button" class="btn btn-amber btn-sm" data-islem="durum" data-id="${htmlKacis(g.id)}" data-hedef="TAMAMLANDI">Atlamayı Dene (400)</button>`);
    }
    if (g.durum === "IPTAL_EDILDI") {
      parcalar.push(`<button type="button" class="btn btn-amber btn-sm" data-islem="durum" data-id="${htmlKacis(g.id)}" data-hedef="DEVAM_EDIYOR">Yeniden Başlat (400)</button>`);
    }

    if (g.durum === "TAMAMLANDI") {
      parcalar.push(`<button type="button" class="btn btn-amber btn-sm" data-islem="durum" data-id="${htmlKacis(g.id)}" data-hedef="DEVAM_EDIYOR" title="Tamamlanmış görev tekrar Devam Ediyor veya Beklemede yapılamaz (HTTP 400)">Geri Açmayı Dene (400)</button>`);
      parcalar.push(`<button type="button" class="btn btn-amber btn-sm" data-islem="kilit" data-id="${htmlKacis(g.id)}" title="Tamamlanmış kayıt salt okunurdur — düzenleme engellenir (HTTP 400)">Düzenlemeyi Dene (400)</button>`);
    } else {
      parcalar.push(`<button type="button" class="btn btn-sm" data-islem="duzenle" data-id="${htmlKacis(g.id)}">Düzenle</button>`);
    }
    const silYazi = korumaliMi(g) ? "Silmeyi Dene (400)" : "Sil";
    parcalar.push(`<button type="button" class="btn btn-rose btn-sm" data-islem="sil" data-id="${htmlKacis(g.id)}">${silYazi}</button>`);

    return parcalar.join("");
  }

  function kanbanVeListeCiz() {
    const aktifDurumFiltre = document.getElementById("filtre-durum").value;
    const sutunlar = {
      DEVAM_EDIYOR: { bolum: document.getElementById("bolum-devam"), kutu: document.getElementById("sutun-devam"), sayac: document.getElementById("sutun-say-devam") },
      BEKLEMEDE: { bolum: document.getElementById("bolum-beklemede"), kutu: document.getElementById("sutun-beklemede"), sayac: document.getElementById("sutun-say-beklemede") },
      TAMAMLANDI: { bolum: document.getElementById("bolum-tamamlandi"), kutu: document.getElementById("sutun-tamamlandi"), sayac: document.getElementById("sutun-say-tamamlandi") },
      IPTAL_EDILDI: { bolum: document.getElementById("bolum-iptal"), kutu: document.getElementById("sutun-iptal"), sayac: document.getElementById("sutun-say-iptal") },
    };

    Object.keys(sutunlar).forEach((d) => {
      const gorevler = kokpitDurumu.gorunenGorevler.filter((g) => g.durum === d);
      sutunlar[d].sayac.textContent = gorevler.length;
      if (sutunlar[d].bolum) {
        const gizle = Boolean(aktifDurumFiltre) && aktifDurumFiltre !== d;
        sutunlar[d].bolum.style.display = gizle ? "none" : "block";
      }
      if (!gorevler.length) {
        sutunlar[d].kutu.innerHTML = `<div class="bos-sutun">Bu durumda kayıtlı iş emri bulunmuyor.</div>`;
        return;
      }

      sutunlar[d].kutu.innerHTML = gorevler
        .map((g) => {
          const { birim, temizBaslik } = birimAyristir(g.baslik);
          const koruma =
            g.durum === "TAMAMLANDI"
              ? `${korumaliEtiketliMi(g) ? `<span class="rozet err">KORUMALI</span>` : ""}<span class="rozet ok">KİLİTLİ</span>`
              : g.durum === "IPTAL_EDILDI"
              ? `<span class="rozet err">TERMİNAL</span>`
              : korumaliMi(g)
              ? `<span class="rozet err">KORUMALI</span>`
              : "";
          return `
            <article class="gorev-karti">
              <div class="kart-ust-satir">
                <div class="kart-ust-sol">
                  <span class="uuid-tag">#${htmlKacis(g.id.slice(0, 8))}</span>
                  ${birimRozetiOlustur(birim)}
                </div>
                <div class="kart-ust-sag">
                  ${koruma}
                  ${oncelikRozetiOlustur(g.oncelik)}
                </div>
              </div>
              <h3 class="gorev-baslik" data-islem="detay" data-id="${htmlKacis(g.id)}">${htmlKacis(temizBaslik)}</h3>
              <p class="gorev-aciklama">${htmlKacis(aciklamaTemizle(g.aciklama) || "Açıklama girilmemiş.")}</p>
              ${durumAdimlariOlustur(g.durum)}
              <div class="kart-alt-meta">
                <span>Hedef Bitiş: ${htmlKacis(tarihBicimle(g.bitis_tarihi))}</span>
                ${
                  korumaliMi(g)
                    ? `<span class="silme-durum silinemez">Silinemez (Korumalı)</span>`
                    : `<span class="silme-durum silinebilir">Silinebilir</span>`
                }
              </div>
              <div class="gorev-butonlar">${gorevKartButonlari(g)}</div>
            </article>
          `;
        })
        .join("");
    });

    const govde = document.getElementById("liste-govde");
    if (!kokpitDurumu.gorunenGorevler.length) {
      govde.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-dim);padding:24px">Kayıtlı iş emri yok. Üst çubuktan "+ Yeni İş Emri" veya "5 Örnek İş Emri" kullanabilirsiniz.</td></tr>`;
    } else {
      govde.innerHTML = kokpitDurumu.gorunenGorevler
        .map((g) => {
          const { birim, temizBaslik } = birimAyristir(g.baslik);
          return `
          <tr>
            <td><span class="uuid-tag">#${htmlKacis(g.id.slice(0, 8))}</span></td>
            <td>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:2px">
                ${birimRozetiOlustur(birim)}
                <strong style="cursor:pointer" data-islem="detay" data-id="${htmlKacis(g.id)}">${htmlKacis(temizBaslik)}</strong>
              </div>
              <div style="font-size:11.5px;color:var(--text-muted)">${htmlKacis(aciklamaTemizle(g.aciklama) || "—")}</div>
            </td>
            <td>${durumRozetiOlustur(g.durum)}</td>
            <td>${oncelikRozetiOlustur(g.oncelik)}</td>
            <td style="font-family:var(--font-mono);font-size:11.5px">${htmlKacis(tarihBicimle(g.bitis_tarihi))}</td>
            <td><div style="display:flex;gap:4px;flex-wrap:wrap">${gorevKartButonlari(g)}</div></td>
          </tr>
        `;
        })
        .join("");
    }
  }

  async function hazirDemoCalistir(demoTipi) {
    const simdi = new Date();
    const yarin = new Date(simdi.getTime() + 48 * 3600 * 1000).toISOString();
    const gecmis = new Date(simdi.getTime() - 24 * 3600 * 1000).toISOString();

    if (demoTipi === "olustur_201") {
      const iz = await istekGonder("/api/v1/gorevler", {
        method: "POST",
        body: {
          baslik: "[Biyomedikal] Defibrilatör Periyodik Kalibrasyon Onayı",
          aciklama: "Acil servis defibrilatör cihazının 6 aylık enerji çıkış testi ve teknik onay kaydı.",
          oncelik: "YUKSEK",
          bitis_tarihi: yarin,
        },
      });
      if (iz.basarili) {
        bildirimGoster("Senaryo 1 Başarılı (HTTP 201)", "Hastane iş emri 4 katmandan geçerek kaydedildi.", "ok", iz.izId);
        await gorevleriYukle(true);
      }
      return;
    }

    if (demoTipi === "gecmis_tarih_422") {
      const iz = await istekGonder("/api/v1/gorevler", {
        method: "POST",
        body: {
          baslik: "[Tesis] Acil Jeneratör Geçmiş Tarihli Kayıt Denemesi",
          aciklama: "BitisTarihi değer nesnesi geçmiş zamana iş emri açılmasını reddeder.",
          oncelik: "ORTA",
          bitis_tarihi: gecmis,
        },
      });
      bildirimGoster(
        `Senaryo 5: Domain Engelledi (HTTP ${iz.durumKodu})`,
        iz.veri?.mesaj || "Geçmiş tarih reddedildi.",
        "err",
        iz.izId
      );
      return;
    }

    if (demoTipi === "sicrama_400") {
      const gecici = await istekGonder("/api/v1/gorevler", {
        method: "POST",
        body: { baslik: "[Sterilizasyon] Otoklav Çevrim Doğrulama Talebi", oncelik: "ORTA", bitis_tarihi: yarin },
      }, true);
      const id = gecici.veri.id;
      const iz = await istekGonder(`/api/v1/gorevler/${id}/durum`, {
        method: "PATCH",
        body: { yeni_durum: "TAMAMLANDI" },
      });
      await istekGonder(`/api/v1/gorevler/${id}`, { method: "DELETE" }, true);
      bildirimGoster(
        `Senaryo 2: Durum Makinesi Engelledi (HTTP ${iz.durumKodu})`,
        iz.veri?.mesaj || "BEKLEMEDE doğrudan TAMAMLANDI olamaz.",
        "err",
        iz.izId
      );
      return;
    }

    if (demoTipi === "kilit_400") {
      const gecici = await istekGonder("/api/v1/gorevler", {
        method: "POST",
        body: { baslik: "[Eczane] Soğuk Zincir İlaç Miat Denetimi", oncelik: "YUKSEK", bitis_tarihi: yarin },
      }, true);
      const id = gecici.veri.id;
      await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "DEVAM_EDIYOR" } }, true);
      await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "TAMAMLANDI" } }, true);

      const iz = await istekGonder(`/api/v1/gorevler/${id}`, {
        method: "PUT",
        body: { baslik: "[Eczane] Kilitli Kaydı Zorla Değiştir" },
      });
      await istekGonder(`/api/v1/gorevler/${id}`, { method: "DELETE" }, true);
      bildirimGoster(
        `Senaryo 3: Kilit Kuralı Devrede (HTTP ${iz.durumKodu})`,
        iz.veri?.mesaj || "Tamamlanmış iş emri salt okunurdur.",
        "err",
        iz.izId
      );
      return;
    }

    if (demoTipi === "kritik_sil_400") {
      const gecici = await istekGonder("/api/v1/gorevler", {
        method: "POST",
        body: { baslik: "[Biyomedikal] Yoğun Bakım Monitör Acil Arızası", oncelik: "KRITIK", bitis_tarihi: yarin },
      }, true);
      const id = gecici.veri.id;
      await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "DEVAM_EDIYOR" } }, true);

      const iz = await istekGonder(`/api/v1/gorevler/${id}`, { method: "DELETE" });
      await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "IPTAL_EDILDI" } }, true);
      await istekGonder(`/api/v1/gorevler/${id}`, { method: "DELETE" }, true);
      bildirimGoster(
        `Senaryo 4: Kritik Silme Koruması (HTTP ${iz.durumKodu})`,
        iz.veri?.mesaj || "KRITIK + DEVAM_EDIYOR iş emri silinemez.",
        "err",
        iz.izId
      );
    }
  }

  function baypasModuGuncelle(aktif) {
    kokpitDurumu.baypasAktif = aktif;
    const kutu = document.getElementById("baypas-kutu");
    const aciklama = document.getElementById("baypas-aciklama");
    const form = document.getElementById("gorev-form");
    const baslikInput = document.getElementById("form-baslik");
    const zehirSerit = document.getElementById("zehirli-payload-seridi");

    kutu.classList.toggle("aktif", aktif);
    form.setAttribute("novalidate", "novalidate");
    baslikInput.removeAttribute("minlength");
    baslikInput.removeAttribute("maxlength");
    baslikInput.removeAttribute("required");
    if (aktif) {
      aciklama.textContent = "AÇIK: Hızlı hatalı veri doldurma kısayolları etkin! Tüm doğrulamalar doğrudan Domain katmanında yapılır.";
      zehirSerit.style.display = "flex";
    } else {
      aciklama.textContent = "Tüm form gönderimleri doğrudan API + Domain katmanına gider (tarayıcı baloncuğu kapalı).";
      zehirSerit.style.display = "none";
    }
  }

  function gorevModalAc(gorevId = null) {
    const modal = document.getElementById("gorev-modal");
    const temizleSarici = document.getElementById("tarih-temizle-sarici");
    const temizleChk = document.getElementById("form-tarih-temizle");

    const korumaSarici = document.getElementById("koruma-secim-sarici");
    const birimSatir = document.getElementById("birim-sablon-satir");

    if (gorevId) {
      const g = kokpitDurumu.tumGorevler.find((x) => x.id === gorevId);
      if (!g) return;
      document.getElementById("modal-baslik").textContent = "İş Emrini Düzenle";
      document.getElementById("form-gorev-id").value = g.id;
      document.getElementById("form-baslik").value = g.baslik;
      document.getElementById("form-aciklama").value = aciklamaTemizle(g.aciklama);
      document.getElementById("form-oncelik").value = g.oncelik;
      document.getElementById("form-bitis").value = datetimeLocalFormatla(g.bitis_tarihi);
      if (korumaSarici) korumaSarici.style.display = "none";
      if (birimSatir) birimSatir.style.display = "none";
      temizleSarici.style.display = "flex";
      temizleChk.checked = false;
    } else {
      document.getElementById("modal-baslik").textContent = "Yeni İş Emri Oluştur";
      document.getElementById("form-gorev-id").value = "";
      document.getElementById("form-baslik").value = "";
      document.getElementById("form-aciklama").value = "";
      document.getElementById("form-oncelik").value = "ORTA";
      document.getElementById("form-bitis").value = "";
      const korumaChk = document.getElementById("form-korumali");
      if (korumaChk) korumaChk.checked = false;
      if (korumaSarici) korumaSarici.style.display = "flex";
      if (birimSatir) birimSatir.style.display = "grid";
      temizleSarici.style.display = "none";
      temizleChk.checked = false;
    }
    baypasModuGuncelle(kokpitDurumu.baypasAktif);
    modal.classList.add("acik");
  }

  function gorevModalKapat() {
    document.getElementById("gorev-modal").classList.remove("acik");
  }

  async function gorevFormuGonder(e) {
    e.preventDefault();
    const id = document.getElementById("form-gorev-id").value.trim();
    const seciliBirim = document.getElementById("form-birim")?.value || "";
    let baslik = document.getElementById("form-baslik").value;
    if (!id && seciliBirim && baslik.trim().length >= 3 && !/^\[[^\]]+\]/.test(baslik.trim())) {
      baslik = `[${seciliBirim}] ${baslik.trim()}`;
    }
    const hamAciklama = aciklamaTemizle(document.getElementById("form-aciklama").value);
    const mevcutKayit = id ? kokpitDurumu.tumGorevler.find((x) => x.id === id) : null;
    const korumaliOlsun = id
      ? korumaliEtiketliMi(mevcutKayit)
      : Boolean(document.getElementById("form-korumali")?.checked);
    const aciklama = korumaliOlsun ? `[KORUMALI] ${hamAciklama}`.trim() : hamAciklama;
    const oncelik = document.getElementById("form-oncelik").value;
    const hamBitis = document.getElementById("form-bitis").value;
    const bitisIso = hamBitis ? new Date(hamBitis).toISOString() : null;

    if (id) {
      const temizle = document.getElementById("form-tarih-temizle").checked;
      const iz = await istekGonder(`/api/v1/gorevler/${encodeURIComponent(id)}`, {
        method: "PUT",
        body: {
          baslik,
          aciklama,
          oncelik,
          bitis_tarihi: temizle ? null : bitisIso,
          bitis_tarihini_temizle: temizle,
        },
      });
      if (iz.basarili) {
        gorevModalKapat();
        bildirimGoster("Görev Güncellendi", iz.veri.baslik, "ok", iz.izId);
        await gorevleriYukle(false);
      } else {
        bildirimGoster(`Domain Reddetti (${iz.domainHataKodu || iz.durumKodu})`, iz.veri?.mesaj || "Güncelleme engellendi.", "err", iz.izId);
      }
      return;
    }

    const iz = await istekGonder("/api/v1/gorevler", {
      method: "POST",
      body: { baslik, aciklama, oncelik, bitis_tarihi: bitisIso },
    });
    if (iz.basarili) {
      gorevModalKapat();
      bildirimGoster("Görev Oluşturuldu", iz.veri.baslik, "ok", iz.izId);
      await gorevleriYukle(false);
    } else {
      bildirimGoster(`Domain Reddetti (${iz.domainHataKodu || iz.durumKodu})`, iz.veri?.mesaj || "Oluşturma engellendi.", "err", iz.izId);
    }
  }

  function gorevDetayCekmecesiAc(gorevId, acikTut = true) {
    const g = kokpitDurumu.tumGorevler.find((x) => x.id === gorevId);
    if (!g) return;
    kokpitDurumu.cekmeceGorevId = g.id;
    document.getElementById("cekmece-baslik").textContent = g.baslik;
    document.getElementById("cekmece-id").textContent = g.id;
    document.getElementById("cekmece-icerik").innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${durumRozetiOlustur(g.durum)}
        ${oncelikRozetiOlustur(g.oncelik)}
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:8px;padding:10px;font-size:12.5px">
        ${htmlKacis(aciklamaTemizle(g.aciklama) || "Açıklama girilmemiş.")}
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap">${gorevKartButonlari(g)}</div>
      <div>
        <strong style="font-size:11px;color:var(--text-muted)">GÖREV YANITI (GorevYaniti DTO)</strong>
        <pre class="json-pre">${htmlKacis(JSON.stringify(g, null, 2))}</pre>
      </div>
    `;
    if (acikTut) document.getElementById("gorev-cekmece").classList.add("acik");
  }

  // SEKME 2: İŞ KURALLARI & 4x4 DURUM MATRİSİ
  function fsmSayilariniGuncelle() {
    const liste = kokpitDurumu.tumGorevler;
    const say = (d) => liste.filter((g) => g.durum === d).length;
    document.getElementById("fsm-say-beklemede").textContent = `${say("BEKLEMEDE")} görev`;
    document.getElementById("fsm-say-devam").textContent = `${say("DEVAM_EDIYOR")} görev`;
    document.getElementById("fsm-say-tamamlandi").textContent = `${say("TAMAMLANDI")} görev`;
    document.getElementById("fsm-say-iptal").textContent = `${say("IPTAL_EDILDI")} görev`;
  }

  function isKurallariKartlariniCiz() {
    const kurallar = kokpitDurumu.mimariOzet?.is_kurallari || [];
    const izgara = document.getElementById("is-kurallari-izgara");
    const dogrulanan = Object.values(kokpitDurumu.kuralSonuclari).filter((s) => s && s.basarili).length;
    document.getElementById("lab-durum-sayac").textContent = `${dogrulanan} / ${kurallar.length || 5} Kural Doğrulandı`;

    izgara.innerHTML = kurallar
      .map((k) => {
        const sonuc = kokpitDurumu.kuralSonuclari[k.kural_no];
        const sonucAlani = sonuc
          ? `
            <div style="background:var(--bg-code);border:1px solid var(--border);border-radius:8px;padding:8px;font-family:var(--font-mono);font-size:11px">
              <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap">
                <span class="rozet ${sonuc.basarili ? "ok" : "err"}">HTTP ${sonuc.durumKodu} · ${htmlKacis(sonuc.hataKodu)}</span>
                <span style="color:var(--cyan)">${htmlKacis(sonuc.izId)} · ${sonuc.sureMs.toFixed(2)} ms</span>
              </div>
              <pre class="json-pre" style="max-height:110px">${htmlKacis(JSON.stringify(sonuc.yanit, null, 2))}</pre>
            </div>
          `
          : `<div style="font-size:11px;color:var(--text-dim);font-family:var(--font-mono)">Beklenen: HTTP ${k.http_kod} ${htmlKacis(k.hata_kodu)}</div>`;

        return `
          <article class="kural-karti">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
              <strong style="font-size:13px">Kural ${k.kural_no}: ${htmlKacis(k.baslik)}</strong>
              <span class="rozet err">${htmlKacis(k.hata_sinifi)}</span>
            </div>
            <p style="margin:0;font-size:12px;color:var(--text-muted)">${htmlKacis(k.aciklama)}</p>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-sm" data-kod-ac="${htmlKacis(k.dosya)}" style="color:var(--cyan)">${htmlKacis(k.dosya)}</button>
              <button type="button" class="btn btn-cyan btn-sm" data-kural-test="${k.kural_no}">Canlı Test Et</button>
            </div>
            ${sonucAlani}
          </article>
        `;
      })
      .join("");
  }

  async function kuralCanliTestEt(kuralNo) {
    const simdi = new Date();
    const yarin = new Date(simdi.getTime() + 48 * 3600 * 1000).toISOString();
    const gecmis = new Date(simdi.getTime() - 24 * 3600 * 1000).toISOString();

    let iz;
    if (kuralNo === 1) {
      iz = await istekGonder("/api/v1/gorevler", {
        method: "POST",
        body: { baslik: "Kural 1 Geçmiş Tarih Testi", bitis_tarihi: gecmis, oncelik: "YUKSEK" },
      });
    } else if (kuralNo === 2) {
      const g = await istekGonder("/api/v1/gorevler", {
        method: "POST",
        body: { baslik: "Kural 2 Durum Sıçrama Testi", bitis_tarihi: yarin },
      }, true);
      iz = await istekGonder(`/api/v1/gorevler/${g.veri.id}/durum`, {
        method: "PATCH",
        body: { yeni_durum: "TAMAMLANDI" },
      });
      await istekGonder(`/api/v1/gorevler/${g.veri.id}`, { method: "DELETE" }, true);
    } else if (kuralNo === 3) {
      const g = await istekGonder("/api/v1/gorevler", {
        method: "POST",
        body: { baslik: "Kural 3 Kilit Testi", bitis_tarihi: yarin },
      }, true);
      const id = g.veri.id;
      await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "DEVAM_EDIYOR" } }, true);
      await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "TAMAMLANDI" } }, true);
      iz = await istekGonder(`/api/v1/gorevler/${id}`, {
        method: "PUT",
        body: { baslik: "Kilitli Güncelleme Denemesi" },
      });
      await istekGonder(`/api/v1/gorevler/${id}`, { method: "DELETE" }, true);
    } else if (kuralNo === 4) {
      const g = await istekGonder("/api/v1/gorevler", {
        method: "POST",
        body: { baslik: "Kural 4 Kritik Silme Testi", oncelik: "KRITIK", bitis_tarihi: yarin },
      }, true);
      const id = g.veri.id;
      await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "DEVAM_EDIYOR" } }, true);
      iz = await istekGonder(`/api/v1/gorevler/${id}`, { method: "DELETE" });
      await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "IPTAL_EDILDI" } }, true);
      await istekGonder(`/api/v1/gorevler/${id}`, { method: "DELETE" }, true);
    } else {
      iz = await istekGonder("/api/v1/gorevler", {
        method: "POST",
        body: { baslik: "ab" },
      });
    }

    const kural = (kokpitDurumu.mimariOzet?.is_kurallari || []).find((x) => x.kural_no === kuralNo);
    const basarili = kural && iz.durumKodu === kural.http_kod && iz.domainHataKodu === kural.hata_kodu;

    kokpitDurumu.kuralSonuclari[kuralNo] = {
      basarili: Boolean(basarili),
      durumKodu: iz.durumKodu,
      hataKodu: iz.domainHataKodu || `HTTP_${iz.durumKodu}`,
      izId: iz.izId,
      sureMs: iz.sureMs,
      yanit: iz.veri,
    };

    isKurallariKartlariniCiz();
    bildirimGoster(
      basarili ? `Kural ${kuralNo} Doğrulandı` : `Kural ${kuralNo} Sonucu`,
      `HTTP ${iz.durumKodu} (${iz.domainHataKodu || "—"})`,
      basarili ? "ok" : "err",
      iz.izId
    );
  }

  function durumMatrisiCiz() {
    const hucreler = kokpitDurumu.mimariOzet?.durum_matrisi || [];
    const durumlar = ["BEKLEMEDE", "DEVAM_EDIYOR", "TAMAMLANDI", "IPTAL_EDILDI"];
    const alan = document.getElementById("matris-tablo-alani");
    if (!hucreler.length) {
      alan.innerHTML = `<div style="color:var(--text-dim);font-size:12px">Matris yükleniyor...</div>`;
      return;
    }

    const satirlar = durumlar
      .map((kaynak) => {
        const sutunlar = durumlar
          .map((hedef) => {
            const h = hucreler.find((x) => x.kaynak === kaynak && x.hedef === hedef);
            const sinif = h?.izinli ? "izinli" : "yasak";
            const yazi = h?.izinli ? "İZİNLİ (200)" : "YASAK (400)";
            return `
              <td>
                <button type="button" class="matris-hucre ${sinif}" data-matris-kaynak="${kaynak}" data-matris-hedef="${hedef}" title="${htmlKacis(h?.kural_aciklamasi || "")}">
                  <span style="font-weight:800">${yazi}</span>
                  <span style="font-size:9.5px;opacity:0.85">Canlı Test Et</span>
                </button>
              </td>
            `;
          })
          .join("");
        return `<tr><th>${kaynak}</th>${sutunlar}</tr>`;
      })
      .join("");

    alan.innerHTML = `
      <table class="matris-tablo">
        <thead>
          <tr>
            <th>Kaynak \\ Hedef</th>
            ${durumlar.map((d) => `<th>${d}</th>`).join("")}
          </tr>
        </thead>
        <tbody>${satirlar}</tbody>
      </table>
    `;
  }

  async function matrisHucresiTestEt(kaynak, hedef) {
    const yarin = new Date(Date.now() + 48 * 3600 * 1000).toISOString();
    const gecici = await istekGonder("/api/v1/gorevler", {
      method: "POST",
      body: { baslik: `Matris Testi ${kaynak}->${hedef}`, bitis_tarihi: yarin },
    }, true);
    const id = gecici.veri.id;

    if (kaynak === "DEVAM_EDIYOR") {
      await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "DEVAM_EDIYOR" } }, true);
    } else if (kaynak === "TAMAMLANDI") {
      await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "DEVAM_EDIYOR" } }, true);
      await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "TAMAMLANDI" } }, true);
    } else if (kaynak === "IPTAL_EDILDI") {
      await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "IPTAL_EDILDI" } }, true);
    }

    const testIz = await istekGonder(`/api/v1/gorevler/${id}/durum`, {
      method: "PATCH",
      body: { yeni_durum: hedef },
    });
    await istekGonder(`/api/v1/gorevler/${id}`, { method: "DELETE" }, true);

    const kutu = document.getElementById("matris-sonuc-kutusu");
    kutu.innerHTML = `
      <div class="istisna-kutusu ${testIz.basarili ? "basari" : ""}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <strong style="font-size:12px">${htmlKacis(kaynak)} -&gt; ${htmlKacis(hedef)}</strong>
          <span class="rozet ${testIz.basarili ? "ok" : "err"}">HTTP ${testIz.durumKodu} · ${htmlKacis(testIz.domainHataKodu || "BAŞARILI")} · ${testIz.sureMs.toFixed(2)} ms</span>
        </div>
        <pre class="json-pre">${htmlKacis(JSON.stringify(testIz.veri, null, 2))}</pre>
      </div>
    `;
  }

  // SEKME 3: CLEAN ARCHITECTURE, SOLID & CANLI AST
  function katmanDizinYapisiCiz() {
    const harita = kokpitDurumu.mimariOzet?.katman_haritasi || [];
    document.getElementById("katman-dizin-izgara").innerHTML = harita
      .map(
        (k) => `
        <div class="dizin-kart">
          <strong style="font-size:12.5px;color:var(--cyan)">${htmlKacis(k.baslik)}</strong>
          <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-main);margin:6px 0">
            ${k.alt_dizinler.map((d) => `├── ${htmlKacis(k.yol + d)}`).join("<br>")}
          </div>
          <div style="font-size:11px;color:var(--text-muted)">${htmlKacis(k.bagimlilik)}</div>
        </div>
      `
      )
      .join("");
  }

  function solidKartlariniCiz() {
    const solid = kokpitDurumu.mimariOzet?.solid_prensipleri || [];
    document.getElementById("solid-izgara").innerHTML = solid
      .map(
        (s) => `
        <button type="button" class="solid-kart" data-kod-ac="${htmlKacis(s.dosya)}">
          <span class="solid-harf">${htmlKacis(s.harf)}</span>
          <div style="font-size:12px;font-weight:700">${htmlKacis(s.ilke)}</div>
          <div style="font-size:11px;color:var(--cyan);font-family:var(--font-mono);margin-top:3px">${htmlKacis(s.bilesen)}</div>
          <div style="font-size:11px;color:var(--text-muted);margin-top:4px">${htmlKacis(s.aciklama)}</div>
        </button>
      `
      )
      .join("");
  }

  function halkaDosyalariniGoster(katman) {
    const r = kokpitDurumu.astRaporu;
    const kutu = document.getElementById("halka-secim-bilgisi");
    const katmanOzet = r?.katmanlar?.find((x) => x.katman === katman);
    const dosyalar = (r?.dosyalar || []).filter((x) => x.katman === katman);

    kutu.innerHTML = `
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:8px;padding:10px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <strong style="color:var(--cyan);text-transform:uppercase">${htmlKacis(katman)} Katmanı</strong>
          <span class="rozet ok">${katmanOzet ? `${katmanOzet.dosya_sayisi} dosya · ${katmanOzet.ihlal_sayisi} ihlal` : "Taranıyor"}</span>
        </div>
        <div style="margin-bottom:8px">${htmlKacis(katmanOzet?.kural || "")}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${dosyalar.map((d) => `<button type="button" class="btn btn-sm" data-kod-ac="${htmlKacis(d.dosya)}">${htmlKacis(d.dosya)}</button>`).join("")}
        </div>
      </div>
    `;
  }

  function siralamaDiyagramiCiz() {
    const alan = document.getElementById("siralama-svg-alani");
    const altBaslik = document.getElementById("siralama-alt-baslik");
    const sonIz = kokpitDurumu.sonIslemIzi || kokpitDurumu.izKayitlari[0] || null;

    let ihlal = false;
    let endpoint = "POST /api/v1/gorevler";
    let useCase = "GorevOlusturUseCase";
    let depo = kokpitDurumu.sistemBilgisi?.depo_sinifi || "SqliteGorevRepository";
    let sonucYazi = "HTTP 201 Created";

    if (sonIz) {
      ihlal = Boolean(sonIz.domainHataKodu || sonIz.hata_kodu || !sonIz.basarili && sonIz.seviye !== "BASARILI");
      endpoint = `${sonIz.metot} ${sonIz.yol}`;
      useCase = sonIz.useCase || sonIz.use_case || useCase;
      depo = sonIz.depoSinifi || sonIz.depo_sinifi || depo;
      const kod = sonIz.durumKodu || sonIz.durum_kodu || 200;
      const hKod = sonIz.domainHataKodu || sonIz.hata_kodu;
      sonucYazi = hKod ? `HTTP ${kod} ${hKod}` : `HTTP ${kod}`;
      altBaslik.textContent = `Son İstek İzi (${sonIz.izId || sonIz.iz_id || "CANLI"}): ${endpoint}`;
    }

    const aktorler = ["Web Kokpit", "FastAPI", "UseCase", "Domain", depo];
    const xs = [46, 146, 246, 346, 452];
    const basliklar = aktorler
      .map(
        (ad, i) => `
      <rect x="${xs[i] - 42}" y="12" width="84" height="28" rx="6" fill="#ffffff" stroke="#cbd5e1" />
      <text x="${xs[i]}" y="30" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700" font-family="monospace">${htmlKacis(ad.slice(0, 14))}</text>
      <line x1="${xs[i]}" y1="40" x2="${xs[i]}" y2="296" stroke="#cbd5e1" stroke-dasharray="4 4" />
    `
      )
      .join("");

    const altAkis = ihlal
      ? `
        <path d="M ${xs[3]} 176 L ${xs[1]} 176" stroke="#e11d48" stroke-width="2" marker-end="url(#sOkRed)" />
        <text x="${(xs[3] + xs[1]) / 2}" y="168" text-anchor="middle" fill="#be123c" font-size="9.5" font-weight="700" font-family="monospace">raise DomainHatasi</text>
        <rect x="${xs[4] - 38}" y="190" width="76" height="30" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-dasharray="3 3" />
        <text x="${xs[4]}" y="209" text-anchor="middle" fill="#be123c" font-size="8.5" font-weight="700" font-family="monospace">ENGELLENDİ</text>
        <path d="M ${xs[1]} 248 L ${xs[0]} 248" stroke="#e11d48" stroke-width="2" marker-end="url(#sOkRed)" />
        <text x="${(xs[1] + xs[0]) / 2}" y="240" text-anchor="middle" fill="#be123c" font-size="9" font-weight="600" font-family="monospace">${htmlKacis(sonucYazi)}</text>
      `
      : `
        <path d="M ${xs[3]} 176 L ${xs[2]} 176" stroke="#059669" stroke-width="1.8" marker-end="url(#sOkGreen)" />
        <text x="${(xs[3] + xs[2]) / 2}" y="168" text-anchor="middle" fill="#047857" font-size="9" font-weight="600" font-family="monospace">Kural OK</text>
        <path d="M ${xs[2]} 214 L ${xs[4]} 214" stroke="#059669" stroke-width="2" marker-end="url(#sOkGreen)" />
        <text x="${(xs[2] + xs[4]) / 2}" y="206" text-anchor="middle" fill="#047857" font-size="9" font-weight="600" font-family="monospace">Repository Port (ABC)</text>
        <path d="M ${xs[1]} 258 L ${xs[0]} 258" stroke="#059669" stroke-width="2" marker-end="url(#sOkGreen)" />
        <text x="${(xs[1] + xs[0]) / 2}" y="250" text-anchor="middle" fill="#047857" font-size="9" font-weight="600" font-family="monospace">${htmlKacis(sonucYazi)}</text>
      `;

    alan.innerHTML = `
      <svg viewBox="0 0 510 310" role="img" aria-label="Sıralama Diyagramı">
        <defs>
          <marker id="sOkCyan" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#0284c7" /></marker>
          <marker id="sOkAmber" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#d97706" /></marker>
          <marker id="sOkGreen" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#059669" /></marker>
          <marker id="sOkRed" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#e11d48" /></marker>
        </defs>
        ${basliklar}
        <path d="M ${xs[0]} 74 L ${xs[1]} 74" stroke="#0284c7" stroke-width="2" marker-end="url(#sOkCyan)" />
        <text x="${(xs[0] + xs[1]) / 2}" y="66" text-anchor="middle" fill="#0369a1" font-size="8.5" font-weight="600" font-family="monospace">${htmlKacis(endpoint.slice(0, 18))}</text>
        <path d="M ${xs[1]} 108 L ${xs[2]} 108" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#sOkCyan)" />
        <text x="${(xs[1] + xs[2]) / 2}" y="100" text-anchor="middle" fill="#3730a3" font-size="8.5" font-weight="600" font-family="monospace">${htmlKacis(useCase.slice(0, 18))}</text>
        <path d="M ${xs[2]} 140 L ${xs[3]} 140" stroke="#d97706" stroke-width="1.8" marker-end="url(#sOkAmber)" />
        <text x="${(xs[2] + xs[3]) / 2}" y="132" text-anchor="middle" fill="#b45309" font-size="8.5" font-weight="600" font-family="monospace">İş Kuralı Denetimi</text>
        ${altAkis}
      </svg>
    `;
  }

  async function astDenetimiCalistir(bildirimVer = true) {
    const iz = await istekGonder("/api/v1/mimari/ast-denetim", {}, !bildirimVer);
    if (!iz.basarili || !iz.veri) return;
    const r = iz.veri;
    kokpitDurumu.astRaporu = r;

    document.getElementById("ust-ast-durum").textContent = r.temiz ? "0 İhlal" : `${r.toplam_ihlal} İhlal`;
    document.getElementById("sekme-rozet-ast").textContent = r.temiz ? "TEMİZ" : "İHLAL";
    document.getElementById("ast-toplam-etiket").textContent = `${r.toplam_ihlal} Dış Bağımlılık İhlali`;
    document.getElementById("ast-rapor-baslik").textContent =
      `AST Bağımlılık Denetimi — ${r.toplam_dosya} Dosya, ${r.toplam_satir} Satır (${r.toplam_ihlal} İhlal)`;
    document.getElementById("ast-rapor-alt").textContent =
      `Python ast.parse taraması ${r.sure_ms} ms içinde tamamlandı.`;

    document.getElementById("ast-katman-ozet-rozetler").innerHTML = (r.katmanlar || [])
      .map((k) => `<span class="rozet ${k.durum === "TEMIZ" ? "ok" : "err"}">${htmlKacis(k.katman)}: ${k.dosya_sayisi} dosya · ${k.ihlal_sayisi} ihlal</span>`)
      .join("");

    document.getElementById("ast-dosya-govde").innerHTML = (r.dosyalar || [])
      .map(
        (d) => `
        <tr>
          <td style="font-family:var(--font-mono);color:var(--cyan)">${htmlKacis(d.dosya)}</td>
          <td><span class="rozet info">${htmlKacis(d.katman)}</span></td>
          <td style="font-family:var(--font-mono)">${d.satir_sayisi}</td>
          <td style="font-family:var(--font-mono);font-size:11px">${htmlKacis([...d.siniflar, ...d.fonksiyonlar].join(", ") || "—")}</td>
          <td style="font-family:var(--font-mono);font-size:11px;color:var(--emerald)">${htmlKacis([...d.ic_importlar, ...d.stdlib_importlar].join(", ") || "—")}</td>
          <td style="font-family:var(--font-mono);font-size:11px">${d.dis_importlar.length ? htmlKacis(d.dis_importlar.join(", ")) : '<span class="rozet ok">0 dış paket</span>'}</td>
          <td>${d.temiz ? '<span class="rozet ok">TEMİZ</span>' : `<span class="rozet err">${htmlKacis(d.ihlaller.join("; "))}</span>`}</td>
          <td><button type="button" class="btn btn-sm" data-kod-ac="${htmlKacis(d.dosya)}">Kodu Aç</button></td>
        </tr>
      `
      )
      .join("");

    const secici = document.getElementById("kod-dosya-secici");
    const yollar = [...(r.dosyalar || []).map((x) => x.dosya), "main.py"];
    secici.innerHTML = yollar.map((y) => `<option value="${htmlKacis(y)}">${htmlKacis(y)}</option>`).join("");
    const hedef = yollar.includes(kokpitDurumu.seciliKodDosyasi) ? kokpitDurumu.seciliKodDosyasi : yollar[0];
    await kaynakKodGoster(hedef, false);
    siralamaDiyagramiCiz();

    if (bildirimVer) {
      bildirimGoster("AST Denetimi Tamamlandı", `${r.toplam_dosya} dosya tarandı, ${r.toplam_ihlal} ihlal bulundu.`, "ok", iz.izId);
    }
  }

  async function kaynakKodGoster(dosyaYolu, sekmeyeGit = false) {
    kokpitDurumu.seciliKodDosyasi = dosyaYolu;
    if (sekmeyeGit) sekmeGecisYap("mimari");
    const secici = document.getElementById("kod-dosya-secici");
    if ([...secici.options].some((o) => o.value === dosyaYolu)) secici.value = dosyaYolu;

    const iz = await istekGonder(`/api/v1/mimari/kaynak-kod?dosya=${encodeURIComponent(dosyaYolu)}`, {}, true);
    if (!iz.basarili || !iz.veri) return;

    document.getElementById("kod-dosya-meta").textContent = `${iz.veri.katman} · ${iz.veri.satir_sayisi} satır`;
    const satirlar = iz.veri.icerik.split(/\r?\n/);
    document.getElementById("kod-satirlar-alani").innerHTML = satirlar
      .map(
        (satir, idx) =>
          `<div class="kod-satir"><span class="satir-no">${idx + 1}</span><span class="satir-kod">${htmlKacis(satir) || " "}</span></div>`
      )
      .join("");

    if (sekmeyeGit) {
      secici.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  // SEKME 4: LSP DEPO KARŞILAŞTIRMA & HTTP/JSON LOG KONSOLU
  function depoKarsilastirmaCiz() {
    const depolar = kokpitDurumu.mimariOzet?.depo_karsilastirma || [];
    const izgara = document.getElementById("lsp-karsilastirma-izgara");
    izgara.innerHTML = depolar
      .map(
        (d) => `
        <article class="lsp-kart ${d.aktif ? "aktif" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <strong style="font-size:14px;font-family:var(--font-mono)">${htmlKacis(d.sinif)}</strong>
            <span class="rozet ${d.aktif ? "ok" : "warn"}">${d.aktif ? "AKTİF ADAPTÖR" : "HAZIR BEKLİYOR"}</span>
          </div>
          <div style="font-size:12px;color:var(--text-muted)">Sözleşme: <code>${htmlKacis(d.sozlesme)}</code></div>
          <div style="font-size:12px;color:var(--text-muted)">Mekanizma: ${htmlKacis(d.mekanizma)}</div>
          <div style="font-size:12px;color:var(--text-muted)">Kalıcılık: ${htmlKacis(d.kalicilik)}</div>
          <div style="font-size:12px;color:var(--text-muted)">Eş Zamanlılık: ${htmlKacis(d.es_zamanlilik)}</div>
          <div style="margin-top:4px">
            <button type="button" class="btn ${d.aktif ? "btn-emerald" : "btn-cyan"} btn-sm" data-depo="${htmlKacis(d.repo_tipi)}" ${d.aktif ? "disabled" : ""}>
              ${d.aktif ? "Şu An Kullanımda" : "Bu Adaptöre Geç (DIP)"}
            </button>
          </div>
        </article>
      `
      )
      .join("");
  }

  async function izKayitlariniYukle(ciz = true) {
    const params = new URLSearchParams({ limit: "150" });
    if (kokpitDurumu.logSeviyeFiltresi) params.set("seviye", kokpitDurumu.logSeviyeFiltresi);
    const iz = await istekGonder(`/api/v1/mimari/izler?${params.toString()}`, {}, true);
    if (!iz.basarili || !iz.veri) return;
    kokpitDurumu.izKayitlari = iz.veri.kayitlar || [];
    document.getElementById("sekme-rozet-log").textContent = kokpitDurumu.izKayitlari.length;
    if (ciz || kokpitDurumu.aktifSekme === "loglar") {
      logKonsoluCiz();
    }
    if (kokpitDurumu.aktifSekme === "mimari") {
      siralamaDiyagramiCiz();
    }
  }

  function logKonsoluCiz() {
    const arama = kokpitDurumu.logAramaMetni.trim().toLowerCase();
    const liste = arama
      ? kokpitDurumu.izKayitlari.filter((k) =>
          [k.iz_id, k.yol, k.use_case, k.hata_kodu || "", k.mesaj || "", k.aktif_repository]
            .join(" ")
            .toLowerCase()
            .includes(arama)
        )
      : kokpitDurumu.izKayitlari;

    document.getElementById("log-adet-span").textContent = liste.length;
    const alan = document.getElementById("log-listesi-alani");

    if (!liste.length) {
      alan.innerHTML = `<div class="bos-sutun">Henüz eşleşen HTTP işlem kaydı yok. Yukarıdaki Hazır Demo Senaryolarından birini çalıştırın.</div>`;
      return;
    }

    if (!kokpitDurumu.seciliIzId || !liste.some((x) => x.iz_id === kokpitDurumu.seciliIzId)) {
      kokpitDurumu.seciliIzId = liste[0].iz_id;
    }

    alan.innerHTML = liste
      .map((k) => {
        const secili = k.iz_id === kokpitDurumu.seciliIzId ? "secili" : "";
        const durumRozet =
          k.seviye === "BASARILI"
            ? `<span class="rozet ok">HTTP ${k.durum_kodu}</span>`
            : `<span class="rozet err">HTTP ${k.durum_kodu} · ${htmlKacis(k.hata_kodu || k.seviye)}</span>`;
        return `
          <div class="log-kayit-kart ${secili}" data-iz-sec="${htmlKacis(k.iz_id)}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="uuid-tag">${htmlKacis(k.iz_id)}</span>
                <span class="metot-rozet metot-${htmlKacis(k.metot)}">${htmlKacis(k.metot)}</span>
                <span style="font-family:var(--font-mono);font-size:11px">${htmlKacis(k.yol)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:6px">
                ${durumRozet}
                <span class="uuid-tag">${k.sure_ms.toFixed(2)} ms</span>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-top:5px;gap:8px;flex-wrap:wrap">
              <span><strong>${htmlKacis(k.use_case)}</strong> — ${htmlKacis(k.mesaj)}</span>
              <span style="font-family:var(--font-mono)">${htmlKacis(k.aktif_repository)} · ${htmlKacis(tarihBicimle(k.zaman))}</span>
            </div>
            <details class="json-detaylar">
              <summary>İstek &amp; Yanıt JSON Gövdesini Göster</summary>
              <div style="margin-top:6px">
                <span style="font-size:10.5px;color:var(--text-dim);font-family:var(--font-mono)">REQUEST BODY:</span>
                <pre class="json-pre">${htmlKacis(k.istek_govdesi ? JSON.stringify(k.istek_govdesi, null, 2) : "—")}</pre>
                <span style="font-size:10.5px;color:var(--text-dim);font-family:var(--font-mono)">RESPONSE BODY:</span>
                <pre class="json-pre">${htmlKacis(k.yanit_ozeti ? JSON.stringify(k.yanit_ozeti, null, 2) : "—")}</pre>
              </div>
            </details>
          </div>
        `;
      })
      .join("");

    seciliIzDetayCiz(kokpitDurumu.seciliIzId);
  }

  function seciliIzDetayCiz(izId) {
    const k = kokpitDurumu.izKayitlari.find((x) => x.iz_id === izId);
    const etiket = document.getElementById("secili-iz-etiket");
    const detay = document.getElementById("secili-iz-detay");
    if (!k) {
      etiket.textContent = "Seçilmedi";
      return;
    }

    etiket.textContent = k.iz_id;
    const adimlarHtml = (k.katman_zinciri || [])
      .map((a) => {
        const cls = a.durum === "OK" ? "ok" : a.durum === "IHLAL" ? "err" : "warn";
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 9px;background:var(--bg-card);border:1px solid var(--border);border-radius:7px">
            <span><strong>${htmlKacis(a.katman)}</strong> · <span style="font-family:var(--font-mono);color:var(--text-muted)">${htmlKacis(a.bilesen)}</span></span>
            <span class="rozet ${cls}">${htmlKacis(a.durum)}</span>
          </div>
        `;
      })
      .join("");

    detay.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:9px">
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <span class="rozet ${k.seviye === "BASARILI" ? "ok" : "err"}">${htmlKacis(k.seviye)}</span>
          <span class="rozet info">${htmlKacis(k.depo_sinifi)}</span>
          <span class="uuid-tag">${k.sure_ms.toFixed(2)} ms</span>
        </div>
        ${
          k.kaynak_dosya
            ? `<button type="button" class="btn btn-sm" data-kod-ac="${htmlKacis(k.kaynak_dosya)}" style="color:var(--cyan);align-self:flex-start">Kaynak Dosyayı Aç: ${htmlKacis(k.kaynak_dosya)}</button>`
            : ""
        }
        <div style="display:flex;flex-direction:column;gap:5px">${adimlarHtml}</div>
        <div>
          <strong style="font-size:11px;color:var(--text-main)">TAM İSTEK / YANIT JSON</strong>
          <pre class="json-pre">${htmlKacis(JSON.stringify({ istek: k.istek_govdesi, yanit: k.yanit_ozeti }, null, 2))}</pre>
        </div>
      </div>
    `;
  }

  function olaylariBagla() {
    document.querySelectorAll(".sekme-btn").forEach((btn) => {
      btn.addEventListener("click", () => sekmeGecisYap(btn.dataset.sekme));
    });

    document.getElementById("akis-loglara-git-btn").addEventListener("click", () => {
      if (kokpitDurumu.sonIslemIzi?.izId?.startsWith("TR-")) {
        kokpitDurumu.seciliIzId = kokpitDurumu.sonIslemIzi.izId;
      }
      sekmeGecisYap("loglar");
    });

    document.getElementById("baypas-anahtari").addEventListener("change", (e) => {
      baypasModuGuncelle(e.target.checked);
    });

    // Sol Hastane Birimi Menüsü Filtreleme (başka sekmedeyse otomatik İş Emri Panosuna döner)
    const birimMenu = document.getElementById("birim-menu-listesi");
    if (birimMenu) {
      birimMenu.addEventListener("click", (e) => {
        const oge = e.target.closest(".birim-oge");
        if (!oge) return;
        kokpitDurumu.seciliBirim = oge.dataset.birim || "";
        birimMenu.querySelectorAll(".birim-oge").forEach((el) => el.classList.remove("aktif"));
        oge.classList.add("aktif");
        if (kokpitDurumu.aktifSekme !== "operasyon") {
          sekmeGecisYap("operasyon");
        } else {
          sayfaBasliginiGuncelle();
        }
        gorevleriYukle(true);
      });
    }

    // Üst Komut Çubuğu & Pano Akış Detay Kısayolları -> Katman Akışı & Trace sekmesine git
    const izKisayol = document.getElementById("son-iz-kisayol-btn");
    if (izKisayol) izKisayol.addEventListener("click", () => sekmeGecisYap("akis"));

    const panoDetayBtn = document.getElementById("pano-akis-detay-btn");
    if (panoDetayBtn) panoDetayBtn.addEventListener("click", () => sekmeGecisYap("akis"));

    // Ortalı Kurumsal Uyarı Modalı Kapatma & Katman Akışına Gitme
    const uyariModal = document.getElementById("uyari-modal");
    const uyariKapat = document.getElementById("uyari-modal-kapat-btn");
    const uyariAkis = document.getElementById("uyari-modal-akis-btn");
    if (uyariKapat) uyariKapat.addEventListener("click", uyariModaliKapat);
    if (uyariAkis) {
      uyariAkis.addEventListener("click", () => {
        uyariModaliKapat();
        sekmeGecisYap("akis");
      });
    }
    if (uyariModal) {
      uyariModal.addEventListener("click", (e) => {
        if (e.target === uyariModal) uyariModaliKapat();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") uyariModaliKapat();
    });

    // 5'li Durum Özet Kartlarıyla Hızlı Filtreleme
    document.querySelectorAll(".ozet-kart[data-hizli-durum]").forEach((kart) => {
      kart.addEventListener("click", () => {
        const durum = kart.dataset.hizliDurum || "";
        document.getElementById("filtre-durum").value = durum;
        document.querySelectorAll(".ozet-kart").forEach((k) => k.classList.remove("aktif-filtre"));
        kart.classList.add("aktif-filtre");
        gorevleriYukle(true);
      });
    });

    // Modal Operasyon Birimi -> Standart İş Emri Şablonu Otomatik Doldurma
    const formBirim = document.getElementById("form-birim");
    const formSablon = document.getElementById("form-sablon");
    if (formBirim && formSablon) {
      sablonListesiniDoldur(formBirim.value);
      formBirim.addEventListener("change", () => sablonListesiniDoldur(formBirim.value));
      formSablon.addEventListener("change", () => {
        const idx = formSablon.value;
        if (idx === "") return;
        const b = HASTANE_BIRIMLERI[formBirim.value];
        const s = b?.sablonlar?.[Number(idx)];
        if (!s) return;
        document.getElementById("form-baslik").value = s.baslik;
        document.getElementById("form-aciklama").value = s.aciklama;
        document.getElementById("form-oncelik").value = s.oncelik;
        const korumaChk = document.getElementById("form-korumali");
        if (korumaChk) korumaChk.checked = s.oncelik === "KRITIK";
        const hedefTarih = new Date(Date.now() + (s.saat || 24) * 3600 * 1000);
        document.getElementById("form-bitis").value = datetimeLocalFormatla(hedefTarih.toISOString());
      });
    }

    document.getElementById("ornek-veri-btn").addEventListener("click", async () => {
      const btn = document.getElementById("ornek-veri-btn");
      btn.disabled = true;
      try {
        const durumlar = ["BEKLEMEDE", "DEVAM_EDIYOR", "TAMAMLANDI", "IPTAL_EDILDI", "BEKLEMEDE"];
        const tumHavuz = [];
        Object.entries(HASTANE_BIRIMLERI).forEach(([birimKey, birim]) => {
          birim.sablonlar.forEach((s) => {
            tumHavuz.push({
              birim: birimKey,
              baslik: `[${birimKey}] ${s.baslik}`,
              aciklama: s.aciklama,
              oncelik: s.oncelik,
              saat: s.saat,
            });
          });
        });

        const mevcutBasliklar = new Set((kokpitDurumu.tumGorevler || []).map((g) => g.baslik));
        let adaylar = tumHavuz.filter((x) => !mevcutBasliklar.has(x.baslik));
        if (adaylar.length < 5) adaylar = [...tumHavuz];
        for (let i = adaylar.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [adaylar[i], adaylar[j]] = [adaylar[j], adaylar[i]];
        }
        const secilenler = adaylar.slice(0, 5);
        const benzersizKod = Math.floor(100 + Math.random() * 900);
        let eklenen = 0;

        const korumaliIndeks = Math.floor(Math.random() * secilenler.length);
        for (let i = 0; i < secilenler.length; i++) {
          const item = secilenler[i];
          const hedefDurum = item.oncelik === "KRITIK" && i === 1 ? "DEVAM_EDIYOR" : durumlar[i];
          const korumaliOlsun = i === korumaliIndeks;
          const aciklama = korumaliOlsun ? `[KORUMALI] ${item.aciklama}` : item.aciklama;
          const bitis = new Date(Date.now() + (item.saat + Math.floor(Math.random() * 48)) * 3600 * 1000).toISOString();
          const baslik = mevcutBasliklar.has(item.baslik) ? `${item.baslik} #${benzersizKod}` : item.baslik;
          const olustur = await istekGonder("/api/v1/gorevler", {
            method: "POST",
            body: { baslik, aciklama, oncelik: item.oncelik, bitis_tarihi: bitis },
          });
          if (olustur.basarili && olustur.veri) {
            eklenen++;
            const id = olustur.veri.id;
            if (hedefDurum === "DEVAM_EDIYOR") {
              await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "DEVAM_EDIYOR" } });
            } else if (hedefDurum === "TAMAMLANDI") {
              await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "DEVAM_EDIYOR" } });
              await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "TAMAMLANDI" } });
            } else if (hedefDurum === "IPTAL_EDILDI") {
              await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "IPTAL_EDILDI" } });
            }
          }
        }
        bildirimGoster("Hastane İş Emirleri Eklendi", `${eklenen} yeni rastgele hastane iş emri oluşturuldu.`, "ok");
        await gorevleriYukle(false);
      } finally {
        btn.disabled = false;
      }
    });

    document.getElementById("tumunu-sil-btn").addEventListener("click", async () => {
      const mevcutlar = kokpitDurumu.tumGorevler || [];
      if (!mevcutlar.length) {
        bildirimGoster("Veritabanı Zaten Boş", "Silinecek iş emri bulunamadı.", "info");
        return;
      }
      if (!window.confirm(`Toplam ${mevcutlar.length} iş emri için silme işlemi başlatılsın mı?\n(Korumalı ve Kritik Aktif kayıtlar Domain kuralı gereği korunacaktır.)`)) return;
      const btn = document.getElementById("tumunu-sil-btn");
      btn.disabled = true;
      try {
        let silinen = 0;
        let korunan = 0;
        let sonKorumaIz = "";
        for (const g of mevcutlar) {
          const res = await istekGonder(`/api/v1/gorevler/${g.id}`, { method: "DELETE" });
          if (res.basarili) {
            silinen++;
            copKutusunaEkle(g, res.izId);
          } else {
            korunan++;
            sonKorumaIz = res.izId || sonKorumaIz;
          }
        }
        if (korunan > 0) {
          bildirimGoster(
            "Silme Koruması Devrede (HTTP 400)",
            `${silinen} iş emri silindi. ${korunan} adet Korumalı / Kritik Aktif iş emri Domain kuralı gereği silinemedi ve korundu.`,
            "err",
            sonKorumaIz
          );
        } else {
          bildirimGoster("Veritabanı Temizlendi", `${silinen} iş emri başarıyla silindi.`, "ok");
        }
        await gorevleriYukle(false);
      } finally {
        btn.disabled = false;
      }
    });

    document.getElementById("yeni-gorev-btn").addEventListener("click", () => {
      const birimSecici = document.getElementById("form-birim");
      if (birimSecici) {
        birimSecici.value = kokpitDurumu.seciliBirim || "Biyomedikal";
        sablonListesiniDoldur(birimSecici.value);
      }
      gorevModalAc(null);
    });
    document.getElementById("modal-kapat-btn").addEventListener("click", gorevModalKapat);
    document.getElementById("modal-iptal-btn").addEventListener("click", gorevModalKapat);
    document.getElementById("gorev-form").addEventListener("submit", gorevFormuGonder);
    document.getElementById("cekmece-kapat-btn").addEventListener("click", () => {
      kokpitDurumu.cekmeceGorevId = null;
      document.getElementById("gorev-cekmece").classList.remove("acik");
    });

    document.getElementById("zehir-kisa-baslik-btn").addEventListener("click", () => {
      document.getElementById("form-baslik").value = "ab";
      bildirimGoster("Kısa Başlık Dolduruldu", "Şimdi API'ye Gönder'e basarak Domain GecersizBaslikHatasi (422) kanıtını görün.", "info");
    });
    document.getElementById("zehir-gecmis-tarih-btn").addEventListener("click", () => {
      document.getElementById("form-baslik").value = "Geçmiş Tarihli Baypas Görevi";
      const dun = new Date(Date.now() - 48 * 3600 * 1000);
      document.getElementById("form-bitis").value = datetimeLocalFormatla(dun.toISOString());
      bildirimGoster("Geçmiş Tarih Dolduruldu", "API'ye Gönder'e basarak BitisTarihi (422 GECMIS_TARIH) engellemesini görün.", "info");
    });

    let aramaZamanlayici = null;
    document.getElementById("filtre-arama").addEventListener("input", () => {
      clearTimeout(aramaZamanlayici);
      aramaZamanlayici = setTimeout(() => gorevleriYukle(true), 220);
    });
    document.getElementById("filtre-durum").addEventListener("change", (e) => {
      const secili = e.target.value || "";
      document.querySelectorAll(".ozet-kart[data-hizli-durum]").forEach((k) => {
        k.classList.toggle("aktif-filtre", (k.dataset.hizliDurum || "") === secili);
      });
      gorevleriYukle(true);
    });
    document.getElementById("filtre-oncelik").addEventListener("change", () => gorevleriYukle(true));
    document.getElementById("filtre-temizle-btn").addEventListener("click", () => {
      document.getElementById("filtre-arama").value = "";
      document.getElementById("filtre-durum").value = "";
      document.getElementById("filtre-oncelik").value = "";
      document.querySelectorAll(".ozet-kart[data-hizli-durum]").forEach((k) => {
        k.classList.toggle("aktif-filtre", (k.dataset.hizliDurum || "") === "");
      });
      gorevleriYukle(false);
    });
    document.getElementById("gorev-yenile-btn").addEventListener("click", () => gorevleriYukle(false));

    document.getElementById("gorunum-kanban-btn").addEventListener("click", () => {
      kokpitDurumu.gorunumModu = "kanban";
      document.getElementById("gorunum-kanban-btn").classList.add("aktif");
      document.getElementById("gorunum-liste-btn").classList.remove("aktif");
      document.getElementById("kanban-alani").style.display = "";
      document.getElementById("liste-alani").style.display = "none";
    });
    document.getElementById("gorunum-liste-btn").addEventListener("click", () => {
      kokpitDurumu.gorunumModu = "liste";
      document.getElementById("gorunum-liste-btn").classList.add("aktif");
      document.getElementById("gorunum-kanban-btn").classList.remove("aktif");
      document.getElementById("kanban-alani").style.display = "none";
      document.getElementById("liste-alani").style.display = "block";
    });

    document.getElementById("lab-hepsini-test-et-btn").addEventListener("click", async () => {
      const btn = document.getElementById("lab-hepsini-test-et-btn");
      btn.disabled = true;
      btn.textContent = "Testler Çalıştırılıyor...";
      try {
        for (const no of [1, 2, 3, 4, 5]) {
          await kuralCanliTestEt(no);
        }
      } finally {
        btn.disabled = false;
        btn.textContent = "5 Zorunlu Kuralı Canlı Test Et";
      }
    });

    document.getElementById("ast-denetim-calistir-btn").addEventListener("click", () => astDenetimiCalistir(true));
    document.getElementById("kod-dosya-secici").addEventListener("change", (e) => kaynakKodGoster(e.target.value, false));

    document.querySelectorAll("[data-log-seviye]").forEach((btn) => {
      btn.addEventListener("click", () => {
        kokpitDurumu.logSeviyeFiltresi = btn.dataset.logSeviye;
        document.querySelectorAll("[data-log-seviye]").forEach((b) => b.classList.remove("aktif"));
        btn.classList.add("aktif");
        izKayitlariniYukle(true);
      });
    });

    document.getElementById("log-arama-input").addEventListener("input", (e) => {
      kokpitDurumu.logAramaMetni = e.target.value;
      logKonsoluCiz();
    });
    document.getElementById("log-canli-btn").addEventListener("click", (e) => {
      kokpitDurumu.canliIzlemeAcik = !kokpitDurumu.canliIzlemeAcik;
      e.target.textContent = kokpitDurumu.canliIzlemeAcik ? "Canlı İzleme: AÇIK" : "Canlı İzleme: KAPALI";
      e.target.className = kokpitDurumu.canliIzlemeAcik ? "btn btn-emerald btn-sm" : "btn btn-sm";
    });
    document.getElementById("log-yenile-btn").addEventListener("click", () => izKayitlariniYukle(true));
    document.getElementById("log-temizle-btn").addEventListener("click", async () => {
      const iz = await istekGonder("/api/v1/sistem/loglar", { method: "DELETE" });
      if (iz.basarili) {
        bildirimGoster("Loglar Temizlendi", iz.veri?.mesaj || "Tampon temizlendi.", "info", iz.izId);
        await izKayitlariniYukle(true);
      }
    });
    document.getElementById("log-indir-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(kokpitDurumu.izKayitlari, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `clean_arch_izler_${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-")}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.body.addEventListener("click", async (e) => {
      const depoBtn = e.target.closest("[data-depo]");
      if (depoBtn && !depoBtn.disabled) {
        await depoAdaptoruDegistir(depoBtn.dataset.depo);
        return;
      }

      const demoBtn = e.target.closest("[data-demo]");
      if (demoBtn) {
        await hazirDemoCalistir(demoBtn.dataset.demo);
        return;
      }

      const islemBtn = e.target.closest("[data-islem]");
      if (islemBtn) {
        const islem = islemBtn.dataset.islem;
        const id = islemBtn.dataset.id;
        if (islem === "durum") {
          const iz = await istekGonder(`/api/v1/gorevler/${encodeURIComponent(id)}/durum`, {
            method: "PATCH",
            body: { yeni_durum: islemBtn.dataset.hedef },
          });
          if (iz.basarili) {
            bildirimGoster("Durum Değişti", `Yeni durum: ${islemBtn.dataset.hedef}`, "ok", iz.izId);
            await gorevleriYukle(false);
          } else {
            bildirimGoster(`Domain Kuralı (${iz.domainHataKodu || iz.durumKodu})`, iz.veri?.mesaj || "Geçiş engellendi.", "err", iz.izId);
          }
        } else if (islem === "kilit") {
          const iz = await istekGonder(`/api/v1/gorevler/${encodeURIComponent(id)}`, {
            method: "PUT",
            body: { baslik: "Tamamlanmış Görev Değişim Denemesi" },
          });
          bildirimGoster(`Kilit Kuralı (${iz.domainHataKodu || iz.durumKodu})`, iz.veri?.mesaj || "Salt okunur.", "err", iz.izId);
        } else if (islem === "sil") {
          const silinecek = (kokpitDurumu.tumGorevler || []).find((x) => x.id === id);
          const iz = await istekGonder(`/api/v1/gorevler/${encodeURIComponent(id)}`, { method: "DELETE" });
          if (iz.basarili) {
            if (silinecek) copKutusunaEkle(silinecek, iz.izId);
            bildirimGoster("İş Emri Silindi", "Kayıt Çöp Kutusuna taşındı (geri yüklenebilir).", "ok", iz.izId);
            await gorevleriYukle(false);
          } else {
            bildirimGoster(`Domain Koruması (${iz.domainHataKodu || iz.durumKodu})`, iz.veri?.mesaj || "Silinemedi.", "err", iz.izId);
          }
        } else if (islem === "duzenle") {
          gorevModalAc(id);
        } else if (islem === "detay") {
          gorevDetayCekmecesiAc(id);
        }
        return;
      }

      const kuralTestBtn = e.target.closest("[data-kural-test]");
      if (kuralTestBtn) {
        await kuralCanliTestEt(Number(kuralTestBtn.dataset.kuralTest));
        return;
      }

      const matrisBtn = e.target.closest("[data-matris-kaynak]");
      if (matrisBtn) {
        await matrisHucresiTestEt(matrisBtn.dataset.matrisKaynak, matrisBtn.dataset.matrisHedef);
        return;
      }

      const halkaEl = e.target.closest("[data-halka-katman]");
      if (halkaEl) {
        halkaDosyalariniGoster(halkaEl.dataset.halkaKatman);
        return;
      }

      const kodBtn = e.target.closest("[data-kod-ac]");
      if (kodBtn) {
        await kaynakKodGoster(kodBtn.dataset.kodAc, true);
        return;
      }

      const izRow = e.target.closest("[data-iz-sec]");
      if (izRow) {
        kokpitDurumu.seciliIzId = izRow.dataset.izSec;
        logKonsoluCiz();
        return;
      }

      const geriBtn = e.target.closest("[data-cop-geri]");
      if (geriBtn) {
        await silinenGoreviGeriYukle(geriBtn.dataset.copGeri);
        return;
      }

      const kaldirBtn = e.target.closest("[data-cop-kaldir]");
      if (kaldirBtn) {
        const kalan = copKutusunuOku().filter((x) => x.copId !== kaldirBtn.dataset.copKaldir);
        copKutusunuKaydet(kalan);
        copKutusunuCiz();
        bildirimGoster("Kalıcı Kaldırıldı", "Kayıt çöp kutusundan temizlendi.", "info");
      }
    });

    const copBosaltBtn = document.getElementById("cop-bosalt-btn");
    if (copBosaltBtn) {
      copBosaltBtn.addEventListener("click", () => {
        if (!copKutusunuOku().length) return;
        if (!window.confirm("Çöp kutusundaki tüm kayıtlar kalıcı olarak temizlensin mi?")) return;
        copKutusunuKaydet([]);
        copKutusunuCiz();
        bildirimGoster("Çöp Kutusu Boşaltıldı", "Tüm silinen kayıtlar temizlendi.", "info");
      });
    }
  }

  const ESKI_YAZILIM_BASLIKLARI = new Set([
    "JWT Yenileme Token Rotasyonu",
    "Rate Limiting Middleware Entegrasyonu",
    "Canlı Bellek Sızıntısı Profilleme",
    "SQLite İndeks Performans Analizi",
    "Swagger OpenAPI Örnek Yanıt Zenginleştirme",
    "Veri Göçü (Migration) Yedekleme Betiği",
    "Pydantic v2 Şema Doğrulama Refactoring",
    "Kullanılmayan CSV Dışa Aktarım Prototipi",
    "Docker Çok Aşamalı İmaj Küçültme",
    "Eski XML Yapılandırma Okuyucusunu Kaldır",
    "Domain Event Yayıncı Arayüzü Tasarla",
    "Ödeme Ağ Geçidi Zaman Aşımı Koruması",
    "PostgreSQL Adaptörü Taslak Sözleşmesi",
    "GitHub Actions Test Paralelleştirme",
    "Audit Log Zaman Damgası UTC Standardı",
    "Kilitli Görev İstisna Test Matrisi",
    "Türkçe Karakter Casefold Arama İyileştirmesi",
    "Eski Monolitik Servis Dosyasını Arşivle",
    "Healthcheck Uç Noktası Gecikme Metriği",
    "Kanban Kart Erişilebilirlik (ARIA) Etiketleri",
  ]);

  async function eskiYazilimKayitlariniTemizle() {
    const eskiler = (kokpitDurumu.tumGorevler || []).filter((g) => {
      const temiz = String(g.baslik || "").replace(/\s+#\d+$/, "").trim();
      return ESKI_YAZILIM_BASLIKLARI.has(temiz);
    });
    if (!eskiler.length) return;

    for (const g of eskiler) {
      if (g.oncelik === "KRITIK" && g.durum === "DEVAM_EDIYOR") {
        await istekGonder(`/api/v1/gorevler/${g.id}/durum`, { method: "PATCH", body: { yeni_durum: "BEKLEMEDE" } }, true);
      }
      await istekGonder(`/api/v1/gorevler/${g.id}`, { method: "DELETE" }, true);
    }

    await gorevleriYukle(true);
    if (kokpitDurumu.tumGorevler.length === 0) {
      const baslangic = [
        { birim: "Biyomedikal", idx: 0, durum: "DEVAM_EDIYOR" },
        { birim: "Sterilizasyon", idx: 0, durum: "BEKLEMEDE" },
        { birim: "Laboratuvar", idx: 1, durum: "DEVAM_EDIYOR" },
        { birim: "Eczane", idx: 0, durum: "TAMAMLANDI" },
        { birim: "Tesis", idx: 0, durum: "BEKLEMEDE" },
        { birim: "Destek", idx: 3, durum: "IPTAL_EDILDI" },
      ];
      for (const b of baslangic) {
        const s = HASTANE_BIRIMLERI[b.birim].sablonlar[b.idx];
        const bitis = new Date(Date.now() + (s.saat || 24) * 3600 * 1000).toISOString();
        const res = await istekGonder("/api/v1/gorevler", {
          method: "POST",
          body: { baslik: `[${b.birim}] ${s.baslik}`, aciklama: s.aciklama, oncelik: s.oncelik, bitis_tarihi: bitis },
        }, true);
        if (res.basarili && res.veri) {
          const id = res.veri.id;
          if (b.durum === "DEVAM_EDIYOR") {
            await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "DEVAM_EDIYOR" } }, true);
          } else if (b.durum === "TAMAMLANDI") {
            await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "DEVAM_EDIYOR" } }, true);
            await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "TAMAMLANDI" } }, true);
          } else if (b.durum === "IPTAL_EDILDI") {
            await istekGonder(`/api/v1/gorevler/${id}/durum`, { method: "PATCH", body: { yeni_durum: "IPTAL_EDILDI" } }, true);
          }
        }
      }
      await gorevleriYukle(false);
    }
  }

  async function kokpitBaslat() {
    olaylariBagla();
    baypasModuGuncelle(false);
    copKutusunuCiz();
    await Promise.all([
      sistemBilgisiYukle(),
      mimariOzetYukle(),
      gorevleriYukle(false),
      astDenetimiCalistir(false),
      izKayitlariniYukle(false),
    ]);
    await eskiYazilimKayitlariniTemizle();

    setInterval(() => {
      if (kokpitDurumu.canliIzlemeAcik) {
        sistemBilgisiYukle().catch(() => {});
        if (kokpitDurumu.aktifSekme === "loglar") {
          izKayitlariniYukle(true).catch(() => {});
        }
      }
    }, 3500);
  }

  document.addEventListener("DOMContentLoaded", kokpitBaslat);
})();
