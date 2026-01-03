
import React from 'react';
import { Shield, BookOpen, HelpCircle, Mail, Send } from 'lucide-react';
import toast from 'react-hot-toast';

const PageWrapper: React.FC<{ children: React.ReactNode; title: string; icon: React.ReactNode }> = ({ children, title, icon }) => (
  <div className="max-w-4xl mx-auto px-6 py-24 animate-in fade-in duration-500">
     <div className="flex items-center space-x-8 mb-16">
        <div className="w-16 h-16 bg-black dark:bg-white text-white dark:text-black rounded-[1.5rem] flex items-center justify-center shadow-box transition-transform hover:scale-110">
           {icon}
        </div>
        <h1 className="text-5xl font-black tracking-tighter uppercase">{title}</h1>
     </div>
     <div className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 p-12 rounded-[3rem] shadow-box space-y-12">
        {children}
     </div>
  </div>
);

export const TermsPage = () => (
  <PageWrapper title="Terms of Service" icon={<BookOpen className="w-8 h-8" />}>
    <section className="space-y-4">
      <h3 className="text-xl font-black uppercase tracking-tighter">1. Content Sovereignty</h3>
      <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-base font-medium italic">Prompts shared on Banana Prompts are for inspirational and educational use. By submitting a prompt, you grant us a perpetual, worldwide license to display it in our community gallery.</p>
    </section>
  </PageWrapper>
);

export const PrivacyPage = () => (
  <PageWrapper title="Privacy Guard" icon={<Shield className="w-8 h-8" />}>
    <section className="space-y-4">
      <h3 className="text-xl font-black uppercase tracking-tighter">Encryption & Storage</h3>
      <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-base font-medium italic">We collect minimal operative data: email, username, and generation history. We never sell your data to third parties.</p>
    </section>
  </PageWrapper>
);

export const FAQPage = () => (
  <PageWrapper title="System FAQ" icon={<HelpCircle className="w-8 h-8" />}>
    <div className="space-y-10">
      <div className="space-y-2">
        <h4 className="font-black text-xl uppercase tracking-tight">How do I acquire more credits?</h4>
        <p className="text-gray-500 text-base font-medium leading-relaxed">New accounts start with 5 generation credits. You earn more by sharing high-quality prompts.</p>
      </div>
    </div>
  </PageWrapper>
);

interface ContactPageProps {
  contactEmail: string;
  onSendMessage: (msg: { subject: string; message: string; email: string }) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ contactEmail, onSendMessage }) => {
  const [formData, setFormData] = React.useState({ subject: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return toast.error('Please fill required fields');
    onSendMessage(formData);
    toast.success('Message sent to Admin dashboard!');
    setFormData({ subject: '', email: '', message: '' });
  };

  return (
    <PageWrapper title="Contact Core" icon={<Mail className="w-8 h-8" />}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="space-y-8">
          <p className="text-gray-500 text-lg font-medium italic leading-relaxed">Have a bug to report or a business inquiry? Reach out to our system core engineering team.</p>
          <div className="space-y-2">
             <p className="text-[10px] font-black uppercase text-gray-400 tracking-[0.4em]">Primary Uplink</p>
             <p className="font-black text-xl tracking-tighter text-yellow-500">{contactEmail}</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            placeholder="Your Email*" 
            type="email"
            required
            className="w-full bg-gray-50 dark:bg-white/5 p-5 rounded-2xl outline-none border border-gray-100 dark:border-white/5 shadow-inner font-bold text-sm" 
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
          <input 
            placeholder="Subject Line" 
            className="w-full bg-gray-50 dark:bg-white/5 p-5 rounded-2xl outline-none border border-gray-100 dark:border-white/5 shadow-inner font-bold text-sm" 
            value={formData.subject}
            onChange={e => setFormData({...formData, subject: e.target.value})}
          />
          <textarea 
            rows={4} 
            required
            placeholder="Your Message*" 
            className="w-full bg-gray-50 dark:bg-white/5 p-5 rounded-2xl outline-none border border-gray-100 dark:border-white/5 shadow-inner font-medium text-sm italic" 
            value={formData.message}
            onChange={e => setFormData({...formData, message: e.target.value})}
          />
          <button type="submit" className="w-full bg-black dark:bg-white text-white dark:text-black font-black py-4 rounded-full uppercase tracking-[0.2em] text-[10px] shadow-xl hover:scale-105 active:scale-95 transition-all">Send Signal</button>
        </form>
      </div>
    </PageWrapper>
  );
};
