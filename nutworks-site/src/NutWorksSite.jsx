import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Leaf, Factory, Truck, Users, Globe2, BadgeDollarSign, Star, Mail, Phone } from "lucide-react";

const Container = ({ className = "", children }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);
const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <div className="max-w-3xl">
    {eyebrow && (
      <p className="text-xs tracking-widest uppercase text-gray-500 mb-2">{eyebrow}</p>
    )}
    <h2 className="text-2xl md:text-4xl font-bold tracking-tight">{title}</h2>
    {subtitle && (
      <p className="mt-3 text-gray-600 leading-relaxed">{subtitle}</p>
    )}
  </div>
);

const Stat = ({ label, value }) => (
  <div className="p-6 rounded-2xl shadow-sm bg-white/60 backdrop-blur border border-gray-100">
    <p className="text-3xl md:text-4xl font-extrabold">{value}</p>
    <p className="mt-1 text-gray-500 text-sm uppercase tracking-wide">{label}</p>
  </div>
);

const ValueCard = ({ icon: Icon, title, text }) => (
  <div className="p-6 rounded-2xl border bg-white/70 backdrop-blur hover:shadow-md transition-shadow">
    <div className="flex items-center gap-3 mb-3">
      <div className="p-2 rounded-full bg-emerald-50"><Icon className="w-5 h-5"/></div>
      <h3 className="font-semibold text-lg">{title}</h3>
    </div>
    <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
  </div>
);

const Step = ({ index, title, points }) => (
  <div className="p-6 rounded-2xl bg-white/70 border">
    <div className="flex items-center gap-4 mb-3">
      <div className="w-10 h-10 grid place-content-center rounded-full bg-black text-white font-bold">{index}</div>
      <h4 className="text-lg font-semibold">{title}</h4>
    </div>
    <ul className="space-y-2 text-gray-600 text-sm">
      {points.map((p, i) => (
        <li key={i} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5"/><span>{p}</span></li>
      ))}
    </ul>
  </div>
);

export default function NutWorksSite() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div style={{padding: "2rem", fontFamily: "sans-serif"}}>
      <h1>NutWorks Website</h1>
      <p>This is a simplified version. The full Tailwind version requires Tailwind setup.</p>
    </div>
  );
}
