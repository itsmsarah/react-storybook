import "./header.css";
export default function Header({ src, links, btntext, alt }) {
  return (
    <header>
      <img src={src} alt={alt} />

      <nav className="nav-header">
        <ul>
          {links.map((item, index) => (
            <li key={index}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <button className="btn-header">
        {btntext}
      </button>
    </header>
  );
}
