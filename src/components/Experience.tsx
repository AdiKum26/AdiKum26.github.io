import { Briefcase, MapPin } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import amazonSpheresImg from "@/assets/amazon-spheres.webp";
import linkedinHqImg from "@/assets/linkedin-hq.jpg";

const experiences = [
  {
    id: "google",
    company: "Google",
    role: "Incoming Software Engineer Intern",
    location: "Sunnyvale, California",
    period: "Summer 2027",
    achievements: [
      "Joining the Auto Capacity team in Technical Infrastructure."
    ],
    color: "from-blue-700 to-blue-500"
  },
  {
    id: "amazon",
    image: amazonSpheresImg,
    imageAlt: "Aditya Kumar pointing to The Spheres sign at Amazon in Seattle",
    company: "Amazon Kindle",
    role: "Junior Software Development Engineer",
    location: "Seattle, Washington",
    period: "Aug 2026 – Present",
    achievements: [
      "Migrated Kindle iOS components from Objective-C to Swift using MVVM.",
      "Contributed to 11 features, including AI Q&A that accounts for the reader’s position in a book.",
      "Led the design of an on-device random forest model to predict what readers will annotate next."
    ],
    color: "from-amber-700 to-slate-800"
  },
  {
    id: "syfi",
    company: "UW SyFI Lab",
    role: "Undergraduate Researcher",
    location: "Seattle, Washington",
    period: "Sep 2026 – Present",
    achievements: [
      "Working with Professors Ratul Mahajan and Simon Peter to detect silent failures in distributed systems using LLM-generated specifications."
    ],
    color: "from-indigo-700 to-purple-700"
  },
  {
    id: "ta",
    company: "UW Paul G. Allen School",
    role: "Teaching Assistant, CSE 490 A2 (AI-Assisted Coding)",
    location: "Seattle, Washington",
    period: "Sep – Dec 2026",
    achievements: [
      "Helped teach 75 students multi-agent orchestration, agent harness development, MCP integrations and evaluations.",
      "Designed an automated LLM judge to rank weekly projects for grading. Its selections matched staff picks 90% of the time."
    ],
    color: "from-indigo-700 to-purple-700"
  },
  {
    id: "linkedin",
    company: "LinkedIn Core AI",
    role: "Software Engineer Intern",
    location: "Mountain View, California",
    period: "May – Aug 2026",
    achievements: [
      "Built long-term memory infrastructure so LinkedIn’s Cognitive Memory Agent could retrieve personalized context across sessions.",
      "Shipped a Temporal workflow that converts unstructured data into episodic memories.",
      "Combined metadata filtering and embedding search to achieve 0.717 Precision@1.",
      "Built an incremental embedding pipeline for 10M+ users with Airflow, Spark, Flyte and Hadoop."
    ],
    color: "from-[#0077b5] to-[#00a0dc]",
    imageAlt: "Aditya Kumar outside LinkedIn headquarters",
    image: linkedinHqImg
  },
  {
    id: "allen-school",
    company: "UW Systems Lab",
    role: "Undergraduate Researcher",
    location: "Seattle, Washington",
    period: "Jan – Jun 2026",
    achievements: [
      "Worked with Tapan Chugh and Professor Arvind Krishnamurthy to classify multi-agent failures using four specialized LLM judges."
    ],
    color: "from-indigo-700 to-purple-700"
  },
  {
    id: "finderly-eng",
    company: "AI Vision Technologies (Finderly)",
    role: "AI Software Engineer Intern",
    location: "Austin, Texas (Remote)",
    period: "Oct 2025 - Jan 2026",
    achievements: [
      "Built a real-time Azure OpenAI voice pipeline for a React Native home repair app with 5,000+ active users",
      "Supported CI/CD, production deployment, and hands-free repair guidance workflows"
    ],
    color: "from-pink-500 to-orange-500"
  },
  {
    id: "ouranote-founder",
    company: "OuraNote",
    role: "Co-founder & AI Software Engineer",
    location: "Remote",
    period: "Feb 2025 - Present",
    achievements: [
      "Built mental-health journaling web app reaching 100+ visits and 30 active users at MVP stage",
      "Engineered full-stack platform using React, TypeScript, Firebase, AES encryption with AI-powered sentiment analysis",
      "Implemented voice-based AI therapist using Whisper + GPT-4o-mini with conversational memory",
      "Built React Native mobile app for App Store launch with cross-platform parity"
    ],
    color: "from-purple-500 to-pink-500"
  },
  {
    id: "mpilotech",
    company: "MpiloTech",
    role: "Software Development Intern",
    location: "Johannesburg, South Africa",
    period: "Jul 2025 - Sep 2025",
    achievements: [
      "Improved backend services for Best Buy-style e-commerce mobile app serving 1,000+ active users",
      "Optimized REST API & caching, reducing load times by 40%+"
    ],
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: "wits",
    company: "WITS University BIS",
    role: "Data Engineering Intern",
    location: "Johannesburg, South Africa",
    period: "Jun 2025 - Jul 2025",
    achievements: [
      "Delivered dashboards analyzing 200K+ course records, enabling faculty to support 50+ students flagged for dropout",
      "Built AWS Glue ETL pipelines and fact/dimension tables, integrating results into Power BI dashboards",
      "Applied SQL, Python, and ML modeling to detect anomalies in fees, grades, and dropout trends"
    ],
    color: "from-green-500 to-emerald-500"
  }
];

