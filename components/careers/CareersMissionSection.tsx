import Link from 'next/link';
import { PageContainer } from '@/components/layout/PageContainer';

export function CareersMissionSection() {
  return (
    <section
      aria-labelledby="careers-mission-heading"
      className="bg-white text-[#0D0D0D]"
    >
      <PageContainer width="wide">
        {/* Centered Mission Manifesto — Reference Band 3A */}
        <div className="mx-auto max-w-[44rem] py-24 text-center sm:py-28 lg:py-36">
          <h2
            id="careers-mission-heading"
            className="font-serif text-[2rem] font-normal leading-[1.14] tracking-[-0.025em] text-[#0D0D0D] sm:text-[2.625rem] [text-wrap:balance]"
          >
            Help shape AI that benefits everyone
          </h2>

          <p className="mx-auto mt-6 max-w-[37rem] font-serif text-[1.0625rem] leading-[1.68] text-[#3F3F46] sm:text-[1.125rem]">
            Our mission is to build verifiable intelligence and collaborative
            systems that expand human judgment across every discipline. As AI
            becomes more capable, our core belief remains that people should
            stay in clear command of reasoning and outcomes.
          </p>

          <div className="mt-9">
            <Link
              href="/company/about"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0D0D0D] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626]"
            >
              Learn about CHORD AI
            </Link>
          </div>
        </div>

        {/* Asymmetric Left-Anchored Research Story Block — Reference Band 3B */}
        <div className="pb-24 sm:pb-28 lg:pb-36">
          <div className="max-w-[31rem]">
            <h2 className="font-serif text-[1.875rem] font-normal leading-[1.16] tracking-[-0.025em] text-[#0D0D0D] sm:text-[2.25rem] [text-wrap:balance]">
              Research that changes what’s possible
            </h2>

            <p className="mt-4 font-sans text-[0.9375rem] leading-[1.65] text-[#4A4A50]">
              What starts as a foundational question at CHORD AI becomes a
              working system—like Thylas—that transforms how people investigate,
              create, and verify knowledge together.
            </p>

            <div className="mt-7">
              <Link
                href="/research"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0D0D0D] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626]"
              >
                Inside our research
              </Link>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
