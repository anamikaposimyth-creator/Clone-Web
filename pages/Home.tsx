
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Globe, ShieldCheck, Zap, TrendingUp, Users } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative hero-pattern py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                Leading Digital Transformation
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight">
                Architecting the <span className="gradient-text">Future</span> of Business.
              </h1>
              <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
                Empowering visionary leaders with bespoke AI-driven strategies and next-generation digital ecosystems that scale.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2 group">
                  Start Your Transformation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/services" className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all">
                  Our Services
                </Link>
              </div>
              
              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">500+</div>
                  <div className="text-sm text-slate-500 font-medium">Clients</div>
                </div>
                <div className="h-10 w-px bg-slate-200" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">12</div>
                  <div className="text-sm text-slate-500 font-medium">Countries</div>
                </div>
                <div className="h-10 w-px bg-slate-200" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">98%</div>
                  <div className="text-sm text-slate-500 font-medium">Success Rate</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-indigo-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <img 
                src="https://picsum.photos/800/800?random=1" 
                alt="Business Strategy" 
                className="relative z-10 rounded-3xl shadow-2xl object-cover w-full h-[500px]"
              />
              <div className="absolute -bottom-6 -left-6 z-20 glass p-6 rounded-2xl shadow-xl flex items-center gap-4 max-w-xs animate-bounce">
                <div className="bg-green-100 p-3 rounded-xl text-green-600">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">+127% Growth</div>
                  <div className="text-[10px] text-slate-500">Average client scaling</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Summary */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm">Core Expertise</h2>
            <h3 className="text-4xl font-bold text-slate-900">Comprehensive Solutions for Hyper-Growth.</h3>
            <p className="text-slate-600 text-lg">We bridge the gap between traditional business models and the digital future through three key pillars.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Globe className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">Strategic Advisory</h4>
              <p className="text-slate-600 leading-relaxed mb-6">Expert roadmap planning for market expansion and operational excellence in a global economy.</p>
              <Link to="/services" className="text-indigo-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="p-8 rounded-3xl bg-slate-900 text-white shadow-2xl hover:translate-y-[-8px] transition-all">
              <div className="w-14 h-14 bg-indigo-500 text-white rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold mb-4">AI Integration</h4>
              <p className="text-slate-400 leading-relaxed mb-6">Harnessing generative AI and predictive analytics to automate workflows and drive decision making.</p>
              <Link to="/services" className="text-indigo-400 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Explore AI <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">Digital Systems</h4>
              <p className="text-slate-600 leading-relaxed mb-6">Building robust, scalable infrastructure that handles millions of transactions with ease.</p>
              <Link to="/services" className="text-indigo-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Read More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:max-w-md">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Trusted by the industry's boldest visionaries.</h2>
              <p className="text-slate-600 mb-8">From Fortune 500 companies to high-growth startups, we provide the engine that powers innovation.</p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3 overflow-hidden">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <img
                      key={i}
                      className="inline-block h-10 w-10 rounded-full ring-2 ring-white"
                      src={`https://i.pravatar.cc/100?u=${i}`}
                      alt=""
                    />
                  ))}
                </div>
                <div className="text-sm font-semibold text-slate-700">Joined by 1,000+ others</div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8 md:gap-16">
              <div className="flex items-center gap-4">
                <Users className="w-12 h-12 text-indigo-200" />
                <div>
                  <div className="text-xl font-bold text-slate-900">Partner</div>
                  <div className="text-sm text-slate-500">Mentality</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <BarChart3 className="w-12 h-12 text-indigo-200" />
                <div>
                  <div className="text-xl font-bold text-slate-900">Data</div>
                  <div className="text-sm text-slate-500">Driven</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-indigo-600 rounded-[3rem] p-12 lg:p-20 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-50 -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-700 rounded-full blur-[100px] opacity-50 -ml-32 -mb-32"></div>
            
            <div className="relative z-10 space-y-8 max-w-2xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-extrabold">Ready to redefine your industry?</h2>
              <p className="text-indigo-100 text-lg">Schedule a consultation with our strategy team and see the potential of your business unlocked.</p>
              <div className="flex justify-center pt-4">
                <Link to="/contact" className="px-10 py-5 bg-white text-indigo-600 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all shadow-2xl">
                  Get a Free Strategy Audit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
