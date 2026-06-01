import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import styles from './PublicLayout.module.css';

const PublicLayout = ({ children }) => {
  return (
    <div className={styles.layout}>
      <Navbar />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
