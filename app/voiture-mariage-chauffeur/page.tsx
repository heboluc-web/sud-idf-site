import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voiture de mariage avec chauffeur | VTC Premium",
  description:
    "Voiture de mariage avec chauffeur à Paris et en Île-de-France. Chauffeur VTC pour les mariés, invités, cérémonies et réceptions, avec un service élégant et personnalisé.",
  alternates: {
    canonical:
      "https://www.sudidfexecutivetransport.fr/voiture-mariage-chauffeur",
  },
};

export default function VoitureMariageChauffeur() {
  return (
    <main className="min-h-screen bg-black text-white">
      <nav className="border-b border-amber-500/20 bg-black px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="/" className="block">
            <div className="text-xl tracking-[0.45em] text-white">
              SUD IDF
            </div>
            <div className="mt-1 text-[10px] tracking-[0.5em] text-amber-400">
              EXECUTIVE TRANSPORT
            </div>
          </a>

          <div className="hidden items-center gap-8 text-xs tracking-[0.25em] text-neutral-300 md:flex">
            <a href="/chauffeur-prive-paris" className="hover:text-amber-400">
              PARIS
            </a>
            <a href="/chauffeur-prive-orly" className="hover:text-amber-400">
              ORLY
            </a>
            <a href="/chauffeur-prive-cdg" className="hover:text-amber-400">
              CDG
            </a>
            <a href="/chauffeur-business" className="hover:text-amber-400">
              BUSINESS
            </a>
            <a href="/reservation" className="hover:text-amber-400">
              RÉSERVATION
            </a>
            <a href="/contact" className="hover:text-amber-400">
              CONTACT
            </a>
          </div>
        </div>
      </nav>

      <section className="relative isolate flex min-h-[680px] items-center overflow-hidden border-b border-amber-500/20 bg-black md:min-h-[780px]">
        {/* Grande image de mariage en arrière-plan, sur toute la largeur */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat md:bg-cover transition-transform duration-[1800ms] ease-out hover:scale-[1.01]"
          style={{ backgroundImage: "url('/mariage-mercedes-classe-s.webp')" }}
        />
        {/* Voile sombre pour conserver une excellente lisibilité du texte */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/30 to-black/5"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-black/25 via-transparent to-black/5"
        />

        <div className="mx-auto w-full max-w-7xl px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <p className="mb-6 text-xs uppercase tracking-[0.45em] text-amber-400 md:text-sm">
              Mariage · Élégance · Sérénité
            </p>
            <h1 className="text-5xl font-light leading-[1.08] tracking-[0.04em] text-white md:text-7xl">
              Votre mariage,
              <span className="mt-3 block font-serif italic text-amber-400 md:mt-5">
                notre élégance
              </span>
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-white/85 md:text-xl md:leading-9">
              Une voiture avec chauffeur pour accompagner les mariés et leurs
              invités avec élégance, ponctualité et discrétion à Paris et en
              Île-de-France. De la cérémonie à la réception, chaque trajet est
              organisé selon le déroulement de votre journée.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="/contact"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-amber-400 bg-amber-400 px-9 py-4 text-sm font-semibold tracking-[0.14em] text-black transition duration-300 hover:bg-transparent hover:text-amber-300"
              >
                DEMANDER UN DEVIS
              </a>
              <a
                href="/reservation"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-amber-400/80 bg-black/25 px-9 py-4 text-sm tracking-[0.14em] text-white backdrop-blur-sm transition duration-300 hover:bg-amber-400 hover:text-black"
              >
                RÉSERVER UN CHAUFFEUR
              </a>
            </div>
            <p className="mt-8 text-[10px] tracking-[0.22em] text-white/60 md:text-xs">
              SUD IDF EXECUTIVE TRANSPORT · SERVICE VTC PREMIUM
            </p>
          </div>
        </div>
      </section>


      <section className="border-b border-amber-500/20 bg-neutral-950 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-amber-400">
              Notre sélection
            </p>
            <h2 className="mt-5 text-3xl font-light tracking-[0.16em] text-white md:text-4xl">
              Des véhicules d’exception pour votre mariage
            </h2>
            <p className="mt-7 text-base leading-8 text-neutral-400">
              Pour accompagner votre journée avec élégance, découvrez deux
              ambiances de notre sélection de véhicules avec chauffeur.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <article className="group overflow-hidden rounded-3xl border border-amber-500/20 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition duration-700 hover:-translate-y-1 hover:border-amber-400/50">
              <img
                src="/mariage-mercedes-classe-s.webp"
                alt="Mercedes noire décorée de fleurs pour un mariage devant un château"
                className="h-[280px] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110 md:h-[360px]"
                loading="lazy"
              />
              <div className="p-7">
                <h3 className="text-xl tracking-[0.12em] text-amber-400">
                  Mercedes – Élégance et raffinement
                </h3>
                <p className="mt-3 text-sm leading-7 text-neutral-400">
                  Une berline élégante pour accompagner les mariés et leurs
                  proches lors des moments importants de cette journée.
                </p>
              </div>
            </article>

            <article className="group overflow-hidden rounded-3xl border border-amber-500/20 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition duration-700 hover:-translate-y-1 hover:border-amber-400/50">
              <img
                src="/mariage-range-rover.webp"
                alt="Range Rover noir accompagné des mariés devant un château au coucher du soleil"
                className="h-[280px] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110 md:h-[360px]"
                loading="lazy"
              />
              <div className="p-7">
                <h3 className="text-xl tracking-[0.12em] text-amber-400">
                  Range Rover – Présence et prestige
                </h3>
                <p className="mt-3 text-sm leading-7 text-neutral-400">
                  Un SUV au caractère affirmé pour une arrivée remarquée et un
                  accompagnement confortable tout au long de votre événement.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-amber-500/20 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-amber-400">
              Votre journée
            </p>

            <h2 className="mt-5 text-3xl font-light tracking-[0.16em] text-white md:text-4xl">
              Une voiture avec chauffeur pour votre mariage
            </h2>

            <p className="mt-8 text-base leading-8 text-neutral-400">
              Pour les mariés comme pour les invités, nous proposons un service
              de transport privé pensé pour accompagner chaque moment de votre
              journée avec confort, ponctualité et discrétion.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              [
                "Voiture des mariés",
                "Une voiture avec chauffeur pour accompagner les mariés entre leur domicile, la cérémonie, les lieux de réception et les différents rendez-vous de la journée.",
                "/chauffeur-vtc-mariage",
              ],
              [
                "Transport des invités",
                "Organisez les déplacements de vos invités entre hôtels, cérémonie, réception et gare ou aéroport.",
                "/reservation",
              ],
              [
                "Cérémonie et réception",
                "Un transport coordonné pour faciliter les déplacements entre les différents lieux de votre mariage.",
                "/contact",
              ],
              [
                "Mise à disposition",
                "Un chauffeur disponible pendant plusieurs heures pour accompagner votre programme et vos déplacements.",
                "/chauffeur-prive-mise-a-disposition",
              ],
              [
                "Gares et aéroports",
                "Prise en charge des mariés ou des invités depuis Paris-Orly, Paris-CDG, Beauvais et les principales gares.",
                "/reservation",
              ],
              [
                "Service VIP",
                "Une prestation discrète et personnalisée pour les mariés, familles et invités souhaitant un niveau de confort premium.",
                "/transport-vip",
              ],
            ].map(([title, text, href]) => (
              <a
                key={title}
                href={href}
                className="group block rounded-3xl border border-amber-500/20 bg-neutral-950/90 p-8 transition duration-300 hover:-translate-y-1 hover:border-amber-400/70 hover:bg-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
                aria-label={`${title} – en savoir plus`}
              >
                <h3 className="text-lg tracking-[0.12em] text-amber-400 transition group-hover:text-amber-300">
                  {title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-neutral-400">
                  {text}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-amber-300">
                  EN SAVOIR PLUS
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden border-b border-amber-500/20 bg-neutral-950 px-6 py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: "url('/mariage-range-rover.webp')" }}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/80" />
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-amber-400">
              Une prestation élégante
            </p>

            <h2 className="mt-5 text-3xl font-light tracking-[0.14em] text-white md:text-4xl">
              Le confort d’un chauffeur privé pour votre mariage
            </h2>

            <p className="mt-7 text-base leading-8 text-neutral-400">
              Le jour de votre mariage, chaque déplacement doit rester simple
              et serein. Notre service de voiture avec chauffeur vous permet
              de vous déplacer sans avoir à gérer la conduite, le stationnement
              ou les contraintes liées aux trajets.
            </p>

            <p className="mt-5 text-base leading-8 text-neutral-400">
              Nous pouvons organiser les transferts des mariés, des proches et
              des invités selon le déroulement de votre journée.
            </p>
          </div>

          <div className="rounded-3xl border border-amber-500/20 bg-black p-10">
            <h3 className="text-xl tracking-[0.14em] text-amber-400">
              Pour les mariés et les invités
            </h3>

            <ul className="mt-7 space-y-5 text-sm leading-7 text-neutral-400">
              <li>✓ Chauffeur professionnel et ponctuel</li>
              <li>✓ Véhicule premium et confortable</li>
              <li>✓ Service discret et personnalisé</li>
              <li>✓ Prise en charge aux adresses souhaitées</li>
              <li>✓ Organisation des transferts entre plusieurs lieux</li>
              <li>✓ Possibilité de mise à disposition</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-amber-500/20 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-light tracking-[0.16em] text-amber-400 md:text-4xl">
            Voiture de mariage avec chauffeur en Île-de-France
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-center text-sm leading-7 text-neutral-500">
            Nous accompagnons les mariés et leurs invités à Paris et dans les
            différents départements d’Île-de-France.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Paris", "/chauffeur-prive-paris"],
              ["Essonne", "/vtc-essonne"],
              ["Seine-et-Marne", "/chauffeur-prive-paris"],
              ["Hauts-de-Seine", "/chauffeur-prive-paris"],
              ["Yvelines", "/chauffeur-vtc-versailles"],
              ["Val-de-Marne", "/chauffeur-prive-paris"],
              ["Val-d’Oise", "/chauffeur-prive-paris"],
              ["Seine-Saint-Denis", "/chauffeur-prive-paris"],
            ].map(([place, href]) => (
              <a
                key={place}
                href={href}
                className="flex min-h-[100px] items-center justify-center rounded-2xl border border-amber-500/15 bg-black p-6 text-center text-sm text-neutral-300 transition hover:border-amber-400 hover:text-amber-400"
              >
                Voiture de mariage à {place}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-amber-500/20 bg-neutral-950 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-light tracking-[0.16em] text-amber-400 md:text-4xl">
            Nos autres prestations
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <a
              href="/chauffeur-vtc-mariage"
              className="rounded-2xl border border-amber-500/15 bg-black p-7 text-center text-sm text-neutral-300 transition hover:border-amber-400 hover:text-amber-400"
            >
              Chauffeur VTC mariage
            </a>

            <a
              href="/chauffeur-prive-mise-a-disposition"
              className="rounded-2xl border border-amber-500/15 bg-black p-7 text-center text-sm text-neutral-300 transition hover:border-amber-400 hover:text-amber-400"
            >
              Mise à disposition
            </a>

            <a
              href="/transport-longue-distance"
              className="rounded-2xl border border-amber-500/15 bg-black p-7 text-center text-sm text-neutral-300 transition hover:border-amber-400 hover:text-amber-400"
            >
              Transport longue distance
            </a>

            <a
              href="/service-transport-personnes-chauffeur"
              className="rounded-2xl border border-amber-500/15 bg-black p-7 text-center text-sm text-neutral-300 transition hover:border-amber-400 hover:text-amber-400"
            >
              Transport de personnes
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-amber-500/20 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-light tracking-[0.16em] text-amber-400 md:text-4xl">
            Questions fréquentes
          </h2>

          <div className="mt-12 space-y-4">
            {[
              [
                "Proposez-vous une voiture avec chauffeur pour les mariés ?",
                "Oui. Nous pouvons accompagner les mariés pendant leurs différents déplacements entre leur domicile, la cérémonie, les photos et le lieu de réception.",
              ],
              [
                "Pouvez-vous transporter les invités du mariage ?",
                "Oui. Nous pouvons organiser les transferts des invités entre hôtels, gares, aéroports, cérémonie et réception.",
              ],
              [
                "Est-il possible de réserver un chauffeur pour plusieurs heures ?",
                "Oui. Une prestation de mise à disposition peut être organisée afin de disposer d’un chauffeur pendant plusieurs heures.",
              ],
              [
                "Intervenez-vous pour les mariages en Île-de-France ?",
                "Oui. Nous intervenons à Paris et dans les différents départements d’Île-de-France.",
              ],
              [
                "Comment obtenir un tarif pour un mariage ?",
                "Les prestations de mariage sont personnalisées selon le nombre de personnes, les horaires, les lieux et les différents trajets. Contactez-nous pour étudier votre besoin.",
              ],
            ].map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-2xl border border-amber-500/15 bg-black p-6"
              >
                <summary className="cursor-pointer list-none text-base text-white group-open:text-amber-400">
                  {question}
                </summary>

                <p className="mt-4 text-sm leading-7 text-neutral-400">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-28 text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-amber-400">
          SUD IDF Executive Transport
        </p>

        <h2 className="mx-auto mt-6 max-w-4xl text-3xl font-light tracking-[0.14em] text-white md:text-5xl">
          Votre voiture de mariage avec chauffeur
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-400">
          Préparez votre transport pour le jour J et bénéficiez d’un service
          premium adapté à votre organisation.
        </p>

        <a
          href="/contact"
          className="mt-10 inline-flex rounded-full border border-amber-400 bg-amber-400 px-10 py-4 text-sm font-medium tracking-[0.18em] text-black transition hover:bg-transparent hover:text-amber-400"
        >
          DEMANDER UN DEVIS
        </a>
      </section>

      <footer className="border-t border-amber-500/20 bg-black px-6 py-12">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <div className="text-lg tracking-[0.35em] text-white">SUD IDF</div>

            <div className="mt-1 text-[9px] tracking-[0.45em] text-amber-400">
              EXECUTIVE TRANSPORT
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-500">
              Chauffeur privé premium en Île-de-France pour particuliers,
              entreprises et événements.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-amber-400">
              Navigation
            </h3>

            <div className="mt-5 space-y-3 text-sm text-neutral-500">
              <a href="/" className="block hover:text-amber-400">
                Accueil
              </a>

              <a href="/reservation" className="block hover:text-amber-400">
                Réservation
              </a>

              <a href="/contact" className="block hover:text-amber-400">
                Contact
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-amber-400">
              Contact
            </h3>

            <div className="mt-5 space-y-3 text-sm text-neutral-500">
              <p>06 68 86 36 73</p>
              <p>contact@sudidfexecutivetransport.fr</p>
              <p>Corbeil-Essonnes · Île-de-France</p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-7xl flex-wrap gap-5 border-t border-amber-500/10 pt-6 text-xs text-neutral-600">
          <a href="/mentions-legales" className="hover:text-amber-400">
            Mentions légales
          </a>

          <a href="/cgv" className="hover:text-amber-400">
            CGV
          </a>

          <a href="/confidentialite" className="hover:text-amber-400">
            Confidentialité
          </a>
        </div>
      </footer>
    </main>
  );
}