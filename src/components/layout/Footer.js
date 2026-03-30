const Footer = () => (
  <footer className="mt-16 border-t border-slate-200 bg-slate-50 py-10">
    <div className="page-shell flex flex-col gap-6 text-sm text-slate-500 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-lg font-bold text-slate-900">SwiftCart</p>
        <p className="mt-2 max-w-md">
          Discover everyday essentials, trending styles, and fast-moving deals across
          fashion, home, electronics, and more.
        </p>
      </div>
      <div className="flex flex-wrap gap-3 text-slate-600">
        <span className="rounded-full bg-white px-3 py-1">Customer Care</span>
        <span className="rounded-full bg-white px-3 py-1">Easy Returns</span>
        <span className="rounded-full bg-white px-3 py-1">Secure Checkout</span>
      </div>
    </div>
  </footer>
);

export default Footer;
