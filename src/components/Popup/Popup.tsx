import { useTranslation } from "../../localization/LanguageContext";
import { useEffect } from "react";

type PropsType = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
  children: JSX.Element;
};

const Popup = ({ setIsOpen, isOpen, children }: PropsType) => {
  const { t } = useTranslation();

  useEffect(() => {
    if (!isOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const close = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, setIsOpen]);

  return (
    <div
      className={isOpen ? "popup popup_opened" : "popup"}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setIsOpen(false);
        }
      }}
    >
      <div className="popup__container">
        <button
          type="button"
          className="popup__close-button"
          aria-label={t.close}
          onClick={close}
        />
        {children}
      </div>
    </div>
  );
};

export default Popup;
