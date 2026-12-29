import Image from "next/image";
import {
  ACTIVE_AFFILIATIONS,
  CERTIFICATES,
  EDUCATION_AND_EXPERIENCE,
  IDENTITY,
  type AffiliationEntry,
} from "@/data/profile";

function AffiliationColumn({
  title,
  items,
  accent,
}: {
  title: string;
  items: AffiliationEntry[];
  accent?: boolean;
}) {
  return (
    <div>
      <h3
        className={`border-b border-[#CED8E3] pb-2.5 font-display text-sm font-bold ${
          accent ? "text-[#0B6E8C]" : "text-[#0F1A2B]"
        }`}
      >
        {title}
      </h3>
      <ul className="mt-4 space-y-4">
        {items.map((item) => (
          <li
            className={`rounded-lg border border-[#CED8E3] p-4 ${
              accent ? "bg-[#EDF1F5]/75" : "bg-[#F7F9FB]"
            }`}
            key={item.entity}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-display text-sm font-bold text-[#0F1A2B]" translate="no">
                {item.entity}
              </h4>
              <span
                className={`font-code text-[11px] ${
                  accent ? "text-[#0B6E8C]" : "text-[#566A80]"
                }`}
              >
                {item.period}
              </span>
            </div>
            <p className="mt-1 text-xs font-semibold text-[#3F5268]">{item.role}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#566A80]">{item.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AboutAndCertificates() {
  return (
    <div className="border-t border-[#CED8E3] bg-[#F7F9FB]/85">
      <section
        aria-labelledby="tentang-heading"
        className="mx-auto w-full max-w-[1320px] px-5 py-20 sm:px-8 md:px-12 md:py-28"
        id="tentang"
      >
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-xl border border-[#CED8E3] bg-[#EDF1F5]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  alt="Potret kartun bersih Aby Amanullah"
                  className="h-full w-full object-contain pt-3"
                  height={960}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 400px"
                  src="/hero/aby-portrait-clean.png"
                  width={768}
                />
              </div>
              <div className="border-t border-[#CED8E3] bg-[#F7F9FB] px-5 py-4">
                <p className="font-display text-base font-bold text-[#0F1A2B]" translate="no">
                  {IDENTITY.name}
                </p>
                <p className="mt-0.5 text-xs text-[#3F5268]">
                  {IDENTITY.major}, <span translate="no">{IDENTITY.institution}</span> (
                  {IDENTITY.studyPeriod})
                </p>
                <p className="mt-0.5 text-xs text-[#566A80]">{IDENTITY.city}, Riau</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2
              className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1A2B]"
              id="tentang-heading"
            >
              Tentang Aby
            </h2>

            <div className="mt-5 max-w-[66ch] space-y-4 text-base leading-[1.7] text-[#3F5268]">
              <p>
                Perjalanan saya dimulai dari jurusan Rekayasa Perangkat Lunak (RPL) di{" "}
                <span translate="no">SMKN 2 Pekanbaru</span> serta praktik kerja lapangan di{" "}
                <span translate="no">PT Perkebunan Nusantara IV (PTPN IV)</span>. Dari sana
                tumbuh kebiasaan menyelesaikan masalah teknis secara bertahap dan merapikan
                antarmuka agar mudah dipakai orang lain.
              </p>
              <p>
                Saat ini saya menempuh studi {IDENTITY.major} di{" "}
                <span translate="no">{IDENTITY.institution}</span> ({IDENTITY.studyPeriod})
                sambil aktif di <span translate="no">UKM CTS</span> divisi Mobile Programming,{" "}
                <span translate="no">UKM CSIRT</span> divisi Publikasi, serta kepanitiaan ISO
                dan PKM. Di luar kelas, saya membangun website, dashboard data, dan video motion
                sebagai ruang latihan untuk menggabungkan logika rekayasa dengan rasa visual.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              <AffiliationColumn accent items={ACTIVE_AFFILIATIONS} title="Aktif Saat Ini" />
              <AffiliationColumn
                items={EDUCATION_AND_EXPERIENCE}
                title="Riwayat Pendidikan & Praktik Kerja"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="sertifikat-heading"
        className="border-t border-[#CED8E3] bg-[#EDF1F5]"
        id="sertifikat"
      >
        <div className="mx-auto w-full max-w-[1320px] px-5 py-20 sm:px-8 md:px-12 md:py-24">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2
                className="font-display text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#0F1A2B]"
                id="sertifikat-heading"
              >
                Sertifikat &amp; Program
              </h2>
              <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[#3F5268] sm:text-base">
                Hanya mencantumkan program yang benar-benar diikuti tanpa menambahkan nomor
                kredensial atau penghargaan fiktif.
              </p>
            </div>
            <span className="font-code text-xs text-[#566A80]">Arsip terverifikasi</span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {CERTIFICATES.map((cert) => (
              <article className="surface-sheet p-6" key={cert.title}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs font-semibold text-[#0B6E8C]" translate="no">
                    {cert.organizer}
                  </span>
                  <span className="font-code text-xs text-[#566A80]">{cert.year}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0F1A2B]">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3F5268]">{cert.status}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
