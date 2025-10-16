import "./NavBar.css"

export default function NavBar() {
  return (
    <nav className="navbar">
      <h1>ToDo</h1>

      <ul>
        <li>
          <a href="/">Home</a>
        </li>

        <li>
          <a href="/tarefas">tarefas</a>
        </li>
      </ul>
    </nav>
  );
}
