
import Header from "./header";

export default{
    title:"Components/Header",
    component:Header,
      argTypes:{
        src:{control:"text"},
        links:{control: "object"},
        btntext: {control:"text"},
        alt: {control:"text"},

       
      }
}

export const Default = {
    args:{
        src:"https://i.ebayimg.com/images/g/80UAAOSwoylea9pt/s-l1200.jpg",
          links: [
      { href: "#", label: "Artista" },
      { href: "#", label: "About us" },
      { href: "#", label: "Músicas" },
      { href: "#", label: "Albúns" },

          ],
          alt:"logo do mlhr artista",
          btntext:"Seja fã"

        }
}