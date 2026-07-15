import SpendForm from '../components/SpendForm'

export default function Home() {
  return (
    <main className="home-page">
      <header className="hero-panel">
        <h1>AI Spend Audit — TechVruk</h1>
        <p>Enter the AI tools your team pays for and send the data to the backend for a live audit summary.</p>
      </header>

      <section className="content-panel">
        <SpendForm />
      </section>
    </main>
  )
}
