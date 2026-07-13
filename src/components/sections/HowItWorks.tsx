import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Database, Cable, Rocket, ShieldCheck, Cpu } from 'lucide-react';
import styles from './HowItWorks.module.scss';

type StepKey = 0 | 1 | 2 | 3;

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState<StepKey>(0);

  const steps = [
    {
      label: '01',
      title: 'Discovery & Calibration',
      tagline: 'Custom Rubrics & Schema Mapping',
      desc: 'Our success engineers map your curriculum requirements, establish custom grading rubrics, and configure department schemas.',
      icon: Search
    },
    {
      label: '02',
      title: 'Secure Data Migration',
      tagline: 'Zero-Downtime Database Sync',
      desc: 'We securely migrate student records, historical transcripts, and academic rosters from legacy platforms under FERPA compliance.',
      icon: Database
    },
    {
      label: '03',
      title: 'SSO & API Integrations',
      tagline: 'Unified Identity Access Control',
      desc: 'Connect your active systems in one click: Google Workspace, SAML SSO, Microsoft 365, Stripe, Zoom, and custom library catalogs.',
      icon: Cable
    },
    {
      label: '04',
      title: 'Enterprise Launch',
      tagline: 'Portal Activation & Access',
      desc: 'We launch dedicated student and faculty portals, dispatching automatic welcome packets and triggering teacher training models.',
      icon: Rocket
    }
  ] as const;

  const renderVisualMockup = () => {
    switch (activeStep) {
      case 0:
        return (
          <div className={styles.consoleCard}>
            <div className={styles.consoleHeader}>
              <Cpu size={12} className={styles.cpuIcon} />
              <span>Rubric Calibration Console</span>
            </div>
            <div className={styles.consoleBody}>
              <div className={styles.cmdRow}>
                <span className={styles.prompt}>$</span>
                <span>massedutech calibrate --rubric cs-101-midterm</span>
              </div>
              <div className={styles.responseRow}>
                <span className={styles.greenText}>[SUCCESS]</span>
                <span> Loaded 4 competency parameters (Clarity, Logic, Code Style, Complexity).</span>
              </div>
              <div className={styles.cmdRow}>
                <span className={styles.prompt}>$</span>
                <span>massedutech schema --map registrar_records_db</span>
              </div>
              <div className={styles.responseRow}>
                <span className={styles.cyanText}>[INFO]</span>
                <span> Mapping 18 columns to student_profile schema (B.Tech).</span>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className={styles.migrationCard}>
            <div className={styles.migHeader}>
              <strong>Database Transfer Progress</strong>
              <span>Roster Migration</span>
            </div>
            
            <div className={styles.migrationStats}>
              <div className={styles.migStatItem}>
                <span>RECORDS</span>
                <strong>42,400</strong>
              </div>
              <div className={styles.migStatItem}>
                <span>INTEGRITY</span>
                <strong>100%</strong>
              </div>
            </div>

            <div className={styles.progressBarWrapper}>
              <div className={styles.progressLabel}>
                <span>Importing: Student Records Table</span>
                <span>100% Complete</span>
              </div>
              <div className={styles.barOuter}><div className={styles.barInner} style={{ width: '100%', background: '#3b82f6' }}></div></div>
            </div>

            <div className={styles.verifiedRow}>
              <ShieldCheck size={14} className={styles.shieldIcon} />
              <span>FERPA & SOC 2 data transfer validations passed.</span>
            </div>
          </div>
        );
      case 2:
        return (
          <div className={styles.integrationCard}>
            <h5>Unified Connections</h5>
            <div className={styles.appGrid}>
              <div className={styles.appItem}>
                <div className={styles.appIndicatorActive}></div>
                <strong>Google Workspace</strong>
                <span>SSO & Calendar</span>
              </div>
              <div className={styles.appItem}>
                <div className={styles.appIndicatorActive}></div>
                <strong>Microsoft 365</strong>
                <span>Roster Sync</span>
              </div>
              <div className={styles.appItem}>
                <div className={styles.appIndicatorActive}></div>
                <strong>Stripe Core</strong>
                <span>Tuition Invoices</span>
              </div>
              <div className={styles.appItem}>
                <div className={styles.appIndicatorActive}></div>
                <strong>Zoom API</strong>
                <span>Lecture Schedulers</span>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className={styles.launchCard}>
            <Rocket size={32} className={styles.launchRocketIcon} />
            <h4>MassEduTech Portals Live</h4>
            <p>Welcome emails dispatched to 4,200 student emails. Instructor grading tools online.</p>
            
            <div className={styles.launchPulseGrid}>
              <div className={styles.pulseItem}>
                <span className={styles.pulseDot}></span>
                <span>Student Hub</span>
              </div>
              <div className={styles.pulseItem}>
                <span className={styles.pulseDot}></span>
                <span>Faculty Portal</span>
              </div>
              <div className={styles.pulseItem}>
                <span className={styles.pulseDot}></span>
                <span>ERP Registry</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section className={`${styles.howItWorks} dark-section`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Implementation Flow</span>
          <h2>Zero-Downtime Deployment. Grounded Onboarding.</h2>
          <p>
            Moving off legacy systems can be daunting. We deploy a dedicated customer success engineer to migrate and test your portals in four transparent phases.
          </p>
        </div>

        <div className={styles.gridContainer}>
          {/* Left Column: Vertical Timeline Steps */}
          <div className={styles.timelineColumn}>
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={step.label}
                  onClick={() => setActiveStep(idx as StepKey)}
                  className={`${styles.stepCard} ${isActive ? styles.stepCardActive : ''}`}
                >
                  <div className={styles.stepNumber}>{step.label}</div>
                  <div className={styles.stepInfo}>
                    <h4>{step.title}</h4>
                    <h5>{step.tagline}</h5>
                    <p>{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Visual Console Preview */}
          <div className={styles.visualColumn}>
            <div className={styles.mockupConsole}>
              <div className={styles.mockupHeader}>
                <div className={styles.mockupDots}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span>Phase {activeStep + 1} Environment</span>
              </div>

              <div className={styles.mockupContent}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className={styles.mockupWrapper}
                  >
                    {renderVisualMockup()}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
