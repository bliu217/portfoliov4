import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import BentoBox from "@/components/ui/BentoBox";

const TitleBox = () => {
  return (
    <BentoBox className="w-full lg:h-55 flex-none min-h-40 justify-center items-center lg:justify-end lg:items-start">
      {/* Not BentoBox's `title`, which is Headline: the name is the page's one Display. */}
      <h1 className="font-bold text-display select-none">Bernard</h1>
      <FontAwesomeIcon
        icon={faStar}
        className="text-icon-headline absolute top-md right-md"
      />
    </BentoBox>
  );
};

export default TitleBox;
