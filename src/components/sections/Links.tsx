import BentoBox from "@/components/ui/BentoBox";
import CopyButton from "@/components/ui/CopyButton";
import IconLink from "@/components/ui/IconLink";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faFileLines, faAt } from "@fortawesome/free-solid-svg-icons";

const Links = () => {
  return (
    <BentoBox>
      <div className="flex justify-center px-md gap-sm">
        <IconLink href="https://github.com/bliu217" icon={faGithub} label="GitHub" external />
        <IconLink
          href="https://www.linkedin.com/in/bernardliu217/"
          icon={faLinkedin}
          label="LinkedIn"
          external
        />
        <IconLink
          href="https://drive.google.com/file/d/1X1eviocCLNfWs84cwqAdDkDWK2Vxre-S/view?usp=sharing"
          icon={faFileLines}
          label="Resume"
          external
        />
        <CopyButton value="bernardliu217@gmail.com" icon={faAt} label="Email" />
      </div>
    </BentoBox>
  );
};

export default Links;
