import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Linkedin, Twitter, Github, Code, Briefcase, Palette, Database, Smartphone, ShieldCheck, Cloud, Globe, BarChart3, Layout } from 'lucide-react';
import SEO from '../components/SEO';

const teamMembers = [
    {
        id: 1,
        name: 'Md. Abu Sayed',
        role: 'Chief Executive Officer',
        avatar: '/assets/team_sayed.svg',
        icon: Briefcase,
        socials: { linkedin: '#', twitter: '#' }
    },
    {
        id: 2,
        name: 'Sarah Rahman',
        role: 'Chief Technology Officer',
        avatar: '/assets/team_sarah.svg',
        icon: Code,
        socials: { linkedin: '#', github: '#' }
    },
    {
        id: 3,
        name: 'Arif Ahmed',
        role: 'Lead System Architect',
        avatar: '/assets/team_arif.svg',
        icon: User,
        socials: { linkedin: '#', github: '#' }
    },
    {
        id: 4,
        name: 'Nadia Islam',
        role: 'Head of Product Design',
        avatar: '/assets/team_nadia.svg',
        icon: Palette,
        socials: { linkedin: '#', twitter: '#' }
    },
    {
        id: 5,
        name: 'Tanvir Hasan',
        role: 'Senior Backend Engineer',
        avatar: '/assets/team_tanvir.svg',
        icon: Code,
        socials: { linkedin: '#', github: '#' }
    },
    {
        id: 6,
        name: 'Nusrat Jahan',
        role: 'ERPNext & Odoo Consultant',
        avatar: '/assets/team_nusrat.svg',
        icon: Database,
        socials: { linkedin: '#', twitter: '#' }
    },
    {
        id: 7,
        name: 'Farhana Akter',
        role: 'QA & Automation Lead',
        avatar: '/assets/team_farhana.svg',
        icon: ShieldCheck,
        socials: { linkedin: '#', github: '#' }
    },
    {
        id: 8,
        name: 'Mahmudul Islam',
        role: 'Mobile App Developer',
        avatar: '/assets/team_mahmudul.svg',
        icon: Smartphone,
        socials: { linkedin: '#', github: '#' }
    },
    {
        id: 9,
        name: 'Tasnim Tabassum',
        role: 'Frontend & UI Engineer',
        avatar: '/assets/team_tasnim.svg',
        icon: Layout,
        socials: { linkedin: '#', github: '#' }
    },
    {
        id: 10,
        name: 'Sadia Afrin',
        role: 'Cloud & DevOps Engineer',
        avatar: '/assets/team_sadia.svg',
        icon: Cloud,
        socials: { linkedin: '#', github: '#' }
    },
    {
        id: 11,
        name: 'Rafiqul Islam',
        role: 'Database & Security Specialist',
        avatar: '/assets/team_rafiqul.svg',
        icon: ShieldCheck,
        socials: { linkedin: '#', github: '#' }
    },
    {
        id: 12,
        name: 'Mehjabin Chowdhury',
        role: 'Business Analyst',
        avatar: '/assets/team_mehjabin.svg',
        icon: BarChart3,
        socials: { linkedin: '#', twitter: '#' }
    },
    {
        id: 13,
        name: 'Sumaiya Yasmin',
        role: 'Digital Marketing & SEO Lead',
        avatar: '/assets/team_sumaiya.svg',
        icon: Globe,
        socials: { linkedin: '#', twitter: '#' }
    },
    {
        id: 14,
        name: 'Fariha Rahman',
        role: 'Client Success Manager',
        avatar: '/assets/team_fariha.svg',
        icon: Briefcase,
        socials: { linkedin: '#', twitter: '#' }
    }
];

const OurTeamPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 20 },
        visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <div style={{ paddingTop: '100px', minHeight: '80vh', paddingBottom: '60px' }}>
            <SEO
                title="Our Team - Expert Software Engineers & Architects"
                description="Meet the visionary engineers, architects, and designers at Prime Technology of Bangladesh. Our expert team drives innovation in ERP, POS, Healthcare, and custom software development."
                keywords="prime technology team, software engineers bangladesh, IT experts dhaka, development team, software architects"
                path="/team"
            />
            <div className="section-header">
                <span className="badge">The Masterminds</span>
                <h2>Our Team</h2>
                <p>Meet the visionary engineers, architects, and designers driving the future of enterprise software.</p>
            </div>
            
            <motion.div 
                style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {teamMembers.map((member) => (
                    <motion.div 
                        key={member.id}
                        variants={cardVariants}
                        whileHover={{ y: -10, scale: 1.02 }}
                        style={{ 
                            background: 'rgba(255, 255, 255, 0.03)', 
                            border: '1px solid rgba(255, 255, 255, 0.05)', 
                            borderRadius: '24px', 
                            padding: '3rem 2rem', 
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                            position: 'relative', 
                            overflow: 'hidden' 
                        }}
                    >
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '100px', background: 'linear-gradient(180deg, rgba(34, 211, 238, 0.1) 0%, transparent 100%)' }} />
                        
                        <div style={{ 
                            width: '120px', 
                            height: '120px', 
                            borderRadius: '50%', 
                            background: 'rgba(255, 255, 255, 0.05)', 
                            border: '2px solid var(--accent)', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center', 
                            marginBottom: '1.5rem',
                            position: 'relative',
                            zIndex: 1,
                            overflow: 'hidden',
                            boxShadow: '0 0 30px rgba(34, 211, 238, 0.15)'
                        }}>
                            {member.avatar ? (
                                <img
                                    src={member.avatar}
                                    alt={member.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                />
                            ) : (
                                <member.icon size={48} color="var(--accent)" />
                            )}
                        </div>
                        
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)', position: 'relative', zIndex: 1 }}>{member.name}</h3>
                        <p style={{ color: 'var(--accent)', fontWeight: '600', fontSize: '0.9rem', marginBottom: '1.5rem', letterSpacing: '1px', textTransform: 'uppercase', position: 'relative', zIndex: 1 }}>
                            {member.role}
                        </p>
                        
                        <div style={{ display: 'flex', gap: '1rem', position: 'relative', zIndex: 1 }}>
                            {member.socials.linkedin && (
                                <a href={member.socials.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                                    <Linkedin size={20} />
                                </a>
                            )}
                            {member.socials.twitter && (
                                <a href={member.socials.twitter} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                                    <Twitter size={20} />
                                </a>
                            )}
                            {member.socials.github && (
                                <a href={member.socials.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                                    <Github size={20} />
                                </a>
                            )}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default OurTeamPage;
