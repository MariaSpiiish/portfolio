import { useTranslation } from "../../localization/LanguageContext";

const Hero: React.FC = () => {
  const { t } = useTranslation();
  return (
    <section className="hero">
      <div className="hero__container">
        <h1 className="hero__title">{t.name}</h1>
        <h2 className="hero__subtitle">{t.role}</h2>
      </div>
      <span className="hero__dash hero__dash_a" />
      <span className="hero__dash hero__dash_b" />
      <span className="hero__dash hero__dash_c" />
      <span className="hero__dash hero__dash_d" />
      <span className="hero__dash hero__dash_e" />
      <span className="hero__dash hero__dash_f" />
      <span className="hero__dash hero__dash_g" />
      <span className="hero__dash hero__dash_h" />
      <button className="hero__button">
        <a href="#projects" className="hero__link">
          {t.viewWork}
        </a>
      </button>
    </section>
  );
};

export default Hero;
