
import ContactForm from "./ContactForm";

const services = [
  {
    number: "01",
    icon: "✦",
    title: "Website Development",
    description:
      "We create modern, responsive and professional websites that help businesses build their online presence.",
    tags: ["Business Websites", "Landing Pages", "Responsive Design"],
  },
  {
    number: "02",
    icon: "◈",
    title: "Social Media Management",
    description:
      "We help brands grow their social media presence through creative content, consistent posting and digital strategies.",
    tags: ["Instagram", "Facebook", "Content Strategy"],
  },
  {
    number: "03",
    icon: "⌘",
    title: "WhatsApp Automation",
    description:
      "Automate customer communication, enquiries and follow-ups to save time and improve business efficiency.",
    tags: ["Automated Replies", "Lead Management", "Customer Support"],
  },
  {
    number: "04",
    icon: "✧",
    title: "Celebrity Giveaway Sponsorship",
    description:
      "Connect your brand with promotional giveaway campaigns to increase visibility and reach new audiences.",
    tags: ["Brand Promotion", "Campaigns", "Audience Reach"],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#08080d] text-white">

      {/* NAVBAR */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#08080d]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#home" className="text-2xl font-black tracking-wide">
            ABHI<span className="text-purple-500">VON</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a href="#home" className="transition hover:text-purple-400">Home</a>
            <a href="#about" className="transition hover:text-purple-400">About</a>
            <a href="#services" className="transition hover:text-purple-400">Services</a>
            <a href="#contact" className="transition hover:text-purple-400">Contact</a>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-purple-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-purple-700"
          >
            Let's Talk
          </a>

        </nav>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-screen items-center px-6 pt-28"
      >
        <div className="absolute left-1/2 top-1/3 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-700/20 blur-[130px]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl">

          <p className="mb-6 inline-flex rounded-full border border-purple-500/30 bg-purple-500/10 px-5 py-2 text-sm text-purple-300">
            Digital Agency · Bihar, India
          </p>

          <h1 className="max-w-5xl text-5xl font-black leading-tight tracking-tight md:text-7xl lg:text-8xl">
            We Build Digital
            <span className="block text-purple-500">
              Experiences
            </span>
            That Grow Businesses.
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Abhivon Technologies helps businesses grow with modern websites,
            social media management, WhatsApp automation and digital marketing
            solutions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#services"
              className="rounded-full bg-purple-600 px-8 py-4 font-semibold transition hover:bg-purple-700"
            >
              Explore Services →
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/20 px-8 py-4 font-semibold transition hover:border-purple-500 hover:text-purple-400"
            >
              Contact Us
            </a>

          </div>

          <div className="mt-20 grid max-w-3xl grid-cols-2 gap-8 border-t border-white/10 pt-8 md:grid-cols-3">

            <div>
              <h3 className="text-2xl font-bold text-purple-400">Digital</h3>
              <p className="mt-2 text-sm text-gray-500">First Approach</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400">Smart</h3>
              <p className="mt-2 text-sm text-gray-500">Business Solutions</p>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h3 className="text-2xl font-bold text-purple-400">Growth</h3>
              <p className="mt-2 text-sm text-gray-500">Focused Strategy</p>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="border-t border-white/10 px-6 py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
              About Abhivon
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Technology That
              <span className="text-purple-500"> Moves Business Forward.</span>
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-gray-400">
              Abhivon Technologies is a digital solutions agency focused on
              helping businesses establish and grow their online presence.
              We combine technology, creativity and automation to deliver
              practical solutions for modern businesses.
            </p>

            <p className="mt-6 leading-8 text-gray-400">
              Our mission is to make digital services accessible to businesses
              in Bihar and across India, helping them connect with more
              customers and work smarter.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-block font-semibold text-purple-400 transition hover:text-purple-300"
            >
              Work With Us →
            </a>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="bg-[#0d0b14] px-6 py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-16 max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
              What We Do
            </p>

            <h2 className="text-4xl font-bold md:text-6xl">
              Our <span className="text-purple-500">Services.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-400">
              Smart digital solutions designed to help your business reach
              more customers and grow faster.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {services.map((service) => (
              <div
                key={service.number}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-purple-500/50 hover:bg-purple-500/[0.05]"
              >

                <div className="mb-8 flex items-center justify-between">
                  <span className="text-4xl text-purple-400">
                    {service.icon}
                  </span>

                  <span className="text-sm text-gray-600">
                    {service.number}
                  </span>
                </div>

                <h3 className="text-2xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {service.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-2 text-xs text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="mt-8 inline-block font-semibold text-purple-400 transition group-hover:text-purple-300"
                >
                  Get Started →
                </a>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-6 py-28">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-br from-purple-900/60 to-[#151020] px-8 py-16 text-center md:px-16">

          <div className="absolute left-1/2 top-0 -z-0 h-64 w-64 -translate-x-1/2 rounded-full bg-purple-500/20 blur-[100px]" />

          <div className="relative z-10">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">
              Let's Work Together
            </p>

            <h2 className="mx-auto max-w-3xl text-4xl font-bold md:text-6xl">
              Ready To Grow Your Business?
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-300">
              Let's discuss your ideas and build digital solutions that
              create real business value.
            </p>

            <a
              href="#contact"
              className="mt-10 inline-block rounded-full bg-white px-8 py-4 font-bold text-purple-900 transition hover:bg-purple-100"
            >
              Start Your Project →
            </a>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="border-t border-white/10 bg-[#0d0b14] px-6 py-28">

        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
              Get In Touch
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-6xl">
              Let's Build
              <span className="block text-purple-500">
                Something Great.
              </span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-gray-400">
              Have a project or business idea? Send us your enquiry.
              Our team will get in touch with you.
            </p>

            <div className="mt-10 space-y-6">

              <div>
                <p className="text-sm text-gray-500">Email Address</p>
                <a
                  href="mailto:abhivontechnologies@gmail.com"
                  className="mt-2 inline-block text-lg text-purple-400 hover:text-purple-300"
                >
                  abhivontechnologies@gmail.com
                </a>
              </div>

              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="mt-2 text-lg text-gray-300">
                  Bihar, India
                </p>
              </div>

            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-10">

            <h3 className="mb-2 text-2xl font-bold">
              Send Us an Enquiry
            </h3>

            <p className="mb-8 text-sm text-gray-500">
              Fill in the details and tell us about your project.
            </p>

            <ContactForm />

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">

          <div>
            <a href="#home" className="text-2xl font-black">
              ABHI<span className="text-purple-500">VON</span>
            </a>

            <p className="mt-2 text-sm text-gray-500">
              Digital Solutions. Business Growth.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <a href="#home" className="hover:text-purple-400">Home</a>
            <a href="#about" className="hover:text-purple-400">About</a>
            <a href="#services" className="hover:text-purple-400">Services</a>
            <a href="#contact" className="hover:text-purple-400">Contact</a>
          </div>

          <p className="text-sm text-gray-500">
            © 2026 Abhivon Technologies. All rights reserved.
          </p>

        </div>

      </footer>

    </main>
  );
}
