import Tilt from "react-parallax-tilt";
import { motion, useReducedMotion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { projects } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import type { TProject } from "../../types";

type ProjectCardProps = {
  project: TProject;
  index: number;
  featured: boolean;
  reduceMotion: boolean | null;
};

const linkClasses =
  "inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg border px-2 text-xs font-semibold sm:px-3 sm:text-sm text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300";

const ProjectCard = ({ project, index, featured, reduceMotion }: ProjectCardProps) => {
  const { name, description, tags, image, imageAlt, imageCaption, sourceCodeLink, projectLink, embedWidgetUrl } = project;
  const inDevelopment = projectLink?.label === "In Development";
  const demo = projectLink && projectLink.label !== "In Development" ? projectLink : null;
  const links = [
    ...(demo ? [demo] : []),
    ...(embedWidgetUrl ? [{ label: "Embed Widget", url: embedWidgetUrl }] : []),
    { label: "Source Code", url: sourceCodeLink },
  ];

  return (
    <motion.div
      variants={fadeIn(reduceMotion ? "" : "up", "tween", Math.min(index, 4) * 0.1, reduceMotion ? 0 : 0.48)}
      className={featured ? "md:col-span-2 xl:col-span-3" : undefined}
    >
      <Tilt tiltEnable={!featured && !reduceMotion} tiltMaxAngleX={8} tiltMaxAngleY={8} className="h-full">
        <article
          className={`bg-tertiary h-full rounded-2xl border p-4 sm:p-5 ${
            featured
              ? "grid gap-5 border-violet-400/30 lg:grid-cols-2 lg:items-center lg:gap-8"
              : "flex flex-col gap-4 border-white/10"
          }`}
        >
          {image && (
            <figure className="min-w-0">
              <div className="bg-primary aspect-[3/2] overflow-hidden rounded-xl">
                <img
                  src={image}
                  alt={imageAlt ?? ""}
                  loading={featured ? "eager" : "lazy"}
                  decoding="async"
                  className="block h-full w-full object-contain"
                />
              </div>
              {imageCaption && (
                <figcaption className="text-secondary mt-2 text-xs">{imageCaption}</figcaption>
              )}
            </figure>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            {inDevelopment && (
              <p className="mb-1 text-xs font-semibold text-violet-200">In Development</p>
            )}
            <h3 className={`font-bold text-white ${featured ? "text-2xl lg:text-3xl" : "text-xl"}`}>{name}</h3>
            <p className={`text-secondary mt-2 leading-relaxed ${featured ? "text-base" : "text-sm"}`}>
              {description}
            </p>
            <ul aria-label={`Technologies used in ${name}`} className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm">
              {tags.map((tag) => (
                <li key={tag.name} className={tag.color}>#{tag.name}</li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {links.map(({ label, url }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${name} (${label})`}
                  className={`${linkClasses} ${
                    featured && label === "Live Demo"
                      ? "border-transparent bg-violet-700 hover:bg-violet-600"
                      : "border-secondary/50 hover:border-white hover:bg-white/10"
                  }`}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </article>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <Header useMotion={true} {...config.sections.works} />
      <motion.p
        variants={fadeIn("", "", 0.1, 0.5)}
        className="text-secondary mt-3 max-w-3xl text-[17px] leading-[30px]"
      >
        {config.sections.works.content}
      </motion.p>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={index}
            featured={index === 0}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
