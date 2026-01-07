
import React from 'react';
import { 
  Zap, 
  Search, 
  BarChart, 
  Code, 
  Cloud, 
  Lock, 
  Smartphone, 
  Users,
  CheckCircle2
} from 'lucide-react';

const Services: React.FC = () => {
  const serviceList = [
    {
      title: "AI & Machine Learning",
      description: "Custom AI model implementation and workflow automation tailored to your unique business logic.",
      icon: <Zap className="w-8 h-8" />,
      features: ["Predictive Analytics", "Natural Language Processing", "Automation Engines"]
    },
    {
      title: "Web & Product Engineering",
      description: "High-performance full-stack applications built with React, Node.js, and modern cloud infrastructure.",
      icon: <Code className="w-8 h-8" />,
      features: ["Scalable Architecture", "Progressive Web Apps", "API Integration"]
    },
    {
      title: "Data Strategy",
      description: "Turn raw data into actionable business intelligence with our custom analytics pipelines.",
      icon: <BarChart className="w-8 h-8" />,
      features: ["BI Dashboards", "Big Data Processing", "Real-time Monitoring"]
    },
    {
      title: "Cloud Infrastructure",
      description: "Reliable, secure, and elastic cloud solutions optimized for cost and performance.",
      icon: <Cloud className="w-8 h-8" />,
      features: ["AWS/Azure Migration", "Serverless Architecture", "DevOps Automation"]
    },
    {
      title: "Cybersecurity",
      description: "Protecting your digital assets with enterprise-grade security protocols and audits.",
      icon: <Lock className="w-8 h-8" />,
      features: ["Threat Detection", "Compliance Audits", "Identity Management"]
    },
    {
      title: "Mobile Solutions",
      description: "Stunning iOS and Android experiences that engage users on the move.",
      icon: <Smartphone className="w-8 h-8" />,
      features: ["Cross-platform Dev", "Native Performance", "UX Optimization"]
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h1 className="text-4xl lg:text-6xl font-extrabold text-slate-900 leading-tight">Expertise for the <span className="gradient-text">Modern Age</span>.</h1>
          <p className="text-slate-600 text-xl">We provide the technical depth and strategic breadth required to lead in a rapidly evolving market.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceList.map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-indigo-100 transition-all flex flex-col group">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-8 flex-grow leading-relaxed">{service.description}</p>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="w-full py-3 bg-slate-50 text-slate-900 rounded-xl font-bold hover:bg-indigo-600 hover:text-white transition-all">
                Learn More
              </button>
            </div>
          ))}
        </div>

        {/* Pricing/Plans Quick View */}
        <div className="mt-32">
          <div className="bg-indigo-900 rounded-[3rem] p-8 lg:p-16 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-800 rounded-full blur-[100px] -mr-40 -mt-40 opacity-50"></div>
            <div className="relative z-10 space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold">Standardized Consulting Packages</h2>
              <p className="text-indigo-200 max-w-2xl mx-auto">Flexible engagement models designed to fit your current scale and velocity.</p>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12">
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-left">
                  <div className="text-xs font-bold uppercase tracking-widest text-indigo-300 mb-2">Discovery</div>
                  <div className="text-2xl font-bold mb-4">Strategic Audit</div>
                  <div className="text-3xl font-extrabold mb-6">$4,999<span className="text-sm font-normal text-indigo-300"> /one-time</span></div>
                  <ul className="text-sm space-y-2 text-indigo-100">
                    <li>• Market Analysis</li>
                    <li>• Tech Stack Review</li>
                    <li>• Efficiency Report</li>
                  </ul>
                </div>
                <div className="bg-indigo-600 p-6 rounded-2xl border-2 border-indigo-400 text-left scale-105 shadow-2xl relative">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-indigo-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase">Most Popular</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-white mb-2">Growth</div>
                  <div className="text-2xl font-bold mb-4">Digital Accelerator</div>
                  <div className="text-3xl font-extrabold mb-6">$9,500<span className="text-sm font-normal text-indigo-100"> /month</span></div>
                  <ul className="text-sm space-y-2 text-white">
                    <li>• Full AI Integration</li>
                    <li>• Dedicated Lead Engineer</li>
                    <li>• Weekly Strategy Sessions</li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-left">
                  <div className="text-xs font-bold uppercase tracking-widest text-indigo-300 mb-2">Enterprise</div>
                  <div className="text-2xl font-bold mb-4">Market Leader</div>
                  <div className="text-2xl font-bold mb-6 italic">Custom Quote</div>
                  <ul className="text-sm space-y-2 text-indigo-100">
                    <li>• Global Infrastructure</li>
                    <li>• 24/7 Priority Support</li>
                    <li>• Unlimited Scaling</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
