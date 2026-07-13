import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, BarChart3, ClipboardCheck, Brain, LayoutGrid, Smartphone, Check, Star, Clock, User, ShieldCheck } from 'lucide-react';
import styles from './ProductShowcase.module.scss';

type TabKey = 'lms' | 'analytics' | 'attendance' | 'aigrading' | 'erp' | 'mobile';

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState<TabKey>('lms');

  const tabs = [
    { id: 'lms', label: 'Learning Management', icon: BookOpen },
    { id: 'analytics', label: 'Advanced Analytics', icon: BarChart3 },
    { id: 'attendance', label: 'Smart Attendance', icon: ClipboardCheck },
    { id: 'aigrading', label: 'AI Auto-Grading', icon: Brain },
    { id: 'erp', label: 'School & Uni ERP', icon: LayoutGrid },
    { id: 'mobile', label: 'Student Mobile App', icon: Smartphone },
  ] as const;

  const renderDashboardContent = () => {
    switch (activeTab) {
      case 'lms':
        return (
          <div className={styles.dashboardContainer}>
            <div className={styles.dashHeader}>
              <div>
                <h3>Student Learning Hub</h3>
                <p>Welcome back, Vikram. You have 2 assignments due this week.</p>
              </div>
              <span className={styles.termBadge}>Fall Semester 2026</span>
            </div>
            
            <div className={styles.lmsGrid}>
              <div className={styles.lmsCourses}>
                <h4>Active Enrolled Courses</h4>
                <div className={styles.courseList}>
                  <div className={styles.courseItem}>
                    <div className={styles.courseMeta}>
                      <span className={styles.subjectTag} style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa' }}>CS 204</span>
                      <h5>Data Structures & Algorithms</h5>
                    </div>
                    <div className={styles.courseProgress}>
                      <span>82% Completed</span>
                      <div className={styles.progressBar}><div className={styles.progressFill} style={{ width: '82%', background: '#3b82f6' }}></div></div>
                    </div>
                  </div>

                  <div className={styles.courseItem}>
                    <div className={styles.courseMeta}>
                      <span className={styles.subjectTag} style={{ background: 'rgba(6, 182, 212, 0.1)', color: '#22d3ee' }}>MATH 301</span>
                      <h5>Advanced Linear Algebra</h5>
                    </div>
                    <div className={styles.courseProgress}>
                      <span>64% Completed</span>
                      <div className={styles.progressBar}><div className={styles.progressFill} style={{ width: '64%', background: '#06b6d4' }}></div></div>
                    </div>
                  </div>

                  <div className={styles.courseItem}>
                    <div className={styles.courseMeta}>
                      <span className={styles.subjectTag} style={{ background: 'rgba(168, 85, 247, 0.1)', color: '#c084fc' }}>PHYS 102</span>
                      <h5>Introductory Quantum Physics</h5>
                    </div>
                    <div className={styles.courseProgress}>
                      <span>90% Completed</span>
                      <div className={styles.progressBar}><div className={styles.progressFill} style={{ width: '90%', background: '#a855f7' }}></div></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.lmsDue}>
                <h4>Upcoming Milestones</h4>
                <div className={styles.dueList}>
                  <div className={styles.dueItem}>
                    <Clock size={14} className={styles.iconYellow} />
                    <div>
                      <h6>Graph Theory Quiz</h6>
                      <span>Due tomorrow, 11:59 PM</span>
                    </div>
                  </div>
                  <div className={styles.dueItem}>
                    <Clock size={14} className={styles.iconRed} />
                    <div>
                      <h6>Lab Report 3: Physics</h6>
                      <span>Due in 3 days</span>
                    </div>
                  </div>
                </div>

                <div className={styles.instructorFeedback}>
                  <div className={styles.feedbackHeader}>
                    <User size={12} />
                    <span>Feedback — Dr. Sarah Vance</span>
                  </div>
                  <p>"Excellent implementation of the Red-Black tree algorithm. The complexity analysis was thorough. Keep it up!"</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'analytics':
        return (
          <div className={styles.dashboardContainer}>
            <div className={styles.dashHeader}>
              <div>
                <h3>Institutional Analytics Dashboard</h3>
                <p>Real-time academic performance & demographic trends.</p>
              </div>
              <span className={styles.badgeLive}>Real-time Feed</span>
            </div>
            
            <div className={styles.analyticsGrid}>
              <div className={styles.analyticsStats}>
                <div className={styles.analyticCard}>
                  <span>RETIREMENT/RETENTION</span>
                  <h3>96.2%</h3>
                  <p className={styles.trendUp}>+0.4% this year</p>
                </div>
                <div className={styles.analyticCard}>
                  <span>AVG. GPA</span>
                  <h3>3.42 / 4.00</h3>
                  <p className={styles.trendUp}>+0.05 than last term</p>
                </div>
                <div className={styles.analyticCard}>
                  <span>GRADUATION RATE</span>
                  <h3>91.8%</h3>
                  <p className={styles.trendDown}>-0.1% slight dip</p>
                </div>
              </div>

              <div className={styles.chartWrapper}>
                <div className={styles.chartHeader}>
                  <h4>GPA Distribution by Department</h4>
                  <span>Science vs Humanities</span>
                </div>
                <div className={styles.mockBarChart}>
                  <svg viewBox="0 0 400 150" className={styles.chartSvg}>
                    <line x1="10" y1="20" x2="390" y2="20" stroke="rgba(255,255,255,0.05)" />
                    <line x1="10" y1="60" x2="390" y2="60" stroke="rgba(255,255,255,0.05)" />
                    <line x1="10" y1="100" x2="390" y2="100" stroke="rgba(255,255,255,0.05)" />
                    <line x1="10" y1="130" x2="390" y2="130" stroke="rgba(255,255,255,0.1)" />

                    <rect x="50" y="40" width="30" height="90" rx="3" fill="#3b82f6" opacity="0.9" />
                    <rect x="110" y="30" width="30" height="100" rx="3" fill="#06b6d4" opacity="0.9" />
                    <rect x="170" y="50" width="30" height="80" rx="3" fill="#a855f7" opacity="0.9" />
                    <rect x="230" y="70" width="30" height="60" rx="3" fill="#3b82f6" opacity="0.5" />
                    <rect x="290" y="60" width="30" height="70" rx="3" fill="#06b6d4" opacity="0.5" />

                    <text x="65" y="145" fill="#475569" fontSize="9" textAnchor="middle">CS</text>
                    <text x="125" y="145" fill="#475569" fontSize="9" textAnchor="middle">ENG</text>
                    <text x="185" y="145" fill="#475569" fontSize="9" textAnchor="middle">MATH</text>
                    <text x="245" y="145" fill="#475569" fontSize="9" textAnchor="middle">HUM</text>
                    <text x="305" y="145" fill="#475569" fontSize="9" textAnchor="middle">BIZ</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        );
      case 'attendance':
        return (
          <div className={styles.dashboardContainer}>
            <div className={styles.dashHeader}>
              <div>
                <h3>Attendance Registry</h3>
                <p>Automatic RFID & Mobile-Geofence check-ins calibrated for Room 402.</p>
              </div>
              <span className={styles.successBadge}>Connected to Hardware AP</span>
            </div>

            <div className={styles.attendanceContent}>
              <div className={styles.registryGrid}>
                <div className={styles.rosterCard}>
                  <h4>Class Roll: Physics 201</h4>
                  <div className={styles.rosterList}>
                    <div className={styles.rosterRow}>
                      <span className={styles.studentName}>Aditya Sharma</span>
                      <span className={styles.checkBadgeGreen}>Present (RFID)</span>
                      <span className={styles.checkTime}>08:58 AM</span>
                    </div>
                    <div className={styles.rosterRow}>
                      <span className={styles.studentName}>Meera Nair</span>
                      <span className={styles.checkBadgeGreen}>Present (Geofence)</span>
                      <span className={styles.checkTime}>08:59 AM</span>
                    </div>
                    <div className={styles.rosterRow}>
                      <span className={styles.studentName}>Kabir Dev</span>
                      <span className={styles.checkBadgeYellow}>Late (+12m)</span>
                      <span className={styles.checkTime}>09:12 AM</span>
                    </div>
                    <div className={styles.rosterRow}>
                      <span className={styles.studentName}>Rohan Roy</span>
                      <span className={styles.checkBadgeRed}>Absent</span>
                      <span className={styles.checkTime}>—</span>
                    </div>
                  </div>
                </div>

                <div className={styles.registrySummary}>
                  <div className={styles.radialGauge}>
                    <div className={styles.radialGaugeInner}>
                      <h3>92.4%</h3>
                      <span>Presence today</span>
                    </div>
                  </div>

                  <div className={styles.attendanceDetails}>
                    <div className={styles.detailRow}><span>Students present</span><strong>38 / 42</strong></div>
                    <div className={styles.detailRow}><span>Excused absences</span><strong>3</strong></div>
                    <div className={styles.detailRow}><span>Unexcused</span><strong>1</strong></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'aigrading':
        return (
          <div className={styles.dashboardContainer}>
            <div className={styles.dashHeader}>
              <div>
                <h3>AI Grading Console</h3>
                <p>Calibrating rubric criteria for Essay 2: English Literature.</p>
              </div>
              <span className={styles.aiBadge}>AI Agent Activated</span>
            </div>

            <div className={styles.aiGradingSplit}>
              <div className={styles.essayViewer}>
                <div className={styles.essayTitleBar}>
                  <strong>Student Essay Submission: Vikram Dev</strong>
                  <span>Topic: Shakespearean Tragedy</span>
                </div>
                <div className={styles.essayBody}>
                  <p>
                    Shakespeare's Hamlet represents the peak of Elizabethan tragedy. The protagonist’s tragic flaw is commonly understood as his hesitation. <span className={styles.aiHighlightBlue}>This reluctance is manifested in the famous "To be or not to be" soliloquy,</span> which highlights his deep existential dread.
                  </p>
                  <p>
                    Furthermore, the character of Ophelia serves as a foil to Hamlet, representing innocence corrupted by the corrupt court. <span className={styles.aiHighlightCyan}>Her descent into madness is a direct result of Hamlet's actions...</span>
                  </p>
                </div>
              </div>

              <div className={styles.aiFeedbackPane}>
                <h4>AI Feedback Suggestions</h4>
                
                <div className={styles.aiCard}>
                  <div className={styles.aiCardHeader}>
                    <Star size={12} className={styles.iconBlue} />
                    <span>Thesis Integration: 9/10</span>
                  </div>
                  <p>The essay establishes a clear argument regarding Hamlet's hesitation, supported by key textual references.</p>
                </div>

                <div className={styles.aiCard}>
                  <div className={styles.aiCardHeader}>
                    <Brain size={12} className={styles.iconCyan} />
                    <span>Rubric: Historical Context</span>
                  </div>
                  <p className={styles.alertText}>
                    <strong>Recommendation:</strong> Add references to Elizabethan court dynamics to strengthen context. (+4 points possible)
                  </p>
                </div>

                <div className={styles.scoreActionRow}>
                  <div>
                    <span>SUGGESTED SCORE</span>
                    <h2>91 <span className={styles.subScore}>/ 100</span></h2>
                  </div>
                  <button className={styles.approveBtn}>
                    <Check size={14} /> Approve AI Score
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'erp':
        return (
          <div className={styles.dashboardContainer}>
            <div className={styles.dashHeader}>
              <div>
                <h3>Institutional ERP Core</h3>
                <p>Registrar, billing, academic records, and department compliance status.</p>
              </div>
              <span className={styles.erpBadge}>Enterprise Tier</span>
            </div>

            <div className={styles.erpGrid}>
              <div className={styles.erpSection}>
                <h4>Registrar & Admissions</h4>
                <div className={styles.admissionStats}>
                  <div className={styles.admRow}>
                    <span>Applications received</span>
                    <strong>1,420</strong>
                  </div>
                  <div className={styles.admRow}>
                    <span>Admitted</span>
                    <strong>412 <span className={styles.textGreen}>(29%)</span></strong>
                  </div>
                  <div className={styles.admRow}>
                    <span>Pending review</span>
                    <strong>808</strong>
                  </div>
                </div>
                
                <div className={styles.erpActivityFeed}>
                  <h5>Administrative Logs</h5>
                  <div className={styles.logItem}>
                    <span className={styles.logTime}>10:14 AM</span>
                    <p>Financial Aid disbursed for 182 approved engineering students.</p>
                  </div>
                  <div className={styles.logItem}>
                    <span className={styles.logTime}>09:42 AM</span>
                    <p>Registrar approved classroom allocations for chemistry labs.</p>
                  </div>
                </div>
              </div>

              <div className={styles.erpFinance}>
                <h4>Billing & Finance Analytics</h4>
                <div className={styles.financeStats}>
                  <div>
                    <span>FEE COLLECTION RATE</span>
                    <h3>94.8%</h3>
                  </div>
                  <div>
                    <span>REVENUE TARGET</span>
                    <h3>$4.2M <span className={styles.goalText}>/ $4.5M</span></h3>
                  </div>
                </div>
                
                <div className={styles.billingMeters}>
                  <h5>Pending Invoices by Department</h5>
                  <div className={styles.meterRow}>
                    <span>Engineering</span>
                    <div className={styles.meterBar}><div className={styles.meterFill} style={{ width: '92%', background: '#3b82f6' }}></div></div>
                  </div>
                  <div className={styles.meterRow}>
                    <span>Basic Sciences</span>
                    <div className={styles.meterBar}><div className={styles.meterFill} style={{ width: '78%', background: '#06b6d4' }}></div></div>
                  </div>
                  <div className={styles.meterRow}>
                    <span>Arts & Hum.</span>
                    <div className={styles.meterBar}><div className={styles.meterFill} style={{ width: '64%', background: '#a855f7' }}></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'mobile':
        return (
          <div className={styles.mobileAppMockContainer}>
            <div className={styles.showcaseDetails}>
              <h3>MassEduTech Student Portal</h3>
              <p>Everything a student needs, packed into a premium glassmorphic mobile app. Native iOS and Android.</p>
              
              <ul className={styles.featureList}>
                <li><Check size={14} className={styles.checkIcon} /> Daily schedule with navigation & room guides.</li>
                <li><Check size={14} className={styles.checkIcon} /> Digital student ID card with NFC gate entry.</li>
                <li><Check size={14} className={styles.checkIcon} /> Live push notifications for grade updates.</li>
                <li><Check size={14} className={styles.checkIcon} /> Homework submissions via mobile camera scanner.</li>
              </ul>

              <div className={styles.appStoreBadges}>
                <span className={styles.storeBadge}>App Store</span>
                <span className={styles.storeBadge}>Google Play</span>
              </div>
            </div>

            <div className={styles.phoneMockup}>
              <div className={styles.phoneBezel}>
                <div className={styles.phoneCamera}></div>
                <div className={styles.phoneScreen}>
                  <div className={styles.phoneHeader}>
                    <span>09:41</span>
                    <div className={styles.phoneHeaderIcons}>📶 🔋</div>
                  </div>

                  <div className={styles.phoneAppContent}>
                    <div className={styles.phoneUser}>
                      <div>
                        <h5>Vikram Dev</h5>
                        <span>ID: #ME-20412</span>
                      </div>
                      <div className={styles.phoneAvatar}>VD</div>
                    </div>

                    <div className={styles.nfcCard}>
                      <ShieldCheck size={20} className={styles.nfcIcon} />
                      <strong>Gate Access Active</strong>
                      <span>Tap against validator to enter</span>
                    </div>

                    <div className={styles.phoneSection}>
                      <div className={styles.sectionHeader}>
                        <span>TODAY'S CLASSES</span>
                        <a href="#">See all</a>
                      </div>
                      <div className={styles.phoneClassCard}>
                        <span className={styles.timeTag}>10:00 AM</span>
                        <div>
                          <h6>CS 204: Data Structures</h6>
                          <span>Room 402 — Dr. Sarah Vance</span>
                        </div>
                      </div>
                      <div className={styles.phoneClassCard}>
                        <span className={styles.timeTag}>01:30 PM</span>
                        <div>
                          <h6>MATH 301: Linear Algebra</h6>
                          <span>Room 108 — Prof. Ramesh</span>
                        </div>
                      </div>
                    </div>

                    <div className={styles.phoneGradesCard}>
                      <strong>Recent Grades</strong>
                      <div className={styles.gradeRowItem}>
                        <span>Calculus quiz</span>
                        <span className={styles.gradeA}>A (94%)</span>
                      </div>
                      <div className={styles.gradeRowItem}>
                        <span>Physics Essay</span>
                        <span className={styles.gradeB}>B+ (88%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="showcase" className={`${styles.showcase} dark-section`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Platform Showcase</span>
          <h2>Experience the Software Layer of Modern Education.</h2>
          <p>
            Explore the high-fidelity UI dashboards we deploy for admins, faculty, and students.
          </p>
        </div>

        <div className={styles.tabList}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${styles.tabBtn} ${isActive ? styles.tabBtnActive : ''}`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    className={styles.activeLine}
                    layoutId="activeShowcaseTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className={styles.previewWindow}>
          <div className={styles.decorBar}>
            <div className={styles.decorDots}>
              <span className={styles.dDot}></span>
              <span className={styles.dDot}></span>
              <span className={styles.dDot}></span>
            </div>
            <div className={styles.decorTitle}>
              https://portal.massedutech.com/demo/{activeTab}
            </div>
          </div>
          
          <div className={styles.previewContent}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.28, ease: 'easeInOut' }}
                className={styles.animatedContentWrapper}
              >
                {renderDashboardContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
