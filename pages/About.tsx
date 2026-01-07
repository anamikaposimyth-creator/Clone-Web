
import React from 'react';
import { Target, Eye, Heart, Award } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      title: "Radical Transparency",
      description: "We don't hide behind jargon. You get clear data and honest insights at every step.",
      icon: <Eye className="w-8 h-8 text-indigo-600" />
    },
    {
      title: "Impact First",
      description: "Every line of code and every strategic slide is measured by its bottom-line impact.",
      icon: <Target className="w-8 h-8 text-indigo-600" />
    },
    {
      title: "Human Centric",
      description: "Technology is a tool; people are the priority. We design for the end user.",
      icon: <Heart className="w-8 h-8 text-indigo-600" />
    },
    {
      title: "Obsessive Quality",
      description: "We don't do 'good enough'. We build industry-leading benchmarks.",
      icon: <Award className="w-8 h-8 text-indigo-600" />
    }
  ];

  const team = [
    { name: "Julian Vance", role: "Founder & CEO", img: "https://i.pravatar.cc/300?u=vance" },
    { name: "Elena Rossi", role: "Chief AI Officer", img: "https://i.pravatar.cc/300?u=elena" },
    { name: "Marcus Chen", role: "VP of Engineering", img: "https://i.pravatar.cc/300?u=marcus" },
    { name: "Sarah Jenkins", role: "Strategy Director", img: "https://i.pravatar.cc/300?u=sarah" }
  ];

  return (
    <div className="bg-white overflow-hidden">
      {/* Story Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm">Our Story</h2>
            <h3 className="text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">Born in the era of <span className="gradient-text">acceleration</span>.</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              Founded in 2021, NexGen Solutions was created to address a simple problem: traditional consultancy firms were too slow for the digital age. We combined high-level strategic thinking with elite engineering talent to create a new model of partnership.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              Today, we operate globally, helping companies navigate the complexities of AI, web3, and cloud computing with confidence and precision.
            </p>
            <div className="pt-4">
              <div className="p-8 bg-slate-50 border-l-4 border-indigo-600 rounded-r-2xl italic text-slate-700 text-xl font-medium">
                "Our mission is to ensure every visionary business has the technical power to change the world."
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
              alt="Team Workshop" 
              className="rounded-3xl shadow-2xl object-cover w-full h-[600px]"
            />
            <div className="absolute -bottom-8 -right-8 bg-indigo-600 text-white p-10 rounded-3xl shadow-2xl hidden md:block">
              <div className="text-6xl font-black mb-2">15+</div>
              <div className="text-sm font-bold uppercase tracking-widest">Industry Awards</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-16">The Values That Drive Us</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="mb-6 flex justify-center">{v.icon}</div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{v.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm">Our Leadership</h2>
          <h3 className="text-4xl font-bold text-slate-900">The Minds Behind the Magic</h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <div key={i} className="group text-center">
              <div className="relative mb-6 inline-block">
                <div className="absolute inset-0 bg-indigo-600 rounded-full scale-0 group-hover:scale-105 transition-transform duration-300 opacity-10"></div>
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-48 h-48 rounded-full object-cover mx-auto ring-4 ring-white shadow-lg group-hover:ring-indigo-50 transition-all"
                />
              </div>
              <h4 className="text-xl font-bold text-slate-900">{member.name}</h4>
              <p className="text-indigo-600 font-medium text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
