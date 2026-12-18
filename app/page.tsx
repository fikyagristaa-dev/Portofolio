import Image from "next/image";
import ThemeToggle from "./components/ThemeToggle";
import {
  activities,
  learningNote,
  profile,
  projects,
  sections,
  skillGroups,
  timeline,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      <a className="skip" href="#utama">
        Lompat ke isi
      </a>

      <header className="top">
        <div className="shell top__inner">
          <a className="mark" href="#utama">
            Fiky Putra Agus Risananta <span>/ RPL</span>
          </a>
          <nav className="nav" aria-label="Bagian halaman">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.title}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="utama">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.fullName,
              url: "https://fiky-agristaa.vercel.app",
              email: `mailto:${profile.email}`,
              jobTitle: "Siswa Rekayasa Perangkat Lunak",
              address: profile.location,
              alumniOf: {
                "@type": "School",
                name: "SMKN Pasirian",
              },
              sameAs: [
                profile.github.href,
                profile.instagram.href,
                profile.whatsapp.href,
              ],
            }),
          }}
        />
        <section className="intro shell">
          <div className="intro__main">
            <div>
              <p className="intro__eyebrow">Pasirian, Lumajang, Jawa Timur</p>
              <h1>Fiky Putra Agus Risananta</h1>
              <p className="intro__headline">{profile.headline}</p>
              <p className="intro__lead">{profile.lead}</p>
            </div>
            <figure className="intro__photo">
              <img
                src="/profile.jpg"
                alt="Fiky duduk di lereng bukit menghadap lembah dan pegunungan"
                width={720}
                height={900}
                loading="eager"
                decoding="async"
              />
            </figure>
          </div>

          <div className="intro__grid">
            <dl className="facts">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={profile.github.href} rel="me noopener">
                    {profile.github.display}
                  </a>
                </dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={profile.whatsapp.href} rel="noopener">
                    {profile.whatsapp.display}
                  </a>
                </dd>
              </div>
            </dl>
            <p className="status">
              <b>Ketersediaan.</b> {profile.status}
            </p>
          </div>
        </section>

        <section className="section shell" id="kerja">
          <div className="section__head">
            <span className="section__num">01</span>
            <h2>Proyek</h2>
          </div>
          <p className="section__note">
            Lima proyek: dua bisa dibuka langsung, tiga berjalan di domain sendiri.
          </p>
          <ol className="projects">
            {projects.map((p) => (
              <li className="project" key={p.name}>
                <div>
                  <h3 className="project__name">{p.name}</h3>
                  <div className="project__meta">
                    <span>{p.stack.slice(0, 2).join(" / ")}</span>
                  </div>
                </div>
                <div className="project__body">
                  <p className="project__summary">{p.summary}</p>
                  <p className="project__detail">{p.detail}</p>
                  <ul className="project__stack" aria-label="Teknologi">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <div className="project__links">
                    {p.repo && (
                      <a href={p.repo} rel="noopener">
                        Repositori GitHub
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} rel="noopener">
                        Situs langsung
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section shell" id="kemampuan">
          <div className="section__head">
            <span className="section__num">02</span>
            <h2>Kemampuan</h2>
          </div>
          <p className="section__note">
            Daftar ini hanya memuat hal yang pernah saya pakai sampai jadi, bukan
            yang baru saya baca.
          </p>

          <div className="skills">
            {skillGroups.map((g) => (
              <div className="skill" key={g.area}>
                <span className="skill__area">{g.area}</span>
                <ul className="skill__items">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <span className="skill__basis">{g.basis}</span>
              </div>
            ))}
          </div>
          <p className="learning-note">{learningNote}</p>
        </section>

        <section className="section shell" id="kegiatan">
          <div className="section__head">
            <span className="section__num">03</span>
            <h2>Kegiatan</h2>
          </div>
          <p className="section__note">
            Di luar pelajaran sekolah: perangkat keras, relawan, dan produk yang
            masih berjalan.
          </p>

          <ol className="projects">
            {activities.map((a) => (
              <li className="project" key={a.title}>
                <div>
                  <h3 className="project__name">{a.title}</h3>
                  <div className="project__meta">
                    <span>{a.kind}</span>
                  </div>
                </div>
                <div className="project__body">
                  <p className="project__summary">{a.body}</p>
                  {a.images && (
                    <ul className="evidence" aria-label="Dokumentasi">
                      {a.images.map((img) => (
                        <li key={img.src}>
                          <img
                            src={img.src}
                            alt={img.alt}
                            width={1280}
                            height={964}
                            loading="lazy"
                            decoding="async"
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                  {a.link && (
                    <div className="project__links">
                      <a href={a.link.href} rel="noopener">
                        {a.link.label}
                      </a>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section shell" id="latar">
          <div className="section__head">
            <span className="section__num">04</span>
            <h2>Latar</h2>
          </div>

          <ol className="timeline">
            {timeline.map((t) => (
              <li className="step" key={t.title}>
                <span className="step__period">{t.period}</span>
                <div>
                  <h3>{t.title}</h3>
                  <p className="step__place">{t.place}</p>
                  <p>{t.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section shell" id="kontak">
          <div className="section__head">
            <span className="section__num">04</span>
            <h2>Kontak</h2>
          </div>
          <p className="contact__lead">
            Cara paling cepat: email atau WhatsApp. Saya membaca keduanya setiap
            hari setelah pulang sekolah.
          </p>
          <a className="contact__mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>

          <ul className="contact__list">
            <li>
              <a href={profile.whatsapp.href} rel="noopener">
                <span className="contact__label">WhatsApp</span>
                {profile.whatsapp.display}
              </a>
            </li>
            <li>
              <a href={profile.instagram.href} rel="noopener">
                <span className="contact__label">Instagram</span>
                {profile.instagram.display}
              </a>
            </li>
            <li>
              <a href={profile.github.href} rel="me noopener">
                <span className="contact__label">GitHub</span>
                {profile.github.display}
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="shell foot">
        <p>
          Fiky Putra Agus Risananta. Situs ini ditulis dengan Next.js dan
          dihosting di Vercel.
        </p>
        <p>{profile.location}</p>
      </footer>
    </>
  );
}
