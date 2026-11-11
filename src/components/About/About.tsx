import { useState, useEffect } from "react";
import { about, stack } from "../../utils/constants";
import { Link } from "react-router-dom";

function About() {
  const selfie: string = new URL(`../../assets/selfie.jpg`, import.meta.url)
    .href;
  const goat: string = new URL(`../../assets/goat.jpg`, import.meta.url).href;
  const runner: string = new URL(`../../assets/run.jpg`, import.meta.url).href;
  const explorer: string = new URL(`../../assets/explore.jpg`, import.meta.url)
    .href;
  const images: string[] = [selfie, runner, explorer, goat];

  const [currentImage, setCurrentImage] = useState(images[0]);
  const [hovering, setHovering] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let loadedImages = 0;
    const totalImages = images.length;

    const handleImageLoad = () => {
      loadedImages += 1;
      if (loadedImages === totalImages) {
        setLoading(false);
      }
    };

    images.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = handleImageLoad;
    });

    return () => {
      setLoading(true);
    };
  }, []);

  useEffect(() => {
    let timer: number;

    if (hovering) {
      let index = 0;
      const changeImage = () => {
        index += 1;
        if (index < images.length) {
          setCurrentImage(images[index]);
          timer = setTimeout(changeImage, 500);
        } else {
          setCurrentImage(images[0]);
        }
      };
      timer = setTimeout(changeImage, 200);
    }
    return () => clearTimeout(timer);
  }, [hovering]);

  const handleMouseEnter = () => {
    setHovering(true);
  };

  const handleMouseLeave = () => {
    setHovering(false);
    setCurrentImage(images[0]); // Reset to the initial image
  };

  return (
    <section className="about" id="about">
      <h2 className="section-title">Обо мне</h2>
      <div className="about__content">
        <div className="about__circle">
          <div className="about__img-wrapper">
            {loading ? (
              <img src={explorer} alt="meet mariia" className="about__img" />
            ) : (
              <img
                src={currentImage}
                alt="meet mariia"
                className="about__img"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              />
            )}
          </div>
          <div className="about__text-cont">
            <p className="about__text">
              {about.split("").map((char, i) => (
                <span key={i} style={{ transform: `rotate(${i * 6}deg)` }}>
                  {char}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="about__stack">
          <h3 className="about__title">Стек</h3>
          <div className="about__stack-container">
            <ul className="about__stack-list">
              {stack.frontend.map((item, i) => (
                <li key={i} className="about__stack-list-item">
                  {item}
                </li>
              ))}
            </ul>
            <ul className="about__stack-list">
              {stack.backend.map((item, i) => (
                <li key={i} className="about__stack-list-item">
                  {item}
                </li>
              ))}
            </ul>
            <ul className="about__stack-list">
              {stack.techs.map((item, i) => (
                <li key={i} className="about__stack-list-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <Link to="/qualifications" className="about__stack-button">
            Курсы и сертификаты
          </Link>
        </div>

        <div className="about__exp">
          <h3 className="about__title">Опыт</h3>
          <p className="about__exp-text">
            Филолог по высшему образованию и повелитель нулей и единиц в душе.
            Мне нравится разбираться в том, как устроены вещи, искать и находить
            решения задач, видеть результат работы.
          </p>
          <p className="about__exp-text">
            В веб-разработку я пришла в 2023 году после обучения в Яндекс
            Практикум. Прошла путь от стажировки до full-stack разработки
            коммерческой платформы онлайн-аукционов.
          </p>
          <p className="about__exp-text">
            Сегодня я работаю с F#/.NET, React, Fable, Feliz, Elmish, MongoDB и
            EventStore. Работаю над реализацией новых интерфейсов и
            бизнес-функциональности, занимаюсь переработкой существующих страниц
            и их технической оптимизацией. Больше всего люблю комплексные
            задачи, затрагивающие и серверную логику и интерфейс.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
