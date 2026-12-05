export default function Footer() {
  return <footer className="flex flex-wrap justify-between gap-5 bg-black px-8 py-10 text-white">
    <p>Jay Kakarla · <a href="https://falconova.com">Falconova.com</a></p>
    <nav aria-label="Social links" className="flex gap-6">
      <a href="https://github.com/jaykakarla-dev">GitHub</a>
      <a href="https://www.linkedin.com/in/jagadeesh-kakarla/">LinkedIn</a>
    </nav>
  </footer>;
}
