"use client";
import Image from "next/image";
import Link from "next/link";

export default function FashionStudio() {
  return (
    <main className="bg-gradient-to-b from-pink-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-extrabold text-pink-600 italic">👗 Fashion Studio</h1>
          <ul className="flex gap-8 text-lg italic">
            <li><Link href="#home" className="hover:text-pink-500">Home</Link></li>
            <li><Link href="#about" className="hover:text-pink-500">About</Link></li>
            <li><Link href="#collection" className="hover:text-pink-500">Collection</Link></li>
            <li><Link href="#contact" className="hover:text-pink-500">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section (Banner) */}
      <section id="home" className="relative h-[75vh] flex items-center justify-center text-center text-white">
        <Image src="/cw.jpg" alt="Fashion Banner" layout="fill" objectFit="cover" className="z-[-1] brightness-75" />
        <div className="bg-black/40 p-10 rounded-2xl max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-extrabold italic mb-6">Style That Speaks</h2>
          <p className="text-xl italic">Discover the latest trends and timeless fashion with us.</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-pink-600 mb-8">About Us</h2>
        <p className="text-lg italic text-gray-700 max-w-3xl mx-auto">
          Fashion Studio brings you a blend of modern trends and classic elegance.  
          Our mission is to design, inspire, and redefine the way you dress.  
          From casual wear to party outfits, we’ve got everything you need.
        </p>
      </section>

      {/* Collection Section (3 Pictures) */}
      <section id="collection" className="container mx-auto py-20">
        <h2 className="text-4xl font-bold italic text-pink-600 text-center mb-12">Our Collection</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition p-4 text-center">
            <Image src="/cw.jpg" alt="Fashion 1" width={400} height={500} className="rounded-lg mx-auto" />
            <h3 className="mt-4 text-xl font-semibold italic">Casual Wear</h3>
            <p className="italic text-gray-600">Trendy yet comfortable outfits for everyday looks.</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition p-4 text-center">
            <Image src="/tw.jpg" alt="Fashion 2" width={400} height={500} className="rounded-lg mx-auto" />
            <h3 className="mt-4 text-xl font-semibold italic">Party Dresses</h3>
            <p className="italic text-gray-600">Shiny, bold, and elegant styles for special nights.</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition p-4 text-center">
            <Image src="/sw.jpg" alt="Fashion 3" width={400} height={500} className="rounded-lg mx-auto" />
            <h3 className="mt-4 text-xl font-semibold italic">Traditional Wear</h3>
            <p className="italic text-gray-600">Classic dresses inspired by timeless traditions.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-pink-600 mb-8">Contact Us</h2>
        <p className="text-lg italic text-gray-700 max-w-2xl mx-auto mb-12">
          Want to shop our collection or collaborate with us?  
          Drop a message and our team will get in touch with you.
        </p>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-3 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-3 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-3 rounded-md"></textarea>
          <button className="bg-pink-600 text-white w-full py-3 rounded-full hover:bg-pink-700 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-pink-600 py-6 text-center text-white">
        <p className="italic">© 2025 Fashion Studio. Designed with Style 👗</p>
      </footer>
    </main>
  );
}
