import "./navbar.css";

function Navbar() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">Trendy Store</div>
        <div className="search">
          <input type="text" placeholder="buscar produtos" />
          <button>Buscar</button>
        </div>
        <div className="nav-icons">
          <span>👤</span>
          <span>❤</span>
          <span>🛒</span>
        </div>
      </nav>
      <div className="menu">
        <a href="#">Home</a>
        <a href="#">Seção Masculina</a>
        <a href="#">Seção Feminina</a>
        <a href="#">Seção Infantil</a>
        <a href="#">Contatos</a>
      </div>
    </>
  );
}

export default Navbar;
