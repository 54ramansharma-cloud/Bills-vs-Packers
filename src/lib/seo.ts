import type { Metadata } from 'next';
import type { Article, LiveMatchData } from '@/types/nfl';

export function getSiteUrl(): string {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  if (configured) return configured.replace(/\/+$/, '');
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'http://localhost:3000';
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = 'website',
  imagePath = '/images/editorial-lambeau-clash.svg',
  publishedTime,
  modifiedTime,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
  imagePath?: string;
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}): Metadata {
  const siteUrl = getSiteUrl();
  const cleanPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  const canonicalUrl = `${siteUrl}${cleanPath}`;
  const imageUrl = imagePath.startsWith('http') ? imagePath : `${siteUrl}${imagePath}`;

  return {
    title,
    description,
    ...(keywords && keywords.length ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      type,
      title,
      description,
      url: canonicalUrl,
      siteName: 'Bills vs Packers Portal',
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function organizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Bills vs Packers Portal',
    url: siteUrl,
    logo: `${siteUrl}/favicon.svg`,
    description:
      'Independent NFL sports information blog covering Buffalo Bills vs Green Bay Packers live scores, stats, schedules, and news.',
  };
}

export function websiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Bills vs Packers Portal',
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/nfl-news?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function webPageJsonLd(title: string, description: string, path: string) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: `${siteUrl}${path}`,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Bills vs Packers Portal',
      url: siteUrl,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function articleJsonLd(article: Article) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: article.authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Bills vs Packers Portal',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/favicon.svg`,
      },
    },
    image: [`${siteUrl}${article.imageUrl}`],
    mainEntityOfPage: `${siteUrl}/nfl-news/${article.slug}`,
  };
}

export function sportsEventJsonLd(match: LiveMatchData | null) {
  if (!match || !match.scheduled) return null;
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsEvent',
    name: `${match.awayTeam.name} vs ${match.homeTeam.name}`,
    startDate: match.scheduled,
    eventStatus:
      match.status === 'Live'
        ? 'https://schema.org/EventScheduled'
        : match.status === 'Final'
          ? 'https://schema.org/EventCompleted'
          : 'https://schema.org/EventScheduled',
    sport: 'American Football',
    url: `${siteUrl}/live-score`,
    competitor: [
      { '@type': 'SportsTeam', name: match.awayTeam.name },
      { '@type': 'SportsTeam', name: match.homeTeam.name },
    ],
    location: {
      '@type': 'Place',
      name: match.stadium,
      address: match.location || match.stadium,
    },
  };
}

export function faqPageJsonLd(items: { question: string; answer: string }[]) {
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
