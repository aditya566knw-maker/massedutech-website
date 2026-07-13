import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Briefcase, Building2, Check, ShieldCheck, FileCheck, BellRing } from 'lucide-react';
import styles from './DashboardGallery.module.scss';

type GalleryKey = 'student' | 'teacher' | 'admin';

export function DashboardGallery() {
  const [activeTab, setActiveTab] = useState<GalleryKey>('student');

  const tabs = [
    {
      id: 'student',
      title: 'Student Experience',
      desc: 'Mobile-first portals keeping learners aligned, organized, and motivated.',
      icon: GraduationCap,
      features: ['Personalized calendars & timetables', 'Digital IDs & NFC security codes', 'Interactive quiz modules & study tracks']
    },
    {
      id: 'teacher',
      title: 'Teacher Experience',
      desc: 'Smart tools designed to eliminate grading backlogs and focus on instruction.',
      icon: Briefcase,
      features: ['AI proctoring & essay suggestions', 'One-click attendance registries', 'Modular drag-and-drop course builders']
    },
    {
      id: 'admin',
      title: 'Institution & Admin Portal',
      desc: 'Enterprise security, registrar control, and auditing tools in one place.',
      icon: Building2,
      features: ['FERPA, GDPR, and SOC 2 Type II audit compliance', 'Automated tuition invoice processing', 'Multi-campus department reporting']
    }
  ] as const;

  const activeTabInfo = tabs.find(t => t.id === activeTab)!;

  const renderMockup = () => {
    switch (activeTab) {
      case 'student':
        return (
          <div className={styles.mockupWrapper}>
            <div className={styles.studentCard}>
              <div className={styles.profileRow}>
                <div className={styles.avatar}>VD</div>
                <div>
                  <h5>Vikram Dev</h5>
                  <span>B.Tech Computer Science</span>
                </div>
                <span className={styles.levelBadge}>Year 2</span>
              </div>

              <div className={styles.metricsGrid}>
                <div className={styles.metricItem}>
                  <span>GPA</span>
                  <h3>3.84</h3>
                </div>
                <div className={styles.metricItem}>
                  <span>ATTENDANCE</span>
                  <h3>96.8%</h3>
                </div>
                <div className={styles.metricItem}>
                  <span>CREDITS</span>
                  <h3>42 / 120</h3>
                </div>
              </div>

              <div className={styles.coursesBlock}>
                <h6>Current Courses & Completion</h6>
                <div className={styles.courseProgressRow}>
                  <span>Data Structures</span>
                  <div className={styles.barOuter}><div className={styles.barInner} style={{ width: '82%', background: '#3b82f6' }}></div></div>
                  <span>82%</span>
                </div>
                <div className={styles.courseProgressRow}>
                  <span>Quantum Mechanics</span>
                  <div className={styles.barOuter}><div className={styles.barInner} style={{ width: '90%', background: '#06b6d4' }}></div></div>
                  <span>90%</span>
                </div>
              </div>

              <div className={styles.alertBox}>
                <BellRing size={14} className={styles.alertIcon} />
                <span>Next quiz: "Discrete Math" starting in 45 minutes.</span>
              </div>
            </div>
          </div>
        );
      case 'teacher':
        return (
          <div className={styles.mockupWrapper}>
            <div className={styles.teacherCard}>
              <div className={styles.cardHeader}>
                <div>
                  <h5>Grading Desk</h5>
                  <span>Professor Sarah Vance</span>
                </div>
                <span className={styles.queueCount}>4 submissions pending</span>
              </div>

              <div className={styles.gradingQueue}>
                <div className={styles.queueItem}>
                  <div>
                    <h6>Essay: Shakespearean Drama</h6>
                    <span>Vikram Dev • English Lit 204</span>
                  </div>
                  <span className={styles.badgeAI}>AI Calibrated</span>
                </div>

                <div className={styles.queueItem}>
                  <div>
                    <h6>Lab Report: Electrolysis</h6>
                    <span>Rohan Roy • Chem 102</span>
                  </div>
                  <span className={styles.badgePending}>Pending Review</span>
                </div>
              </div>

              <div className={styles.courseActionRow}>
                <h6>Course Creation Pipeline</h6>
                <div className={styles.pipelineSteps}>
                  <div className={styles.stepDone}><FileCheck size={12} /> Syllabus</div>
                  <div className={styles.stepDone}><FileCheck size={12} /> Modules</div>
                  <div className={styles.stepActive}>Quiz calibration</div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'admin':
        return (
          <div className={styles.mockupWrapper}>
            <div className={styles.adminCard}>
              <div className={styles.cardHeader}>
                <div>
                  <h5>Compliance & Auditing</h5>
                  <span>Registrar Security Operations</span>
                </div>
                <span className={styles.statusSec}>SOC 2 Verified</span>
              </div>

              <div className={styles.securityGrid}>
                <div className={styles.secItem}>
                  <ShieldCheck size={16} className={styles.iconGreen} />
                  <div>
                    <h6>FERPA Safeguards</h6>
                    <span>Student records encrypted via AES-256</span>
                  </div>
                </div>

                <div className={styles.secItem}>
                  <ShieldCheck size={16} className={styles.iconGreen} />
                  <div>
                    <h6>GDPR / DPDP Compliance</h6>
                    <span>Regional data residency enabled</span>
                  </div>
                </div>

                <div className={styles.secItem}>
                  <ShieldCheck size={16} className={styles.iconGreen} />
                  <div>
                    <h6>LTI 1.3 Ecosystem</h6>
                    <span>Verified connections to Canvas, Blackboard & LMS</span>
                  </div>
                </div>
              </div>

              <div className={styles.invoiceMeter}>
                <div className={styles.invoiceHeader}>
                  <span>Fee Invoice Disbursements</span>
                  <strong>94.8% Collected</strong>
                </div>
                <div className={styles.barOuter}><div className={styles.barInner} style={{ width: '94.8%', background: '#10b981' }}></div></div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section className={`${styles.gallery} section`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Tailored Workspaces</span>
          <h2>A Unified Operating System. Custom Workspaces for Everyone.</h2>
          <p>
            MassEduTech bridges communication gaps by designing dedicated high-end portals tailored to students, teachers, and administrators.
          </p>
        </div>

        <div className={styles.mainGrid}>
          {/* Left Column: Tab Selectors */}
          <div className={styles.tabList}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`${styles.tabCard} ${isActive ? styles.tabCardActive : ''}`}
                >
                  <div className={styles.tabIconWrapper}>
                    <Icon size={20} />
                  </div>
                  <div className={styles.tabInfo}>
                    <h4>{tab.title}</h4>
                    <p>{tab.desc}</p>
                    {isActive && (
                      <ul className={styles.featuresList}>
                        {tab.features.map((f, i) => (
                          <li key={i}>
                            <Check size={12} className={styles.checkIcon} />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: High Fidelity Dashboard Previews */}
          <div className={styles.previewPane}>
            <div className={styles.browserDecor}>
              <div className={styles.dots}>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className={styles.urlBar}>{activeTabInfo.title} Preview Panel</div>
            </div>
            
            <div className={styles.decorContent}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className={styles.mockupContainer}
                >
                  {renderMockup()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
