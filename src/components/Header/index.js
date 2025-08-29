import {GiHamburgerMenu} from 'react-icons/gi'
import {AiFillHome} from 'react-icons/ai'
import {BiInfoCircle} from 'react-icons/bi'
import {Link} from 'react-router-dom'
import {IoMdClose} from 'react-icons/io'
import Popup from 'reactjs-popup'
import './index.css'

const Header = () => {
  const overlayStyles = {
    backgroundColor: '#ffffff',
  }
  return (
    <nav className="navbar">
      <img
        src="https://assets.ccbp.in/frontend/react-js/hamburger-menu-website-logo.png"
        alt="website logo"
        className="website-logo"
      />
      <div className="hamburger-container">
        <Popup
          modal
          overlayStyle={overlayStyles}
          trigger={
            <button type="button" className="hamburger-btn">
              <GiHamburgerMenu className="hamburger-icon" />
            </button>
          }
        >
          {close => (
            <div className="modal-container">
              <div className="close-btn-container">
                <button
                  type="button"
                  className="close-btn"
                  onClick={() => close()}
                >
                  <IoMdClose className="close-icon" />
                </button>
              </div>
              <ul className="menu-list">
                <li className="menu-item" onClick={() => close()}>
                  <Link to="/" className="menu-link">
                    <AiFillHome className="menu-icon" /> Home
                  </Link>
                </li>
                <li className="menu-item" onClick={() => close()}>
                  <Link
                    to="/about"
                    className="menu-link"
                  >
                    <BiInfoCircle className="menu-icon" /> About
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </Popup>
      </div>
    </nav>
  )
}
export default Header
