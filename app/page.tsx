"use client";

import { FormEvent, useMemo, useState } from "react";

type Project = {
  title: string;
  desc: string;
  metrics: {
    algorithms: string[];
    approach: string[];
    result: string;
    tech: string[];
  };
  tags: string[];
  links: {
    github?: string;
    demo?: string;
  };
  highlight?: {
    label: string;
    value: string;
  }[];
};

export default function CharvikPortfolioHomepage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const projects: Project[] = [
    {
      title: "MultiSense",
      desc: "Multimodal AI system combining text, facial expressions, speech, and emoji for real-time emotion understanding.",
      metrics: {
        algorithms: [
          "DistilRoBERTa for text emotion analysis",
          "CNN-based facial emotion recognition",
          "MFCC-based speech emotion pipeline",
          "Weighted late fusion with conflict detection",
        ],
        approach: [
          "Processed each modality independently and normalized outputs into a shared emotion space",
          "Applied weighted late fusion to combine modality confidence scores",
          "Added contradiction handling to flag mismatched emotional cues across modalities",
          "Built a real-time Streamlit interface for multimodal inference and visualization",
        ],
        result:
          "Add your final multimodal accuracy or macro-F1 here before publishing this section.",
        tech: ["Python", "Transformers", "TensorFlow/Keras", "OpenCV", "Librosa", "Streamlit"],
      },
      tags: ["NLP", "Audio", "Realtime"],
      links: {},
      highlight: [
        { label: "Modalities", value: "Text · Emoji · Face · Speech" },
        { label: "Core Logic", value: "Weighted late fusion" },
        { label: "Output", value: "Real-time sentiment insight" },
      ],
    },
    {
      title: "Credit Card Fraud Detection",
      desc: "Machine learning pipeline for detecting fraudulent financial transactions using imbalanced datasets.",
      metrics: {
        algorithms: [
          "Logistic Regression",
          "Random Forest",
          "XGBoost / Gradient Boosting",
          "SMOTE or imbalance handling techniques",
        ],
        approach: [
          "Performed preprocessing and feature scaling on transaction data",
          "Handled class imbalance using resampling or weighted learning",
          "Compared models using precision, recall, F1-score, and ROC-AUC",
          "Focused on reducing false positives while maintaining strong fraud recall",
        ],
        result:
          "Add your best model accuracy, recall, and F1-score here before publishing this section.",
        tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
      },
      tags: ["ML", "Imbalanced Data", "Classification"],
      links: {},
    },
    {
      title: "Agrisage",
      desc: "AI-based crop recommendation system using environmental and soil parameters.",
      metrics: {
        algorithms: ["Random Forest", "Decision Tree", "KNN / classification baseline models"],
        approach: [
          "Used soil and environmental inputs such as NPK values, rainfall, and temperature",
          "Trained classification models to predict suitable crop outputs",
          "Compared algorithms and selected the best-performing recommendation model",
          "Presented results in a simple user-facing recommendation workflow",
        ],
        result: "Add your best model accuracy here before publishing this section.",
        tech: ["Python", "Pandas", "Scikit-learn", "Jupyter"],
      },
      tags: ["Recommendation", "Data", "ML"],
      links: {},
    },
    {
      title: "Skin Lesion Classification",
      desc: "Deep learning model using CNN to classify skin diseases from HAM10000 dataset images.",
      metrics: {
        algorithms: ["CNN for image classification", "Image augmentation", "Train/validation evaluation pipeline"],
        approach: [
          "Preprocessed HAM10000 images and organized them into class-specific training splits",
          "Applied augmentation to improve generalization and reduce overfitting",
          "Trained a CNN model for multi-class lesion classification",
          "Evaluated performance using accuracy, loss curves, and class-wise behavior",
        ],
        result: "Add your final test accuracy here before publishing this section.",
        tech: ["Python", "TensorFlow/Keras", "NumPy", "Matplotlib"],
      },
      tags: ["CNN", "Medical AI", "TensorFlow"],
      links: {},
    },
    {
      title: "Plant Disease Detection (VGG19)",
      desc: "CNN-based plant disease prediction using image datasets with transfer learning (VGG19).",
      metrics: {
        algorithms: ["VGG19 transfer learning", "CNN fine-tuning", "Image augmentation"],
        approach: [
          "Used a pre-trained VGG19 backbone for feature extraction on plant leaf images",
          "Fine-tuned higher layers for disease classification",
          "Improved robustness through preprocessing and augmentation",
          "Compared training and validation performance to assess generalization",
        ],
        result: "Add your final validation or test accuracy here before publishing this section.",
        tech: ["Python", "TensorFlow/Keras", "VGG19", "OpenCV"],
      },
      tags: ["CNN", "VGG19", "Agriculture AI"],
      links: {},
    },
    {
      title: "MultiSense AI Dashboard",
      desc: "Interactive Streamlit-based dashboard for real-time multimodal sentiment visualization and AI insights.",
      metrics: {
        algorithms: ["Streamlit interactive UI", "Real-time fusion output visualization", "Modality-wise result tracking"],
        approach: [
          "Built an interactive frontend to make multimodal outputs easier to interpret",
          "Displayed modality-level predictions alongside fused sentiment output",
          "Added user flow for text, image, and audio input experimentation",
          "Designed the dashboard to support demos, explanation, and project presentation",
        ],
        result: "Uses outputs from the core MultiSense pipeline.",
        tech: ["Python", "Streamlit", "Plotting", "Model Integration"],
      },
      tags: ["Streamlit", "Dashboard", "AI"],
      links: {},
    },
  ];

  const hasProjectLinks = (project: Project) => Boolean(project.links.github || project.links.demo);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`Portfolio contact from ${formData.name || "Website visitor"}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );
    return `mailto:chowdarynithin188@gmail.com?subject=${subject}&body=${body}`;
  }, [formData]);

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.location.href = mailtoHref;
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="sticky top-0 z-30 border-b border-white/10 bg-black/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="text-2xl font-extrabold tracking-[0.22em] text-red-600">CHARVIK</div>
          <div className="flex gap-6 text-sm text-white/70">
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(229,9,20,0.25),transparent_30%),linear-gradient(to_bottom,rgba(0,0,0,0.25),rgba(0,0,0,0.9))]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:32px_32px]" />

        <div className="relative mx-auto grid min-h-[78vh] max-w-7xl items-end gap-10 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="pb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-red-500/90">Featured Profile</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl">
              Vinjam Charvik Nithin
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 md:text-xl">
              Building multimodal AI systems that combine language, vision, and speech into practical, real-world products.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#projects" className="rounded bg-red-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-red-500">
                Play Projects
              </a>
              <a href="#about" className="rounded bg-white/15 px-7 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/25">
                More Info
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-white/65">
              <span>AI/ML</span>
              <span>NLP</span>
              <span>Multimodal Systems</span>
              <span>Research-Driven Builds</span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/50 backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-red-500/80">Now Showing</p>
            <h2 className="mt-3 text-2xl font-bold">MultiSense</h2>
            <p className="mt-3 text-sm leading-7 text-white/75">
              A flagship real-time multimodal sentiment system that fuses text, emoji, facial expression, and speech cues.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-black/40 p-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/45">Type</p>
                <p className="mt-2 text-sm font-medium">AI System</p>
              </div>
              <div className="rounded-xl bg-black/40 p-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/45">Status</p>
                <p className="mt-2 text-sm font-medium">Portfolio Ready</p>
              </div>
              <div className="rounded-xl bg-black/40 p-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/45">Focus</p>
                <p className="mt-2 text-sm font-medium">Realtime Fusion</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-red-500/80">Browse</p>
            <h2 className="mt-3 text-3xl font-bold">Project Library</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/55">
            Click any title to open the technical details, algorithms, approach, results, and stack.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div key={project.title} className={project.title === "MultiSense" ? "md:col-span-2 xl:col-span-2" : ""}>
              <div
                className={project.title === "MultiSense"
                  ? "group relative overflow-hidden rounded-2xl border border-red-500/25 bg-[linear-gradient(135deg,rgba(229,9,20,0.18),rgba(255,255,255,0.03))] p-7 transition duration-200 hover:-translate-y-1"
                  : "group relative overflow-hidden rounded-2xl border border-white/10 bg-[#141414] p-6 transition duration-200 hover:-translate-y-1 hover:bg-[#1a1a1a]"}
              >
                <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(229,9,20,0.18),transparent_35%)]" />
                <div className="relative">
                  {project.title === "MultiSense" && (
                    <div className="mb-3 inline-flex items-center rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                      Trending Now
                    </div>
                  )}

                  <h3 className={project.title === "MultiSense" ? "text-3xl font-bold tracking-tight" : "text-2xl font-bold tracking-tight"}>
                    {project.title}
                  </h3>
                  <p className={project.title === "MultiSense" ? "mt-3 max-w-2xl text-sm leading-7 text-white/78" : "mt-3 text-sm leading-7 text-white/68"}>
                    {project.desc}
                  </p>

                  {project.title === "MultiSense" && project.highlight && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {project.highlight.map((item) => (
                        <div key={item.label} className="rounded-xl border border-white/10 bg-black/35 p-3">
                          <p className="text-[11px] uppercase tracking-[0.18em] text-white/45">{item.label}</p>
                          <p className="mt-2 text-sm font-medium text-white">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-white/75">
                    <button type="button" onClick={() => setSelectedProject(project)} className="font-semibold text-white hover:text-red-400">
                      View Details →
                    </button>
                    {project.links.github && (
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                        GitHub →
                      </a>
                    )}
                    {project.links.demo && (
                      <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                        Demo →
                      </a>
                    )}
                    {!hasProjectLinks(project) && <span className="text-white/40">Repo link can be added here</span>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedProject && (
        <section className="mx-auto max-w-7xl px-6 pb-16">
          <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-red-500/80">Now Viewing</p>
                <h3 className="mt-3 text-3xl font-bold">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded bg-white/10 px-4 py-2 text-sm font-medium transition hover:bg-white/20"
              >
                Close
              </button>
            </div>

            <div className="mt-8 grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-5">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-500/80">Algorithms Used</p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-white/75">
                    {selectedProject.metrics.algorithms.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-500/80">Approach</p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-white/75">
                    {selectedProject.metrics.approach.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-500/80">Result</p>
                  <p className="mt-3 text-sm leading-7 text-white/75">{selectedProject.metrics.result}</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-500/80">Tech Stack</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedProject.metrics.tech.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-500/80">Project Tags</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section id="about" className="border-y border-white/10 bg-[#0b0b0b]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-red-500/80">About</p>
            <h2 className="mt-3 text-3xl font-bold">About the Builder</h2>
          </div>

          <div className="max-w-3xl leading-8 text-white/72">
            I am a graduate student at the University of North Texas focused on artificial intelligence, machine learning, and building real-world intelligent systems. My work combines NLP and data-driven approaches into practical applications.
          </div>
        </div>
      </section>

      <section id="contact" className="bg-black">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-red-500/80">Contact</p>
            <h2 className="mt-3 text-4xl font-bold">Let’s connect</h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
              Reach out for opportunities, collaborations, or project discussions.
            </p>

            <div className="mt-8 flex flex-col gap-4 text-sm text-white/75">
              <a href="mailto:chowdarynithin188@gmail.com" className="hover:text-white">Email</a>
              <a href="https://www.linkedin.com/in/charvik-nithin-vinjam-73663b221/?originalSubdomain=in" target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
              <a href="https://github.com/Nithin1234321" target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4 rounded-3xl border border-white/10 bg-[#111111] p-6">
            <div>
              <label className="mb-2 block text-sm text-white/85">Name</label>
              <input
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white placeholder:text-white/35 focus:border-red-500/50 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/85">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white placeholder:text-white/35 focus:border-red-500/50 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/85">Message</label>
              <textarea
                rows={5}
                placeholder="Write your message..."
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white placeholder:text-white/35 focus:border-red-500/50 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="rounded bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-500"
              >
                Send Message
              </button>
              <a
                href={mailtoHref}
                className="rounded bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Open Email App
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

