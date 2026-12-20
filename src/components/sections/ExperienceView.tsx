import { experiences } from "@/utils/ExperiencesAndProjectsData";
import Timeline from "@/components/ui/Timeline";
import { withContributions } from "@/utils/contributions";

const ExperienceView = () => <Timeline entries={experiences.map(withContributions)} />;

export default ExperienceView;
