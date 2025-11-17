import { useState, useEffect } from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  UserRound,
  Search,
  ShoppingBag,
  Truck,
  RefreshCw,
  Clock,
  ArrowRight,
} from "lucide-react";

export default function Index() {
  const [timeLeft, setTimeLeft] = useState({
    days: 158,
    hours: 22,
    mins: 40,
    secs: 50,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) {
          return { ...prev, secs: prev.secs - 1 };
        } else if (prev.mins > 0) {
          return { ...prev, mins: prev.mins - 1, secs: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        } else if (prev.days > 0) {
          return {
            ...prev,
            days: prev.days - 1,
            hours: 23,
            mins: 59,
            secs: 59,
          };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const products = [
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/78702cec48217495c673ac8f8671335a5675cd6d?width=634",
      title: "Contact Us",
      price: "$56,89",
      oldPrice: "$56,89",
      review: "No review",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/46ea79d77a2c5126501335d9639f6d5c7b08b7fc?width=634",
      title: "Contact Us",
      price: "$56,89",
      oldPrice: "$56,89",
      review: "No review",
    },
  ];

  const accessories = [
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/3ebaac4b0345eebb76e82195a1f4eb91ec7fb37e?width=634",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/dc7b7e1a5cd48ff76e6f9bfaadd15d353dc3bd78?width=634",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/662458a344acd647ae685bcb1b6fff63124ea450?width=634",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/3dfbe795e862f10d297ec62c385cca75bca91c8a?width=634",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/2f0921a019f30df45876bab1547c62d753e1a9e7?width=634",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/fabd7e8c35d730db5c51731611c7732d6013fe41?width=634",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/f6ea7603a698b92c3693ffb1524e4362c1b5df5a?width=634",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/2340dbe8684c60cc97ceaea67cb236adbdbc2afe?width=634",
    },
  ];

  const blogs = [
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/1171395af662981811c4d92d8fbf11d0f6ef0e30?width=1472",
      title: "New Super Collection 2018 Lookbook",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/e73b53432029f69a7eb4ebd2c671b83ffc609334?width=1472",
      title: "New Super Collection 2018 Lookbook",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/08ee10b42fa72448f4a4af6b729018ae27280ef4?width=1188",
      title: "New Super Collection 2018 Lookbook",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-orange-100 to-orange-50 py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-end gap-4 md:gap-9">
          <span className="text-sm md:text-xl text-black">
            Summer Sale discount of 50%
          </span>
          <button className="bg-black text-white px-3 py-1.5 text-xs md:text-sm font-normal hover:bg-gray-800 transition-colors">
            Shop Now
          </button>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-2xl md:text-3xl font-bold text-black">
                MICHELLE
              </h1>
            </div>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#" className="text-2xl text-black hover:text-gray-600">
                Home
              </a>
              <a href="#" className="text-2xl text-black hover:text-gray-600">
                Shop
              </a>
              <a href="#" className="text-2xl text-black hover:text-gray-600">
                Collection
              </a>
              <a href="#" className="text-2xl text-black hover:text-gray-600">
                Product
              </a>
              <a href="#" className="text-2xl text-black hover:text-gray-600">
                Pages
              </a>
              <a href="#" className="text-2xl text-black hover:text-gray-600">
                Blog
              </a>
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-6 md:gap-10">
              <button className="hover:text-gray-600">
                <UserRound className="w-6 h-6" />
              </button>
              <button className="hover:text-gray-600">
                <Search className="w-6 h-6" />
              </button>
              <span className="hidden md:block text-2xl text-black">ENG</span>
              <button className="hover:text-gray-600">
                <ShoppingBag className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center min-h-[400px] md:min-h-[615px]"
        style={{
          backgroundImage:
            "url('https://api.builder.io/api/v1/image/assets/TEMP/242c72f9be2404170b0a46221b3e06dbeec999e6?width=2744')",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-32">
          <div className="max-w-xl">
            <p className="text-orange-500 text-2xl md:text-3xl font-semibold mb-2">
              Shop Now
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-black mb-3">
              Dresses & Shirst
            </h2>
            <p className="text-base text-black mb-3 max-w-md">
              Little Red Hen is ded to producing bral Little Red Hen is
              dedicated to producing breads using traditiona
            </p>
            <p className="text-xl font-semibold text-black mb-8">
              Exclusive Collection
            </p>
            <button className="bg-black text-white px-12 py-4 text-xl font-semibold hover:bg-gray-800 transition-colors">
              Explore Now
            </button>
          </div>

          {/* Social Links */}
          <div className="mt-8 md:mt-16 flex items-center gap-6">
            <span className="text-base text-black">Follow us</span>
            <div className="flex items-center gap-6">
              <Facebook className="w-5 h-5 stroke-black hover:stroke-gray-600 cursor-pointer" />
              <Twitter className="w-5 h-5 stroke-black hover:stroke-gray-600 cursor-pointer" />
              <Instagram className="w-5 h-5 stroke-black hover:stroke-gray-600 cursor-pointer" />
              <Youtube className="w-5 h-5 stroke-black hover:stroke-gray-600 cursor-pointer" />
              <Linkedin className="w-5 h-5 stroke-black hover:stroke-gray-600 cursor-pointer" />
            </div>
          </div>
        </div>
      </section>

      {/* Women Collection Section 1 */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/fc8a6bb803e6f7752cb90661821042b7ab3ea321?width=1312"
                alt="Men Fashion"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <p className="text-orange-500 text-xl md:text-2xl font-semibold mb-2">
                Shop Now
              </p>
              <h2 className="text-4xl md:text-5xl font-light text-black mb-3">
                Women Collection
              </h2>
              <p className="text-base text-black mb-6 max-w-md">
                Little Red Hen is dedicated to producing breads using
                traditional
              </p>
              <a
                href="#"
                className="text-xl text-black font-normal hover:text-gray-600 underline"
              >
                Shop Now
              </a>

              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-9 mt-8">
                {products.map((product, index) => (
                  <div key={index} className="flex flex-col gap-6">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-auto object-cover"
                    />
                    <div className="flex flex-col gap-3">
                      <h3 className="text-2xl font-medium text-black">
                        {product.title}
                      </h3>
                      <div className="flex items-center gap-3">
                        <span className="text-xl font-medium text-black">
                          {product.price}
                        </span>
                        <span className="text-xl font-medium text-gray-500 line-through">
                          {product.oldPrice}
                        </span>
                      </div>
                      <span className="text-sm text-black">
                        {product.review}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Women Collection Section 2 */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Content */}
            <div>
              <p className="text-orange-500 text-xl md:text-2xl font-semibold mb-2">
                Shop Now
              </p>
              <h2 className="text-4xl md:text-5xl font-light text-black mb-3">
                Women Collection
              </h2>
              <p className="text-base text-black mb-6 max-w-md">
                Little Red Hen is dedicated to producing breads using
                traditional
              </p>
              <a
                href="#"
                className="text-xl text-black font-normal hover:text-gray-600 underline"
              >
                Shop Now
              </a>

              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-9 mt-8">
                {[
                  {
                    image:
                      "https://api.builder.io/api/v1/image/assets/TEMP/a8aaaae5751b6f41625a2ef311daed9dafaa4d56?width=634",
                  },
                  {
                    image:
                      "https://api.builder.io/api/v1/image/assets/TEMP/56e7dffd67bd559a8102e097cf9de90d9dda38c7?width=634",
                  },
                ].map((product, index) => (
                  <div key={index} className="flex flex-col gap-6">
                    <img
                      src={product.image}
                      alt="Product"
                      className="w-full h-auto object-cover"
                    />
                    <div className="flex flex-col gap-3">
                      <h3 className="text-2xl font-medium text-black">
                        Contact Us
                      </h3>
                      <div className="flex items-center gap-3">
                        <span className="text-xl font-medium text-black">
                          $56,89
                        </span>
                        <span className="text-xl font-medium text-gray-500 line-through">
                          $56,89
                        </span>
                      </div>
                      <span className="text-sm text-black">No review</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/d4fef82fd7d35b4000560d779c8f58dc02b26c10?width=1312"
                alt="Fashion"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Product with Countdown */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div
            className="relative bg-cover bg-center min-h-[400px] md:min-h-[566px] flex items-center justify-end p-6 md:p-10"
            style={{
              backgroundImage:
                "linear-gradient(rgba(217, 217, 217, 0.78), rgba(217, 217, 217, 0.78))",
            }}
          >
            <div className="bg-white/50 backdrop-blur-sm p-6 md:p-12 max-w-xl">
              <p className="text-orange-500 text-xl md:text-2xl font-semibold mb-2">
                Shop Now
              </p>
              <h2 className="text-4xl md:text-5xl font-light text-black mb-3">
                Women Collection
              </h2>
              <p className="text-base text-black mb-4 max-w-md">
                Little Red Hen is dedicated to producing breads using
                traditional
              </p>
              <p className="text-orange-500 text-3xl font-medium mb-6">
                $45.00
              </p>

              {/* Countdown Timer */}
              <div className="grid grid-cols-4 gap-4 md:gap-8 mb-8">
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-semibold text-black">
                    {timeLeft.days}
                  </span>
                  <span className="text-xl text-black">Days</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-semibold text-black">
                    {timeLeft.hours}
                  </span>
                  <span className="text-xl text-black">Hours</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-semibold text-black">
                    {timeLeft.mins}
                  </span>
                  <span className="text-xl text-black">Mins</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-semibold text-black">
                    {timeLeft.secs}
                  </span>
                  <span className="text-xl text-black">Sec</span>
                </div>
              </div>

              <button className="bg-black text-white px-12 py-4 text-xl font-semibold hover:bg-gray-800 transition-colors">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Accessoires Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light text-black mb-2">
              Accessoires
            </h2>
            <p className="text-base text-black max-w-md mx-auto">
              Little Red Hen is dedicated to producing breads using traditional
            </p>
          </div>

          {/* Accessories Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-9">
            {accessories.map((item, index) => (
              <div key={index} className="flex flex-col gap-6">
                <div className="bg-gray-200/80">
                  <img
                    src={item.image}
                    alt={`Accessory ${index + 1}`}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="text-2xl font-medium text-black">
                    Contact Us
                  </h3>
                  <div className="flex items-center gap-3">
                    <span className="text-xl font-medium text-black">
                      $56,89
                    </span>
                    <span className="text-xl font-medium text-gray-500 line-through">
                      $56,89
                    </span>
                  </div>
                  <span className="text-sm text-black">No review</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Free Shipping */}
            <div className="flex items-center gap-6">
              <Truck className="w-12 h-12 stroke-orange-500 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-medium text-black mb-1">
                  Free Shipping And Return
                </h3>
                <p className="text-base text-orange-500">All order over $50</p>
              </div>
            </div>

            {/* Money Guarantee */}
            <div className="flex items-center gap-6">
              <RefreshCw className="w-12 h-12 stroke-orange-500 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-medium text-black mb-1">
                  100% money Guarantee
                </h3>
                <p className="text-base text-orange-500">Secure Payment</p>
              </div>
            </div>

            {/* Fast Support */}
            <div className="flex items-center gap-6">
              <Clock className="w-12 h-12 stroke-orange-500 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-medium text-black mb-1">
                  Fast And Reliable Support
                </h3>
                <p className="text-base text-orange-500">Support 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog & News Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light text-black mb-2">
              Blog & News
            </h2>
            <p className="text-base text-black max-w-md mx-auto">
              Little Red Hen is dedicated to producing breads using traditional
            </p>
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-9">
            {blogs.map((blog, index) => (
              <div key={index} className="flex flex-col">
                <div className="bg-gray-200/80 mb-4 overflow-hidden h-80">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-gray-100/75 p-6">
                  <h3 className="text-2xl font-medium text-black mb-3">
                    Contact Us
                  </h3>
                  <p className="text-xl font-medium text-black mb-3">
                    {blog.title}
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-xl text-black">Learn More</span>
                    <ArrowRight className="w-5 h-5 stroke-black" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Brand Section */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-light text-black mb-2">
              MICHELLE
            </h2>
            <p className="text-base text-black max-w-md mx-auto">
              Little Red Hen is dedicated to producing breads using traditional
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-orange-100 to-orange-50 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Copyright */}
            <span className="text-xl text-black">
              Copyright c 2025 Jordan Themes
            </span>

            {/* Payment Options */}
            <div className="flex items-center gap-6 md:gap-9">
              <span className="text-xl text-black">Payment Options:</span>
              <div className="flex items-center gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="bg-black text-white px-3 py-1 text-sm"
                  >
                    Visa
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            <div className="flex items-center gap-6 md:gap-9 flex-wrap justify-center">
              <a href="#" className="text-xl text-black hover:text-gray-600">
                Customer
              </a>
              <a href="#" className="text-xl text-black hover:text-gray-600">
                Service
              </a>
              <a href="#" className="text-xl text-black hover:text-gray-600">
                Policy
              </a>
              <a href="#" className="text-xl text-black hover:text-gray-600">
                AboutUs
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
