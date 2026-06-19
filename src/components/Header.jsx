import About from './About'
import Certifications from './Certifications'
import Contact from './Contact'
import Education from './Education'
import Footer from './Footer'
import Projects from './Projects'
import Skills from './Skills'

import styles from './Style.module.css';
function Header(){
    return(
        <div className={styles.header} >
           
            <nav className={styles.navbar} >
                <ul>
                
                <li><a href="#About">About</a></li>
        <li><a href="#Skills">Skills</a></li>
        <li><a href="#Projects">Projects</a></li>
        <li><a href="#Education">Education</a></li>
        <li><a href="#Certifications">Certifications</a></li>
        <li><a href="#Contact">Contact</a></li>
      
                </ul>
            </nav>
        </div>
    )
}
export default Header