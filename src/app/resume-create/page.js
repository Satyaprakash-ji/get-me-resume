"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, ChevronLeft, ChevronRight, Briefcase, GraduationCap, User, Code, FileText, Download, Layout, Edit3 } from "lucide-react";

// --- TEMPLATES ---
const templates = [
  { id: "modern", name: "Modern Professional", color: "#4f46e5" },
  { id: "minimal", name: "Minimalist Slate", color: "#334155" },
  { id: "classic", name: "Classic Serif", color: "#1e293b" }
];

// --- MAIN PAGE COMPONENT ---
export default function ResumeCreatePage() {
  const [data, setData] = useState({
    personal: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
      summary: ""
    },
    experience: [{
      id: 1,
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: ""
    }],
    education: [{
      id: 1,
      school: "",
      degree: "",
      location: "",
      startDate: "",
      endDate: "",
      description: ""
    }],
    skills: [""],
    projects: [{
      id: 1,
      name: "",
      link: "",
      description: ""
    }],
    certifications: [{
      id: 1,
      name: "",
      issuer: "",
      date: ""
    }],
    languages: [{
      id: 1,
      name: "",
      level: "Native"
    }],
    template: "modern"
  });

  const [activeSection, setActiveSection] = useState("template");
  const [previewOpen, setPreviewOpen] = useState(false);

  const sections = [
    { id: "template", label: "Template", icon: Layout },
    { id: "personal", label: "Personal", icon: User },
    { id: "summary", label: "Summary", icon: FileText },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "skills", label: "Skills", icon: Code },
    { id: "projects", label: "Projects", icon: Layout },
    { id: "certifications", label: "Certifications", icon: FileText },
    { id: "languages", label: "Languages", icon: User },
    { id: "download", label: "Download", icon: Download }
  ];

  const updateSectionState = (section, field, value) => {
    setData(prev => ({
      ...prev,
      [section]: typeof prev[section] === 'object' && !Array.isArray(prev[section])
        ? { ...prev[section], [field]: value }
        : value
    }));
  };

  const updateArrayItem = (section, id, field, value) => {
    setData(prev => {
      const items = [...prev[section]];
      const index = items.findIndex(item => item.id === id);
      if (index > -1) {
        items[index] = { ...items[index], [field]: value };
      }
      return { ...prev, [section]: items };
    });
  };

  const addArrayItem = (section, initialObj) => {
    setData(prev => ({
      ...prev,
      [section]: [...prev[section], { ...initialObj, id: Date.now() }]
    }));
  };

  const removeArrayItem = (section, id) => {
    setData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id)
    }));
  };

  const nextSection = () => {
    const currentIndex = sections.findIndex(s => s.id === activeSection);
    if (currentIndex < sections.length - 1) {
      setActiveSection(sections[currentIndex + 1].id);
    }
  };

  const prevSection = () => {
    const currentIndex = sections.findIndex(s => s.id === activeSection);
    if (currentIndex > 0) {
      setActiveSection(sections[currentIndex - 1].id);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans pt-32 transition-colors duration-500">
      <div className="w-[90%] mx-auto flex flex-col lg:flex-row gap-8 pb-10">

        {/* SIDEBAR NAVIGATION (Desktop) */}
        <aside className="hidden lg:block w-72 flex-shrink-0">
          <div className="sticky top-32 bg-card border border-border rounded-2xl p-4 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 px-2">Builder Steps</h2>
            <nav className="space-y-1">
              {sections.map(section => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeSection === section.id
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 dark:shadow-none"
                    : "hover:bg-muted text-muted-foreground"
                    }`}
                >
                  <section.icon size={18} />
                  <span className="font-medium text-sm">{section.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* MOBILE STEP INDICATOR */}
        <div className="lg:hidden w-full overflow-x-auto pb-4 hide-scrollbar">
          <div className="flex gap-2 min-w-max">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border ${activeSection === section.id
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-card text-muted-foreground border-border"
                  }`}
              >
                <section.icon size={14} />
                {section.label}
              </button>
            ))}
          </div>
        </div>

        {/* MAIN FORM AREA */}
        <div className="flex-1 min-w-0">
          <div className="bg-card border border-border rounded-2xl p-6 lg:p-8 shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {activeSection === "template" && (
                  <TemplateStep data={data} setData={setData} templates={templates} />
                )}
                {activeSection === "personal" && (
                  <PersonalInfoForm data={data.personal} update={updateSectionState} />
                )}
                {activeSection === "summary" && (
                  <SummaryForm data={data.personal.summary} update={(v) => updateSectionState("personal", "summary", v)} />
                )}
                {activeSection === "experience" && (
                  <ExperienceForm
                    data={data.experience}
                    update={updateArrayItem}
                    add={() => addArrayItem("experience", { company: "", position: "", location: "", startDate: "", endDate: "", current: false, description: "" })}
                    remove={(id) => removeArrayItem("experience", id)}
                  />
                )}
                {activeSection === "education" && (
                  <EducationForm
                    data={data.education}
                    update={updateArrayItem}
                    add={() => addArrayItem("education", { school: "", degree: "", location: "", startDate: "", endDate: "", description: "" })}
                    remove={(id) => removeArrayItem("education", id)}
                  />
                )}
                {activeSection === "skills" && (
                  <SkillsForm data={data.skills} update={(v) => updateSectionState("skills", null, v)} />
                )}
                {activeSection === "projects" && (
                  <ProjectsForm
                    data={data.projects}
                    update={updateArrayItem}
                    add={() => addArrayItem("projects", { name: "", link: "", description: "" })}
                    remove={(id) => removeArrayItem("projects", id)}
                  />
                )}
                {activeSection === "certifications" && (
                  <CertificationsForm
                    data={data.certifications}
                    update={updateArrayItem}
                    add={() => addArrayItem("certifications", { name: "", issuer: "", date: "" })}
                    remove={(id) => removeArrayItem("certifications", id)}
                  />
                )}
                {activeSection === "languages" && (
                  <LanguagesForm
                    data={data.languages}
                    update={updateArrayItem}
                    add={() => addArrayItem("languages", { name: "", level: "Native" })}
                    remove={(id) => removeArrayItem("languages", id)}
                  />
                )}
                {activeSection === "download" && (
                  <DownloadStep data={data} />
                )}
              </motion.div>
            </AnimatePresence>

            {/* NAVIGATION BUTTONS */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
              <button
                onClick={prevSection}
                disabled={activeSection === sections[0].id}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-muted-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft size={18} />
                <span>Back</span>
              </button>

              <div className="flex gap-4">
                <button
                  onClick={() => setPreviewOpen(!previewOpen)}
                  className="lg:hidden flex items-center gap-2 px-5 py-2.5 rounded-xl bg-card border border-border hover:bg-muted transition-all"
                >
                  <Edit3 size={18} />
                  <span>Preview</span>
                </button>

                <button
                  onClick={nextSection}
                  disabled={activeSection === sections[sections.length - 1].id}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-md shadow-indigo-200 dark:shadow-none"
                >
                  <span>Next Step</span>
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* PREVIEW PANEL (Desktop) */}
        <aside className={`fixed inset-0 z-50 lg:static lg:block lg:w-[35%] min-w-[500px] bg-background lg:bg-transparent ${previewOpen ? "block" : "hidden lg:block"} overflow-y-auto lg:overflow-visible`}>
          <div className="lg:hidden flex justify-between items-center p-4 border-b">
            <h2 className="font-bold">Resume Preview</h2>
            <button onClick={() => setPreviewOpen(false)} className="p-2 bg-muted rounded-full"><Trash2 size={18} /></button>
          </div>
          <div className="sticky top-32 lg:h-[calc(100vh-160px)] flex flex-col">
            <div className="bg-white text-black shadow-2xl rounded-lg overflow-hidden flex-1 scale-[0.85] lg:scale-100 origin-top">
              <ResumePreview data={data} />
            </div>
            <div className="mt-4 hidden lg:flex flex-col gap-2 p-4 bg-indigo-50 dark:bg-indigo-950/20 rounded-2xl border border-indigo-100 dark:border-indigo-900/40">
              <span className="text-[10px] font-bold uppercase text-indigo-400 mb-1">AI Tip</span>
              <p className="text-xs text-indigo-700 dark:text-indigo-300 font-medium italic">
                {activeSection === "personal" && "✨ Professional email addresses (like name@gmail.com) increase response rates by 25%."}
                {activeSection === "summary" && "✨ Focus on your unique value proposition. Use active verbs like 'Led', 'Developed', or 'Solved'."}
                {activeSection === "experience" && "✨ Quantification is key! E.g., 'Increased sales by 20%' is better than 'Helped with sales'."}
                {activeSection === "education" && "✨ Only include your GPA if it's 3.5 or higher. Relevant coursework is great for beginners."}
                {activeSection === "skills" && "✨ Use keywords directly from the job description to pass ATS filters."}
                {activeSection === "projects" && "✨ Links to GitHub or live demos provide solid proof of your technical capabilities."}
                {activeSection === "template" && "✨ Modern templates are great for tech, while Classic is better for legal/finance."}
                {activeSection === "download" && "✨ Double-check for typos! One small error can make a big difference."}
                {activeSection === "certifications" && "✨ Certifications prove you're committed to continuous learning."}
                {activeSection === "languages" && "✨ Multiple languages are a huge plus in global companies."}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// --- FORM SUB-COMPONENTS ---

