import styles from "./FindUs.module.css";
import Image from "next/image";

export default function FindUs({}) {
    return (
        <section className={styles.findUsSection}>
            <div className={styles.mapWrapper}>
                <Image 
                    src="/images/find-us-map.png"
                    className={styles.desktopOnly}
                    alt="find us here"
                    fill
                    style={{ 
                        objectFit: 'contain',
                        objectPosition: 'center'
                    }}
                />
                <Image
                    src="/images/find-us-map.png"
                    className={styles.mobileOnly}
                    alt="find us here"
                    width={0}
                    height={0}
                    sizes="100vw"
                    style={{
                        // overwriting the width/height props
                        width: '100%',
                        height: 'auto',
                        objectFit: 'contain',
                        objectPosition: '70% 20%'
                    }}
                />
            </div>
            <div className={styles.sectionBody}> 
                <h2 className={styles.findUsTitle}>
                    Find us in the heartlands of Bali
                </h2>

                <div className={styles.bodyText}>
                    <div className={styles.travelTimes}>
                        <span>
                            5 min - Tirta Empul Water Temple
                            <br/>
                        </span>

                        <hr className={styles.line}/>
                        <span>
                            8 min - Gunung Kawi, an 11th century temple
                            <br />
                        </span>
                        
                        <hr className={styles.line}/>
                        <span>
                            30 min - Ubud Palace
                            <br/>
                        </span>
                        
                        <hr className={styles.line}/>
                        <span>
                            30 min - Kintamani with gorgeous volcano views
                            <br/>
                        </span>
                        
                        <hr className={styles.line}/>
                        <span>
                            40 min - Lake Batur
                            <br/>
                        </span>

                        <hr className={styles.line}/>
                        <span>
                            Note: Travel times may vary with Bali traffic
                        </span>
                    </div>
                    <br/>
                    
                    <a 
                        href="https://maps.app.goo.gl/CQWqgPz2JoxfKxji8" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        <button 
                            className={styles.mapsButton}
                        >
                            OPEN IN GOOGLE MAPS
                        </button>
                    </a>    
                </div>
            </div>
        </section>
    );
}