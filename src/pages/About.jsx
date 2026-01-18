import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import { CTA } from "../components";
import { experiences, skills } from "../constants";

import "react-vertical-timeline-component/style.min.css";

const About = () => {
  return (
    <section className="max-container">
      <h1 className="head-text">
        Hello, I'm{" "}
        <span className="blue-gradient_text font-semibold drop-shadow">
          Aman Kanwar
        </span>{" "}
        👋
      </h1>

      {/* INTRO */}
      <div className="mt-5 flex flex-col gap-3 text-slate-500">
        <p>
          I am a <strong>MERN Stack Software Engineer</strong> with a strong
          foundation in building scalable, high-performance web applications.
          I enjoy working across the full stack — from crafting responsive user
          interfaces to designing robust backend APIs.
        </p>
      </div>

      {/* SKILLS */}
      <div className="py-10 flex flex-col">
        <h3 className="subhead-text">My Skills</h3>

        <div className="mt-16 flex flex-wrap gap-12">
          {skills.map((skill) => (
            <div className="block-container w-20 h-20" key={skill.name}>
              <div className="btn-back rounded-xl" />
              <div className="btn-front rounded-xl flex justify-center items-center">
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EXPERIENCE & EDUCATION */}
      <div className="py-16">
        <h3 className="subhead-text">Experience & Education</h3>
        <div className="mt-5 flex flex-col gap-3 text-slate-500">
          <p>
            My academic and professional journey has helped me build a strong
            understanding of software engineering fundamentals, data structures,
            and modern web technologies. I focus on writing clean, maintainable
            code and building applications that scale efficiently.
          </p>
        </div>

        <div className="mt-12 flex">
          <VerticalTimeline>
            {experiences.map((experience) => (
              <VerticalTimelineElement
                key={experience.company_name}
                date={experience.date}
                iconStyle={{ background: experience.iconBg }}
                contentStyle={{
                  borderBottom: "8px",
                  borderStyle: "solid",
                  borderBottomColor: experience.iconBg,
                  boxShadow: "none",
                }}
              >
                <div>
                  <h3 className="text-black text-xl font-poppins font-semibold">
                    {experience.title}
                  </h3>
                  <p
                    className="text-black-500 font-medium text-base"
                    style={{ margin: 0 }}
                  >
                    {experience.company_name}
                  </p>
                </div>

                <ul className="my-5 list-disc ml-5 space-y-2">
                  {experience.points.map((point, index) => (
                    <li
                      key={`experience-point-${index}`}
                      className="text-black-500/60 font-normal pl-1 text-sm"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>

      {/* ABOUT ME */}
      <div className="bg-gray-100 p-6 rounded-xl shadow-md mt-12">
        <h3 className="text-xl font-semibold text-gray-800">About Me</h3>
        <p className="mt-4 text-gray-600 leading-relaxed">
          I am a self-driven MERN Stack Developer who enjoys solving complex
          problems and building scalable web applications. I have hands-on
          experience with <strong>React.js, Node.js, Express.js, and MongoDB</strong>,
          and I focus on performance optimization, clean architecture, and best
          coding practices.
          <br /><br />
          I enjoy collaborating with cross-functional teams/firebase
          environments, learning new technologies, and continuously improving
          my problem-solving skills. My goal is to contribute to impactful
          products at a product-based company where engineering excellence and
          innovation matter.
        </p>
      </div>

      <hr className="border-slate-200 mt-10" />

      <CTA />
    </section>
  );
};

export default About;
