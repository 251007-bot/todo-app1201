
import TodoAppClient from '@/components/TodoAppClient'

export default function Home() {
  return (
    <main className="container">
      <section className="welcome">
        <p className="welcome-label">YOUR PERSONAL STUDY SPACE</p>
        <h1>Welcome to StudyFlow</h1>
        <p>
          Organize your studies, stay focused, and make progress every day.
        </p>
      </section>

      <TodoAppClient />
    </main>
  )
}
