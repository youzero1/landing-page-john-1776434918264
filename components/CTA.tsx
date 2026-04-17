export default function CTA() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-purple-700 rounded-3xl px-8 py-16 sm:px-16 text-center">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />

          <div className="relative z-10">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
              Ready to build smarter?
            </h2>
            <p className="text-primary-100 text-lg max-w-xl mx-auto mb-10">
              Join over 10,000 teams who trust Nexora to ship faster and collaborate better. Start for free today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="w-full sm:w-auto bg-white text-primary-700 hover:bg-primary-50 font-bold px-8 py-4 rounded-xl text-base transition-all shadow-lg"
              >
                Start for Free — No Credit Card
              </a>
              <a
                href="#"
                className="w-full sm:w-auto border-2 border-white/30 hover:border-white/60 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all"
              >
                Schedule a Demo
              </a>
            </div>
            <p className="mt-6 text-primary-200 text-sm">Free 14-day trial on all paid plans. No credit card required.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
