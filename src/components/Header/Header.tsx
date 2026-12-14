import { useTranslation } from "../../localization/LanguageContext";
import { HomeOutlined } from "@ant-design/icons";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Header() {
  const { t, language, setLanguage } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
  };

  const headerClassName =
    location.pathname === "/" ? "header header_home" : "header header_qual";

  return (
    <header className={headerClassName}>
      {location.pathname === "/" ? (
        <>
          <a href="#about" className="header__button">
            {t.about}
          </a>
          <a href="#projects" className="header__button">
            {t.projects}
          </a>
          <a href="#contacts" className="header__button">
            {t.contacts}
          </a>
          <Link to="/qualifications" className="header__button">
            {t.qualifications}
          </Link>
        </>
      ) : (
        <HomeOutlined onClick={handleClick} className="header__home" />
      )}

      <div className="header__language" role="group" aria-label={t.lang}>
        {(["en", "ru", "fr"] as const).map((lang) => (
          <button
            key={lang}
            type="button"
            lang={lang}
            aria-pressed={language === lang}
            onClick={() => setLanguage(lang)}
          >
            {lang.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  );
}

export default Header;