function PersonalInfoForm({ data, update }) {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold mb-1">Personal Details</h2>
        <p className="text-muted-foreground">Start by telling us who you are and how to reach you.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputGroup label="First Name" value={data.firstName} onChange={(v) => update("personal", "firstName", v)} placeholder="John" />
        <InputGroup label="Last Name" value={data.lastName} onChange={(v) => update("personal", "lastName", v)} placeholder="Doe" />
        <InputGroup label="Email" value={data.email} onChange={(v) => update("personal", "email", v)} placeholder="john@example.com" type="email" />
        <InputGroup label="Phone" value={data.phone} onChange={(v) => update("personal", "phone", v)} placeholder="+1 234 567 890" />
        <InputGroup label="Location" value={data.location} onChange={(v) => update("personal", "location", v)} placeholder="New York, NY" />
        <InputGroup label="Website" value={data.website} onChange={(v) => update("personal", "website", v)} placeholder="johndoe.com" />
        <InputGroup label="LinkedIn" value={data.linkedin} onChange={(v) => update("personal", "linkedin", v)} placeholder="linkedin.com/in/johndoe" />
      </div>
    </div>
  );
}

function SummaryForm({ data, update }) {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold mb-1">Professional Summary</h2>
        <p className="text-muted-foreground">Write a short and sweet overview of your professional career.</p>
      </header>
      <textarea
        className="w-full min-h-[200px] p-4 rounded-xl bg-muted border border-border focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
        placeholder="E.g. Experienced software engineer with 5+ years in full-stack development..."
        value={data}
        onChange={(e) => update(e.target.value)}
      />
    </div>
  );
}