const leadership = [
  {
    id: "startup-club",
    title: "Startup Club at UW",
    role: "Director of Events",
    description: "Launched official website & ran pitch events with 50+ participants",
    link: "https://startupclubuw.com"
  },
  {
    id: "barbell-club",
    title: "Barbell Club at UW",
    role: "Officer",
    description: "Organized 10 events & 25 talks, promoting fitness for 100+ students",
    link: "https://www.instagram.com/barbellclubuw/"
  },
  {
    id: "mckinsey",
    title: "McKinsey Forward Program",
    role: "Learner",
    description: "Selected for global leadership & AI innovation program"
  }
];

const INITIALLY_VISIBLE = 3;

const Experience = () => {
  const { ref, inView } = useInView({ threshold: 0.05 });

  return (
    <section id="experience" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Experience
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Building impactful solutions across AI, data engineering, and full-stack development
          </p>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mt-6" />
        </div>

        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.id} exp={exp} index={index} />
          ))}
        </div>

        {/* Leadership Section */}
        <div className="mt-20 max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">Leadership & Community</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {leadership.map((item, index) => (
              <LeadershipCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

type Exp = typeof experiences[0];
type Lead = typeof leadership[0];

const ExperienceCard = ({ exp, index }: { exp: Exp; index: number }) => {
  const { ref, inView } = useInView({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      className={`group relative transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${Math.min(index, 4) * 80}ms` }}
    >
      {index !== experiences.length - 1 && (
        <div className="absolute left-6 top-24 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 to-transparent hidden md:block" />
      )}
      <div className="relative bg-card border-2 border-border rounded-2xl p-6 md:p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/50">
        <div className="absolute -left-2 top-8 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block" />
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div className="flex-1">
            <div className={`inline-block px-4 py-1 rounded-full ${`bg-gradient-to-r ${exp.color}`} mb-3`}>
              <span className="text-sm font-semibold text-white">{exp.period}</span>
            </div>
            <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{exp.role}</h3>
            <div className="flex flex-wrap gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                <span className="font-medium">{exp.company}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{exp.location}</span>
              </div>
            </div>
          </div>
        </div>
        <div
          className={
            exp.image
              ? "grid md:grid-cols-[1.55fr_0.85fr] gap-6 md:gap-8 items-start"
              : ""
          }
        >
          <ul className="space-y-3">
            {exp.achievements.map((achievement) => (
              <li key={achievement} className="flex items-start gap-3 text-muted-foreground group-hover:text-foreground transition-colors">
                <span className="text-secondary font-bold mt-1">▸</span>
                <span className="leading-relaxed">{achievement}</span>
              </li>
            ))}
          </ul>
          {exp.image && (
            <figure className="self-start mx-auto md:mr-0 max-w-[15rem] w-full mt-2 lg:-mt-20 overflow-hidden rounded-2xl border border-border bg-muted shadow-xl">
              <img
                src={exp.image}
                alt={exp.imageAlt}
                loading="lazy"
                className={`aspect-[3/4] w-full object-cover ${exp.id === "amazon" ? "object-[center_75%]" : "object-center"}`}
              />
              <figcaption className="px-4 py-3 text-sm">
                <span className="font-medium">
                  {exp.location}
                </span>
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </div>
  );
};

const LeadershipCard = ({ item, index }: { item: Lead; index: number }) => {
  const { ref, inView } = useInView({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      className={`p-6 rounded-xl bg-[var(--gradient-card)] border border-border hover:shadow-lg transition-all duration-500 hover:-translate-y-1 cursor-pointer ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
      onClick={() => item.link && window.open(item.link, '_blank')}
    >
      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
      <p className="text-sm font-semibold text-primary mb-3">{item.role}</p>
      <p className="text-muted-foreground">{item.description}</p>
    </div>
  );
};

export default Experience;
