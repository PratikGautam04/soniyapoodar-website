
import type { MetadataValues } from '@/types/metadata';
import {
  getCardJsonData,
  getField,
  getSection,
} from '@/utils/metadata';

import { AnimatedCounter } from './AnimatedCounter';
import { ScrollReveal } from './ScrollReveal';

interface StatsCounterProps {
  metadata?: MetadataValues | null;
}

interface StatisticItem {
  heading?: string;
  subheading?: string;
  description?: string;
}

const DEFAULT_STATS: StatisticItem[] = [
  {
    heading: '20+',
    subheading: 'Years Experience',
    description:
      'Over two decades of interior design and architecture experience.',
  },
  {
    heading: '4',
    subheading: 'Core Services',
    description:
      'Interior design, architectural planning, space consultation and project management.',
  },
  {
    heading: '2',
    subheading: 'Design Studios',
    description: 'Mumbai and Belgavi.',
  },
  {
    heading: '40,000',
    subheading: 'Sq. Ft. Auditorium',
    description:
      'Award-winning BS Jirge Auditorium, honoured at Smart Home Expo 2024.',
  },
];

export const StatsCounter = ({
  metadata,
}: StatsCounterProps) => {
  const statsSection = getSection(metadata, 'statistics');

  const metadataStats = getCardJsonData(
    getField(statsSection, 'stats_items')
  ) as StatisticItem[];

  const stats = metadataStats.length
    ? metadataStats
    : DEFAULT_STATS;

  return (
    <section className="py-20 bg-[var(--color-canvas-ivory)] border-y border-[#EAE5DC] relative">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal direction="up" distance={30} duration={800}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#EAE5DC]">
            {stats.map((item, idx) => {
              const heading = item.heading || '';
              const numberMatch = heading.match(/-?\d[\d,]*(?:\.\d+)?/);

              const end = numberMatch
                ? Number(numberMatch[0].replace(/,/g, ''))
                : 0;

              const prefix = numberMatch
                ? heading.slice(0, numberMatch.index)
                : '';

              const suffix = numberMatch
                ? heading.slice(
                    numberMatch.index! + numberMatch[0].length
                  )
                : '';

              return (
                <div
                  key={`${item.subheading || 'statistic'}-${idx}`}
                  className={`flex flex-col items-start ${
                    idx !== 0
                      ? 'pt-8 sm:pt-0 sm:pl-8 lg:pl-10'
                      : ''
                  }`}
                >
                  <div className="font-display text-5xl sm:text-6xl lg:text-[4rem] font-bold text-[#1C1A17] tracking-tight leading-none mb-4">
                    {numberMatch ? (
                      <AnimatedCounter
                        end={end}
                        prefix={prefix}
                        suffix={suffix}
                        formatWithoutComma={!heading.includes(',')}
                        duration={2200}
                      />
                    ) : (
                      heading
                    )}
                  </div>

                  {item.subheading && (
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#1C1A17] mb-2 tracking-tight">
                      {item.subheading}
                    </h3>
                  )}

                  {item.description && (
                    <p className="text-xs sm:text-sm text-[#736E65] leading-relaxed max-w-[280px]">
                      {item.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
