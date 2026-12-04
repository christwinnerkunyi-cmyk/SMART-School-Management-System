import './Navbar.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { faBell, faChevronDown, faEnvelope, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

function Navbar() {
  return (

    <>
      <nav>

        <div className="search-bar">

          <FontAwesomeIcon icon={faMagnifyingGlass} />

          <input type="text" placeholder='Search students, teachers...' />
        </div>

        <div className="bell">

          <span className="dot"></span>

          <span className="icon">
            <FontAwesomeIcon icon={faBell} />
          </span>

        </div>

        <span className="message">
          <FontAwesomeIcon icon={faEnvelope}/>
        </span>

        <div className="admin-photo">
          
          <img src="/download (1).jpg" alt="Admin profile" />

          <span className='admin-name'>
            eChrist
          </span>

          <FontAwesomeIcon icon={faChevronDown}/>
        </div>
      </nav>
    </>

  )
}

export default Navbar;