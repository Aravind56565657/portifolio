import { Link } from 'react-scroll';
import { FaChevronUp, FaHeart } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footerContainer}>
            <div className="max-w-7xl mx-auto px-6">
                <Link
                    to="about"
                    smooth={true}
                    duration={800}
                    className={styles.scrollTopBtn}
                >
                    <FaChevronUp />
                </Link>

                <h2 className="text-2xl font-bold text-white mb-2 font-mono">&lt;Aravind /&gt;</h2>
                <p className="text-textLight text-sm flex items-center justify-center gap-2 mb-4">
                    Designed & Built with <FaHeart className="text-red-500" /> by Aravind Kumar
                </p>
                <div className="text-xs text-textLight/50">
                    &copy; {new Date().getFullYear()} All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
