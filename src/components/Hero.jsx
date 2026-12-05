import React from 'react';

const HERO_BG =
  'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/6zyFSlAAAQAAAAEAADx7anVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAGGdqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOjA2YmY4NjUzLTQ3NjUtNTcyYS1lMTViLTRjOTZjNWM3ZjkyOAAAABMAanVtYgAAAChqdW1kYzJjcwARABCAAACqADibcQNjMnBhLnNpZ25hdHVyZQAAABLQY2JvctKEWQYqogEmGCGCWQM+MIIDOjCCAsCgAwIBAgIUAJNyoQLly1pXr4u21eqAFW9U5pwwCgYIKoZIzj0EAwMwUTELMAkGA1UEBhMCVVMxEzARBgNVBAoMCkdvb2dsZSBMTEMxLTArBgNVBAMMJEdvb2dsZSBDMlBBIE1lZGlhIFNlcnZpY2VzIDFQIElDQSBHMzAeFw0yNjA4MTgxNTEyMDJaFw0yNzA4MTMxNTEyMDFaMGsxCzAJBgNVBAYTAlVTMRMwEQYDVQQKEwpHb29nbGUgTExDMRwwGgYDVQQLExNHb29nbGUgU3lzdGVtIDgxMTM2MSkwJwYDVQQDEyBHb29nbGUgTWVkaWEgUHJvY2Vzc2luZyBTZXJ2aWNlczBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABACUhFB3ZYhTPEncDGR3XM9cTxQhdrQhYxqbfjPx74mGhUAAYkpzBEr+3xS2E02qQhX8XOEHeIOxhSHKBzdhxgCjggFaMIIBVjAOBgNVHQ8BAf8EBAMCBsAwHwYDVR0lBBgwFgYIKwYBBQUHAwQGCisGAQQBg+heAgEwDAYDVR0TAQH/BAIwADAdBgNVHQ4EFgQU8PtoEJUK20yPnK6+l8AFG4LAE8EwHwYDVR0jBBgwFoAU2nvhvbQsioXgENZrmsdK8frf9jcwbAYIKwYBBQUHAQEEYDBeMCYGCCsGAQUFBzABhhpodHRwOi8vYzJwYS1vY3NwLnBraS5nb29nLzA0BggrBgEFBQcwAoYoaHR0cDovL3BraS5nb29nL2MycGEvbWVkaWEtMXAtaWNhLWczLmNydDAXBgNVHSAEEDAOMAwGCisGAQQBg+heAQEwGQYJKwYBBAGD6F4DBAwGCisGAQQBg+heAwowMwYJKwYBBAGD6F4EBCYMJDAxOWVmMmRhLTBlYjQtNzc5Yy05ZDA2LWQ3NmVlOGI4YmJkNDAKBggqhkjOPQQDAwNoADBlAjB+mp1xWtiOIvbiBXUX5lwyGuX+/78LUm2u3BMHUrjr7Ucgd9NYejCh9i6CZWsBOSoCMQC6nMoxex4GANW+pNqlMaVlG/Pe3A+vTcLvPQiUEQVhPuGkEmuiFF9AzHF1AvnjB/5ZAuAwggLcMIICY6ADAgECAhRB+qUhR3YhWNp/myz/jf0WCR7uPjAKBggqhkjOPQQDAzBDMQswCQYDVQQGEwJVUzETMBEGA1UECgwKR29vZ2xlIExMQzEfMB0GA1UEAwwWR29vZ2xlIEMyUEEgUm9vdCBDQSBHMzAeFw0yNTA1MDgyMjM2MjZaFw0zMDA1MDgyMjM2MjZaMFExCzAJBgNVBAYTAlVTMRMwEQYDVQQKDApHb29nbGUgTExDMS0wKwYDVQQDDCRHb29nbGUgQzJQQSBNZWRpYSBTZXJ2aWNlcyAxUCBJQ0EgRzMwdjAQBgcqhkjOPQIBBgUrgQQAIgNiAAS4I+VTFKKW2qcHaXHYRLsUr5NVlaYDFHPMONPMpny6airK8KpIs6RkGs6J5ouqun6ufO3QQANZYfdfrY2rMRdF7Bbqtv+VLtVeRUIzTaALRmAlbv48KxmAuhQFRD6eQ3mjggEIMIIBBDAXBgNVHSAEEDAOMAwGCisGAQQBg+heAQEwDgYDVR0PAQH/BAQDAgEGMB8GA1UdJQQYMBYGCCsGAQUFBwME';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-forest-950 text-stone-50">
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="40 Vạn Thành highland greenhouses and terraced flower gardens in Đà Lạt, Vietnam"
          className="w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/70 to-forest-950/35" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-50/10 border border-stone-50/20 text-xs font-medium tracking-wider uppercase text-stone-100 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta-600" />
            Đà Lạt, Lâm Đồng, Vietnam | ~1,500m Highland Site
          </div>
          <h1 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight text-stone-50">
            Building a First-of-Its-Kind Living Farm &amp; Botanical Conservatory in Đà Lạt
          </h1>
          <p className="mt-5 text-base sm:text-lg text-stone-200 leading-relaxed max-w-2xl">
            We are re-engineering 40 Vạn Thành (KDL Vạn Hoa Đà Lạt) to unite commercial highland agronomy with high-volume agritourism. No prior resume gatekeeping: we are recruiting anyone across Vietnam, the Philippines, and ASEAN who dares to try, believes their ideas will work, and has the will to build connections and make the logistics happen.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#apply"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-terracotta-600 hover:bg-terracotta-700 text-stone-50 font-medium text-sm sm:text-base transition-colors shadow-lg shadow-black/20"
            >
              Submit Your Profile / Proposal
            </a>
            <a
              href="#roles"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-stone-50/10 hover:bg-stone-50/20 border border-stone-50/25 text-stone-50 font-medium text-sm sm:text-base transition-colors"
            >
              Explore 5 Specialist Briefs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
