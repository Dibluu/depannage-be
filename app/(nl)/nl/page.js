import Link from 'next/link'
import { JsonLd, SiteHeader, SiteFooter, Hero, Section, HowItWorks, LinkGrid, Faq, CtaBand, MobileBar } from '../../../components/seo/ui'
import Zones from '../../../components/home/Zones'
import { organization, website, faqPage, jsonLd } from '../../../lib/seo/schema'
import { absolute, pricesUrl, bookingUrl, tradeUrl } from '../../../lib/seo/routes'
import { activeTrades } from '../../../lib/seo/rollout'
import { TRADES } from '../../../lib/trades'
import { CATALOG, FEES, prestation, tradeRange } from '../../../lib/pricing'

export const metadata = {
  title: 'Slotenmaker, loodgieter, elektricien in Brussel | Dépannage.be',
  description: 'Slotenmaker, loodgieter, elektricien en chauffagist in Brussel en Brabant. Vaste prijs gekend vóór de verplaatsing, betalen na de interventie.',
  alternates: { canonical: absolute('/nl'), languages: { 'fr-BE': absolute('/'), 'nl-BE': absolute('/nl'), 'x-default': absolute('/') } },
}

// Same structure as the FR home (components/home/Trades.js): one block per trade with real
// catalogue prices, so the page targets the trade + Brussels queries with text in the HTML.
const BLOCKS = {
  serrurier: {
    title: 'Slotenmaker in Brussel en Brabant',
    text: 'Deur dichtgevallen, sleutels kwijt, afgebroken sleutel in het slot of deur geforceerd na een inbraak: de slotenmaker opent zonder schade waar het kan, vervangt de cilinder indien nodig en maakt uw deur dezelfde dag weer veilig.',
    jobs: ['porte-claquee', 'cylindre', 'effraction'],
  },
  plombier: {
    title: 'Loodgieter in Brussel en Brabant',
    text: 'Verstopt toilet of gootsteen, waterlek, doorlopende spoelbak of defecte boiler: de loodgieter ontstopt, herstelt het lek en vervangt het defecte toestel, met de prijs gekend vóór de verplaatsing.',
    jobs: ['debouchage-wc', 'fuite-apparente', 'chauffe-eau'],
  },
  electricien: {
    title: 'Elektricien in Brussel en Brabant',
    text: 'Geen stroom meer, verliesschakelaar die uitvalt, stopcontact dat warm wordt of een installatie die conform moet voor een AREI-keuring: de elektricien zoekt de storing, vervangt het defecte materiaal en beveiligt de zekeringkast.',
    jobs: ['panne', 'differentiel', 'conformite'],
  },
  chauffagiste: {
    title: 'Chauffagist in Brussel en Brabant',
    text: 'Ketel in panne, geen warm water meer, dalende druk of verplicht jaarlijks onderhoud: de chauffagist zet uw verwarming weer aan en bezorgt u het onderhoudsattest.',
    jobs: ['panne-chaudiere', 'entretien-gaz', 'pression'],
  },
}

const claquee = CATALOG.Serrurerie.find(p => p.id === 'porte-claquee')

