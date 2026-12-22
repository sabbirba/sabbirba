import { ConstrainedBox, ResponsiveBox, SectionTitle } from "@/components/core";
import ProjectList from "./ui/ProjectList";
import projects from "@/data/projects";
const HomeSection5 = ({ id }: { id: string }) => {
  return (
    <ResponsiveBox
      classNames="dark:bg-[var(--bgColor)] bg-[var(--bgColor)] pattern-grid min-h-screen items-center justify-center"
      id={id}
    >
      <ConstrainedBox classNames="p-4 py-16">
        <SectionTitle>Recent Works</SectionTitle>

        <ProjectList projects={projects} />
      </ConstrainedBox>
    </ResponsiveBox>
  );
};
export default HomeSection5;
