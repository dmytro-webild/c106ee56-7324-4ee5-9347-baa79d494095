import { Outlet } from "react-router-dom";
import NavbarGlidePill from "@/components/navbars/NavbarGlidePill";
import FooterRingHorizon from "@/components/sections/footer/FooterRingHorizon";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlidePill
          brand="Blisstherapy"
          navItems={[
            {
              name: "Services",
              href: "#features"
            },
            {
              name: "Prices",
              href: "#pricing"
            },
            {
              name: "How It Works",
              href: "#process"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            }
          ]}
          primaryButton={{
            text: "Book Now",
            href: "https://wa.me/447444400646"
          }}
          secondaryButton={{
            text: "Call Us",
            href: "tel:447444400646"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterRingHorizon
          brand="Blisstherapy"
          titleMuted="Luxury massage"
          title="delivered to your door"
          note="Ready to un-knot and relax? Message us on WhatsApp or call to reserve your private mobile massage therapist in Soho and Central London today."
          primaryButton={{
            text: "Book on WhatsApp",
            href: "https://wa.me/447444400646"
          }}
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Swedish Massage",
                  href: "#features"
                },
                {
                  text: "Deep Tissue Massage",
                  href: "#features"
                },
                {
                  text: "Full Body Relaxation",
                  href: "#features"
                }
              ]
            },
            {
              title: "Explore",
              links: [
                {
                  text: "Prices",
                  href: "#pricing"
                },
                {
                  text: "How It Works",
                  href: "#process"
                },
                {
                  text: "Why Choose Us",
                  href: "#about"
                },
                {
                  text: "Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "10 Carlisle St, London W1D 3BR",
                  href: "#contact"
                },
                {
                  text: "07444 400646",
                  href: "tel:+447444400646"
                },
                {
                  text: "Open daily 9am-2am",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 Blisstherapy Mobile Massage London. All rights reserved."
          legal={[
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
