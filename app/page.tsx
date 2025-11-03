export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
              U
            </div>
            <h1 className="text-2xl font-bold text-primary">UniHelp</h1>
          </div>
          <nav className="flex gap-4 items-center">
            <a href="/browse" className="px-3 py-2 rounded-md text-sm hover:bg-muted">
              Browse
            </a>
            <a
              href="/login"
              className="px-3 py-2 rounded-md text-sm bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Login
            </a>
            <a
              href="/register"
              className="px-3 py-2 rounded-md text-sm border border-primary text-primary hover:bg-primary/10"
            >
              Register
            </a>
          </nav>
        </div>
      </header>

      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Connect, Share & Help</h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          A solidarity marketplace where university students meet their needs and share their skills
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="/browse" className="px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
            Explore Offers & Needs
          </a>
          <a href="/register" className="px-6 py-3 rounded-lg border border-primary text-primary hover:bg-primary/10">
            Join UniHelp
          </a>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 text-2xl">📤</div>
            <h3 className="text-xl font-bold mb-2">Post Offers & Needs</h3>
            <p className="text-muted-foreground">
              Share what you can offer or what you need from the university community
            </p>
          </div>

          <div className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4 text-2xl">💬</div>
            <h3 className="text-xl font-bold mb-2">Direct Messaging</h3>
            <p className="text-muted-foreground">
              Connect directly with other students to negotiate and finalize arrangements
            </p>
          </div>

          <div className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4 text-2xl">❤️</div>
            <h3 className="text-xl font-bold mb-2">Build Community</h3>
            <p className="text-muted-foreground">Join thousands of students supporting each other through mutual aid</p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold mb-8">Popular Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Tutoring", "Textbooks", "Housing", "Carpooling", "Printing", "Tech Help", "Study Groups", "Services"].map(
            (cat) => (
              <div
                key={cat}
                className="p-4 text-center border rounded-lg hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors"
              >
                <p className="font-semibold">{cat}</p>
              </div>
            ),
          )}
        </div>
      </section>

      <footer className="border-t bg-muted py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>UniHelp - Building solidarity in our university community</p>
          <p className="text-sm mt-2">Secure, Fair & Community-Driven</p>
        </div>
      </footer>
    </main>
  )
}
