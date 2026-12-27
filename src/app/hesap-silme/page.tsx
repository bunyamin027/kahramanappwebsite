import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";

// Google Play "hesap silme" bağlantısı bu sayfayı gösterir: uygulama ve geliştirici adı
// mağazadakiyle aynı kalmalı, silme talebi uygulamaya dönmeden yapılabilmelidir.
export const metadata: Metadata = {
  title: "Hesap Silme | Teknopark Proje | Kahramanapp",
  description:
    "Teknopark Proje hesabınızı ve verilerinizi nasıl sileceğinizi anlatan sayfa.",
  alternates: { canonical: "/hesap-silme" },
};

const destek = "kahramandev01@gmail.com";
const talep = `mailto:${destek}?subject=${encodeURIComponent(
  "Teknopark Proje hesap silme talebi",
)}&body=${encodeURIComponent(
  "Teknopark Proje hesabımın ve verilerimin silinmesini istiyorum.\n\nHesabımdaki e-posta adresi: ",
)}`;

const liste: CSSProperties = {
  paddingLeft: "24px",
  marginTop: "8px",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

function Bolum({ baslik, children }: { baslik: string; children: ReactNode }) {
  return (
    <section>
      <h2
        style={{ fontSize: "1.5rem", fontWeight: 600, color: "#fff", marginBottom: "10px" }}
      >
        {baslik}
      </h2>
      {children}
    </section>
  );
}

export default function HesapSilme() {
  return (
    <main
      lang="tr"
      className="marketing-container"
      style={{ display: "flex", justifyContent: "center", padding: "120px 20px 60px" }}
    >
      <div className="marketing-aura"></div>
      <div
        style={{
          maxWidth: "900px",
          width: "100%",
          position: "relative",
          zIndex: 10,
          background: "rgba(0, 0, 0, 0.6)",
          backdropFilter: "blur(20px)",
          padding: "clamp(24px, 5vw, 40px)",
          borderRadius: "24px",
          border: "1px solid rgba(255,255,255,0.1)",
          color: "#fff",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(1.8rem, 6vw, 2.5rem)",
            fontWeight: "bold",
            lineHeight: 1.2,
            marginBottom: "12px",
          }}
        >
          Teknopark Proje hesabını silme
        </h1>
        <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: "30px", lineHeight: 1.7 }}>
          Bu sayfa, Kahramanapp tarafından geliştirilen Teknopark Proje uygulaması içindir.
          Hesabınızı uygulamadan veya e-posta göndererek silebilirsiniz.
        </p>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.8)",
          }}
        >
          <Bolum baslik="E-posta ile silme">
            <p>Uygulamayı açmanız veya yeniden yüklemeniz gerekmez.</p>
            <ol style={{ ...liste, listStyleType: "decimal" }}>
              <li>
                Hesabınızda kayıtlı e-posta adresinden{" "}
                <a href={talep} style={{ color: "#00f0ff", overflowWrap: "anywhere" }}>
                  {destek}
                </a>{" "}
                adresine yazın.
              </li>
              <li>Konuya “Teknopark Proje hesap silme talebi” yazın.</li>
              <li>
                Apple ile girişte e-postanızı gizlediyseniz, Apple’ın verdiği gizli adresi de iletiye
                ekleyin. Adres, uygulamanın Ayarlar ekranında ve Apple hesabınızın ayarlarında
                görünür.
              </li>
            </ol>
            <p style={{ marginTop: "8px" }}>
              Hesabın size ait olduğunu doğrulamak için sizden ek bilgi isteyebiliriz. Talebinizi en
              geç 30 gün içinde sonuçlandırır ve size e-posta ile bildiririz.
            </p>
            <a
              href={talep}
              style={{
                display: "inline-block",
                marginTop: "16px",
                padding: "12px 24px",
                borderRadius: "12px",
                background: "#00f0ff",
                color: "#001018",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Silme talebi gönder
            </a>
          </Bolum>

          <Bolum baslik="Uygulamadan silme">
            <ol style={{ ...liste, listStyleType: "decimal" }}>
              <li>Teknopark Proje uygulamasını açıp giriş yapın.</li>
              <li>Sağ üstteki Ayarlar düğmesine dokunun.</li>
              <li>“Hesabımı sil” düğmesine dokunup onaylayın.</li>
            </ol>
            <p style={{ marginTop: "8px" }}>Hesabınız hemen silinir.</p>
          </Bolum>

          <Bolum baslik="Silinen veriler">
            <ul style={{ ...liste, listStyleType: "disc" }}>
              <li>E-posta adresiniz ve giriş bilgileriniz</li>
              <li>Projeleriniz, form cevaplarınız ve oluşturulan metinler</li>
              <li>Firma ve personel bilgileriniz</li>
              <li>İzin kayıtlarınız</li>
            </ul>
            <p style={{ marginTop: "8px" }}>Bu işlem geri alınamaz.</p>
          </Bolum>

          <Bolum baslik="Saklanan veriler">
            <p>
              Uygulamadan satın alma yaptıysanız mağazanın işlem numarası, satın alma tarihi ve
              hakkın kullanım durumu 30 gün saklanır. Bu kayıt adınızla, e-postanızla veya projenizle
              ilişkilendirilmez; aynı satın almanın ikinci kez kullanılmasını önler.
            </p>
            <p style={{ marginTop: "8px" }}>
              Hesabı silmek ücret iadesi sağlamaz. İade talepleri App Store veya Google Play
              üzerinden yapılır.
            </p>
          </Bolum>
        </div>
      </div>
    </main>
  );
}
