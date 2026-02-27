import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  Bell, 
  User, 
  UploadCloud, 
  FileText, 
  BarChart3, 
  CheckCircle2, 
  XCircle,
  LayoutDashboard,
  TrendingUp,
  AlertCircle,
  File,
  X,
  Map,
  Briefcase,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeResume } from '../services/geminiService';

export default function Dashboard() {
  const [resumeText, setResumeText] = useState('');
  const [resumeFile, setResumeFile] = useState<{ data: string, mimeType: string, name: string } | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setResumeFile({
          data: base64String,
          mimeType: file.type,
          name: file.name
        });
        setResumeText(''); // Clear text if file is uploaded
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!resumeText && !resumeFile) {
      setError("Please provide a resume (text or file).");
      return;
    }
    if (!jobDescription) {
      setError("Please provide a job description.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await analyzeResume(resumeText || null, jobDescription, resumeFile || undefined);
      setAnalysisResult(result);
    } catch (err: any) {
      setError(err.message || "Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      {/* Top Nav */}
      <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rocket className="text-primary w-8 h-8" />
            <h1 className="text-xl font-bold tracking-tight text-primary">CareerAI</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
              <User className="w-4 h-4 text-primary" />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-4 lg:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Center: Inputs */}
          <section className="space-y-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3 mb-4">
                <UploadCloud className="text-primary w-6 h-6" />
                <h2 className="font-bold text-lg">Resume Upload</h2>
              </div>
              
              {!resumeFile ? (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-primary transition-colors cursor-pointer bg-slate-50 dark:bg-slate-800/50 relative">
                    <input 
                      type="file" 
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      accept=".pdf,.txt,.doc,.docx,image/*"
                    />
                    <UploadCloud className="w-10 h-10 text-slate-400 mb-2" />
                    <p className="text-sm font-medium">Drop your document here or click to browse</p>
                    <p className="text-xs text-slate-400 mt-1">Supports PDF, TXT, DOCX, and Images</p>
                  </div>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-100 dark:border-slate-800"></div>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white dark:bg-slate-900 px-4 text-slate-400 font-bold">Or paste text</span>
                    </div>
                  </div>

                  <textarea 
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    className="w-full h-32 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 focus:ring-primary focus:border-primary text-sm p-4 placeholder:text-slate-400" 
                    placeholder="Paste your resume text here..."
                  />
                </div>
              ) : (
                <div className="p-4 bg-primary/5 rounded-xl border border-primary/20 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <File className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate max-w-[200px]">{resumeFile.name}</p>
                      <p className="text-xs text-slate-500 uppercase">{resumeFile.mimeType.split('/')[1]}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setResumeFile(null)}
                    className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="text-primary w-6 h-6" />
                <h2 className="font-bold text-lg">Job Description</h2>
              </div>
              <textarea 
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full h-48 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 focus:ring-primary focus:border-primary text-sm p-4 placeholder:text-slate-400" 
                placeholder="Paste the job description you are targeting..."
              />
              <div className="mt-6">
                <button 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/20 transition-all disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    <BarChart3 className="w-5 h-5" />
                  )}
                  {isAnalyzing ? 'Analyzing...' : 'Analyze Match Score'}
                </button>
              </div>
              {error && (
                <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}
            </div>
          </section>

          {/* Right: Results */}
          <section className="space-y-6">
            <AnimatePresence mode="wait">
              {!analysisResult ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white dark:bg-slate-900 p-12 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                    <BarChart3 className="w-8 h-8 text-slate-300" />
                  </div>
                  <h3 className="font-bold text-slate-400">Analysis Results</h3>
                  <p className="text-sm text-slate-400 mt-2">Upload your data to see the magic happen.</p>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  {/* Score Card */}
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 text-center">
                    <h2 className="font-bold text-lg mb-4">ATS Compatibility Score</h2>
                    <div className="relative inline-flex items-center justify-center mb-4">
                      <svg className="w-32 h-32 transform -rotate-90">
                        <circle className="text-slate-100 dark:text-slate-800" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8"></circle>
                        <circle 
                          className="text-primary transition-all duration-1000" 
                          cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" 
                          strokeDasharray="364.4" 
                          strokeDashoffset={364.4 - (364.4 * analysisResult.score) / 100} 
                          strokeWidth="8"
                          strokeLinecap="round"
                        ></circle>
                      </svg>
                      <span className="absolute text-3xl font-bold">{analysisResult.score}%</span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 px-4">
                      {analysisResult.score > 80 ? "Excellent match! Your profile is highly compatible." : 
                       analysisResult.score > 60 ? "Good match. Some optimizations could help you stand out." :
                       "Low compatibility. Consider tailoring your resume more specifically."}
                    </p>
                  </div>

                  {/* Skills Match */}
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                    <h3 className="font-bold text-md mb-4 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      Skills Match
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.skillsMatch.matched.map((skill: string) => (
                        <span key={skill} className="inline-flex items-center gap-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold px-3 py-1.5 rounded-full border border-green-200 dark:border-green-800">
                          <CheckCircle2 className="w-3 h-3" /> {skill}
                        </span>
                      ))}
                      {analysisResult.skillsMatch.missing.map((skill: string) => (
                        <span key={skill} className="inline-flex items-center gap-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-bold px-3 py-1.5 rounded-full border border-red-200 dark:border-red-800">
                          <XCircle className="w-3 h-3" /> {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* SWOT */}
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                    <h3 className="font-bold text-md mb-4">SWOT Summary</h3>
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-wider mb-2">Strengths</p>
                        <ul className="text-sm space-y-1 text-slate-600 dark:text-slate-400">
                          {analysisResult.swot.strengths.map((s: string, i: number) => (
                            <li key={i} className="flex items-start gap-2"><span className="text-green-500">•</span> {s}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider mb-2">Weaknesses</p>
                        <ul className="text-sm space-y-1 text-slate-600 dark:text-slate-400">
                          {analysisResult.swot.weaknesses.map((w: string, i: number) => (
                            <li key={i} className="flex items-start gap-2"><span className="text-red-500">•</span> {w}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Weakness Roadmap */}
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                    <h3 className="font-bold text-md mb-4 flex items-center gap-2">
                      <Map className="w-4 h-4 text-primary" />
                      Weakness Roadmap
                    </h3>
                    <div className="space-y-6">
                      {analysisResult.weaknessRoadmap.map((item: any, i: number) => (
                        <div key={i} className="relative pl-6 border-l-2 border-primary/20">
                          <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-white dark:border-slate-900"></div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white mb-2">{item.weakness}</p>
                          <ul className="text-xs space-y-1 text-slate-500 dark:text-slate-400 mb-2">
                            {item.steps.map((step: string, j: number) => (
                              <li key={j}>• {step}</li>
                            ))}
                          </ul>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                              Est. Time: {item.estimatedTime}
                            </span>
                            <a 
                              href={item.learningLink} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-[10px] font-bold text-primary hover:underline flex items-center gap-1"
                            >
                              Learn from Google
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Related Job Roles */}
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                    <h3 className="font-bold text-md mb-4 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary" />
                      Related Job Roles
                    </h3>
                    <div className="space-y-3">
                      {analysisResult.relatedJobRoles.map((role: any, i: number) => (
                        <div key={i} className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-800">
                          <p className="text-sm font-bold text-slate-900 dark:text-white">{role.role}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{role.reason}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </main>
    </div>
  );
}

function NavButton({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`flex flex-1 flex-col items-center gap-1 p-2 transition-colors ${active ? 'text-primary' : 'text-slate-400'}`}>
      {React.cloneElement(icon as React.ReactElement, { className: "w-6 h-6" })}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}
