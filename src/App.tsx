import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  PlayCircle, 
  Star, 
  ArrowRight, 
  BarChart3, 
  Zap,
  Target,
  BookOpen,
  MessageSquare
} from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <TrendingUp className="w-6 h-6 text-emerald-400" />
            <span>WESLEY<span className="text-emerald-400">TRADES</span></span>
          </div>
          <a href="#pricing" className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 px-6 py-2.5 rounded-full font-bold text-sm transition-all transform hover:scale-105">
            Join Now
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-semibold tracking-wide text-zinc-300 uppercase">Enrollment Closes Soon • Only 12 Spots Left</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]"
          >
            Stop Guessing. Start Trading With A <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Proven System.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-400 mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            Join 2,500+ beginners who turned consistent profits using Wesley's exact step-by-step framework. No fluff, no complex indicators—just results.
          </motion.p>

          {/* VSL Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full max-w-4xl mx-auto mb-10 relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl group cursor-pointer bg-zinc-900 aspect-video flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950 opacity-80"></div>
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.5)]">
                  <PlayCircle className="w-8 h-8 text-zinc-950 ml-1" />
                </div>
              </div>
              <span className="text-zinc-400 font-medium tracking-wide uppercase text-sm">Insert VSL Video Here</span>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#pricing" className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-zinc-950 px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
              Claim Your Spot Now <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#system" className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-lg text-white border border-zinc-700 hover:bg-zinc-800 transition-all flex items-center justify-center gap-2">
              <PlayCircle className="w-5 h-5" /> See How It Works
            </a>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 text-zinc-500 text-sm font-medium"
          >
            <div className="flex items-center gap-2">
              <span>Joined by 2,500+ students</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-zinc-700"></div>
            <div className="flex items-center gap-2">
              <div className="flex text-emerald-400">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span>4.9/5 Average Rating</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof / Results */}
      <section id="results" className="py-24 bg-zinc-900/50 border-y border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Real Students. <span className="text-emerald-400">Real Profits.</span></h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">Don't just take our word for it. Here's what happens when you follow the Wesley Method.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Marcus T.", profit: "+$4,250", time: "in 30 days", text: "I blew 3 accounts before finding Wesley. His risk management rules completely changed my psychology. Finally consistently profitable." },
              { name: "Sarah J.", profit: "+$1,800", time: "first week", text: "The live trading sessions are a cheat code. Watching him mark up the charts in real-time made everything click for me." },
              { name: "David K.", profit: "+$9,400", time: "this month", text: "I work a 9-5 and only trade the morning session. The setups are so clear I don't need to stare at charts all day anymore." }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <TrendingUp className="w-24 h-24 text-emerald-400" />
                </div>
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div>
                    <h4 className="font-bold text-lg">{testimonial.name}</h4>
                    <div className="flex text-emerald-400">
                      {[1,2,3,4,5].map(star => <Star key={star} className="w-3 h-3 fill-current" />)}
                    </div>
                  </div>
                </div>
                <div className="mb-6 relative z-10">
                  <div className="text-3xl font-black text-emerald-400">{testimonial.profit}</div>
                  <div className="text-sm text-zinc-500 font-medium uppercase tracking-wider">{testimonial.time}</div>
                </div>
                <p className="text-zinc-400 leading-relaxed relative z-10">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Typeform Embed Placeholder */}
      <section className="py-24 px-6 border-b border-zinc-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">See If You Qualify</h2>
            <p className="text-zinc-400 text-lg">Fill out the quick application below to see if the Wesley Method is right for you.</p>
          </div>
          <div className="w-full aspect-[4/3] md:aspect-video bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center p-8 shadow-2xl overflow-hidden relative">
            <div className="text-center relative z-10">
              <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-zinc-300 mb-2">Typeform Embed Goes Here</h3>
              <p className="text-zinc-500 text-sm">Paste your Typeform embed code in this container.</p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* The System */}
      <section id="system" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Why 90% of Traders Fail (And How You Won't)</h2>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                Most beginners are taught to rely on lagging indicators, complex chart patterns, and "gut feeling." They overcomplicate trading and end up donating their money to the market.
              </p>
              <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
                The Wesley Method strips away the noise. We focus purely on <strong className="text-white">Price Action, Liquidity, and strict Risk Management.</strong>
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: <Target className="w-6 h-6 text-emerald-400" />, title: "Mechanical Strategy", desc: "No guessing. If A and B happen, you execute C. Pure logic." },
                  { icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />, title: "Capital Preservation", desc: "Learn to protect your downside first. The upside takes care of itself." },
                  { icon: <Zap className="w-6 h-6 text-emerald-400" />, title: "1-2 Hours A Day", desc: "Get in, get your profit, get out. No staring at charts all day." }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="bg-zinc-900 p-3 rounded-xl h-fit border border-zinc-800">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{feature.title}</h4>
                      <p className="text-zinc-500">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-3xl blur-2xl"></div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 relative z-10 shadow-2xl">
                <h3 className="text-2xl font-bold mb-8 border-b border-zinc-800 pb-4">Inside The Mentorship</h3>
                
                <ul className="space-y-6">
                  {[
                    { icon: <BookOpen className="w-5 h-5" />, text: "The 6-Figure Blueprint Video Course (A-Z)" },
                    { icon: <PlayCircle className="w-5 h-5" />, text: "Daily Live Trading Sessions (Watch me trade)" },
                    { icon: <MessageSquare className="w-5 h-5" />, text: "Private Discord Community (24/7 Support)" },
                    { icon: <BarChart3 className="w-5 h-5" />, text: "Daily Pre-Market Watchlists & Setups" },
                    { icon: <Users className="w-5 h-5" />, text: "Weekly Q&A Group Coaching Calls" }
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4">
                      <div className="bg-emerald-500/10 text-emerald-400 p-2 rounded-lg">
                        {item.icon}
                      </div>
                      <span className="font-medium text-zinc-300">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-800/50 text-center text-zinc-500 text-sm px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight text-white">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <span>WESLEY<span className="text-emerald-400">TRADES</span></span>
          </div>
          <p>© {new Date().getFullYear()} Wesley Trades. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Disclaimer</a>
          </div>
        </div>
        <div className="max-w-4xl mx-auto mt-8 text-xs text-zinc-600 leading-relaxed">
          Disclaimer: Trading involves significant risk of loss and is not suitable for all investors. Past performance is not indicative of future results. The information provided on this website is for educational purposes only and should not be construed as financial advice.
        </div>
      </footer>
    </div>
  );
}
