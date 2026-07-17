import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="text-lg font-extrabold text-stone-900">
            Voyage<span className="text-brand-500">.</span>
          </p>
          <p className="mt-2 text-sm text-stone-500">
            Handpicked getaways and easy booking — see more of the world.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-900">Destinations</p>
          <ul className="mt-3 space-y-2 text-sm text-stone-500">
            <li><Link href="/shop" className="hover:text-stone-900">All trips</Link></li>
            <li><Link href="/shop?c=beaches" className="hover:text-stone-900">Beaches</Link></li>
            <li><Link href="/shop?c=cities" className="hover:text-stone-900">Cities</Link></li>
            <li><Link href="/shop?c=mountains" className="hover:text-stone-900">Mountains</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-900">Company</p>
          <ul className="mt-3 space-y-2 text-sm text-stone-500">
            <li><Link href="/about" className="hover:text-stone-900">About</Link></li>
            <li><Link href="/about" className="hover:text-stone-900">How it works</Link></li>
            <li><Link href="/cart" className="hover:text-stone-900">Trips</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-900">Stay in touch</p>
          <p className="mt-3 text-sm text-stone-500">
            New destinations and deals, occasionally.
          </p>
        </div>
      </div>
      <div className="border-t border-stone-200 py-5 text-center text-xs text-stone-400">
        © {new Date().getFullYear()} Voyage. A demo app by Vishal Jha.
      </div>
    </footer>
  );
}
