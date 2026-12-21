import type { Handle } from 'remix/component'

import { PROFILE_URLS, SITE_URL } from '../../config.ts'
import { otherLocale, type I18n } from '../../i18n/index.ts'
import { paths } from '../../paths.ts'
import { I18nProvider } from '../../i18n/provider.tsx'
import { Document, type Seo } from '../document.tsx'
import { PageShell } from '../layout.tsx'
import { ApproachSection } from './approach.tsx'
import { CasesSection } from './cases.tsx'
import { CompanySection } from './company.tsx'
import { ContactSection } from './contact.tsx'
import { HeroSection } from './hero.tsx'
import { ProfileSection } from './profile.tsx'

export interface HomePageProps {
  i18n: I18n
}

const SOCIAL = Object.values(PROFILE_URLS)

function homeSeo({ locale }: I18n): Seo {
  let ja = locale === 'ja'
  return {
    title: ja
      ? '技術の話から、新しい事業をつくる。 | 株式会社TechTalk'
      : 'From a conversation about technology to a new business | TechTalk, Inc.',
    description: ja
      ? '経営と開発の両方を経験した代表が経営者と直接話し合い、新しい事業の構想から、動く最初のバージョンまで一緒に作ります。株式会社TechTalk。'
      : 'A founder with experience in both management and engineering works directly with business owners, from the first idea to a working first version. TechTalk, Inc.',
    path: paths.home(locale),
    siteName: ja ? '株式会社TechTalk' : 'TechTalk, Inc.',
    alternates: { ja: paths.home('ja'), en: paths.home('en') },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'TechTalk, Inc.',
      alternateName: '株式会社TechTalk',
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      description: ja
        ? '株式会社TechTalkは、経営者と直接話し合いながら新しい事業の構想から最初のバージョンの開発までを手がける会社です。自社プロダクトArtifact Shareを開発・運営しています。'
        : 'TechTalk, Inc. works directly with business owners to take new businesses from the first idea to a working first version, and develops and operates Artifact Share.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '日本橋室町1-11-12 日本橋水野ビル7階',
        addressLocality: '中央区',
        addressRegion: '東京都',
        postalCode: '103-0022',
        addressCountry: 'JP',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'contact@techtalk.jp',
        contactType: 'Customer Service',
      },
      founder: {
        '@type': 'Person',
        name: 'Coji Mizoguchi',
        alternateName: '溝口浩二',
        jobTitle: ja ? '代表取締役' : 'CEO',
        url: PROFILE_URLS.github,
        sameAs: SOCIAL,
      },
      sameAs: SOCIAL,
    },
  }
}

export function HomePage(handle: Handle<HomePageProps>) {
  return () => {
    let { i18n } = handle.props
    return (
      <Document locale={i18n.locale} seo={homeSeo(i18n)}>
        <I18nProvider value={i18n}>
          <PageShell home languageHref={paths.home(otherLocale(i18n.locale))}>
            <main id="main">
              <HeroSection />
              <CasesSection />
              <ApproachSection />
              <ProfileSection />
              <CompanySection />
              <ContactSection />
            </main>
          </PageShell>
        </I18nProvider>
      </Document>
    )
  }
}
