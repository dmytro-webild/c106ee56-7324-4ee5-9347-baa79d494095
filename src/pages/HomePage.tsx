import HeroFloatingCard from "@/components/sections/hero/HeroFloatingCard";
import FeaturesGlassSheen from "@/components/sections/features/FeaturesGlassSheen";
import PricingRingPlans from "@/components/sections/pricing/PricingRingPlans";
import ProcessRingSteps from "@/components/sections/features/ProcessRingSteps";
import AboutRingStatement from "@/components/sections/about/AboutRingStatement";
import ProductCardTiers from "@/components/sections/product/ProductCardTiers";
import TestimonialRingQuotes from "@/components/sections/testimonial/TestimonialRingQuotes";
import ContactRingForm from "@/components/sections/contact/ContactRingForm";
import LoaderRingCounter from "@/components/loaders/LoaderRingCounter";

export default function HomePage() {
  return (
    <>
      <LoaderRingCounter
        brand="Blisstherapy"
      />

      <div id="home" data-webild-section="HeroFloatingCard" data-webild-section-id="HeroFloatingCard-1" data-section="home">
        <HeroFloatingCard
          shape="split"
          title="Luxury Massage Delivered to You"
          description="Swedish, deep tissue, and relaxation delivered to your home."
          primaryButton={{
            text: "Book on WhatsApp",
            href: "https://wa.me/447444400646"
          }}
          secondaryButton={{
            text: "Call 07444400646",
            href: "tel:447444400646"
          }}
        />
      </div>

      <div id="features" data-webild-section="FeaturesGlassSheen" data-webild-section-id="FeaturesGlassSheen-1" data-section="features">
        <FeaturesGlassSheen
          tag="Our Treatments"
          title="Restorative care"
          titleDim="in your own sanctuary"
          description="Customized mobile therapies delivered directly to your home or hotel suite across Central London."
          items={[
            {
              title: "Ready in minutes",
              description: "Sign up and start straight away, with no setup call and no paperwork.",
              imageSrc: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&w=800",
              imageAlt: "Man squatting a loaded barbell in a dark gym"
            },
            {
              title: "Works everywhere",
              description: "On your phone, your laptop and the web, always in sync.",
              imageSrc: "https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg?auto=compress&w=800",
              imageAlt: "Burger on a counter at night"
            },
            {
              title: "Private by default",
              description: "Your data stays yours, encrypted and never sold.",
              imageSrc: "https://images.pexels.com/photos/2050718/pexels-photo-2050718.jpeg?auto=compress&w=800",
              imageAlt: "Survey drone on a dark background"
            },
            {
              title: "Share with others",
              description: "Invite a partner, a team or a group and work from one place.",
              imageSrc: "https://images.pexels.com/photos/4349775/pexels-photo-4349775.jpeg?auto=compress&w=800",
              imageAlt: "Barista steaming milk at the bar"
            },
            {
              title: "Clear insights",
              description: "See what matters at a glance, with a weekly summary in plain words.",
              imageSrc: "https://images.pexels.com/photos/371917/pexels-photo-371917.jpeg?auto=compress&w=800",
              imageAlt: "Solar panels at sunset by the water"
            },
            {
              title: "Help that answers",
              description: "Real people reply within minutes, day and night.",
              imageSrc: "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&w=800",
              imageAlt: "Dining room with full-height windows"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingRingPlans" data-webild-section-id="PricingRingPlans-1" data-section="pricing">
        <PricingRingPlans
          tag="Clear rates"
          title="Choose your duration"
          titleDim="in London"
          description="Flat pricing with all professional equipment and organic oils included."
          items={[
            {
              title: "60 Minutes",
              price: "£85",
              period: "per session",
              description: "Essential full body treatment tailored to your focus areas.",
              features: [
                "Full body massage",
                "Warm organic oil",
                "Towel setup included"
              ],
              button: {
                text: "Book now",
                href: "https://wa.me/447444400646"
              }
            },
            {
              title: "90 Minutes",
              price: "£105",
              period: "per session",
              description: "Our most popular session for deep relaxation and tension release.",
              features: [
                "Deep muscle focus",
                "Full body treatment",
                "Custom pressure levels"
              ],
              button: {
                text: "Book now",
                href: "https://wa.me/447444400646"
              }
            },
            {
              title: "2 Hours",
              price: "£145",
              period: "per session",
              description: "Extended luxury treatment combining multiple specialized techniques.",
              features: [
                "Extended focus areas",
                "Custom technique mix",
                "Deep tissue combination"
              ],
              button: {
                text: "Book now",
                href: "https://wa.me/447444400646"
              }
            },
            {
              title: "3 Hours",
              price: "£205",
              period: "per session",
              description: "The ultimate unhurried physical reset delivered to your doorstep.",
              features: [
                "Complete physical reset",
                "Unhurried treatment",
                "Total head-to-toe care"
              ],
              button: {
                text: "Book now",
                href: "https://wa.me/447444400646"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessRingSteps" data-webild-section-id="ProcessRingSteps-1" data-section="process">
        <ProcessRingSteps
          tag="Simple process"
          title="From message to table"
          titleDim="in hours"
          items={[
            {
              title: "Message on WhatsApp",
              description: "Send us a quick WhatsApp message with your preferred time, location, and choice of massage therapy.",
              imageSrc: "https://img.b2bpic.net/free-photo/green-herbal-bath-salt-towels-with-illuminated-candles-white-table_23-2147867859.jpg",
              imageAlt: "Green herbal bath salt and towels with illuminated candles on white table"
            },
            {
              title: "We arrive equipped",
              description: "Our professional therapist brings a fresh massage table, luxury linens, and premium essential oils direct to you.",
              imageSrc: "https://img.b2bpic.net/free-photo/bowl-with-salt-shell-arrangement_23-2148268474.jpg",
              imageAlt: "Bowl with salt and shell arrangement "
            },
            {
              title: "Relax and enjoy",
              description: "Step onto the table and experience personalized spa therapy without stepping outside your home or hotel.",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-man-enjoying-relaxing-back-massage-with-honey-spa_637285-2262.jpg",
              imageAlt: "Closeup of man enjoying in relaxing back massage with honey at the spa"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutRingStatement" data-webild-section-id="AboutRingStatement-1" data-section="about">
        <AboutRingStatement
          tag="Our promise"
          title="Spa luxury without leaving your sanctuary. Discreet, qualified therapists available late into the night across Soho and Central London for total peace."
          items={[
            {
              title: "Door-to-door spa",
              description: "We bring the complete massage setup to your private home or hotel room.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-man-relaxing-spa_23-2150911770.jpg",
              imageAlt: "Side view man relaxing at spa"
            },
            {
              title: "Certified therapist",
              description: "Fully qualified, insured professionals dedicated to your privacy and deep physical comfort.",
              imageSrc: "https://img.b2bpic.net/free-photo/toilet-bag-with-products-assortment-table_23-2149879647.jpg",
              imageAlt: "brown toiletry bag on table"
            },
            {
              title: "Available until 2am",
              description: "Relaxation delivered on your schedule, open daily from 9am to 2am in London.",
              imageSrc: "https://img.b2bpic.net/free-photo/spa-composition-with-thai-orchid-flowers-bath-accessories_169016-17218.jpg",
              imageAlt: "Spa composition with thai orchid flowers and bath accessories"
            }
          ]}
        />
      </div>

      <div id="highlights" data-webild-section="ProductCardTiers" data-webild-section-id="ProductCardTiers-1" data-section="highlights">
        <ProductCardTiers
          tag="Our Setup"
          title="Crafted for"
          titleDim="deep calm"
          items={[
            {
              label: "Comfort",
              title: "Padded Table",
              description: "Plush memory foam table for total body comfort.",
              imageSrc: "https://img.b2bpic.net/free-photo/massage-table-with-white-sheets_23-2148531278.jpg",
              imageAlt: "massage table with white towels"
            },
            {
              label: "Aromatherapy",
              title: "Organic Oils",
              description: "Custom aromatic blends of natural essential oils.",
              imageSrc: "https://img.b2bpic.net/free-photo/bottles-herbal-spa-treatment-oil-put-wooden-bowl_1150-34502.jpg",
              imageAlt: "Bottles of herbal spa treatment oil put in wooden bowl"
            },
            {
              label: "Fresh Linens",
              title: "Warm Towels",
              description: "Freshly laundered warm cotton towels for comfort.",
              imageSrc: "https://img.b2bpic.net/free-photo/spa-handmade-soap-with-white-towels-sea-salt-composition-tropical-leaves-with-candle-wooden-background_169016-3303.jpg",
              imageAlt: "Spa handmade soap with white towels and sea salt, the composition of the tropical leaves with a candle, wooden background"
            },
            {
              label: "Atmosphere",
              title: "Soft Lighting",
              description: "Warm candle glow creating a peaceful mood.",
              imageSrc: "https://img.b2bpic.net/free-photo/candle-burning-spa-salon_23-2147648659.jpg",
              imageAlt: "Candle burning in spa salon"
            },
            {
              label: "Ritual",
              title: "Warmed Oils",
              description: "Gently heated oils for smooth therapeutic glides.",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-multicolored-handmade-soap-blurred-background_169016-27721.jpg",
              imageAlt: "Closeup multicolored handmade soap on a blurred background"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialRingQuotes" data-webild-section-id="TestimonialRingQuotes-1" data-section="testimonial">
        <TestimonialRingQuotes
          tag="Client Reviews"
          title="Trusted across Central London"
          titleDim="for luxury mobile sessions"
          items={[
            {
              quote: "Arrived exactly on time with a full professional table setup. The deep tissue treatment was incredible after a demanding week.",
              name: "Tyler Shaw",
              role: "Soho Resident",
              imageSrc: "https://img.b2bpic.net/free-photo/check-this-out-cropped-shot-attractive-good-looking-excited-young-man-blue-t-shirt-pointing-fingers-up-having-surprised-look-with-cheerful-happy-expression-face-broadley-smiling_176420-10316.jpg",
              imageAlt: "Check this out Cropped  shot of attractive good-looking excited young man in blue t-shirt pointing fingers up having surprised look, with cheerful and happy expression of face. Broadley smiling"
            },
            {
              quote: "Booked late in the evening to my hotel room. Seamless service via WhatsApp, incredibly professional, and thoroughly relaxing.",
              name: "Lauren Kelly",
              role: "Hotel Guest, Mayfair",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-young-lady-drinking-tea_171337-5985.jpg",
              imageAlt: "Happy young lady drinking tea."
            },
            {
              quote: "The convenience of having a luxury spa-quality massage right in my living room is unmatched. Outstanding therapist hands.",
              name: "Jacob Brooks",
              role: "Frequent Client",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-tattoed-male-with-stylish-haircut-beard-gray-t-shirt-standing-leaning-against-brick-wall-room-with-loft-interior_613910-197.jpg",
              imageAlt: "A handsome tattoed male with a stylish haircut and beard, in a gray t-shirt, standing leaning against a brick wall in a room with a loft interior."
            },
            {
              quote: "Quiet setup, fresh warm towels, and immaculate service. I felt completely renewed without having to travel anywhere afterwards.",
              name: "Hannah Barnes",
              role: "Central London Resident",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-receiving-relaxing-massage-spa_23-2148176898.jpg",
              imageAlt: "Woman receiving a relaxing massage in a spa"
            },
            {
              quote: "Fast response on WhatsApp and the treatment was pure bliss. Open until 2am, which made late evening booking effortless.",
              name: "Owen Webb",
              role: "Soho Visitor",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-cute-girl-looking-away_23-2148436134.jpg",
              imageAlt: "woman smiling in office setting"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactRingForm" data-webild-section-id="ContactRingForm-1" data-section="contact">
        <ContactRingForm
          title="Get in touch"
          titleDim="we respond within minutes"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              placeholder: "Your full name"
            },
            {
              name: "phone",
              label: "Phone Number",
              type: "tel",
              placeholder: "07444 400646"
            },
            {
              name: "location",
              label: "Hotel or Address",
              type: "text",
              placeholder: "Central London location"
            },
            {
              name: "message",
              label: "Massage Preference",
              type: "textarea",
              placeholder: "Duration and preferred style"
            }
          ]}
          buttonText="Send Request"
          imageSrc="https://img.b2bpic.net/free-photo/jojoba-oil-treatment-composition_23-2149022392.jpg"
          imageAlt="Jojoba oil treatment composition"
          successText="Request sent. We will confirm your session shortly."
          sendingText="Sending request..."
          errorText="Unable to send. Please call 07444 400646."
        />
      </div>
    </>
  );
}