const FAQS = [
  {
    q: 'Hoeveel kost een slotenmaker in Brussel?',
    a: `Een dichtgevallen deur openen kost van ${claquee.min} € tot ${claquee.max} €, verplaatsing en werkuren inbegrepen, incl. btw. Elke interventie heeft haar eigen prijsvork, vermeld op onze prijspagina's en bevestigd vóór de vakman vertrekt.`,
  },
  {
    q: 'Komt u ook ’s nachts, in het weekend en op feestdagen?',
    a: `Ja, een dringende aanvraag kan op elk uur. Tussen 20u en 8u, in het weekend en op feestdagen komt er één toeslag bij (${FEES.Serrurerie.surcharge} € voor een slotenmaker): die staat vermeld vóór u reserveert en wordt nooit gecumuleerd.`,
  },
  {
    q: 'Hoe wordt de prijs berekend?',
    a: 'De prijs hangt af van het type interventie en de geschatte duur. U kent hem vóór u bevestigt, zodat u bij aankomst van de vakman geen verrassingen hebt.',
  },
  {
    q: 'Wat als het probleem ingewikkelder is?',
    a: 'De vakman verwittigt u ter plaatse vóór hij verder gaat. U beslist bij elke stap: geen bijkomende werken zonder uw uitdrukkelijk akkoord.',
  },
  {
    q: 'In welke gemeenten komt u tussen?',
    a: 'Dépannage.be komt tussen in de 19 Brusselse gemeenten, in Waals-Brabant en in Vlaams-Brabant. Geef uw postcode in bij het reserveren: we bevestigen meteen of een partnervakman uw adres bedient.',
  },
  {
    q: 'Kan ik mijn reservatie annuleren?',
    a: 'Ja, gratis tot 2 uur vóór de interventie. Daarna kunnen annuleringskosten aangerekend worden voor de verplaatsing van de vakman.',
  },
]

const euro = n => `${n} €`

export default function Page() {
  const live = activeTrades('nl')
  return (
    <>
      <JsonLd data={jsonLd(organization(), website(), faqPage(FAQS))} />
      <SiteHeader lang="nl" altHref="/" />
      <main className="pb-20 sm:pb-0">
        <Hero
          lang="nl"
          h1="Slotenmaker, loodgieter, elektricien en chauffagist in Brussel en Brabant, aan een vaste prijs."
          lead="U kent de prijsvork vóór de verplaatsing en betaalt pas na de interventie. Online reserveren, ook ’s nachts en in het weekend."
          bookHref={bookingUrl('nl')}
        />
        <Section title="Zo werkt het"><HowItWorks lang="nl" /></Section>
        <Section title="Onze vakgebieden in Brussel en Brabant">
          <div className="grid gap-4 sm:grid-cols-2">
            {Object.values(TRADES).map(trade => {
              const block = BLOCKS[trade.id]
              const range = tradeRange(trade.key)
              const href = live.includes(trade.id) ? tradeUrl(trade.id, 'nl') : pricesUrl('nl', trade.id)
              return (
                <article key={trade.id} className="rounded-xl border border-black/10 p-5">
                  <h3 className="text-lg font-extrabold text-navy"><Link href={href}>{block.title}</Link></h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/75">{block.text}</p>
                  <ul className="mt-3 list-none space-y-1 text-sm">
                    {block.jobs.map(id => prestation(trade.key, id)).filter(Boolean).map(p => (
                      <li key={p.id} className="flex justify-between gap-3">
                        <span>{p.nl}</span><b className="whitespace-nowrap tabular-nums">{euro(p.min)} – {euro(p.max)}</b>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 text-sm text-navy/60">Van {euro(range.low)} tot {euro(range.high)} naargelang de interventie</div>
                  <Link href={href} className="mt-2 inline-block text-sm font-semibold text-orange">Alle prijzen van een {trade.name.nl.toLowerCase()} →</Link>
                </article>
              )
            })}
          </div>
        </Section>
        <Zones lang="nl" />
        <Section title="Onze prijzen">
          <LinkGrid links={Object.values(TRADES).map(tr => ({ href: pricesUrl('nl', tr.id), label: `Prijs ${tr.name.nl.toLowerCase()}` }))} />
          <Link href={pricesUrl('nl')} className="mt-3 inline-block text-sm font-semibold text-orange">Alle prijzen →</Link>
        </Section>
        <Section title="Veelgestelde vragen"><Faq faqs={FAQS} /></Section>
        <CtaBand lang="nl" title="Een vakman nodig in Brussel of Brabant?" href={bookingUrl('nl')} />
      </main>
      <SiteFooter lang="nl" />
      <MobileBar lang="nl" href={bookingUrl('nl')} />
    </>
  )
}
