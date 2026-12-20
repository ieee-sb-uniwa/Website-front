import React from 'react'
import { sponsors } from "@/constants/constants.js";
import { getTranslations } from 'next-intl/server';
import { SponsorCarousel } from "./SponsorCarousel";

const tierOrder = ["diamond", "platinum", "gold", "silver", "bronze"];

export const Sponsors = async () => {
  const t = await getTranslations('Sponsors');

  const mainSponsors = tierOrder.flatMap((tier) =>
    sponsors.filter((s) => s.tier?.toLowerCase() === tier)
  );

  const supporters = sponsors.filter(
    (s) => !tierOrder.includes(s.tier?.toLowerCase())
  );

  return (
    <section className="bg-s3 overflow-clip hexagonal-mesh">
      <section className="mx-auto w-full max-w-7xl px-4 py-10 md:py-16 text-center">
        <header className="mb-10 md:mb-14">
          <p className="caption green_gradient mb-4 max-md:mb-2.5">{t('caption')}</p>
          <h3 className="h3 max-md:h5 text-p4 my-6">
            {t('heading')}
          </h3>
          <p className="my-6 h6 max-lg:body-2 text-p5 max-w-3xl mx-auto">
            {t('paragraph')}
          </p>
        </header>

        <div className="flex flex-col gap-10">
          <SponsorCarousel
            cards={mainSponsors}
            direction="left"
            duration="28s"
            showTier={true}
            label="Sponsors"
          />

          <SponsorCarousel
            cards={supporters}
            direction="right"
            duration="38s"
            showTier={false}
            label="Partners & Supporters"
          />
        </div>
      </section>
    </section>
  )
}
