import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiAward, FiX } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';

export const categorizedCertifications = [
  {
    "category": "Artificial Intelligence & Machine Learning",
    "icon": "Brain",
    "certificates": [
      {
        "title": "Build with AI Agent Builder Camp",
        "issuer": "GeeksforGeeks",
        "year": 2026,
        "skills": ["AI Agents", "Prompt Engineering"],
        "credential_url": "https://developers.google.com/community/awarders/build-with-ai/2026/attendee",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058329/Ai_Agents_Builder_camp_vfvuoz.png"
      },
      {
        "title": "AI-ML Virtual Internship",
        "issuer": "AICTE",
        "year": 2025,
        "skills": ["Artificial Intelligence", "Machine Learning"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783060905/1774890212810_kjpio8.jpg",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783060905/1774890212810_kjpio8.jpg"
      },
      {
        "title": "Bharatiya Antariksh Hackathon 2025",
        "issuer": "ISRO",
        "year": 2025,
        "skills": ["Space Tech Innovation", "Problem Solving"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058401/ISRO_Hackathon_Certificate_xxjuli.png",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058401/ISRO_Hackathon_Certificate_xxjuli.png"
      }
    ]
  },
  {
    "category": "Software Development",
    "icon": "Code2",
    "certificates": [
      {
        "title": "Discrete Mathematics",
        "issuer": "NPTEL",
        "year": 2026,
        "skills": ["Discrete Mathematics", "Logic", "Combinatorics"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058427/NPTEL_Discrete_Math_mycsta.pdf",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058427/NPTEL_Discrete_Math_mycsta.jpg"
      },
      {
        "title": "Version-Control Mastery",
        "issuer": "Canvas Credentials",
        "year": 2024,
        "skills": ["Git", "GitHub", "Repository Architecture"],
        "credential_url": "https://badges.parchment.com/public/assertions/HwQeZOFuS-eyML4m0MjtEg",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783060695/1736153981802_nltkau.jpg"
      },
      {
        "title": "Codesprint 2.0",
        "issuer": "GDG JIS University",
        "year": 2025,
        "skills": ["Speed Coding", "Algorithm Design"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058341/Codesprint_2.0_certificate_zjk9et.jpg",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058341/Codesprint_2.0_certificate_zjk9et.jpg"
      }
    ]
  },
  {
    "category": "Data Analytics",
    "icon": "BarChart3",
    "certificates": [
      {
        "title": "Microsoft Power BI - 30 Days Micro Course",
        "issuer": "Skill Course",
        "year": 2026,
        "skills": ["Microsoft Power BI", "Data Visualization"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058427/Power_Bi_s1jqzt.png",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058427/Power_Bi_s1jqzt.png"
      }
    ]
  },
  {
    "category": "Design & Creativity",
    "icon": "Palette",
    "certificates": [
      {
        "title": "Canva Essentials",
        "issuer": "Canva",
        "year": 2024,
        "skills": ["Canva", "Graphic Design", "Branding Assets"],
        "credential_url": "https://www.canva.com/design-school/certification-award/8f66a885-146c-4e02-a5b5-7033ed25f8be",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783061028/canva_essentials-certificate_social_share_pdlzqx.jpg"
      },
      {
        "title": "UI/UX Portfolio Basics",
        "issuer": "PW Skills",
        "year": 2025,
        "skills": ["UI/UX", "Wireframing", "User Research"],
        "credential_url": "https://pwskills.com/learn/certificate/79a8cacb-4b62-48cd-8100-7d9c3cb97c9d/",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058429/UI_UX_Portfolio_Basic_Certificate_nqmv4j.jpg"
      },
      {
        "title": "AI-Generated Holi Poster Competition",
        "issuer": "JIS University",
        "year": 2025,
        "skills": ["Graphic Design", "Generative AI Tools"],
        "credential_url": "https://certificate.givemycertificate.com/c/250e738b-1db7-4cda-96ab-a70fd90ba40d",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783060742/1747122392913_dwgwmt.jpg"
      },
      {
        "title": "Green Diwali Poster Designing",
        "issuer": "Global Forum for Sustainable Rural Development",
        "year": 2024,
        "skills": ["Graphic Design", "Creative Communication"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058406/Participation_Certificates_College_-National_level_competitions_promoting_Green_Diwali-_GFSRD_puflqc.pdf",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058406/Participation_Certificates_College_-National_level_competitions_promoting_Green_Diwali-_GFSRD_puflqc.jpg"
      },
      {
        "title": "RAICCIT 2025 - Graphic Design Appreciation",
        "issuer": "JIS University",
        "year": 2025,
        "skills": ["Graphic Design", "Visual Communication"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783061304/1747122567372_gh9dp6.jpg",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783061304/1747122567372_gh9dp6.jpg"
      }
    ]
  },
  {
    "category": "Research & Innovation",
    "icon": "FlaskConical",
    "certificates": [
      {
        "title": "Recent Advances in Interdisciplinary Science & Research (RAISR-2026)",
        "issuer": "JIS University",
        "year": 2026,
        "skills": ["Research Presentation", "Academic Writing"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058425/poster_presentation_uiyvzt.jpg",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058425/poster_presentation_uiyvzt.jpg"
      },
      {
        "title": "Special Session on Indian Innovation & Entrepreneurship",
        "issuer": "JIS University",
        "year": 2025,
        "skills": ["Entrepreneurship", "Business Strategy"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058341/Certificate_ISTE_Entrepreneurship_sh9nkx.png",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058341/Certificate_ISTE_Entrepreneurship_sh9nkx.png"
      },
      {
        "title": "Idea Submission",
        "issuer": "JIS University",
        "year": 2025,
        "skills": ["Product Ideation", "Pitching"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058375/ISTE_Idea_sub_nio7zo.pdf",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058375/ISTE_Idea_sub_nio7zo.jpg"
      },
      {
        "title": "Igniter's Tank 5.0 Finalist",
        "issuer": "Igniter's Tank",
        "year": 2025,
        "skills": ["Startup Pitch", "Innovation"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058366/Igniters_Tank_5.0_Finalist_Certificate_Souvik_Das_nrx3ge.pdf",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058366/Igniters_Tank_5.0_Finalist_Certificate_Souvik_Das_nrx3ge.jpg"
      },
      {
        "title": "Hackathon",
        "issuer": "Tutedude",
        "year": 2025,
        "skills": ["Rapid Prototyping", "Full-Stack Development"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058426/SOUVIK_DAS_Hackathon_Certificate_nt69to.pdf",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058426/SOUVIK_DAS_Hackathon_Certificate_nt69to.jpg"
      },
      {
        "title": "Kshitij 2026",
        "issuer": "IIT Kharagpur",
        "year": 2026,
        "skills": ["Competitive Coding", "AI & Tech Workshops"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783060331/1768925176644_jos681.jpg",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783060331/1768925176644_jos681.jpg"
      }
    ]
  },
  {
    "category": "Professional Development",
    "icon": "Briefcase",
    "certificates": [
      {
        "title": "Digital Marketing",
        "issuer": "Zinmatt",
        "year": 2024,
        "skills": ["Digital Marketing", "SEO", "Campaign Optimization"],
        "credential_url": "https://www.linkedin.com/in/souvikdas12102005/",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058432/Digital_Marketing_cadhb4.jpg"
      },
      {
        "title": "Nestlé e-Learning",
        "issuer": "Nestlé",
        "year": 2024,
        "skills": ["Corporate Learning", "Professional Ethics"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058379/Nestle_j3wgcu.pdf",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058379/Nestle_j3wgcu.jpg"
      },
      {
        "title": "Certificate of Achievement - CaseQuiz",
        "issuer": "Forensic Talents India",
        "year": 2025,
        "skills": ["Analytical Reasoning", "Case Study Analysis"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058356/Certificate_of_Achievement_Souvik_Das_yqbepe.pdf",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058356/Certificate_of_Achievement_Souvik_Das_yqbepe.jpg"
      },
      {
        "title": "International Symposium on World Pneumonia Day",
        "issuer": "Global Forum for Sustainable Rural Development",
        "year": 2025,
        "skills": ["Graphic Design", "Team Management"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058431/SYMPOSIUM_CERTIFICATES_u9fkfk.pdf",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058431/SYMPOSIUM_CERTIFICATES_u9fkfk.jpg"
      },
      {
        "title": "YES! (Youth Empowerment & Skills)",
        "issuer": "The Art of Living",
        "year": 2024,
        "skills": ["Meditation", "Sudarshan Kriya", "Leadership"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783060255/Yes_Plus_Certificate_cz3myu.pdf",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783060255/Yes_Plus_Certificate_cz3myu.jpg"
      },
      {
        "title": "ISTE Membership Certificate",
        "issuer": "ISTE",
        "year": 2026,
        "skills": ["Professional Membership", "Technical Community"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058373/ISTE_certificate_eqxexl.pdf",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058373/ISTE_certificate_eqxexl.jpg"
      },
      {
        "title": "Digital Trust Conclave",
        "issuer": "Digital Trust Conclave",
        "year": 2025,
        "skills": ["Cybersecurity", "Digital Ethics", "Networking"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058355/Digital_Trust_Conclave_certificate_evrryw.pdf",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058355/Digital_Trust_Conclave_certificate_evrryw.jpg"
      },
      {
        "title": "World Diabetes Day Awareness",
        "issuer": "Medical Organization",
        "year": 2025,
        "skills": ["Health Awareness", "Social Responsibility"],
        "credential_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058373/Certificates_for_Diabetes_day_zaievs.pdf",
        "cloud_asset_url": "https://res.cloudinary.com/dlde0czei/image/upload/v1783058373/Certificates_for_Diabetes_day_zaievs.jpg"
      }
    ]
  }
];

export const allCertificatesFlattened = categorizedCertifications.flatMap(cat =>
  cat.certificates.map(cert => ({ ...cert, categoryName: cat.category }))
);

export const CertificateModal = ({ data, onClose }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#0a0a0a]/80 backdrop-blur-md"
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl bg-surface rounded-2xl overflow-hidden shadow-2xl border border-border flex flex-col max-h-[90vh]"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-[#0a0a0a]/50 backdrop-blur-sm hover:bg-[#0a0a0a] border border-border/50 text-ivory transition-colors"
                >
                    <FiX size={20} />
                </button>

                {/* Image Section - Scrollable if needed but prefers contain */}
                <div className="w-full bg-surface-raised relative flex-1 min-h-[300px] flex items-center justify-center p-4 sm:p-8 overflow-hidden">
                    {data.cloud_asset_url ? (
                        <img
                            src={data.cloud_asset_url}
                            alt={data.title}
                            className="max-w-full max-h-[60vh] object-contain rounded-lg shadow-lg"
                            loading="lazy"
                            decoding="async"
                        />
                    ) : (
                        <div className="text-center">
                            <LucideIcons.Award size={64} className="mx-auto mb-4 text-accent/50" />
                            <p className="text-ivory-dim font-serif italic text-xl">Preview Image Not Uploaded</p>
                            <p className="text-ivory-muted text-sm font-code mt-2">Upload to Cloudinary to see it here.</p>
                        </div>
                    )}
                </div>

                {/* Content Section */}
                <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between shrink-0 bg-surface border-t border-border/50">
                    <div>
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <LucideIcons.Award size={16} className="text-accent shrink-0" />
                            <span className="font-code text-xs text-ivory-dim tracking-widest uppercase">
                                {data.issuer} • {data.year}
                            </span>
                            {data.categoryName && (
                                <span className="font-code text-[10px] text-ivory-muted px-2 py-0.5 rounded-full border border-border/50 bg-surface-raised ml-2 hidden sm:inline-block">
                                    {data.categoryName}
                                </span>
                            )}
                        </div>
                        <h3 className="text-2xl font-serif text-ivory mb-2">{data.title}</h3>
                        {data.skills && data.skills.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-4">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="text-[11px] font-code text-ivory-muted bg-surface-raised px-3 py-1 rounded-full border border-border/50">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    <a
                        href={data.credential_url || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 flex items-center gap-2 px-6 py-3 bg-accent text-surface font-medium rounded-full hover:shadow-[0_0_20px_rgba(var(--color-accent),0.4)] transition-all"
                    >
                        View Credential <FiExternalLink />
                    </a>
                </div>
            </motion.div>
        </motion.div>
    );
};

export const CertificationCard = ({ data, index, onClick }) => {
    return (
        <motion.button
            onClick={() => onClick(data)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.5 }}
            className="w-full text-left group flex flex-row items-center gap-4 sm:gap-6 p-3 sm:p-4 rounded-2xl border border-transparent hover:border-border hover:bg-surface-card transition-all duration-300 relative"
        >
            {/* Compact Image */}
            <div className="relative w-24 h-20 sm:w-32 sm:h-24 shrink-0 overflow-hidden rounded-xl bg-surface">
                {data.cloud_asset_url ? (
                    <img
                        src={data.cloud_asset_url}
                        alt={data.title}
                        className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-surface-raised text-ivory-dim font-serif italic text-sm sm:text-base text-center px-2">
                        {data.issuer || 'Certification'}
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 py-1 pr-2 sm:pr-6 w-full overflow-hidden">
                <div className="flex items-center gap-2 mb-1.5 sm:mb-2 flex-wrap">
                    <FiAward className="text-ivory-dim text-xs shrink-0" />
                    <span className="font-code text-[10px] text-ivory-dim uppercase tracking-widest font-medium truncate">
                        {data.issuer} • {data.year}
                    </span>
                    {data.categoryName && (
                        <span className="ml-auto font-code text-[9px] px-2 py-0.5 rounded-full border border-border/50 bg-surface text-ivory-muted hidden sm:inline-block">
                            {data.categoryName}
                        </span>
                    )}
                </div>

                <h3 className="text-base sm:text-xl font-serif text-ivory group-hover:text-accent transition-colors line-clamp-2 leading-tight mb-1 sm:mb-2">
                    {data.title}
                </h3>

                {/* Skills tags */}
                {data.skills && data.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 hidden sm:flex">
                        {data.skills.slice(0, 3).map((skill, i) => (
                            <span key={i} className="text-[10px] font-code text-ivory-muted bg-surface-raised px-2 py-0.5 rounded-full border border-border/50">
                                {skill}
                            </span>
                        ))}
                        {data.skills.length > 3 && (
                            <span className="text-[10px] font-code text-ivory-muted px-1 py-0.5">
                                +{data.skills.length - 3}
                            </span>
                        )}
                    </div>
                )}
            </div>
        </motion.button>
    );
};

const Certifications = ({ limit, showHeader = true }) => {
    const [selectedCert, setSelectedCert] = useState(null);
    const displayedCerts = limit ? allCertificatesFlattened.slice(0, limit) : allCertificatesFlattened;

    return (
        <section id="certifications" className={showHeader ? "py-4" : "py-0"}>
            {/* Section Header */}
            {showHeader && (
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <span className="section-number">04</span>
                    <h2 className="section-heading mt-2">Certifications</h2>
                </motion.div>
            )}

            {/* Compact List Design */}
            {displayedCerts.length > 0 ? (
                <div className="flex flex-col gap-2">
                    {displayedCerts.map((cert, index) => (
                        <CertificationCard
                            key={cert.title + index}
                            data={cert}
                            index={index}
                            onClick={setSelectedCert}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center p-12 border border-dashed border-border rounded-2xl bg-surface-card/30">
                    <p className="text-ivory-dim font-serif italic text-lg mb-2">No certifications added yet.</p>
                </div>
            )}

            {/* View More Button */}
            {limit && allCertificatesFlattened.length > limit && (
                <div className="mt-10 flex justify-center">
                    <Link
                        to="/certifications"
                        className="group inline-flex items-center gap-3 px-7 py-3 text-ivory border border-border rounded-full font-medium text-sm hover:border-accent hover:text-accent transition-all duration-300"
                    >
                        View all certifications
                        <FiExternalLink className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                </div>
            )}

            {/* Modal Portal */}
            <AnimatePresence>
                {selectedCert && (
                    <CertificateModal data={selectedCert} onClose={() => setSelectedCert(null)} />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Certifications;
