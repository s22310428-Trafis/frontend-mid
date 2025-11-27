import { useEffect, useState } from "react";
import Profil from "../components/Profil";
import Skills from "../components/Skills";
import Hobby from "../components/Hobby";
import Experience from "../components/Experience";
import Education from "../components/Education";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function Home() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((json) => setProfile(json.Profile));
  }, []);

  if (!profile) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="bg-transparent">
      <div id="home">
        <Profil
          name={profile.name}
          title={profile.title}
          bio={profile.bio}
          Picture={profile.Picture}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skills skills={profile.Skills} />
          <Hobby hobbies={profile.Hobby} />
        </div>
      </div>

      <div id="experience">
        <Experience experience={profile.Experience} />
      </div>

      <Education education={profile.Education} />

      <div id="projects">
        <Projects projects={profile.Projects} />
      </div>

      <div id="contact">
        <Contact
          email={profile.Email}
          phone={profile.Phone}
          location={profile.asal}
          socials={profile.Socials}
        />
      </div>
    </div>
  );
}
