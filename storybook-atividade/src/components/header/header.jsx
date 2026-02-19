import './header.css'
export default function Header({src,links,btntext,alt}){
    return(
        <header>
            <img src={src} alt={alt} />

            <nav className="nav-header">
               {links.map((item, index) => (
            <li key={index}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}

            </nav>
             <nav className="btn-header"><a href="">{btntext}</a></nav>
        </header>
    )
}