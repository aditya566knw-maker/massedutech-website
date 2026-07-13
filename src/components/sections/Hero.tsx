import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, TrendingUp, Calendar, BookOpen, Brain, Clock, Bell } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants';
import { fadeUp, stagger } from '@/utils/motion';
import styles from './Hero.module.scss';

export function Hero() {
  return (
    <section className={`${styles.hero} dark-section`}>
      <div className={styles.mesh} aria-hidden />
      <div className={styles.auroraGlow} aria-hidden />

      <div className={`container ${styles.inner}`}>
        {/* Left Side: Cinematic Copy */}
        <motion.div
          className={styles.content}
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.span className={styles.badge} variants={fadeUp}>
            <Sparkles size={14} className={styles.sparkleIcon} /> Redesigning Education with AI
          </motion.span>

          <motion.h1 variants={fadeUp} className={styles.title}>
            The Operating System for <span className={styles.gradientText}>AI-First</span> Education.
          </motion.h1>

          <motion.p className={styles.lead} variants={fadeUp}>
            MassEduTech unifies LMS, school ERP, proctored assessments, and automatic AI grading into a single, high-fidelity platform built for enterprise scale.
          </motion.p>

          <motion.div className={styles.actions} variants={fadeUp}>
            <Button to={ROUTES.contact} variant="primary" size="lg" icon>
              Request Enterprise Demo
            </Button>
            <Button href="#showcase" variant="outline" size="lg">
              Explore Dashboard
            </Button>
          </motion.div>

          <motion.div className={styles.trustBadge} variants={fadeUp}>
            <span>TRUSTED BY 500+ INSTITUTIONS GLOBALLY</span>
            <div className={styles.trustLogos}>
              <span>Meridian</span>
              <span className={styles.dot}>•</span>
              <span>Northfield</span>
              <span className={styles.dot}>•</span>
              <span>Cascadia</span>
              <span className={styles.dot}>•</span>
              <span>Halcyon</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: High Fidelity MacBook & Floating Cards */}
        <div className={styles.visualContainer}>
          {/* Main Floating Laptop Frame */}
          <motion.div 
            className={styles.macbookFrame}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Screen Bezel / Top bar */}
            <div className={styles.macbookBezel}>
              <div className={styles.windowControls}>
                <span className={styles.dotRed}></span>
                <span className={styles.dotYellow}></span>
                <span className={styles.dotGreen}></span>
              </div>
              <div className={styles.tabIndicator}>MassEduTech Portal — Faculty Dashboard</div>
            </div>

            {/* Dashboard Inner Display */}
            <div className={styles.dashboardDisplay}>
              {/* Sidebar */}
              <div className={styles.dashSidebar}>
                <div className={styles.dashLogo}>
                  <div className={styles.logoMark}></div>
                  <span>MassEduTech</span>
                </div>
                <div className={styles.dashLinks}>
                  <span className={`${styles.dashLink} ${styles.dashLinkActive}`}><TrendingUp size={14} /> Overview</span>
                  <span className={styles.dashLink}><BookOpen size={14} /> LMS Courses</span>
                  <span className={styles.dashLink}><Brain size={14} /> AI Grading</span>
                  <span className={styles.dashLink}><Calendar size={14} /> Schedule</span>
                </div>
              </div>

              {/* Main Content Pane */}
              <div className={styles.dashMain}>
                <div className={styles.dashHeader}>
                  <div>
                    <h2>Welcome back, Dr. Rao</h2>
                    <p>Here is your class performance overview for today.</p>
                  </div>
                  <div className={styles.avatarMock}>DR</div>
                </div>

                {/* Dashboard Cards Grid */}
                <div className={styles.dashStatsGrid}>
                  <div className={styles.dashStatCard}>
                    <span>AI GRADING QUEUE</span>
                    <h3>14 <span className={styles.subText}>essays pending</span></h3>
                    <div className={styles.miniProgress}><div className={styles.progressBar} style={{ width: '65%' }}></div></div>
                  </div>
                  <div className={styles.dashStatCard}>
                    <span>ATTENDANCE RATE</span>
                    <h3>98.4% <span className={styles.subText}>this week</span></h3>
                    <div className={styles.trendUp}>+1.2% than average</div>
                  </div>
                  <div className={styles.dashStatCard}>
                    <span>AVG. SCORE</span>
                    <h3>84.2 <span className={styles.scoreText}>/ 100</span></h3>
                    <div className={styles.trendUp}>CS 101 Midterm</div>
                  </div>
                </div>

                {/* Submission Table */}
                <div className={styles.dashTableCard}>
                  <h4>Recent LMS Submissions</h4>
                  <table className={styles.mockTable}>
                    <thead>
                      <tr>
                        <th>Student</th>
                        <th>Course</th>
                        <th>Status</th>
                        <th>Score</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Asha Patel</td>
                        <td>Computer Science 101</td>
                        <td><span className={styles.statusBadgeGreen}><CheckCircle2 size={10} /> AI Graded</span></td>
                        <td>94/100</td>
                      </tr>
                      <tr>
                        <td>Marcus Vance</td>
                        <td>Creative Writing</td>
                        <td><span className={styles.statusBadgeYellow}><Clock size={10} /> Pending Approval</span></td>
                        <td>88/100</td>
                      </tr>
                      <tr>
                        <td>Elena Rostova</td>
                        <td>History of Science</td>
                        <td><span className={styles.statusBadgeGreen}><CheckCircle2 size={10} /> AI Graded</span></td>
                        <td>91/100</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating UI Widget 1: AI Essay Grading */}
          <motion.div 
            className={`${styles.floatingWidget} ${styles.widgetAIGrading} glass-panel`}
            initial={{ opacity: 0, x: -30, y: 40 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            whileHover={{ scale: 1.05, translateY: -4 }}
          >
            <div className={styles.widgetHeader}>
              <Brain size={14} className={styles.iconBlue} />
              <span>AI Feedback Calibration</span>
              <span className={styles.badgeGlow}>Live</span>
            </div>
            <div className={styles.essayCorrection}>
              <p className={styles.essayText}>
                The mitochondria is the power... <span className={styles.highlight}>[AI: Expand on ATP production]</span>
              </p>
              <div className={styles.calibrationRow}>
                <span>Rubric: Clarity</span>
                <span className={styles.gradeCircle}>92%</span>
              </div>
            </div>
          </motion.div>

          {/* Floating UI Widget 2: Attendance Tracker */}
          <motion.div 
            className={`${styles.floatingWidget} ${styles.widgetAttendance} glass-panel`}
            initial={{ opacity: 0, x: 40, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            whileHover={{ scale: 1.05, translateY: -4 }}
          >
            <div className={styles.widgetHeader}>
              <Calendar size={14} className={styles.iconCyan} />
              <span>Attendance Analytics</span>
            </div>
            <div className={styles.attendanceGrid}>
              <div className={styles.gridRow}>
                <span className={`${styles.gridCell} ${styles.cellGreen}`}></span>
                <span className={`${styles.gridCell} ${styles.cellGreen}`}></span>
                <span className={`${styles.gridCell} ${styles.cellYellow}`}></span>
                <span className={`${styles.gridCell} ${styles.cellGreen}`}></span>
                <span className={`${styles.gridCell} ${styles.cellGreen}`}></span>
              </div>
              <div className={styles.gridRow}>
                <span className={`${styles.gridCell} ${styles.cellGreen}`}></span>
                <span className={`${styles.gridCell} ${styles.cellRed}`}></span>
                <span className={`${styles.gridCell} ${styles.cellGreen}`}></span>
                <span className={`${styles.gridCell} ${styles.cellGreen}`}></span>
                <span className={`${styles.gridCell} ${styles.cellGreen}`}></span>
              </div>
            </div>
            <span className={styles.attendanceStat}>94.2% On-Time Check-In</span>
          </motion.div>

          {/* Floating UI Widget 3: Live Notifications */}
          <motion.div 
            className={`${styles.floatingWidget} ${styles.widgetNotifications} glass-panel`}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            whileHover={{ scale: 1.03 }}
          >
            <div className={styles.notifyItem}>
              <Bell size={12} className={styles.notifyBell} />
              <div>
                <strong>Midterm Calibration Complete</strong>
                <span>AI adjusted grade weights for 42 students.</span>
              </div>
            </div>
          </motion.div>

          {/* Floating UI Widget 4: Student Progress */}
          <motion.div 
            className={`${styles.floatingWidget} ${styles.widgetProgress} glass-panel`}
            initial={{ opacity: 0, x: -40, y: -40 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className={styles.progressRow}>
              <div>
                <strong>Course Completion</strong>
                <span>Calculus II (Group A)</span>
              </div>
              <span className={styles.progressScore}>88%</span>
            </div>
            <div className={styles.progressTimeline}>
              <div className={styles.progressLine} style={{ width: '88%' }}></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
