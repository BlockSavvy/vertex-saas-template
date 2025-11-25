export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Navbar */}
      <nav className="border-b border-gray-700 bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded bg-brand-primary"></div>
              <span className="text-xl font-bold text-white">VertexSaaS</span>
            </div>
            <div className="flex space-x-6">
              <a href="#features" className="text-gray-300 hover:text-white">Features</a>
              <a href="#pricing" className="text-gray-300 hover:text-white">Pricing</a>
              <a href="#contact" className="text-gray-300 hover:text-white">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Welcome to <span className="text-brand-primary">VertexSaaS</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            The ultimate platform for modern businesses. Built by VertexSaaS, trusted by thousands.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-3 bg-brand-primary text-white rounded-lg font-semibold hover:bg-brand-primary/90">
              Get Started
            </button>
            <button className="px-8 py-3 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-600">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-12">
          Why Choose VertexSaaS?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-gray-800/50 rounded-lg border border-gray-700">
            <div className="h-12 w-12 bg-brand-primary rounded-lg mb-4"></div>
            <h3 className="text-xl font-semibold text-white mb-2">Lightning Fast</h3>
            <p className="text-gray-400">VertexSaaS delivers unmatched performance for your business.</p>
          </div>
          <div className="p-6 bg-gray-800/50 rounded-lg border border-gray-700">
            <div className="h-12 w-12 bg-brand-primary rounded-lg mb-4"></div>
            <h3 className="text-xl font-semibold text-white mb-2">Secure by Default</h3>
            <p className="text-gray-400">Enterprise-grade security built into every layer of VertexSaaS.</p>
          </div>
          <div className="p-6 bg-gray-800/50 rounded-lg border border-gray-700">
            <div className="h-12 w-12 bg-brand-primary rounded-lg mb-4"></div>
            <h3 className="text-xl font-semibold text-white mb-2">Scalable</h3>
            <p className="text-gray-400">From startup to enterprise, VertexSaaS grows with you.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Simple Pricing</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-8 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-2">Starter</h3>
            <p className="text-gray-400 mb-6">Perfect for getting started with VertexSaaS</p>
            <div className="text-4xl font-bold text-white mb-6">$29<span className="text-lg text-gray-400">/mo</span></div>
            <ul className="space-y-3 mb-8">
              <li className="text-gray-300">✓ 10 Projects</li>
              <li className="text-gray-300">✓ 100GB Storage</li>
              <li className="text-gray-300">✓ Email Support</li>
            </ul>
            <button className="w-full py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600">
              Choose Plan
            </button>
          </div>
          <div className="p-8 bg-brand-primary rounded-lg border-2 border-brand-primary transform scale-105">
            <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
            <p className="text-white/80 mb-6">Most popular for growing businesses</p>
            <div className="text-4xl font-bold text-white mb-6">$99<span className="text-lg text-white/80">/mo</span></div>
            <ul className="space-y-3 mb-8">
              <li className="text-white">✓ Unlimited Projects</li>
              <li className="text-white">✓ 1TB Storage</li>
              <li className="text-white">✓ Priority Support</li>
            </ul>
            <button className="w-full py-3 bg-white text-brand-primary rounded-lg font-semibold hover:bg-gray-100">
              Choose Plan
            </button>
          </div>
          <div className="p-8 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
            <p className="text-gray-400 mb-6">For large-scale VertexSaaS deployments</p>
            <div className="text-4xl font-bold text-white mb-6">Custom</div>
            <ul className="space-y-3 mb-8">
              <li className="text-gray-300">✓ Unlimited Everything</li>
              <li className="text-gray-300">✓ Dedicated Support</li>
              <li className="text-gray-300">✓ Custom SLA</li>
            </ul>
            <button className="w-full py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-700 bg-gray-900/50 mt-20">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="h-6 w-6 rounded bg-brand-primary"></div>
              <span className="text-lg font-bold text-white">VertexSaaS</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2025 VertexSaaS. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white">Terms</a>
              <a href="#" className="text-gray-400 hover:text-white">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
