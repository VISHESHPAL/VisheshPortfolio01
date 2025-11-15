// import React, { useState } from 'react'
// import './Navbar.css'
// import underline from '../../assets/nav_underline.svg'
// import AnchorLink from 'react-anchor-link-smooth-scroll'

// const Navbar = () => {
//   const [menu ,setMenu] = useState("home")
//   return (
//     <div className='navbar'>
//           <h1>VISHESH</h1>
//           <ul className="nav-menu">
//             <li><AnchorLink className='anchor-link' href='#home'><p onClick={()=>setMenu("home")}>Home</p></AnchorLink>{menu ==="home"? <img src={underline} alt=''/> : <></>}</li>
//             <li><AnchorLink className='anchor-link' offset={50} href='#about'><p onClick={()=>setMenu("about")}>About Me</p></AnchorLink>{menu ==="about"? <img src={underline} alt=''/> : <></>}</li>
//             <li><AnchorLink className='anchor-link' offset={50} href='#services'><p onClick={()=>setMenu("services")}>Services</p></AnchorLink>{menu ==="services"? <img src={underline} alt=''/> : <></>}</li>
//             <li><AnchorLink className='anchor-link' offset={50} href='#work'><p onClick={()=>setMenu("work")}>Projects</p></AnchorLink>{menu ==="work"? <img src={underline} alt=''/> : <></>}</li>
//             <li><AnchorLink className='anchor-link' offset={50} href='#contact'><p onClick={()=>setMenu("contact")}>Contact</p></AnchorLink>{menu ==="contact"? <img src={underline} alt=''/> : <></>}</li>
//          </ul>

//          <div className="nav-connect">Connect With Me </div>
//     </div>
//   )
// }

// export default Navbar

// import React, { useState } from 'react';
// import './Navbar.css';
// import underline from '../../assets/nav_underline.svg';
// import AnchorLink from 'react-anchor-link-smooth-scroll';

// const Navbar = () => {
//   const [menu, setMenu] = useState("home");

//   return (
//     <div className='navbar'>
//       <h1>VISHESH</h1>
//       <ul className="nav-menu">
//         <li>
//           <AnchorLink className='anchor-link' offset={50} href='#home'>
//             <p onClick={() => setMenu("home")}>Home</p>
//           </AnchorLink>
//           {menu === "home" ? <img src={underline} alt='' /> : null}
//         </li>
//         <li>
//           <AnchorLink className='anchor-link' offset={50} href='#about'>
//             <p onClick={() => setMenu("about")}>About Me</p>
//           </AnchorLink>
//           {menu === "about" ? <img src={underline} alt='' /> : null}
//         </li>
//         <li>
//           <AnchorLink className='anchor-link' offset={50} href='#services'>
//             <p onClick={() => setMenu("services")}>Services</p>
//           </AnchorLink>
//           {menu === "services" ? <img src={underline} alt='' /> : null}
//         </li>
//         <li>
//           <AnchorLink className='anchor-link' offset={50} href='#work'>
//             <p onClick={() => setMenu("work")}>Projects</p>
//           </AnchorLink>
//           {menu === "work" ? <img src={underline} alt='' /> : null}
//         </li>
//         <li>
//           <AnchorLink className='anchor-link' offset={50} href='#contact'>
//             <p onClick={() => setMenu("contact")}>Contact</p>
//           </AnchorLink>
//           {menu === "contact" ? <img src={underline} alt='' /> : null}
//         </li>
//       </ul>
//       <div className="nav-connect">Connect With Me</div>
//     </div>
//   );
// };

// export default Navbar;
// import React, { useState } from 'react';
// import './Navbar.css';
// import underline from '../../assets/nav_underline.svg';

// const Navbar = () => {
//   const [menu, setMenu] = useState("home");

