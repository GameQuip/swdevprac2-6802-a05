import React from "react";
import styles from "./banner.module.css";

const Banner = () => {
  const imageUrl =
    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200";

  return (
    <div className={styles.bannerContainer}>
      <img
        src={imageUrl}
        alt="Event Venue Banner"
        className={styles.backgroundImage}
      />
      <div className={styles.content}>
        <h1 className={styles.title}>where every event finds its venue</h1>
        <p className={styles.subtitle}>
          Finding the perfect venue has never been easier. Whether it's a
          wedding, corporate event, or private party, we connecting people to
          the perfect place.
        </p>
      </div>
    </div>
  );
};

export default Banner;
