type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Shyam S | Portfolio",
    fullName: "Shyam S",
    email: "shyam05028@gmail.com",
  },
  hero: {
    name: "Shyam S",
    p: [
      "I build AI-powered applications",
      "and full-stack web experiences",
    ],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `I'm a Computer Science student at SRM IST, KTR with a passion for
      building AI-powered applications and full-stack web experiences. I work
      with Java, Python, SQL, JavaScript and TypeScript, and I enjoy turning
      ideas into working products using Flask, REST APIs and Docker. I'm
      currently sharpening my DSA skills in Java and I'm always open to
      internships and collaboration.`,
    },
    experience: {
      p: "Where I've been learning",
      h2: "Education.",
    },
    works: {
      p: "My work",
      h2: "Projects.",
      content: `A selection of things I've built while learning and experimenting
      with AI, backend development and the web. Every project links to its
      source code on GitHub.`,
    },
  },
};
