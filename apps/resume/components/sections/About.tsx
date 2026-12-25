import Section from '@/components/Section';
import type { IResumeAbout } from '@workspace/data/resume/schema';

export default function About({ about }: { about: IResumeAbout }) {
  return (
    <Section id="about" className="text-justify">
      <p>{about.about_me}</p>
    </Section>
  );
}
