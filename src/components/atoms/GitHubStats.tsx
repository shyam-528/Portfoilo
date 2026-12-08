import { useEffect, useState } from "react";
import Tilt from "react-parallax-tilt";
import { animate, motion, useReducedMotion } from "framer-motion";

const GITHUB_USERNAME = "shyam-528";

const LANGUAGE_COLORS: Record<string, string> = {
  Java: "#b07219",
  Python: "#3572A5",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  C: "#555555",
  "C++": "#f34b7d",
  Dockerfile: "#384d54",
  Shell: "#89e051",
};

interface GitHubUser {
  public_repos: number;
  followers: number;
}

interface GitHubRepo {
  stargazers_count: number;
  language: string | null;
}

interface LanguageStat {
  name: string;
  count: number;
}

interface GitHubStatsData {
  repos: number;
  stars: number;
  followers: number;
  languages: LanguageStat[];
}

const Counter = ({ value }: { value: number }) => {
  const [display, setDisplay] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [reduceMotion, value]);

  return <>{display.toLocaleString()}</>;
};

const StatTile = ({
  label,
  value,
  index,
  failed,
}: {
  label: string;
  value: number | null;
  index: number;
  failed: boolean;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ delay: index * 0.08, duration: 0.45, ease: "easeOut" }}
    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4"
  >
    <div className="bg-accent/10 group-hover:bg-accent/30 absolute -right-5 -top-5 h-14 w-14 rounded-full blur-2xl transition-colors duration-500" />
    <div className="relative">
      {value !== null ? (
        <p className="text-[26px] font-black leading-none text-white">
          <Counter value={value} />
        </p>
      ) : failed ? (
        <p className="text-[26px] font-black leading-none text-white/30">–</p>
      ) : (
        <div className="h-6 w-14 animate-pulse rounded bg-white/10" />
      )}
      <p className="text-secondary mt-2 text-[11px] uppercase tracking-wider">
        {label}
      </p>
    </div>
  </motion.div>
);

export const GitHubStats = () => {
  const [data, setData] = useState<GitHubStatsData | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        const [userResponse, reposResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`,
            { signal: controller.signal }
          ),
        ]);

        if (!userResponse.ok || !reposResponse.ok) {
          throw new Error("GitHub API request failed");
        }

        const user: GitHubUser = await userResponse.json();
        const repos: GitHubRepo[] = await reposResponse.json();

        const languageCounts = new Map<string, number>();
        let stars = 0;

        repos.forEach((repo) => {
          stars += repo.stargazers_count;
          if (repo.language) {
            languageCounts.set(
              repo.language,
              (languageCounts.get(repo.language) ?? 0) + 1
            );
          }
        });

        setData({
          repos: user.public_repos,
          stars,
          followers: user.followers,
          languages: [...languageCounts.entries()]
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 5),
        });
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    };

    load();

    return () => controller.abort();
  }, []);

  const languageTotal =
    data?.languages.reduce((total, language) => total + language.count, 0) ?? 0;

  return (
    <Tilt
      glareEnable
      glareColor="#915EFF"
      glareMaxOpacity={0.12}
      tiltMaxAngleX={5}
      tiltMaxAngleY={5}
      transitionSpeed={1500}
      className="mt-4"
    >
      <div className="group shadow-card hover:shadow-[0_0_70px_-25px_#915EFF] relative overflow-hidden rounded-3xl border border-white/10 bg-tertiary p-6 transition-shadow duration-500">
        <div className="bg-accent/15 pointer-events-none absolute -top-24 left-1/3 h-52 w-52 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-40 w-40 rounded-full bg-[#00cea8]/10 blur-3xl" />

        <div className="relative">
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <StatTile
              label="Repositories"
              value={data?.repos ?? null}
              index={0}
              failed={failed}
            />
            <StatTile
              label="Stars"
              value={data?.stars ?? null}
              index={1}
              failed={failed}
            />
            <StatTile
              label="Followers"
              value={data?.followers ?? null}
              index={2}
              failed={failed}
            />
          </div>

          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
              Top languages
            </p>

            {data ? (
              data.languages.length > 0 ? (
                <div className="mt-3 flex flex-col gap-3">
                  {data.languages.map((language, index) => {
                    const percent = Math.round(
                      (language.count / (languageTotal || 1)) * 100
                    );

                    return (
                      <div
                        key={language.name}
                        className="flex items-center gap-3"
                      >
                        <span className="w-20 shrink-0 text-xs font-medium text-white/80">
                          {language.name}
                        </span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${percent}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.8,
                              delay: index * 0.08,
                              ease: "easeOut",
                            }}
                            style={{
                              backgroundColor:
                                LANGUAGE_COLORS[language.name] ?? "#915EFF",
                            }}
                            className="h-full rounded-full"
                          />
                        </div>
                        <span className="w-9 shrink-0 text-right text-[11px] text-white/40">
                          {percent}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="mt-3 text-xs text-white/40">
                  No public languages to show yet.
                </p>
              )
            ) : (
              <div className="mt-3 flex flex-col gap-3">
                {[80, 60, 40].map((width) => (
                  <div
                    key={width}
                    className="h-4 animate-pulse rounded bg-white/5"
                    style={{ width: `${width}%` }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noreferrer"
              className="group/link inline-flex items-center gap-2 text-sm font-medium text-white"
            >
              github.com/{GITHUB_USERNAME}
              <svg
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            {failed && (
              <p className="text-[11px] text-white/40">
                Couldn&apos;t load live stats right now.
              </p>
            )}
          </div>
        </div>
      </div>
    </Tilt>
  );
};
