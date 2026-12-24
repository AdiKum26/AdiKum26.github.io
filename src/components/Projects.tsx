import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Network, Workflow, Server, ExternalLink, Github, ChevronDown, ChevronUp } from "lucide-react";
import ouraNoteImg from "@/assets/ouranote-logo.jpg";
import finderlyImg from "@/assets/Finderly.png";
import rainbowNationAnimalsImg from "@/assets/rainbow-nation.png";
import litswapImg from "@/assets/LITSWAP.png";
import healthMlPredictionImg from "@/assets/dubstech.png";
import seekrImg from "@/assets/aws.jpg";
import techfestPresentationImg from "@/assets/techfest-presentation.jpg";
import travelAgentProductImg from "@/assets/travel-agent-product.png";
import safetyGuideImg from "@/assets/safetyguide-map.png";
import { useInView } from "@/hooks/useInView";

const projects = [
  {
    id: "sds",
    title: "Self-Defining Systems for Distributed Applications",
    description: "Can an LLM detect when a distributed system silently produces the wrong result?",
    impact: "Generated about 150 specifications for Apache ZooKeeper",
    tech: ["Apache ZooKeeper", "LLM agents"],
    features: [
      "Use an LLM agent to generate specifications for expected behavior.",
      "Investigate how those specifications can reveal silent failures at UW’s SyFI Lab."
    ],
    demo: "https://self-defining-systems.cs.washington.edu/papers/sds.pdf",
    related: "https://arxiv.org/abs/2610.14547",
    icon: Network,
    gradient: "from-indigo-950 to-blue-600"
  },
  {
    id: "diagnostics",
    title: "Diagnosing Agent Failures at Scale",
    description: "Four specialized LLM judges classify 15 types of multi-agent failures.",
    impact: "Micro-F1 rose from 0.557 to 0.741 on 142 held-out BFCL labels",
    tech: ["LLM evaluation", "BFCL"],
    features: [
      "Organized the judges into a hierarchy to distinguish similar failure types.",
      "Refined scoring criteria and added contrastive examples, raising reasoning-error macro-F1 from 0.60 to 0.77."
    ],
    demo: "https://github.com/AdiKum26/Web-Agent-Gateway-System-Research/blob/main/Diagnosing%20Agent%20Failures_%20Why%20LLMs%20Stumble%20When%20Calling%20Tools.pdf",
    icon: Workflow,
    gradient: "from-violet-900 to-fuchsia-600"
  },
  {
    id: "safetyguide",
    title: "SafetyGuide.AI",
    description: "Offline-first disaster response RAG system",
    image: safetyGuideImg,
    impact: "0.91 MRR and 0.84 Recall@15 at about 6 seconds per answer",
    tech: ["Python", "FastAPI", "FAISS", "BM25", "Qwen2.5-7B", "Next.js"],
    features: [
      "Hybrid retrieval with FAISS, BM25, reciprocal rank fusion, and cross-encoder reranking",
      "Offline Qwen2.5-7B pipeline accelerated with llama-cpp and Metal on Apple Silicon",
      "Confidence gate refuses unsupported questions instead of hallucinating",
      "Interactive PNW emergency resource map"
    ],
    github: "https://github.com/AdiKum26/safetyguide",
    demo: "https://youtu.be/UMFcAi7lDxU",
    gradient: "from-emerald-700 to-cyan-700"
  },
  {
    id: "http",
    title: "Multithreaded HTTP Server & Search Engine",
    description: "A C++ web server that searches a disk-backed inverted index.",
    impact: "Handles concurrent HTTP requests over TCP",
    tech: ["C++", "POSIX threads", "TCP/IP"],
    features: [
      "Used socket system calls and POSIX threads to serve concurrent clients.",
      "Added HTML escaping and path validation to address cross-site scripting and directory traversal."
    ],
    icon: Server,
    gradient: "from-slate-900 to-teal-600"
  },
  {
    id: "seekr",
    title: "Seekr",
    description: "Agentic AI research and career matching system",
    image: seekrImg,
    impact: "Top project at DubHacks 2025",
    tech: ["AWS Bedrock", "Lambda", "DynamoDB", "React", "TypeScript", "Claude-3"],
    features: [
      "Matches students to research labs using semantic search",
      "Auto-generates personalized outreach emails",
      "Coordinates research matching through an agentic AWS Bedrock workflow",
      "Built with serverless AWS services for fast iteration"
    ],
    github: "https://github.com/AdiKum26/Seekr",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    id: "ouranote",
    title: "OuraNote",
    description: "Voice journaling and emotional reflection platform",
    image: ouraNoteImg,
    impact: "100+ visits, 30 active users at MVP",
    tech: ["React", "TypeScript", "Firebase", "GPT-4", "Whisper API", "AES Encryption"],
    features: [
      "Whisper-powered voice journaling for low-friction reflection",
      "GPT-based emotional summaries and sentiment analysis dashboards",
      "Cross-platform React Native mobile app",
      "End-to-end encryption for user privacy"
    ],
    github: "https://github.com/OuraNote/mental-health-app",
    demo: "https://www.instagram.com/ouranote/",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    id: "finderly",
    title: "Finderly",
    description: "AI-powered home repair assistant",
    image: finderlyImg,
    impact: "Used by 5,000+ users",
    tech: ["React Native", "Azure OpenAI", "Voice AI", "CI/CD", "Expo"],
    features: [
      "Production React Native app for hands-free repair guidance",
      "Azure OpenAI and voice AI pipeline for real-time assistance",
      "Step-by-step repair instructions",
      "CI/CD and production deployment support"
    ],
    demo: "https://finderlyfix.com/",
    gradient: "from-white to-white"
  },
  {
    id: "travel-agent",
    title: "Travel AI Agent",
    description: "End-to-end production-style AI travel assistant",
    image: travelAgentProductImg,
    impact: "Presented at Techfest IIT Bombay 2025",
    tech: ["Next.js", "TypeScript", "Antigravity", "Firebase"],
    features: [
      "Agent logic developed using Antigravity",
      "Real-time recommendations & booking logic",
      "Clean, responsive UI for production use",
      "Presented to industry experts at IIT Bombay"
    ],
    github: "https://github.com/AdiKum26/TravelAgent",
    gradient: "from-blue-600 to-indigo-600"
  },
  {
    id: "health-ml",
    title: "DubsTech Health ML Prediction",
    description: "ML Hospital cost prediction model",
    image: healthMlPredictionImg,
    impact: "4th place internationally, 93.4% accuracy",
    tech: ["Python", "CatBoost", "Pandas", "NumPy", "Tableau"],
    features: [
      "Analyzed 1.8M+ NY SPARCS medical records",
      "Advanced feature engineering",
      "Interactive Tableau visualizations",
      "Real-world healthcare impact"
    ],
    github: "https://github.com/AdiKum26/DubsTech-Health-ML-2025",
    gradient: "from-green-500 to-emerald-500"
  },
  {
    id: "litswap",
    title: "LITSWAP",
    description: "Book donation platform for underprivileged communities",
    image: litswapImg,
    impact: "3,300+ books donated",
    tech: ["Google Sites", "HTML", "CSS", "JavaScript"],
    features: [
      "Community-driven book exchange",
      "School partnership integrations",
      "Donation tracking system",
      "Impact analytics dashboard"
    ],
    demo: "https://sites.google.com/view/litswapbooks/home?fbclid=PAZXh0bgNhZW0CMTEAAad7MEeG0-kZXJTJHvETGkPbkOAdm1b3q6qwUsRqRNEO3B9DjUoi6HBtq-S4OA_aem_d4TXALCIHixQMOXtVC8yrQ",
    gradient: "from-indigo-500 to-purple-500"
  },
  {
    id: "rainbow-nation",
    title: "Rainbow Nation Animals",
    description: "NGO website for animal rescue and adoption",
    image: rainbowNationAnimalsImg,
    impact: "1,200+ animals rescued",
    tech: ["WordPress", "PHP", "MySQL"],
    features: [
      "Adoption management system",
      "Volunteer coordination",
      "Donation processing",
      "Success stories showcase"
    ],
    demo: "https://rainbownationanimals.wordpress.com/",
    gradient: "from-yellow-500 to-red-500"
  }
];

