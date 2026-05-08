import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import './Pricing.css';

const pricingPlans = [
  {
    title: "Basic Design",
    price: "$150",
    description: "Perfect for small businesses or quick turnarounds.",
    features: [
      "1 Logo Concept",
      "Basic Brand Guidelines",
      "2 Social Media Templates",
      "2 Revisions",
      "Delivery in 3 Days"
    ]
  },
  {
    title: "Pro Identity",
    price: "$450",
    description: "Complete branding package for growing startups.",
    isPopular: true,
    features: [
      "3 Logo Concepts",
      "Full Brand Identity",
      "5 Custom Social Posts",
      "Business Card & Letterhead",
      "Unlimited Revisions",
      "Delivery in 1 Week"
    ]
  },
  {
    title: "Web UI/UX",
    price: "$800+",
    description: "Modern, converting landing pages and app designs.",
    features: [
      "Up to 5 Pages",
      "Figma Prototype",
      "Wireframing & UX Flow",
      "Asset Export",
      "Developer Handoff",
      "Delivery in 2-3 Weeks"
    ]
  }
];

const Pricing = () => {
  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-header">
        <h2 className="section-title">Freelance <span className="text-gradient">Pricing</span></h2>
        <p className="section-subtitle">Transparent pricing for open contracts and freelance work.</p>
      </div>

      <div className="pricing-grid">
        {pricingPlans.map((plan, index) => (
          <motion.div 
            key={index}
            className={`pricing-card glass apple-glow ${plan.isPopular ? 'popular' : ''}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            {plan.isPopular && <div className="popular-badge">Most Popular</div>}
            
            <h3 className="plan-title">{plan.title}</h3>
            <div className="plan-price">
              <span className="amount">{plan.price}</span>
            </div>
            <p className="plan-desc">{plan.description}</p>
            
            <ul className="plan-features">
              {plan.features.map((feature, i) => (
                <li key={i}>
                  <CheckCircle2 size={18} className="check-icon" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            
            <button className={`btn-full ${plan.isPopular ? 'btn-primary' : 'btn-outline'}`}>
              Select Plan
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
