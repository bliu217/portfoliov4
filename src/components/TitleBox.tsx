import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const TitleBox = () => {
  return (
    <div className="bento-component w-full lg:h-55 flex-none min-h-40 justify-center items-center">
      <div className="font-bold text-6xl lg:text-7xl select-none lg:absolute lg:bottom-6 lg:left-6">
        Bernard
      </div>
      <FontAwesomeIcon
        icon={faStar}
        className="white  text-sm lg:text-[32px] absolute top-6 right-6"
      />
    </div>
  );
};

export default TitleBox;