//   const handleScroll = (id) => {
//     const element = document.getElementById(id);
//     if (element) {
//       window.scrollTo({
//         top: element.offsetTop - 50, // Adjust for offset
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <div className='navbar'>
//       <h1>VISHESH</h1>
//       <ul className="nav-menu">
//         <li>
//           <p onClick={() => { setMenu("home"); handleScroll("home"); }}>Home</p>
//           {menu === "home" ? <img src={underline} alt='' /> : null}
//         </li>
//         <li>
//           <p onClick={() => { setMenu("about"); handleScroll("about"); }}>About Me</p>
//           {menu === "about" ? <img src={underline} alt='' /> : null}
//         </li>
//         <li>
//           <p onClick={() => { setMenu("services"); handleScroll("services"); }}>Services</p>
//           {menu === "services" ? <img src={underline} alt='' /> : null}
//         </li>
//         <li>
//           <p onClick={() => { setMenu("work"); handleScroll("work"); }}>Projects</p>
//           {menu === "work" ? <img src={underline} alt='' /> : null}
//         </li>
//         <li>
//           <p onClick={() => { setMenu("contact"); handleScroll("contact"); }}>Contact</p>
//           {menu === "contact" ? <img src={underline} alt='' /> : null}
//         </li>
//       </ul>
//       <div className="nav-connect">Connect With Me</div>
//     </div>
//   );
// };

// export default Navbar;

import React, { useRef, useState } from 'react';
import './Navbar.css';
import underline from '../../assets/nav_underline.svg';
import { Link } from 'react-scroll';
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'

const Navbar = () => {
  const [menu, setMenu] = useState("home");

  const menuRef = useRef();

  const openMenu = () => {
    menuRef.current.style.right = "0";  // Open the menu by setting right to 0
    const closeButton = menuRef.current.querySelector('.nav-mob-close'); // Select the nav-mob-close inside menuRef
    if (closeButton) {
        closeButton.style.display = "block";  // Make nav-mob-close visible
    }
};

  const closeMenu = () =>{
    menuRef.current.style.right="-350px"
    // menuRef.current.style.right="0"
    const closeButton = menuRef.current.querySelector('.nav-mob-close'); // Select the nav-mob-close inside menuRef
    if (closeButton) {
        closeButton.style.display = "none";  // Make nav-mob-close visible
    }
  }

  return (
    <div className='navbar'>
      <h1>VISHESH</h1>
      <img src={menu_open} onClick={openMenu} alt=""  className='nav-mob-open'/>
      <ul ref={menuRef} className="nav-menu">
        <img src={menu_close} onClick={closeMenu} alt="" className="nav-mob-close" />
        <li>
          <Link
            to="home"
            spy={true}
            smooth={true}
            offset={-50} // Adjust for fixed headers
            duration={500}
            className="anchor-link"
            onClick={() => setMenu("home")}
          >
            <p>Home</p>
          </Link>
          {menu === "home" && <img src={underline} alt='' />}
        </li>
        <li>
          <Link
            to="about"
            spy={true}
            smooth={true}
            offset={-50}
            duration={500}
            className="anchor-link"
            onClick={() => setMenu("about")}
          >
            <p>About Me</p>
          </Link>
          {menu === "about" && <img src={underline} alt='' />}
        </li>
        <li>
          <Link
            to="services"
            spy={true}
            smooth={true}
            offset={-50}
            duration={500}
            className="anchor-link"
            onClick={() => setMenu("services")}
          >
            <p>Services</p>
          </Link>
          {menu === "services" && <img src={underline} alt='' />}
        </li>
        <li>
          <Link
            to="work"
            spy={true}
            smooth={true}
            offset={-50}
            duration={500}
            className="anchor-link"
            onClick={() => setMenu("work")}
          >
            <p>Projects</p>
          </Link>
          {menu === "work" && <img src={underline} alt='' />}
        </li>
        <li>
          <Link
            to="contact"
            spy={true}
            smooth={true}
            offset={-50}
            duration={500}
            className="anchor-link"
            onClick={() => setMenu("contact")}
          >
            <p>Contact</p>
          </Link>
          {menu === "contact" && <img src={underline} alt='' />}
        </li>
      </ul>
      <div className="nav-connect"> 
        <Link
            to="contact"
            spy={true}
            smooth={true}
            offset={-50}
            duration={500}
            className="anchor-link"
          >Connect With Me </Link></div>
    </div>
  );
};

export default Navbar;


