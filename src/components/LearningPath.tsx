import React from 'react';
import { 
  ArrowLeft, 
  Search, 
  Star, 
  Clock, 
  Database, 
  LineChart, 
  Users, 
  Lock, 
  ExternalLink,
  Home,
  Map,
  BarChart2,
  User
} from 'lucide-react';
import { motion } from 'motion/react';

export default function LearningPath() {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex justify-center">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 shadow-xl min-h-screen flex flex-col relative">
        {/* Header */}
        <div className="flex items-center bg-white dark:bg-slate-900 p-4 pb-2 justify-between sticky top-0 z-10 border-b border-slate-100 dark:border-slate-800">
          <button className="text-slate-900 dark:text-slate-100 p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold">Learning Path</h2>
          <button className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">
            <Search className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Overview */}
        <div className="flex flex-col gap-3 p-6 bg-slate-50 dark:bg-slate-800/50">
          <div className="flex justify-between items-center">
            <p className="text-slate-900 dark:text-slate-100 text-base font-semibold">Overall Progress</p>
            <p className="text-primary text-sm font-bold">35%</p>
          </div>
          <div className="rounded-full bg-slate-200 dark:bg-slate-700 h-2.5 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '35%' }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full rounded-full bg-primary"
            ></motion.div>
          </div>
          <div className="flex items-center gap-2">
            <Star className="text-primary w-4 h-4 fill-primary" />
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">4 of 12 target skills mastered</p>
          </div>
        </div>

        {/* Section Title */}
        <div className="px-6 pt-6 pb-2">
          <h3 className="text-slate-900 dark:text-slate-100 text-xl font-bold">Personalized Roadmap</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Based on your career gap analysis</p>
        </div>

        {/* Recommended Hero Card */}
        <div className="p-6">
          <div className="flex flex-col rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div 
              className="w-full aspect-video bg-cover bg-center" 
              style={{ backgroundImage: 'url("https://picsum.photos/seed/code/600/400")' }}
              referrerPolicy="no-referrer"
            ></div>
            <div className="p-5 space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded">Priority Skill</span>
                <span className="flex items-center text-xs text-slate-400">
                  <Clock className="w-3 h-3 mr-1" /> 12h left
                </span>
              </div>
              <p className="text-slate-900 dark:text-slate-100 text-lg font-bold">Python for Data Science</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Master the basics of Python, focusing on libraries like Pandas and NumPy for your career transition.
              </p>
              <div className="flex items-center justify-between mt-2 pt-4 border-t border-slate-50 dark:border-slate-800">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 flex items-center justify-center text-[10px] font-bold">JD</div>
                  <div className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-900 bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">+8</div>
                </div>
                <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors">
                  Learn Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Remaining Skills */}
        <div className="px-6 pb-24 space-y-4">
          <h4 className="text-slate-900 dark:text-slate-100 text-md font-bold mb-4">Remaining Skills</h4>
          
          <SkillListItem 
            icon={<Database />}
            title="SQL Advanced Querying"
            description="Complex joins, window functions, and database optimization techniques."
            tag="Technical"
          />
          
          <SkillListItem 
            icon={<LineChart />}
            title="Tableau Visualization"
            description="Storytelling with data. Creating interactive dashboards for business stakeholders."
            tag="BI Tools"
          />
          
          <SkillListItem 
            icon={<Users />}
            title="Stakeholder Management"
            description="Communication strategies for non-technical leadership teams."
            tag="Soft Skills"
            locked
            lockMessage="Unlocks at 50% overall progress"
          />
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto border-t border-slate-100 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 pb-4 pt-2 flex justify-around">
          <BottomNavItem icon={<Home />} label="Home" />
          <BottomNavItem icon={<Map />} label="Roadmap" active />
          <BottomNavItem icon={<BarChart2 />} label="Analysis" />
          <BottomNavItem icon={<User />} label="Profile" />
        </div>
      </div>
    </div>
  );
}

function SkillListItem({ icon, title, description, tag, locked = false, lockMessage = "" }: any) {
  return (
    <div className={`flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-primary/30 transition-all shadow-sm ${locked ? 'opacity-75' : ''}`}>
      <div className={`flex size-12 shrink-0 items-center justify-center rounded-lg ${locked ? 'bg-slate-100 dark:bg-slate-800 text-slate-400' : 'bg-primary/10 text-primary'}`}>
        {React.cloneElement(icon as React.ReactElement, { className: "w-6 h-6" })}
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex justify-between items-center">
          <p className="text-slate-900 dark:text-slate-100 text-base font-bold leading-tight">{title}</p>
          {locked ? <Lock className="w-4 h-4 text-slate-300" /> : <ExternalLink className="w-4 h-4 text-slate-300" />}
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-xs">{description}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">{tag}</span>
          {locked ? (
            <span className="text-slate-400 text-[10px] italic">{lockMessage}</span>
          ) : (
            <button className="text-primary text-xs font-bold hover:underline">View Resources</button>
          )}
        </div>
      </div>
    </div>
  );
}

function BottomNavItem({ icon, label, active = false }: any) {
  return (
    <button className={`flex flex-col items-center gap-1 p-2 transition-colors ${active ? 'text-primary' : 'text-slate-400'}`}>
      {React.cloneElement(icon as React.ReactElement, { className: "w-6 h-6" })}
      <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
    </button>
  );
}
