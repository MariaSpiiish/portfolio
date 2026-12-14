import { useTranslation } from "../../localization/LanguageContext";
import { videoData } from "../../utils/constants";

type PropsType = {
  setProject: React.Dispatch<React.SetStateAction<string>>;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setVideo: React.Dispatch<React.SetStateAction<string>>;
  setIsVideoOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

function Projects({
  setProject,
  setIsOpen,
  setVideo,
  setIsVideoOpen,
}: PropsType) {
  const { t } = useTranslation();
  const handleAboutProjectClick = (id: string) => {
    setProject(id);
    setIsOpen(true);
  };

  const handleVideoClick = (url: string) => {
    setVideo(url);
    setIsVideoOpen(true);
  };

  return (
    <section className="projects" id="projects">
      <h2 className="section-title">{t.projects}</h2>
      <ul className="projects__list">
        {videoData.map((item, i) => (
          <li key={i} className="projects__list-item">
            <div className="projects__list-item-header">
              <h3 className="projects__title">{t[item.titleKey]}</h3>
              <h3 className="projects__date">{item.date}</h3>
            </div>
            <video
              className="projects__video"
              width="600"
              height="345"
              src={item.url}
              autoPlay={true}
              loop
              muted
              onClick={() => handleVideoClick(item.url)}
            >
              {t.videoFallback}
            </video>
            <div className="projects__list-item-footer">
              <button
                className="projects__button projects__button_about"
                onClick={() => handleAboutProjectClick(item.id)}
              >
                {t.aboutProject}
              </button>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="projects__button projects__button_link"
                >
                  {t.result}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Projects;
