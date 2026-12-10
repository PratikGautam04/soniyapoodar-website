
import type { MetadataValues } from '@/types/metadata';
import {
  getCardJsonData,
  getField,
  getFieldValue,
  getSection,
} from '@/utils/metadata';

import { AnimatedCounter } from './AnimatedCounter';
import { ScrollReveal } from './ScrollReveal';

interface StatsCounterProps {
  metadata?: MetadataValues | null;
}

interface StatisticItem {
  title?: string;
  number?: string;
  prefix?: string;
  suffix?: string;
  description?: string;
  format_without_comma?: string;
  icon_image?: string;
  icon_alt?: string;
}

const DEFAULT_STATS: StatisticItem[] = [
  {
    number: '20',
    suffix: '+',
    format_without_comma: 'true',
    title: 'Years Experience',
    description:
      'Over two decades of interior design and architecture experience.',
  },
  {
    number: '4',
    format_without_comma: 'true',
    title: 'Core Services',
    description:
      'Interior design, architectural planning, space consultation and project management.',
  },
  {
    number: '2',
    format_without_comma: 'true',
    title: 'Design Studios',
    description: 'Mumbai and Belgavi.',
  },
  {
    number: '40000',
    format_without_comma: 'false',
    title: 'Sq. Ft. Auditorium',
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

  const stats = metadataStats.length ? metadataStats : DEFAULT_STATS;

  return (
    <section className="py-20 bg-[var(--color-canvas-ivory)] border-y border-[#EAE5DC] relative">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal direction="up" distance={30} duration={800}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#EAE5DC]">
            {stats.map((item, idx) => {
              const number = Number(item.number);
              const end = Number.isFinite(number) ? number : 0;

              return (
                <div
                  key={`${item.title || 'statistic'}-${idx}`}
                  className={`flex flex-col items-start ${
                    idx !== 0
                      ? 'pt-8 sm:pt-0 sm:pl-8 lg:pl-10'
                      : ''
                  }`}
                >
                  {item.icon_image && (
                    <div className="w-10 h-10 mb-4">
                      <img
                        src={item.icon_image}
                        alt={item.icon_alt || ''}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="font-display text-5xl sm:text-6xl lg:text-[4rem] font-bold text-[#1C1A17] tracking-tight leading-none mb-4">
                    <AnimatedCounter
                      end={end}
                      prefix={item.prefix || ''}
                      suffix={item.suffix || ''}
                      formatWithoutComma={
                        item.format_without_comma === 'true'
                      }
                      duration={2200}
                    />
                  </div>

                  {item.title && (
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#1C1A17] mb-2 tracking-tight">
                      {item.title}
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