function ExperienceForm({ data, update, add, remove }) {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold mb-1">Experience</h2>
          <p className="text-muted-foreground">Add your work history starting from the most recent.</p>
        </div>
        <button onClick={add} className="p-2 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 transition-all">
          <Plus size={24} />
        </button>
      </header>
      <div className="space-y-6">
        {data.map((exp) => (
          <div key={exp.id} className="p-5 border border-border rounded-2xl relative bg-muted/30 group">
            <button
              onClick={() => remove(exp.id)}
              className="absolute -top-3 -right-3 p-2 bg-red-50 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-red-100 shadow-sm border border-red-100"
            >
              <Trash2 size={16} />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <InputGroup label="Company" value={exp.company} onChange={(v) => update("experience", exp.id, "company", v)} placeholder="Tech Corp" />
              <InputGroup label="Position" value={exp.position} onChange={(v) => update("experience", exp.id, "position", v)} placeholder="Senior Developer" />
              <InputGroup label="Location" value={exp.location} onChange={(v) => update("experience", exp.id, "location", v)} placeholder="Remote / NY" />
              <div className="flex gap-2">
                <InputGroup label="Start Date" value={exp.startDate} onChange={(v) => update("experience", exp.id, "startDate", v)} placeholder="Jan 2020" />
                <InputGroup label="End Date" value={exp.current ? "Present" : exp.endDate} onChange={(v) => update("experience", exp.id, "endDate", v)} placeholder="Mar 2023" disabled={exp.current} />
              </div>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <input
                type="checkbox"
                checked={exp.current}
                onChange={(e) => update("experience", exp.id, "current", e.target.checked)}
                id={`curr-${exp.id}`}
                className="rounded border-border text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor={`curr-${exp.id}`} className="text-sm font-medium">I currently work here</label>
            </div>
            <textarea
              className="w-full min-h-[120px] p-4 rounded-xl bg-muted border border-border focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
              placeholder="Describe your achievements..."
              value={exp.description}
              onChange={(e) => update("experience", exp.id, "description", e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function EducationForm({ data, update, add, remove }) {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold mb-1">Education</h2>
          <p className="text-muted-foreground">Tell recruiters about your educational background.</p>
        </div>
        <button onClick={add} className="p-2 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 transition-all">
          <Plus size={24} />
        </button>
      </header>
      <div className="space-y-6">
        {data.map((edu) => (
          <div key={edu.id} className="p-5 border border-border rounded-2xl relative bg-muted/30 group">
            <button
              onClick={() => remove(edu.id)}
              className="absolute -top-3 -right-3 p-2 bg-red-50 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-red-100 shadow-sm border border-red-100"
            >
              <Trash2 size={16} />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <InputGroup label="School / University" value={edu.school} onChange={(v) => update("education", edu.id, "school", v)} placeholder="MIT" />
              <InputGroup label="Degree" value={edu.degree} onChange={(v) => update("education", edu.id, "degree", v)} placeholder="B.S. Computer Science" />
              <InputGroup label="Location" value={edu.location} onChange={(v) => update("education", edu.id, "location", v)} placeholder="Cambridge, MA" />
              <div className="flex gap-2">
                <InputGroup label="Start Date" value={edu.startDate} onChange={(v) => update("education", edu.id, "startDate", v)} placeholder="2016" />
                <InputGroup label="End Date" value={edu.endDate} onChange={(v) => update("education", edu.id, "endDate", v)} placeholder="2020" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillsForm({ data, update }) {
  const [inputValue, setInputValue] = useState("");

  const addSkill = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = inputValue.trim().replace(',', '');
      if (val && !data.includes(val)) {
        update([...data, val]);
        setInputValue("");
      }
    }
  };

  const removeSkill = (index) => {
    update(data.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold mb-1">Skills</h2>
        <p className="text-muted-foreground">Pick your top skills that match the job description.</p>
      </header>
      <div className="flex flex-wrap gap-2 p-4 min-h-[100px] border border-border rounded-xl bg-muted/30">
        {data.map((skill, i) => (
          skill && (
            <span key={i} className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-medium">
              {skill}
              <button onClick={() => removeSkill(i)}><Trash2 size={14} /></button>
            </span>
          )
        ))}
        <input
          type="text"
          className="flex-1 bg-transparent border-none outline-none text-sm min-w-[120px]"
          placeholder="Type a skill and press Enter..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={addSkill}
        />
      </div>
    </div>
  );
}

function ProjectsForm({ data, update, add, remove }) {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold mb-1">Projects</h2>
          <p className="text-muted-foreground">Highlight your best personal or side projects.</p>
        </div>
        <button onClick={add} className="p-2 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 transition-all">
          <Plus size={24} />
        </button>
      </header>
      <div className="space-y-6">
        {data.map((proj) => (
          <div key={proj.id} className="p-5 border border-border rounded-2xl relative bg-muted/30 group">
            <button
              onClick={() => remove(proj.id)}
              className="absolute -top-3 -right-3 p-2 bg-red-50 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-red-100 shadow-sm border border-red-100"
            >
              <Trash2 size={16} />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <InputGroup label="Project Name" value={proj.name} onChange={(v) => update("projects", proj.id, "name", v)} placeholder="Portfolio Website" />
              <InputGroup label="Link" value={proj.link} onChange={(v) => update("projects", proj.id, "link", v)} placeholder="github.com/username/project" />
            </div>
            <textarea
              className="w-full min-h-[100px] p-4 rounded-xl bg-muted border border-border focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
              placeholder="What did you build and which technologies did you use?"
              value={proj.description}
              onChange={(e) => update("projects", proj.id, "description", e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function CertificationsForm({ data, update, add, remove }) {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold mb-1">Certifications</h2>
          <p className="text-muted-foreground">Add relevant licenses, certifications, or awards.</p>
        </div>
        <button onClick={add} className="p-2 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 transition-all">
          <Plus size={24} />
        </button>
      </header>
      <div className="space-y-6">
        {data.map((cert) => (
          <div key={cert.id} className="p-5 border border-border rounded-2xl relative bg-muted/30 group">
            <button
              onClick={() => remove(cert.id)}
              className="absolute -top-3 -right-3 p-2 bg-red-50 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-red-100 shadow-sm border border-red-100"
            >
              <Trash2 size={16} />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <InputGroup label="Certificate Name" value={cert.name} onChange={(v) => update("certifications", cert.id, "name", v)} placeholder="AWS Solutions Architect" />
              <InputGroup label="Issuing Organization" value={cert.issuer} onChange={(v) => update("certifications", cert.id, "issuer", v)} placeholder="Amazon" />
              <InputGroup label="Date" value={cert.date} onChange={(v) => update("certifications", cert.id, "date", v)} placeholder="Jan 2023" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LanguagesForm({ data, update, add, remove }) {
  const levels = ["Native", "Fluent", "Conversational", "Basic"];

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold mb-1">Languages</h2>
          <p className="text-muted-foreground">List the languages you speak and your proficiency level.</p>
        </div>
        <button onClick={add} className="p-2 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 transition-all">
          <Plus size={24} />
        </button>
      </header>
      <div className="space-y-4">
        {data.map((lang) => (
          <div key={lang.id} className="flex gap-4 items-end bg-muted/30 p-4 rounded-xl border border-border group relative">
            <div className="flex-1 min-w-0">
              <label className="text-xs font-bold text-muted-foreground mb-1 block">Language</label>
              <input
                className="w-full bg-muted border border-border rounded-lg px-4 py-2 text-sm"
                value={lang.name}
                onChange={(e) => update("languages", lang.id, "name", e.target.value)}
                placeholder="English"
              />
            </div>
            <div className="w-48">
              <label className="text-xs font-bold text-muted-foreground mb-1 block">Proficiency</label>
              <select
                className="w-full bg-muted border border-border rounded-lg px-4 py-2 text-sm"
                value={lang.level}
                onChange={(e) => update("languages", lang.id, "level", e.target.value)}
              >
                {levels.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <button
              onClick={() => remove(lang.id)}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function TemplateStep({ data, setData, templates }) {
  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-2xl font-bold mb-1">Select a Template</h2>
        <p className="text-muted-foreground">Choose a design that best fits your profile and industry.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {templates.map(tmp => (
          <button
            key={tmp.id}
            onClick={() => setData(prev => ({ ...prev, template: tmp.id }))}
            className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-4 ${data.template === tmp.id ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30 ring-4 ring-indigo-500/20" : "border-border hover:border-indigo-300 dark:hover:border-indigo-700 bg-card hover:bg-muted"
              }`}
          >
            <div className="w-full aspect-[3/4] bg-white text-[4px] p-4 flex flex-col gap-2 border border-gray-200 shadow-md rounded-md">
              <div className="flex items-end gap-2 mb-2">
                <div className={`h-8 w-8 rounded-full`} style={{ backgroundColor: tmp.color }}></div>
                <div className="flex-1 border-b-2" style={{ borderColor: tmp.color }}>
                  <div className="h-4 bg-gray-200 rounded w-2/3 mb-1"></div>
                  <div className="h-2 bg-gray-100 rounded w-1/2 mb-1"></div>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-1/3 flex flex-col gap-2">
                  <div className="h-10 bg-gray-50 rounded"></div>
                  <div className="h-20 bg-gray-50 rounded"></div>
                </div>
                <div className="w-2/3 flex flex-col gap-2">
                  <div className="h-6 bg-gray-100 rounded"></div>
                  <div className="h-6 bg-gray-100 rounded"></div>
                  <div className="h-6 bg-gray-100 rounded"></div>
                  <div className="h-6 bg-gray-100 rounded"></div>
                </div>
              </div>
            </div>
            <div className="text-center">
              <span className="font-bold text-base block text-foreground transition-colors duration-100">{tmp.name}</span>
              <span className="text-xs text-muted-foreground mt-1 transition-colors duration-100">
                {data.template === tmp.id ? "Selected" : "Click to select"}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function DownloadStep({ data }) {
  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-2xl font-bold mb-1">Download Your Resume</h2>
        <p className="text-muted-foreground">You're all set! Download your resume and start applying.</p>
      </header>

      <div className="bg-indigo-600 text-white rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-xl shadow-indigo-200 dark:shadow-none">
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-2xl font-bold mb-2">Ready to land your dream job?</h3>
          <p className="opacity-90 max-w-md">Your resume is perfectly formatted, ATS-optimized, and ready to impress recruiters.</p>
        </div>
        <div className="flex-shrink-0">
          <DownloadPDFButton data={data} />
        </div>
      </div>
    </div>
  );
}

// --- UI HELPERS ---

function InputGroup({ label, value, onChange, placeholder, type = "text", disabled = false }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-semibold text-muted-foreground ml-1">{label}</label>
      <input
        type={type}
        disabled={disabled}
        className={`w-full px-4 py-2.5 rounded-xl bg-muted border border-border focus:ring-2 focus:ring-indigo-500 outline-none transition-all disabled:opacity-50 text-sm`}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

// --- PREVIEW COMPONENTS ---

function ResumePreview({ data }) {
  const { personal, experience, education, skills, projects, template } = data;

  // Helper for section titles
  const SectionTitle = ({ children }) => (
    <h3
      className="pb-1 mb-3 text-sm font-bold uppercase tracking-widest border-b-2"
      style={{ borderColor: templates.find(t => t.id === template)?.color || "#000" }}
    >
      {children}
    </h3>
  );

  const fontClass = template === 'modern' ? 'font-sans' : 'font-serif';
  const headerColor = templates.find(t => t.id === template)?.color || "#000";

  return (
    <div className={`p-8 h-full bg-white text-black overflow-y-auto ${fontClass}`}>


      {/* Header */}
      <header className="mb-10 text-center">
        {template === "modern" && (
          <>
            <h1 className="text-4xl font-extrabold uppercase tracking-tighter mb-2" style={{ color: templates.find(t => t.id === template)?.color }}>
              {personal.firstName || "YOUR"} {personal.lastName || "NAME"}
            </h1>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-gray-600 font-medium">
              {personal.email && <span>{personal.email}</span>}
              {personal.phone && <span>{personal.phone}</span>}
              {personal.location && <span>{personal.location}</span>}
              {personal.linkedin && <span>LinkedIn: {personal.linkedin}</span>}
            </div>
          </>
        )}
        {template === "classic" && (
          <div className="text-left border-b-4 border-black pb-4">
            <h1 className="text-3xl font-serif font-bold uppercase mb-2">
              {personal.firstName || "YOUR"} {personal.lastName || "NAME"}
            </h1>
            <div className="flex flex-wrap gap-x-4 text-[10px] text-gray-800">
              {personal.email && <span>{personal.email}</span>}
              {personal.phone && <span>{personal.phone}</span>}
              {personal.location && <span>{personal.location}</span>}
              {personal.website && <span>{personal.website}</span>}
            </div>
          </div>
        )}
        {template === "minimal" && (
          <div className="text-left mb-6">
            <h1 className="text-5xl font-light tracking-widest uppercase mb-4">
              {personal.firstName || "YOUR"} <span className="font-bold">{personal.lastName || "NAME"}</span>
            </h1>
            <div className="h-px bg-gray-200 w-full mb-4"></div>
            <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
              {personal.email && <span>{personal.email}</span>}
              {personal.phone && <span>{personal.phone}</span>}
              {personal.location && <span>{personal.location}</span>}
              {personal.linkedin && <span>{personal.linkedin}</span>}
            </div>
          </div>
        )}
      </header>

      {/* Summary */}
      {personal.summary && (
        <div className="mb-8">
          <SectionTitle>Professional Summary</SectionTitle>
          <p className="text-[12px] leading-relaxed text-gray-700">{personal.summary}</p>
        </div>
      )}

      {/* Experience */}
      <div className="mb-8">
        <SectionTitle>Experience</SectionTitle>
        <div className="space-y-6">
          {experience.map(exp => (
            (exp.company || exp.position) && (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-[13px] uppercase">{exp.position || "Position Title"}</h4>
                  <span className="text-[11px] text-gray-600 italic font-medium">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[12px] font-semibold text-gray-800 tracking-wide">{exp.company || "Company Name"}</span>
                  <span className="text-[11px] text-gray-500 font-medium">{exp.location}</span>
                </div>
                {exp.description && (
                  <p className="text-[11px] text-gray-700 leading-relaxed pl-2 border-l-2 border-gray-100 italic">
                    {exp.description}
                  </p>
                )}
              </div>
            )
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mb-8">
        <SectionTitle>Education</SectionTitle>
        <div className="space-y-4">
          {education.map(edu => (
            (edu.school || edu.degree) && (
              <div key={edu.id}>
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-[13px] uppercase">{edu.degree || "Degree Name"}</h4>
                  <span className="text-[11px] text-gray-600 font-medium">{edu.startDate} - {edu.endDate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[12px] font-semibold text-gray-800">{edu.school || "School Name"}</span>
                  <span className="text-[11px] text-gray-500 font-medium">{edu.location}</span>
                </div>
              </div>
            )
          ))}
        </div>
      </div>

      {/* Projects */}
      {projects.some(p => p.name) && (
        <div className="mb-8">
          <SectionTitle>Key Projects</SectionTitle>
          <div className="space-y-4">
            {projects.map(proj => (
              proj.name && (
                <div key={proj.id}>
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-bold text-[13px]">{proj.name}</h4>
                    <span className="text-[10px] text-indigo-600 font-mono">{proj.link}</span>
                  </div>
                  <p className="text-[11px] text-gray-700 leading-relaxed">{proj.description}</p>
                </div>
              )
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && skills[0] !== "" && (
        <div className="mb-8">
          <SectionTitle>Technical Skills</SectionTitle>
          <p className="text-[12px] leading-relaxed text-gray-700 font-medium">
            {skills.join(" • ")}
          </p>
        </div>
      )}

      {/* Certifications */}
      {data.certifications.some(c => c.name) && (
        <div className="mb-8">
          <SectionTitle>Certifications</SectionTitle>
          <div className="space-y-2">
            {data.certifications.map(cert => cert.name && (
              <div key={cert.id} className="flex justify-between items-center">
                <div>
                  <span className="font-bold text-[12px]">{cert.name}</span>
                  <span className="text-[11px] text-gray-600 ml-2">— {cert.issuer}</span>
                </div>
                <span className="text-[11px] text-gray-500 italic">{cert.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {data.languages.some(l => l.name) && (
        <div>
          <SectionTitle>Languages</SectionTitle>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {data.languages.map(lang => lang.name && (
              <div key={lang.id} className="flex items-center gap-2">
                <span className="font-bold text-[12px]">{lang.name}:</span>
                <span className="text-[11px] text-gray-600">{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// --- DOWNLOAD PDF BUTTON ---
function DownloadPDFButton({ data }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDownload = async () => {
    setLoading(true);
    setError("");
    try {
      // For now, let's keep the existing LaTeX logic but adapt it to the new structure
      // Note: Ideally you'd pass the whole JSON and generate LaTeX server-side
      const generateLatexFromData = (d) => {
        return `
          \\documentclass{article}
          \\usepackage[utf8]{inputenc}
          \\usepackage[T1]{fontenc}
          \\usepackage{geometry}
          \\geometry{a4paper, margin=1in}

          \\begin{document}
          \\begin{center}
              \\textbf{\\Huge ${d.personal.firstName} ${d.personal.lastName}} \\\\
              \\small ${d.personal.email} $|$ ${d.personal.phone} $|$ ${d.personal.location}
          \\end{center}

          \\section*{Experience}
          ${d.experience.map(exp => `
            \\textbf{${exp.company}} $|$ ${exp.position} \\hfill ${exp.startDate} - ${exp.current ? "Present" : exp.endDate} \\\\
            ${exp.description}
          `).join("\n\n")}

          \\section*{Education}
          ${d.education.map(edu => `
            \\textbf{${edu.school}} $|$ ${edu.degree} \\hfill ${edu.startDate} - ${edu.endDate}
          `).join("\n\n")}

          \\section*{Skills}
          ${d.skills.join(", ")}

          \\section*{Projects}
          ${d.projects.map(p => p.name ? `\\textbf{${p.name}} $|$ ${p.link} \\\\ ${p.description}` : "").filter(Boolean).join("\n\n")}

          \\section*{Certifications}
          ${d.certifications.map(c => c.name ? `\\textbf{${c.name}} $|$ ${c.issuer} \\hfill ${c.date}` : "").filter(Boolean).join("\n\n")}

          \\section*{Languages}
          ${d.languages.map(l => l.name ? `\\textbf{${l.name}}: ${l.level}` : "").filter(Boolean).join(", ")}

          \\end{document}
        `;
      };

      const res = await fetch("/api/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ latex: generateLatexFromData(data) })
      });

      if (!res.ok) throw new Error("Failed to generate PDF");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "resume.pdf";
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError("Error generating PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={handleDownload}
        disabled={loading}
        className="px-8 py-3 rounded-xl bg-white text-indigo-600 font-extrabold flex items-center gap-3 hover:bg-gray-100 transition-all shadow-lg active:scale-95 disabled:opacity-50"
      >
        <Download size={20} />
        {loading ? "Generating..." : "Download Resume"}
      </button>
      {error && <span className="text-[10px] text-red-200">{error}</span>}
    </div>
  );
}