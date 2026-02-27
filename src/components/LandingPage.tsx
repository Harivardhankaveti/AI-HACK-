import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  ArrowRight, 
  PlayCircle, 
  CheckCircle2, 
  FileText, 
  BrainCircuit,
  Share2,
  Globe,
  MessageSquare,
  Star,
  Menu,
  X
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Rocket className="text-primary w-8 h-8" />
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">CareerAI</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</a>
              <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</a>
              <a href="#resources" className="text-sm font-medium hover:text-primary transition-colors">Resources</a>
            </div>

            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">Log in</Link>
              <Link to="/signup" className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left"
            >
              <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-primary/10 text-primary mb-6">
                <BrainCircuit className="w-4 h-4 mr-2" />
                Next-Gen AI Career Guidance
              </div>
              <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl">
                Master Your <span className="text-primary">Career Path</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                Unlock your potential with AI-powered resume analysis and personalized job matching tailored to your unique skills. Accelerate your professional growth today.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:justify-center lg:justify-start">
                <Link to="/dashboard" className="bg-primary text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/25 flex items-center justify-center gap-2">
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <button className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-xl text-lg font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
                  <PlayCircle className="w-5 h-5" />
                  Watch Demo
                </button>
              </div>
              <div className="mt-8 flex items-center gap-4 text-sm text-slate-500">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white dark:border-slate-900 overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/32/32`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <span>Joined by 10,000+ professionals</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center"
            >
              <div className="relative mx-auto w-full rounded-2xl shadow-2xl overflow-hidden aspect-square lg:aspect-video bg-slate-100 dark:bg-slate-800">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
                <img 
                  alt="Professional Woman" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-gHK-yI2t0hxjI3sJC09OJm-ufCouXtt6JdRabLD29xNLWotrr88LuUqcxl-GVR-KII5yZzNDRIJXkuOgmEUGmBF7RS4cmluqvycanrY_b92vO1DjJhqS9jwECAYSqTZp2qCvGxZy2jj1slgznbdww6HKbCvN4o3JORftoMXkSBbj3UiRg1u9wIOc_-1833BQBxSpfD7xOuW2E46Yrd-gnwdKWj4IHm69ZAbrISHvlt0NuDqIF_6rhSH2BgVV9Hb6aaTAdA_bIvI"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 right-6 bg-white dark:bg-slate-900 p-4 rounded-xl shadow-lg border border-slate-100 dark:border-slate-800 max-w-xs">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div className="text-sm font-bold">Resume Score: 94/100</div>
                  </div>
                  <p className="text-xs text-slate-500">"Your profile matches 12 new high-paying Senior roles in your area."</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-base font-bold text-primary tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Why Choose CareerAI?
            </p>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Our intelligent platform provides the tools you need to excel in today's competitive job market with precision and speed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FeatureCard 
              icon={<FileText />}
              title="AI Resume Analysis"
              description="Get instant feedback and optimization tips to bypass ATS systems and catch the eye of recruiters."
            />
            <FeatureCard 
              icon={<BrainCircuit />}
              title="Career Coaching"
              description="24/7 AI guidance for interview preparation, salary negotiations, and career transitions."
            />
          </div>
        </div>
      </section>

      {/* Stats/CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary opacity-5 dark:opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="bg-primary rounded-3xl p-8 md:p-16 overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="relative z-10 text-center lg:text-left lg:grid lg:grid-cols-2 items-center gap-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
                  Ready to take the next step in your professional journey?
                </h2>
                <p className="text-blue-100 text-lg mb-10 leading-relaxed opacity-90">
                  Join thousands of professionals who have already accelerated their careers with CareerAI's intelligent insights.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/signup" className="bg-white text-primary px-8 py-4 rounded-xl text-lg font-bold hover:bg-slate-100 transition-all shadow-lg text-center">
                    Create Free Account
                  </Link>
                  <button className="bg-primary/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/10 transition-all">
                    View Pricing
                  </button>
                </div>
              </div>
              <div className="hidden lg:grid grid-cols-2 gap-6">
                <StatCard value="85%" label="Faster Job Search" />
                <StatCard value="12k+" label="Resumes Analyzed" />
                <StatCard value="4.9/5" label="User Rating" />
                <StatCard value="200+" label="Hiring Partners" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-background-dark pt-16 pb-8 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Rocket className="text-primary w-8 h-8" />
                <span className="text-xl font-bold tracking-tight dark:text-white">CareerAI</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6">
                Empowering professionals worldwide with artificial intelligence to find their dream roles and achieve their career potential.
              </p>
              <div className="flex gap-4">
                <SocialIcon icon={<Share2 />} />
                <SocialIcon icon={<Globe />} />
                <SocialIcon icon={<MessageSquare />} />
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 dark:text-white">Product</h4>
              <ul className="space-y-4 text-slate-600 dark:text-slate-400">
                <li><a className="hover:text-primary transition-colors" href="#">Resume Builder</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">AI Coaching</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Success Stories</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 dark:text-white">Company</h4>
              <ul className="space-y-4 text-slate-600 dark:text-slate-400">
                <li><a className="hover:text-primary transition-colors" href="#">About Us</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Careers</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Contact</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 dark:text-white">Support</h4>
              <ul className="space-y-4 text-slate-600 dark:text-slate-400">
                <li><a className="hover:text-primary transition-colors" href="#">Help Center</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">API Docs</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Community</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Status</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© 2024 CareerAI Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <a className="hover:text-primary" href="#">Terms</a>
              <a className="hover:text-primary" href="#">Privacy</a>
              <a className="hover:text-primary" href="#">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-xl transition-shadow group">
      <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
        {React.cloneElement(icon as React.ReactElement, { className: "w-6 h-6" })}
      </div>
      <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}

function StatCard({ value, label }: { value: string, label: string }) {
  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-white">
      <div className="text-3xl font-black mb-1">{value}</div>
      <div className="text-sm opacity-80">{label}</div>
    </div>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <a className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all" href="#">
      {React.cloneElement(icon as React.ReactElement, { className: "w-5 h-5" })}
    </a>
  );
}
