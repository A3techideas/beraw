import Image from "next/image";

export default function Home() {
  const mapDirectionsUrl =
    "https://google.com/maps/place/Be+Raw+-+The+Rooftop+Cafe,+Sector+31,+Gurgaon/@28.4576847,77.0449214,15z/data=!4m6!3m5!1s0x390d23a8414b27bd:0x8f09841be8e6dcf5!8m2!3d28.452021!4d77.0445569!16s%2Fg%2F11h6rm37hl?entry=ttu&g_ep=EgoyMDI2MDQyOS4wIKXMDSoASAFQAw%3D%3D";
  const reserveUrl =
    "https://www.google.com/maps/reserve/v/dine/c/3x8tJutL6-Y?source=pa&opi=79508299&hl=en-IN&gei=n4n5ad7qLrKbseMP4eTC0QI&sourceurl=https://www.google.com/maps/preview/place?authuser%3D0%26hl%3Den%26gl%3Din%26pb%3D!1m20!1s0x390d23a8414b27bd:0x8f09841be8e6dcf5!3m12!1m3!1d14085.710924656!2d77.0449214!3d28.457684699999998!2m3!1f0!2f0!3f0!3m2!1i1470!2i771!4f13.1!4m2!3d28.452021!4d77.0445569!5e0!9e0!11s/g/11h6rm37hl!12m4!2m3!1i360!2i120!4i8!13m57!2m2!1i203!2i100!3m2!2i4!5b1!6m6!1m2!1i86!2i86!1m2!1i408!2i240!7m33!1m3!1e1!2b0!3e3!1m3!1e2!2b1!3e2!1m3!1e2!2b0!3e3!1m3!1e8!2b0!3e3!1m3!1e10!2b0!3e3!1m3!1e10!2b1!3e2!1m3!1e10!2b0!3e4!1m3!1e9!2b1!3e2!2b1!9b0!15m8!1m7!1m2!1m1!1e2!2m2!1i195!2i195!3i20!14m6!1sl4n5adHcG42SseMPiti7wAk:62!2s1i:0,t:6986,p:l4n5adHcG42SseMPiti7wAk:62!7e81!12e15!17sl4n5adHcG42SseMPiti7wAk:67!18e3!15m110!1m28!13m9!2b1!3b1!4b1!6i1!8b1!9b1!14b1!20b1!25b1!18m17!3b1!4b1!5b1!6b1!9b1!13b1!14b1!17b1!20b1!21b1!22b1!30b1!32b1!33m1!1b1!34b1!36e2!10m1!8e3!11m1!3e1!17b1!20m2!1e3!1e6!24b1!25b1!26b1!27b1!29b1!30m1!2b1!36b1!37b1!39m3!2m2!2i1!3i1!43b1!52b1!54m1!1b1!55b1!56m1!1b1!61m2!1m1!1e1!65m5!3m4!1m3!1m2!1i224!2i298!72m22!1m8!2b1!5b1!7b1!12m4!1b1!2b1!4m1!1e1!4b1!8m10!1m6!4m1!1e1!4m1!1e3!4m1!1e4!3sother_user_google_review_posts__and__hotel_and_vr_partner_review_posts!6m1!1e1!9b1!89b1!90m2!1m1!1e2!98m3!1b1!2b1!3b1!103b1!113b1!114m3!1b1!2m1!1b1!117b1!122m1!1b1!126b1!127b1!128m1!1b0!21m28!1m6!1m2!1i0!2i0!2m2!1i530!2i771!1m6!1m2!1i1420!2i0!2m2!1i1470!2i771!1m6!1m2!1i0!2i0!2m2!1i1470!2i20!1m6!1m2!1i0!2i751!2m2!1i1470!2i771!22m1!1e81!29m0!30m6!3b1!6m1!2b1!7m1!2b1!9b1!34m5!7b1!10b1!14b1!15m1!1b0!37i778!39sBe%2BRaw%2B-%2BThe%2BRooftop%2BCafe,%2BSector%2B31,%2BGurgaon,%2BSector%2B31,%2BGurugram,%2BHaryana%26q%3DBe%2BRaw%2B-%2BThe%2BRooftop%2BCafe,%2BSector%2B31,%2BGurgaon,%2BSector%2B31,%2BGurugram,%2BHaryana";
  const stats = [
    { label: "Google Rating", value: "4.7 / 5" },
    { label: "Reviews", value: "309+" },
    { label: "Avg Spend", value: "₹200 - ₹400" },
    { label: "Open Till", value: "12:00 AM" },
  ];

  const highlights = [
    "Rooftop vibe with a cozy evening ambience",
    "Dine-in, kerbside pickup, and no-contact delivery",
    "LGBTQ+ friendly and safe social space",
    "Ideal for dates, birthday plans, and group hangouts",
  ];

  const menuItems = [
    {
      name: "Smoky Paneer Tikka Pizza",
      price: "₹349",
      tag: "Chef Special",
      description: "Thin crust pizza with house marinade and charred onions.",
    },
    {
      name: "Truffle Mushroom Pasta",
      price: "₹329",
      tag: "Most Loved",
      description: "Creamy garlic sauce, sauteed mushrooms, and truffle finish.",
    },
    {
      name: "Classic Cold Coffee",
      price: "₹189",
      tag: "Bestseller",
      description: "Strong espresso blend, ice cream foam, and cocoa dust.",
    },
    {
      name: "Brownie Sizzler",
      price: "₹249",
      tag: "Signature Dessert",
      description: "Warm brownie with chocolate sauce and vanilla scoop.",
    },
    {
      name: "Loaded Nachos Platter",
      price: "₹279",
      tag: "Sharing Favorite",
      description: "Cheese, jalapeno, salsa, and creamy chipotle drizzle.",
    },
    {
      name: "Fresh Fruit Mojito",
      price: "₹199",
      tag: "Mocktail",
      description: "Mint-forward sparkling cooler with seasonal fruit notes.",
    },
  ];

  const experiences = [
    {
      title: "Sunset to Late Night",
      text: "Golden-hour rooftop seating that turns into a lively late-night cafe mood.",
    },
    {
      title: "Couple and Group Friendly",
      text: "Comfortable tables and warm lighting built for both intimate and social plans.",
    },
    {
      title: "Easy Plans",
      text: "Quick reserve, online order, and direct call options so planning stays effortless.",
    },
  ];

  const testimonials = [
    {
      quote:
        "Great place with a nice rooftop vibe. The ambiance is pleasant, and I really loved their French fries. Definitely worth a visit.",
      author: "Jashawant Parashar",
    },
    {
      quote:
        "Excellent ambience to have nice time with your loved ones or friends. Overall food is good and must visit place.",
      author: "Mohit Garg",
    },
    {
      quote:
        "The food was very delicious, impeccable service and good vibes all around. Will recommend.",
      author: "Utsav Kumar",
    },
    {
      quote:
        "Great ambience and amazing food. We ordered momos, peri peri chicken burger, lemon soda and everything was on point.",
      author: "Dhruv Sharma",
    },
    {
      quote:
        "Staff is very attentive and polite, especially Lalit and Vicky. Thanks to both.",
      author: "amit kalra",
    },
  ];

  const faqs = [
    {
      q: "Where is Be Raw located?",
      a: "Gate No 4, Haven Hotel, 5th Floor, Plot 145, near Rahejas Atlantis Society, Sector 31, Gurugram.",
    },
    {
      q: "Do you provide delivery and pickup?",
      a: "Yes, Be Raw offers dine-in, kerbside pickup, and no-contact delivery.",
    },
    {
      q: "What is the typical cost per person?",
      a: "Most guests report an average spend of around ₹200 to ₹400 per person.",
    },
  ];

  const galleryPhotos = [
    "/1.jpg",
    "/2.jpg",
    "/3.jpg",
    "/4.jpg",
    "/5.jpg",
    "/6.jpg",
    "/7.jpg",
    "/8.jpg",
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
      </div>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-8 md:px-10 md:py-10 lg:px-12">
        <nav className="sticky top-4 z-20 flex items-center justify-between rounded-2xl border border-white/10 bg-neutral-900/70 px-5 py-3 backdrop-blur">
          <div>
            <p className="text-sm font-semibold tracking-wide text-amber-200">
              Be Raw
            </p>
            <p className="text-xs text-neutral-300">The Rooftop Cafe, Sector 31</p>
          </div>
          <a
            href={reserveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-amber-300 px-4 py-2 text-xs font-semibold text-neutral-900 transition hover:bg-amber-200"
          >
            Reserve Table
          </a>
        </nav>

        <header className="grid gap-6 rounded-3xl border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.1),rgba(255,255,255,0.02))] p-7 md:grid-cols-2 md:p-11">
          <div>
            <p className="text-xs tracking-[0.3em] text-amber-200/90 uppercase">
              Gurgaon&apos;s Rooftop Favorite
            </p>
            <h1 className="mt-4 text-4xl leading-tight font-semibold md:max-w-4xl md:text-6xl">
              Be Raw - The Rooftop Cafe
            </h1>
            <p className="mt-3 text-lg text-neutral-300">
              बी ~ रॉ - द रूफ्टॉप कैफे
            </p>
            <p className="mt-5 max-w-3xl leading-7 text-neutral-300 md:text-lg">
              A stylish rooftop cafe in Sector 31, Gurgaon where great coffee,
              comfort food, and evening ambience come together. Perfect for coffee
              dates, social dinners, and late-night chill scenes.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="tel:+918826155177"
                className="rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-amber-200"
              >
                Call +91 88261 55177
              </a>
              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-5 py-3 text-sm font-semibold transition hover:border-white/60 hover:bg-white/10"
              >
                Open in Google Maps
              </a>
              <a
                href={reserveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-5 py-3 text-sm font-semibold transition hover:border-white/60 hover:bg-white/10"
              >
                Reserve / Book
              </a>
            </div>
          </div>

          <div className="relative h-80 overflow-hidden rounded-2xl border border-white/10 md:h-auto md:min-h-[22rem]">
            <Image
              src="/9.jpg"
              alt="Be Raw rooftop hero"
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-contain bg-neutral-900"
              priority
            />
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <p className="text-sm text-neutral-300">{stat.label}</p>
              <p className="mt-2 text-2xl font-semibold text-amber-100">{stat.value}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold">Why Be Raw Stands Out</h2>
            <ul className="mt-4 space-y-3 text-neutral-300">
              {highlights.map((feature) => (
                <li key={feature}>- {feature}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold">Plan Your Visit</h2>
            <p className="mt-4 leading-7 text-neutral-300">
              Gate No 4, Haven Hotel, 5th Floor, Plot No 145, near Rahejas
              Atlantis Society, Sector 31, Gurugram, Haryana 122001.
            </p>
            <p className="mt-3 text-neutral-200">Open now, closes at 12:00 AM</p>
            <p className="mt-1 text-neutral-200">F22V+RR, Gurugram</p>
          </article>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-semibold md:text-3xl">Signature Menu Picks</h2>
            <a
              href={reserveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-amber-200 hover:text-amber-100"
            >
              Reserve a Table →
            </a>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {menuItems.map((item) => (
              <article
                key={item.name}
                className="rounded-xl border border-white/10 bg-neutral-900/70 p-4"
              >
                <p className="text-xs tracking-[0.18em] text-amber-200 uppercase">
                  {item.tag}
                </p>
                <h3 className="mt-2 text-lg font-medium">{item.name}</h3>
                <p className="mt-2 text-sm text-neutral-300">{item.description}</p>
                <p className="mt-3 text-base font-semibold text-amber-100">{item.price}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-semibold md:text-3xl">Cafe Gallery</h2>
            <p className="text-sm text-neutral-300">
              Rooftop ambience, food shots, and signature cafe moments
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {galleryPhotos.map((photo, index) => (
              <div
                key={photo}
                className={`relative overflow-hidden rounded-xl border border-white/10 ${
                  index % 5 === 0 ? "col-span-2 h-48 md:h-64" : "h-40 md:h-52"
                }`}
              >
                <Image
                  src={photo}
                  alt={`Be Raw gallery image ${index + 1}`}
                  fill
                  sizes={
                    index % 5 === 0
                      ? "(max-width: 767px) 100vw, 50vw"
                      : "(max-width: 767px) 50vw, 25vw"
                  }
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {experiences.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-7 text-neutral-300">{item.text}</p>
            </article>
          ))}
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-semibold md:text-3xl">
              What Guests Are Saying
            </h2>
            <a
              href={mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-amber-200 hover:text-amber-100"
            >
              View More Reviews →
            </a>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.quote}
                className="rounded-xl border border-white/10 bg-neutral-900/70 p-4"
              >
                <p className="leading-7 text-neutral-300">&quot;{item.quote}&quot;</p>
                <p className="mt-3 text-sm font-medium text-amber-200">{item.author}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold">Frequently Asked Questions</h2>
            <div className="mt-4 space-y-4">
              {faqs.map((item) => (
                <div key={item.q} className="rounded-xl border border-white/10 p-4">
                  <p className="font-medium">{item.q}</p>
                  <p className="mt-2 text-sm leading-6 text-neutral-300">{item.a}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.25),rgba(0,0,0,0.1))] p-6">
            <h2 className="text-2xl font-semibold">Book Your Table Tonight</h2>
            <p className="mt-4 leading-7 text-neutral-200">
              Planning a date, birthday dinner, or friend meetup? Reserve early and
              enjoy rooftop views with Be Raw&apos;s signature vibe.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={reserveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-amber-200"
              >
                Reserve Now
              </a>
              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-5 py-3 text-sm font-semibold transition hover:border-white/60 hover:bg-white/10"
              >
                Navigate to Cafe
              </a>
            </div>
          </article>
        </section>

        <footer className="rounded-2xl border border-white/10 bg-neutral-900/70 px-6 py-5 text-sm text-neutral-300">
          <p className="font-medium text-neutral-100">
            Be Raw - The Rooftop Cafe, Sector 31 Gurgaon
          </p>
          <p className="mt-2">
            Phone: +91 88261 55177 | Google Reserve Available | Dine-in • Kerbside Pickup
            • No-contact Delivery
          </p>
        </footer>
      </main>
    </div>
  );
}
