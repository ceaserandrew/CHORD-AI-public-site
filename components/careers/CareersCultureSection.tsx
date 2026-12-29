import Image from 'next/image';
import {
  BookOpen,
  Brain,
  Briefcase,
  Check,
  CircleDollarSign,
  HeartPulse,
  MessageCircle,
  PartyPopper,
  Plane,
  Stethoscope,
  Users,
  Utensils,
} from 'lucide-react';
import {
  CAREERS_BENEFIT_CATEGORIES,
  CAREERS_CULTURE_CARDS,
  type BenefitIconKey,
} from '@/lib/careersData';
import { PageContainer } from '@/components/layout/PageContainer';
import amberCharmImg from '@/src/assets/images/benefit_charm_amber_1798373303994.jpg';
import coralCharmImg from '@/src/assets/images/benefit_charm_coral_1798373305433.jpg';
import emeraldCharmImg from '@/src/assets/images/benefit_charm_emerald_1798373306314.jpg';

const CHARM_ASSETS = {
  amber: amberCharmImg,
  coral: coralCharmImg,
  emerald: emeraldCharmImg,
} as const;

const BENEFIT_WASH_CLASSES = {
  amber:
    'bg-gradient-to-b from-[#FFD43B] via-[#FFE98F]/72 to-white',
  coral:
    'bg-gradient-to-b from-[#FFBAC8] via-[#FFE2E9]/72 to-white',
  emerald:
    'bg-gradient-to-b from-[#16B356] via-[#8CEAB0]/68 to-white',
} as const;

const STICKY_TOP_OFFSETS = [
  'lg:top-24',
  'lg:top-28',
  'lg:top-32',
  'lg:top-36',
] as const;

function BenefitItemIcon({ icon }: { icon: BenefitIconKey }) {
  const cls = 'mt-0.5 h-[18px] w-[18px] shrink-0 text-[#0D0D0D]';
  switch (icon) {
    case 'stethoscope':
      return <Stethoscope className={cls} aria-hidden="true" />;
    case 'brain':
      return <Brain className={cls} aria-hidden="true" />;
    case 'heart-pulse':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'circle-dollar':
      return <CircleDollarSign className={cls} aria-hidden="true" />;
    case 'plane':
      return <Plane className={cls} aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'party-popper':
      return <PartyPopper className={cls} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'message-circle':
      return <MessageCircle className={cls} aria-hidden="true" />;
    case 'check':
    default:
      return <Check className={cls} aria-hidden="true" />;
  }
}

export function CareersCultureSection() {
  return (
    <>
      {/* Band 3: Our Culture — Sticky Left Editorial Header + Overlapping Pastel Card Stack */}
      <section
        id="culture"
        aria-labelledby="careers-culture-heading"
        className="scroll-mt-24 bg-[#FAFAFA] py-20 lg:py-28"
      >
        <PageContainer width="wide">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <h2
                id="careers-culture-heading"
                className="font-serif text-[2rem] font-normal leading-[1.14] tracking-[-0.025em] text-[#0D0D0D] sm:text-[2.375rem]"
              >
                Our culture
              </h2>
              <p className="mt-4 max-w-[23rem] font-sans text-[0.9375rem] leading-[1.65] text-[#4A4A50]">
                The ambition of our work shapes our culture. We’re brought
                together by a passion for what we build and a commitment to
                tackling the hard challenges ahead.
              </p>
            </div>

            <div className="space-y-6 lg:col-span-6 lg:col-start-7 lg:space-y-8">
              {CAREERS_CULTURE_CARDS.map((card, index) => (
                <article
                  key={card.id}
                  style={{ backgroundColor: card.surfaceColor }}
                  className={`flex min-h-[320px] flex-col justify-between rounded-[20px] p-8 text-[#0D0D0D] shadow-[0_12px_32px_rgba(13,13,13,0.06)] sm:min-h-[380px] sm:p-10 lg:sticky lg:min-h-[420px] ${STICKY_TOP_OFFSETS[index] ?? 'lg:top-36'}`}
                >
                  <h3 className="font-sans text-[1.5rem] font-medium leading-[1.2] tracking-[-0.025em] text-[#0D0D0D] sm:text-[1.75rem]">
                    {card.title}
                  </h3>
                  <p className="max-w-[32rem] font-sans text-[0.9375rem] leading-[1.65] text-[#0D0D0D]/88 sm:text-[1rem]">
                    {card.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Band 4: Benefits — 3-Column Luminous Gradient-Wash Cards with Bespoke 3D Charms */}
      <section
        id="benefits"
        aria-labelledby="careers-benefits-heading"
        className="scroll-mt-24 bg-white py-20 lg:py-28"
      >
        <PageContainer width="wide">
          <div className="max-w-[34rem]">
            <h2
              id="careers-benefits-heading"
              className="font-serif text-[2rem] font-normal leading-[1.14] tracking-[-0.025em] text-[#0D0D0D] sm:text-[2.375rem]"
            >
              Founding terms
            </h2>
            <p className="mt-4 font-sans text-[0.9375rem] leading-[1.65] text-[#4A4A50]">
              We are in our founding pre-salary stage. Rather than promising
              corporate perks before their time, we offer direct founding equity
              pool ownership, honest working rhythms, and authorship across
              CHORD AI Lab and CHORD AI Group.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CAREERS_BENEFIT_CATEGORIES.map((category) => (
              <article
                key={category.id}
                className="flex flex-col overflow-hidden rounded-[20px] border border-[#E6E6EB] bg-white"
              >
                {/* Luminous top-to-white gradient header + floating 3D studio charm */}
                <div
                  className={`relative px-7 pt-28 pb-6 sm:pt-32 ${BENEFIT_WASH_CLASSES[category.charmKey]}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 right-4 h-28 w-28 sm:h-32 sm:w-32"
                  >
                    <Image
                      src={CHARM_ASSETS[category.charmKey]}
                      alt=""
                      width={160}
                      height={160}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain mix-blend-multiply contrast-[1.06] brightness-[1.04]"
                    />
                  </div>

                  <h3 className="relative z-10 font-sans text-[1.375rem] font-medium leading-[1.2] tracking-[-0.02em] text-[#0D0D0D]">
                    {category.title}
                  </h3>
                </div>

                {/* Structured Benefits Checklist */}
                <ul className="flex-1 space-y-4 px-7 pt-2 pb-8">
                  {category.items.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-start gap-3.5 font-sans text-[0.875rem] leading-[1.55] text-[#1F1F23]"
                    >
                      <BenefitItemIcon icon={item.icon} />
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>
    </>
  );
}
