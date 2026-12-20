import { experiences } from "@/utils/ExperiencesAndProjectsData";
import Timeline from "@/components/ui/Timeline";

const ExperienceView = () => (
  <Timeline
    items={experiences.map(({ start, end, roleAndCompany, ...info }) => ({
      ...info,
      date: `${start} - ${end}`,
      subtitle: roleAndCompany,
    }))}
  />
);

export default ExperienceView;