const INITIALLY_VISIBLE = 3;

const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.05 });

  const visibleProjects = showAll ? projects : projects.slice(0, INITIALLY_VISIBLE);

  return (
    <section id="projects" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Research & Projects
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Distributed systems, AI evaluation and software I’ve built
          </p>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mt-6" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Show More / Less toggle */}
        <div className="text-center mt-10 flex flex-wrap gap-4 justify-center">
          <Button
            size="lg"
            variant="outline"
            className="hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? (
              <><ChevronUp className="mr-2 h-5 w-5" /> Show Less</>
            ) : (
              <><ChevronDown className="mr-2 h-5 w-5" /> Show All {projects.length} Projects</>
            )}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            onClick={() => window.open('https://github.com/AdiKum26', '_blank')}
          >
            <Github className="mr-2 h-5 w-5" />
            View All on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

type Project = typeof projects[0];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const { ref, inView } = useInView({ threshold: 0.1 });
  return (
    <Card
      ref={ref}
      className={`group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 hover:border-primary/50 bg-card/50 backdrop-blur-sm flex flex-col ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      {/* Project Image/Gradient */}
      <div className={`h-56 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
        {project.icon ? (
          <div className="flex h-full items-center justify-center text-white">
            <project.icon size={96} strokeWidth={1.25} aria-hidden="true" />
          </div>
        ) : <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={`w-full h-full group-hover:scale-110 transition-transform duration-500 ${
            project.id === "finderly" ? "object-contain p-8" : "object-cover"
          }`}
        />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <CardHeader>
        <CardTitle className="text-2xl group-hover:text-primary transition-colors">
          {project.title}
        </CardTitle>
        <CardDescription className="text-base">{project.description}</CardDescription>
        <div className="text-sm font-semibold text-secondary mt-2">📊 {project.impact}</div>
      </CardHeader>

      <CardContent className="flex flex-col space-y-4 flex-grow">
        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span key={tech} className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
              {tech}
            </span>
          ))}
        </div>

        {/* Features */}
        <ul className="space-y-1 text-sm text-muted-foreground flex-grow">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <span className="text-secondary mt-1">•</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-6 mt-auto">
          {project.github && (
            <Button size="sm" variant="outline" className="flex-1" onClick={() => window.open(project.github, '_blank')}>
              <Github className="mr-2 h-4 w-4" />
              Code
            </Button>
          )}
          {project.related && (
            <Button size="sm" variant="outline" asChild>
              <a href={project.related} target="_blank" rel="noopener noreferrer">Related paper</a>
            </Button>
          )}
          {project.demo && (
            <Button size="sm" className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90" onClick={() => window.open(project.demo, '_blank')}>
              <ExternalLink className="mr-2 h-4 w-4" />
              {project.id === "sds" ? "White paper" : project.id === "diagnostics" ? "Poster" : "View"}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default Projects;
