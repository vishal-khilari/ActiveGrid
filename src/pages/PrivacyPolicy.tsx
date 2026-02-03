import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground mb-8">
            Last updated: February 3, 2026
          </p>

          <div className="space-y-8 text-foreground">
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold mb-3">No Data Collection</h2>
              <p className="text-muted-foreground leading-relaxed">
                ActiveGridX does not collect, store, or process any personal user data. Your privacy is important to us, and we have designed our website to respect it fully.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold mb-3">No Sharing of Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                We do not sell, share, rent, or trade any personal information with third parties. Since we do not collect data, there is nothing to share.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold mb-3">No Accounts or Forms</h2>
              <p className="text-muted-foreground leading-relaxed">
                This website does not require user accounts, logins, form submissions, payments, or subscriptions. You can browse our content freely without providing any personal details.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold mb-3">Cookies</h2>
              <p className="text-muted-foreground leading-relaxed">
                We do not intentionally use cookies or similar tracking technologies on this website. Your browsing experience remains private.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold mb-3">External Links</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our website may contain links to external websites. We are not responsible for the privacy practices, content, or policies of these third-party sites. We encourage you to review their privacy policies before providing any personal information.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold mb-3">Policy Updates</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to update this Privacy Policy at any time. Any changes will be reflected on this page with an updated revision date. We encourage you to review this policy periodically.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold mb-3">Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions or concerns about this Privacy Policy, please contact us at:{" "}
                <a href="mailto:privacy@activegridx.com" className="text-primary hover:underline">
                  privacy@activegridx.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
