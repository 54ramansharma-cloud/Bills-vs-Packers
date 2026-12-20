import type { Metadata } from 'next';
import type { Article, LiveMatchData } from '@/types/nfl';

export function getSiteUrl(): string {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  if (configured) {
    const withProto = /^https?:\/\//i.test(configured) ? configured : `https://${configured}`;
    return withProto.replace(/\/+$/, '');
  }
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
  type = 'website',
  imagePath = '/images/editorial-lambeau-clash.svg',
  publishedTime,
  modifiedTime,
  noIndex = false,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  imagePath?: string;
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  absoluteTitle?: boolean;
}): Metadata {
  const siteUrl = getSiteUrl();
  const cleanPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  const canonicalUrl = `${siteUrl}${cleanPath}`;
  const imageUrl = imagePath.startsWith('http') ? imagePath : `${siteUrl}${imagePath}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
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
    '@id': `${siteUrl}/#organization`,
    name: 'Bills vs Packers Portal',
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/apple-icon`,
      width: 180,
      height: 180,
    },
    description:
      'Independent NFL sports information portal covering Buffalo Bills vs Green Bay Packers live scores, stats, schedules, and news.',
  };
}

export function websiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: 'Bills vs Packers Portal',
    url: siteUrl,
    inLanguage: 'en-US',
    publisher: {
      '@id': `${siteUrl}/#organization`,
    },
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
    inLanguage: 'en-US',
    url: `${siteUrl}${path}`,
    isPartOf: {
      '@id': `${siteUrl}/#website`,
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

export function articleJsonLd(article: Article, basePath = '/nfl-news') {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    articleSection: article.category,
    inLanguage: 'en-US',
    isAccessibleForFree: true,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: article.authorName,
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Bills vs Packers Portal',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/apple-icon`,
        width: 180,
        height: 180,
      },
    },
    image: [`${siteUrl}${article.imageUrl}`],
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}${basePath}/${article.slug}`,
    },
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
