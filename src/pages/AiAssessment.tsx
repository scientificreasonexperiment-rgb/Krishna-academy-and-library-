import { BrainCircuit, Cpu, Zap, Download, RefreshCw, BarChart, ChevronRight, FileText, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';

export default function AiAssessment() {
  return (
    <div className="bg-[#040c17] min-h-screen text-gray-300">
      <Helmet>
        <title>AI Assessment & Practice | Krishna Academy</title>
        <meta name="description" content="Generate AI-powered practice quizzes and download custom worksheets to test your preparation level instantly." />
      </Helmet>

      {/* Futuristic Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-navy-400/40 via-[#040c17] to-[#040c17]"></div>
        
        {/* Animated grid background */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange/30 bg-orange/10 mb-8"
          >
            <Zap className="h-4 w-4 text-orange" />
            <span className="text-sm font-medium text-orange tracking-wide uppercase">Next-Gen Learning Engine</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-heading font-extrabold tracking-tight mb-6 text-white"
          >
            Smarter Practice. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Instant AI Feedback.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-400 mb-10 font-medium max-w-2xl mx-auto"
          >
            Generate personalized quizzes, track your weak areas with AI analytics, and download chapter-wise practice sheets in seconds.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] flex items-center justify-center gap-2 group">
              Start Your AI Quiz Now
              <BrainCircuit className="h-5 w-5 group-hover:rotate-12 transition-transform" />
            </button>
            <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2">
              Generate Practice Test
              <RefreshCw className="h-5 w-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Dashboard Preview / AI Features */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Dashboard UI Mock */}
            <div className="bg-[#09192e] rounded-2xl border border-white/10 p-6 shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <Cpu className="w-48 h-48" />
               </div>
               
               <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                 <div>
                   <h4 className="text-white font-bold text-xl">My Analytics</h4>
                   <p className="text-sm text-gray-500">Updated just now</p>
                 </div>
                 <div className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                   <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                   Live Sync
                 </div>
               </div>

               <div className="space-y-6">
                 {[
                   { subject: "Physics", score: 85, color: "bg-blue-500" },
                   { subject: "Mathematics", score: 92, color: "bg-purple-500" },
                   { subject: "Chemistry", score: 78, color: "bg-orange" }
                 ].map((stat, i) => (
                   <div key={i}>
                     <div className="flex justify-between text-sm font-medium mb-2">
                       <span className="text-gray-300">{stat.subject}</span>
                       <span className="text-white">{stat.score}%</span>
                     </div>
                     <div className="h-2 bg-black/50 rounded-full overflow-hidden">
                       <div className={`h-full ${stat.color} rounded-full`} style={{ width: `${stat.score}%` }}></div>
                     </div>
                   </div>
                 ))}
               </div>

               <div className="mt-8 pt-6 border-t border-white/10 flex gap-4">
                 <div className="flex-1 bg-black/40 rounded-xl p-4 border border-white/5">
                   <p className="text-xs text-gray-500 mb-1">Total Quizzes</p>
                   <p className="text-2xl font-bold text-white">124</p>
                 </div>
                 <div className="flex-1 bg-black/40 rounded-xl p-4 border border-white/5">
                   <p className="text-xs text-gray-500 mb-1">Global Rank</p>
                   <p className="text-2xl font-bold text-white">#42</p>
                 </div>
               </div>
            </div>

            {/* Explanation */}
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                Adaptive Learning Dashboard
              </h2>
              <ul className="space-y-6">
                {[
                  { title: "Dynamic Quizzes", desc: "AI generates unique questions based on your class and syllabus." },
                  { title: "Instant Analytics", desc: "Get detailed insights on how much time you spend per question." },
                  { title: "Smart Leaderboard", desc: "Compete securely with peers and improve your national standing." },
                  { title: "Weakness Identification", desc: "The engine isolates concepts you are struggling with." }
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="text-blue-400 h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg">{item.title}</h4>
                      <p className="text-gray-400 mt-1">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Practice Sheets Section */}
      <section className="py-24 bg-[#071323] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
             <h3 className="text-3xl md:text-4xl font-heading font-bold text-white leading-tight mb-4">
               Downloadable Practice Sheets
             </h3>
             <p className="text-gray-400">High-quality mock tests and daily worksheets created by expert faculty.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { type: "Daily Worksheet", title: "Algebra Fundamentals", subject: "Maths", date: "Today" },
              { type: "Mock Test", title: "Mechanics - Complete", subject: "Physics", date: "Yesterday" },
              { type: "Assignment", title: "Organic Chemistry Reactions", subject: "Chemistry", date: "3 Days ago" },
              { type: "Mock Test", title: "CUET General Test #4", subject: "Competitive", date: "Last Week" },
              { type: "Notes", title: "English Grammar Tricks", subject: "English", date: "Last Week" },
              { type: "Mock Test", title: "CBSE Class 12 Accounts", subject: "Commerce", date: "2 Weeks ago" }
            ].map((sheet, idx) => (
              <div key={idx} className="bg-black/20 border border-white/10 rounded-2xl p-6 hover:bg-black/40 transition-colors group">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-semibold px-2 py-1 bg-white/10 rounded text-gray-300">
                    {sheet.subject}
                  </span>
                  <FileText className="text-gray-500 h-5 w-5" />
                </div>
                <p className="text-sm text-blue-400 mb-1">{sheet.type}</p>
                <h4 className="text-lg font-bold text-white mb-6 line-clamp-1">{sheet.title}</h4>
                
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs text-gray-500">{sheet.date}</span>
                  <button className="flex items-center gap-1 text-sm font-medium text-white hover:text-blue-400 transition-colors">
                    <Download className="h-4 w-4" /> PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <button className="text-blue-400 hover:text-white font-medium flex items-center gap-2 mx-auto transition-colors">
              View All Resources <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Motivational CTA */}
      <section className="py-20 bg-gradient-to-br from-[#09192e] to-[#040c17] text-center border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4">
          <BarChart className="h-16 w-16 text-blue-500 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl font-heading font-bold text-white mb-4">Consistency is the key to mastering any subject.</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Our AI generates exactly what you need, when you need it. Make practice a daily habit and watch your confidence soar.
          </p>
          <button className="bg-white text-[#040c17] hover:bg-gray-200 px-8 py-3 rounded-xl font-bold transition-colors">
            Start Free Practice
          </button>
        </div>
      </section>

    </div>
  );
}

