export function SiteFooter() {
  return (
    <footer className="mx-auto mt-24 max-w-5xl border-t border-line px-5 pb-12 pt-8 text-[0.9rem] leading-relaxed text-muted sm:px-8">
      <div className="max-w-prose space-y-3">
        <p>
          Steven Booth is a Qualified Acupuncture Practitioner in the Byron Bay region of Australia.
        </p>
        <p>
          299 Myocum Road, Ewingsdale NSW 2481 ·{' '}
          <a href="tel:+61427111460" className="text-muted">0427 111 460</a> ·{' '}
          <a href="mailto:sleep@stevenboothacupuncture.com.au" className="text-muted">
            sleep@stevenboothacupuncture.com.au
          </a>
        </p>
        <p>
          General education, not medical advice. This companion keeps anything you tick or write on
          this device only. It has no accounts, no advertising and no tracking.
        </p>
      </div>
    </footer>
  );
}
