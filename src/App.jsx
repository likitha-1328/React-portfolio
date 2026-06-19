

import './App.css'
import About from './components/About'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Education from './components/Education'
import Footer from './components/Footer'
import Header from './components/Header'
import Projects from './components/Projects'
import Skills from './components/Skills'
import styles from './components/Style.module.css'

import image from "./assets/image.png";

function App() {
  return (
    <div className={styles.body}>
      <div className={styles.profileSection}>
      <img
        src={image}
        alt="Profile"
        className="profile-img"
      />
      <h1>Sunapu Likitha</h1>
      <p>BTech CSE Student | Web Development Learner</p>
      </div>
      <Header />

      {/* Wrap all sections inside grid-container */}
      <div className={styles["grid-container"]}>
        <div className={styles.section}><About /></div>
        <div className={styles.section}><Skills /></div>
        <div className={styles.section}><Projects /></div>
        <div className={styles.section}><Education /></div>
        <div className={styles.section}><Certifications /></div>
        <div className={styles.section}><Contact /></div>
      </div>

      <Footer />
    </div>
  )
}

export default App
