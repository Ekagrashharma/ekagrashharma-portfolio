import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"

export default function ComingSoon() {
  return (
    <main>
      <Navbar />

      <section className="min-h-screen pt-10 pb-20 px-6 noise-bg flex items-center">
        <div className="max-w-4xl mx-auto w-full">
          <div className="accent-line mb-8" />
          <h1 className="text-6xl lg:text-7xl font-black text-foreground leading-tight">
            Coming <span className="text-accent">Soon</span>
          </h1>
          <p className="text-xl text-muted-foreground mt-6 max-w-2xl">
            This section is in the works. Please check back soon.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
