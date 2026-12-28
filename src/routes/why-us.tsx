import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { SiteFrame } from "@/components/site-frame";
import { WhyUsQuotes } from "@/components/why-us-quotes";
import { media, pageBanners, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/why-us")({
  head: () => ({ meta: pageMeta("Why Us – JC Enterprises", "/why-us") }),
  component: Why,
});

function Why() {
  return (
    <SiteFrame>
      <PageBanner image={media(pageBanners.why)} kicker="Clients" title="Why Us" />
      <div id="container">
        <p className="why-intro">
          The JC Enterprises experience is best told by our clients throughout the years. In fact,
          we rely on referrals as a significant component of our business. Many of our clients have
          been with us for years completing their home’s design and ongoing maintenance. We feel
          honored to be a part of their story.
        </p>
        <WhyUsQuotes />
      </div>
    </SiteFrame>
  );
}
