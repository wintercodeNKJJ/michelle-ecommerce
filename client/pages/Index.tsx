import { Link } from "react-router-dom";
import { Circle, ChevronDown, CalendarDays } from "lucide-react";
import { useState } from "react";

export default function Index() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    "https://api.builder.io/api/v1/image/assets/TEMP/46bd2667bb660d83834f9be27e2ca0bb43ddd4bb?width=1438",
    "https://api.builder.io/api/v1/image/assets/TEMP/46bd2667bb660d83834f9be27e2ca0bb43ddd4bb?width=1438",
    "https://api.builder.io/api/v1/image/assets/TEMP/46bd2667bb660d83834f9be27e2ca0bb43ddd4bb?width=1438",
  ];

  const services = [
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/254e9806baa0ef9e7d2119775ee2ae1dc18c4c7e?width=614",
      title: "Vente de champignons frais",
      description:
        "Nous produisons et livrons des pleurotes, champignons de Paris et shiitakés frais, directement de notre ferme à votre domicile ou votre entreprise.",
      price: "3500FCFA / kg",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/63992351b2226ab511f26fb7b92e7fb84191ab20?width=614",
      title: "Distribution en gros et au détail",
      description:
        "Nous travaillons avec des supermarchés, restaurants, hôtels et particuliers, en proposant des quantités flexibles à des prix compétitifs.",
      price: "3500FCFA / kg",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/bb5fb1445aa3b1078ed4370d902e344dfb5cc8e7?width=614",
      title: "Distribution en gros et au détail",
      description:
        "Nous travaillons avec des supermarchés, restaurants, hôtels et particuliers, en proposant des quantités flexibles à des prix compétitifs.",
      price: "3500FCFA / kg",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/6f655fdb8fccc0d187c61d7cf6be7f82841819cb?width=614",
      title: "Sechage de champignion",
      description:
        "Nous proposons des solutions Sechage écologiques pour prolonger la durée de conservation de nos produits.",
      price: "3500FCFA / kg",
    },
  ];

  const offers = [
    {
      title: "Réductions en gros",
      description:
        "Bénéficiez de prix réduits pour les commandes en grande quantité.",
    },
    {
      title: "Programme de fidélité",
      description: "Gagnez des points à chaque achat.",
    },
    {
      title: "Livraison gratuite",
      description:
        "Disponible pour les commandes importantes dans nos zones de livraison.",
    },
    {
      title: "Vendredis Récolte Fraîche",
      description:
        "Commandez avant jeudi pour recevoir les champignons les plus frais chaque vendredi !",
    },
  ];

  return (
    <div className="min-h-screen bg-[#1E1E1E] font-montserrat">
      {/* Header/Navigation */}
      <header className="border-b border-[#4C4C4C] px-4 md:px-6 lg:px-12 py-4">
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Left Navigation */}
          <nav className="flex items-center gap-6 lg:gap-8 border border-[#4C4C4C] px-4 py-2.5 w-full lg:w-auto justify-center lg:justify-start">
            <Link
              to="/"
              className="text-white text-base font-light hover:opacity-80 transition-opacity"
            >
              Home
            </Link>
            <Link
              to="/services"
              className="text-white text-base font-light hover:opacity-80 transition-opacity"
            >
              Services
            </Link>
            <Link
              to="/about"
              className="text-white text-base font-light hover:opacity-80 transition-opacity"
            >
              About
            </Link>
            <Link
              to="/offers"
              className="text-white text-base font-light hover:opacity-80 transition-opacity"
            >
              Offers
            </Link>
          </nav>

          {/* Logo */}
          <div className="border border-[#4C4C4C] px-4 py-2.5">
            <h1 className="text-white text-3xl md:text-4xl lg:text-[48px] font-medium text-center">
              GIC UBUNTU
            </h1>
          </div>

          {/* Right Contact */}
          <div className="flex items-center gap-6 lg:gap-14 border border-[#4C4C4C] px-4 py-2.5 w-full lg:w-auto justify-center lg:justify-end">
            <a
              href="tel:+237657071178"
              className="text-white text-base font-light hover:opacity-80 transition-opacity"
            >
              +237 657071178
            </a>
            <button className="bg-white text-[#1E1E1E] px-3 py-2.5 text-base font-medium hover:bg-gray-100 transition-colors">
              Contact us
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-12 py-12 md:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-9">
          {/* Hero Content */}
          <div className="flex-1 flex flex-col gap-6 lg:gap-8 max-w-[527px]">
            <h2 className="text-white text-4xl md:text-5xl lg:text-[80px] font-medium leading-[100%]">
              Fresh & Dry Mushroom
            </h2>
            <div className="flex flex-col gap-3">
              <p className="text-white text-base font-light leading-normal">
                Bienvenue chez [Nom de votre marque], votre source de confiance
                pour des champignons de première qualité. Nous cultivons et
                livrons des champignons riches en nutriments, cultivés dans les
                meilleures conditions naturelles pour une saveur, une fraîcheur
                et des bienfaits incomparables.
              </p>
              <p className="text-white text-base font-medium leading-normal">
                Que vous soyez un restaurant, un distributeur ou un particulier,
                nous vous apportons chaque jour la fraîcheur de nos récoltes
                directement de la ferme.
              </p>
            </div>
            <button className="bg-white text-[#1E1E1E] px-4 py-2.5 text-base font-medium w-fit hover:bg-gray-100 transition-colors">
              Commandez maintenant
            </button>
          </div>

          {/* Hero Image */}
          <div className="flex-shrink-0">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/2bdf4972c438e69edd07523915e7b5e83203f304?width=1200"
              alt="Fresh Mushrooms"
              className="w-full max-w-[600px] h-auto aspect-square object-cover"
            />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex items-center gap-8 mt-12 lg:mt-[-50px] justify-center lg:justify-start">
          <div className="flex flex-col gap-1">
            <span className="text-white text-base font-light">
              Prochain Section
            </span>
            <svg
              width="172"
              height="15"
              viewBox="0 0 172 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M171.707 8.07106C172.098 7.68054 172.098 7.04737 171.707 6.65685L165.343 0.292885C164.953 -0.0976396 164.319 -0.0976396 163.929 0.292885C163.538 0.683409 163.538 1.31657 163.929 1.7071L169.586 7.36395L163.929 13.0208C163.538 13.4113 163.538 14.0445 163.929 14.435C164.319 14.8255 164.953 14.8255 165.343 14.435L171.707 8.07106ZM78 7.36395V8.36395H171V7.36395V6.36395H78V7.36395Z"
                fill="#686262"
              />
            </svg>
          </div>
          <svg
            width="204"
            height="206"
            viewBox="0 0 204 206"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M102 0.5C158.052 0.5 203.5 46.3862 203.5 103C203.5 159.614 158.052 205.5 102 205.5C45.9477 205.5 0.5 159.614 0.5 103C0.5 46.3862 45.9477 0.5 102 0.5Z"
              stroke="white"
            />
          </svg>
        </div>

        {/* Bio/Farming Tags */}
        <div className="flex items-center gap-12 lg:gap-14 mt-8 justify-center lg:justify-start">
          <span className="text-white text-2xl lg:text-[32px] font-light">
            Bio
          </span>
          <span className="text-white text-2xl lg:text-[32px] font-light">
            Farming
          </span>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-[1300px] mx-auto px-4 md:px-6 lg:px-12 py-12 md:py-16 lg:py-20">
        <h2 className="text-white text-4xl md:text-5xl lg:text-[64px] font-medium leading-[100%] mb-12 lg:mb-20">
          Nos Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col gap-5">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-[261px] object-cover"
              />
              <div className="flex flex-col gap-5">
                <h3 className="text-white text-base font-semibold">
                  {service.title}
                </h3>
                <p className="text-white text-base font-light max-w-[277px]">
                  {service.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-white text-xl font-normal">
                    {service.price}
                  </span>
                  <button className="bg-white text-[#1E1E1E] px-4 py-2.5 text-base font-medium hover:bg-gray-100 transition-colors">
                    Commandez
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-12 py-12 md:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-20">
          {/* About Content */}
          <div className="flex-1 flex flex-col gap-6 lg:gap-8">
            <h2 className="text-white text-4xl md:text-5xl lg:text-[64px] font-medium leading-[100%]">
              Qui sommes-nous ?
            </h2>
            <div className="flex flex-col gap-3">
              <p className="text-white text-base font-light leading-normal">
                Chez [Nom de votre marque], nous croyons que des aliments sains
                proviennent d'une agriculture saine. Notre aventure est née
                d'une passion pour l'agriculture durable et d'un désir de rendre
                accessibles des champignons frais et locaux à tous. Nous
                utilisons des méthodes de culture respectueuses de
                l'environnement afin de garantir des produits purs, sûrs et
                riches en goût.
              </p>
              <p className="text-white text-base font-semibold leading-normal">
                Notre équipe est engagée pour la qualité, la durabilité et la
                satisfaction de nos clients de la culture à la livraison.
              </p>
            </div>
            <button className="bg-white text-[#1E1E1E] px-4 py-2.5 text-base font-medium w-fit hover:bg-gray-100 transition-colors">
              Commandez maintenant
            </button>
          </div>

          {/* Image Carousel */}
          <div className="flex flex-col items-center gap-5 max-w-[719px] w-full">
            <img
              src={slides[currentSlide]}
              alt="About"
              className="w-full h-auto max-h-[482px] object-cover"
            />
            <div className="flex items-center gap-1">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className="group"
                  aria-label={`Go to slide ${index + 1}`}
                >
                  <Circle
                    className={`w-5 h-5 ${currentSlide === index ? "fill-white" : "fill-none"} stroke-white group-hover:fill-white/50 transition-all`}
                    strokeWidth={1.67}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative element */}
        <div className="mt-12 flex justify-start">
          <svg
            width="292"
            height="206"
            viewBox="0 0 292 206"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M136.707 103.707C137.098 103.317 137.098 102.683 136.707 102.293L130.343 95.9289C129.953 95.5384 129.319 95.5384 128.929 95.9289C128.538 96.3195 128.538 96.9526 128.929 97.3431L134.586 103L128.929 108.657C128.538 109.047 128.538 109.681 128.929 110.071C129.319 110.462 129.953 110.462 130.343 110.071L136.707 103.707ZM43 103V104H136V103V102H43V103Z"
              fill="#686262"
            />
            <path
              d="M190 0.5C246.052 0.5 291.5 46.3862 291.5 103C291.5 159.614 246.052 205.5 190 205.5C133.948 205.5 88.5 159.614 88.5 103C88.5 46.3862 133.948 0.5 190 0.5Z"
              stroke="white"
            />
          </svg>
        </div>
      </section>

      {/* Offers Section */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-12 py-12 md:py-16 lg:py-20">
        <div className="mb-10">
          <h2 className="text-white text-4xl md:text-5xl lg:text-[64px] font-medium leading-[100%]">
            Nos Offres
          </h2>
          <p className="text-white text-base font-medium mt-2">
            Offres spéciales et promotions saisonnières
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-20">
          {/* Offers List */}
          <div className="flex flex-col gap-3.5 w-full lg:w-[277px]">
            {offers.map((offer, index) => (
              <div
                key={index}
                className="border border-white p-3 min-h-[120px] flex flex-col gap-3"
              >
                <h3 className="text-white text-base font-semibold">
                  {offer.title}
                </h3>
                <p className="text-white text-base font-light">
                  {offer.description}
                </p>
              </div>
            ))}
          </div>

          {/* Mushroom Image with decorative offers */}
          <div className="flex-1 relative flex justify-center items-center min-h-[468px]">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/90ee9d3d6bb0d648308a92c336c0cf66c5bf3ad9?width=1108"
              alt="Mushrooms"
              className="max-w-[554px] w-full h-auto"
            />

            {/* Decorative offer boxes (hidden on mobile for simplicity) */}
            <div className="hidden xl:block absolute right-0 top-0">
              <div className="border border-[#686262] p-3 w-[277px] bg-[#1E1E1E]">
                <h3 className="text-white text-base font-semibold">
                  Réductions en gros
                </h3>
                <p className="text-white text-base font-light">
                  Bénéficiez de prix réduits pour les commandes en grande
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-12 py-12 md:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-40">
          {/* Contact Form */}
          <div className="flex-1 flex flex-col gap-12 lg:gap-20">
            <h2 className="text-white text-4xl md:text-5xl lg:text-[64px] font-medium leading-[100%]">
              Contactez-nous
            </h2>

            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-9">
                {/* Left Column */}
                <div className="flex flex-col gap-3.5">
                  <input
                    type="text"
                    placeholder="Nom"
                    className="border border-white bg-transparent text-white px-2.5 py-2.5 text-base font-medium placeholder:text-white placeholder:font-medium focus:outline-none focus:border-white/80"
                  />
                  <div className="border border-white bg-transparent text-white px-2.5 py-2.5 text-base font-medium flex justify-between items-center">
                    <span>Quantite</span>
                    <span>Kg</span>
                  </div>
                  <div className="border border-white bg-transparent text-white px-2.5 py-2.5 text-base font-medium flex justify-between items-center gap-2">
                    <span>Type</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm lg:text-base">
                        12 / 03/ 2026 12:30
                      </span>
                      <CalendarDays className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="flex flex-col gap-3.5">
                  <input
                    type="tel"
                    placeholder="Telephone"
                    className="border border-white bg-transparent text-white px-2.5 py-2.5 text-base font-medium placeholder:text-white placeholder:font-medium focus:outline-none focus:border-white/80"
                  />
                  <div className="border border-white bg-transparent text-white px-2.5 py-2.5 text-base font-medium flex justify-between items-center">
                    <span>Type</span>
                    <div className="flex items-center gap-2">
                      <span>Champignion Sec</span>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </div>
                  <textarea
                    placeholder="Message"
                    className="border border-white bg-transparent text-white px-2.5 py-2.5 text-base font-medium placeholder:text-white placeholder:font-medium h-[97px] resize-none focus:outline-none focus:border-white/80"
                  />
                </div>
              </div>

              <button className="bg-white text-[#1E1E1E] px-4 py-2.5 text-base font-medium w-fit hover:bg-gray-100 transition-colors">
                Contacter Nous
              </button>
            </div>
          </div>

          {/* Contact Image */}
          <div className="flex-1 max-w-[538px]">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/4ad1b30dccffda2dd16fa023a41817c88037ddda?width=1076"
              alt="Mushrooms"
              className="w-full h-auto max-h-[620px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-12 py-12 md:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-60">
          {/* Contact Details */}
          <div className="flex flex-col gap-8 lg:gap-10">
            <h2 className="text-white text-4xl md:text-5xl lg:text-[64px] font-medium leading-[100%]">
              Contact
            </h2>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h3 className="text-white text-base font-semibold">Adresse</h3>
                <p className="text-white text-base font-light">
                  Dschang Cameroon
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-white text-base font-semibold">
                  Téléphone
                </h3>
                <a
                  href="tel:+237653395861"
                  className="text-white text-base font-light hover:opacity-80"
                >
                  +237 653395861
                </a>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-white text-base font-semibold">Adresse</h3>
                <p className="text-white text-base font-light">
                  Dschang Cameroon
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-white text-base font-semibold">Email</h3>
                <a
                  href="mailto:kenfackJordanJunior@gmail.com"
                  className="text-white text-base font-light hover:opacity-80"
                >
                  kenfackJordanJunior@gmail.com
                </a>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-white text-base font-semibold">Horaires</h3>
                <p className="text-white text-base font-light">
                  Toujour Ouvert
                </p>
              </div>
            </div>

            <button className="bg-white text-[#1E1E1E] px-4 py-2.5 text-base font-medium w-fit hover:bg-gray-100 transition-colors">
              Contacter Nous
            </button>
          </div>

          {/* Map Image */}
          <div className="flex-1 max-w-[742px]">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/9241ed404a7e786f0392b1982bf250e4ddbec46f?width=1484"
              alt="Map Location"
              className="w-full h-auto max-h-[607px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-12 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12 lg:gap-56">
          <span className="text-white text-base font-light">
            Gic ubuntu Copywrite 2025
          </span>

          <div className="flex items-center gap-8 lg:gap-14">
            <span className="text-white text-2xl lg:text-[32px] font-light">
              Bio
            </span>
            <span className="text-white text-2xl lg:text-[32px] font-light">
              Farming
            </span>
          </div>

          <span className="text-white text-2xl lg:text-[32px] font-light">
            Ubuntu
          </span>
        </div>
      </footer>
    </div>
  );
}
