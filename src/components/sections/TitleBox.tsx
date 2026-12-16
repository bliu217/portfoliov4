import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const TitleBox = () => {
  return (
    <div className="bento-component w-full lg:h-55 flex-none min-h-40 justify-center items-center">
      <div className="font-bold text-display select-none lg:absolute lg:bottom-md lg:left-md">
        Bernard
      </div>
      <FontAwesomeIcon
        icon={faStar}
        className="text-icon-headline absolute top-md right-md"
      />
    </div>
  );
};

export default TitleBox;
