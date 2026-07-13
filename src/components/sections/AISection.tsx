import { useState } from 'react';
import { Brain, Sparkles, Check, Play, RefreshCw, BarChart2, Languages } from 'lucide-react';
import styles from './AISection.module.scss';

export function AISection() {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'done'>('idle');
  const [currentStep, setCurrentStep] = useState<string>('');

  const runSimulation = () => {
    setStatus('scanning');
    setCurrentStep('Tokenizing input essay text...');

    setTimeout(() => {
      setCurrentStep('Calibrating against rubric (Clarity & Structure)...');
    }, 1200);

    setTimeout(() => {
      setCurrentStep('Generating corrective contextual annotations...');
    }, 2400);

    setTimeout(() => {
      setStatus('done');
      setCurrentStep('');
    }, 3600);
  };

  const resetSimulation = () => {
    setStatus('idle');
    setCurrentStep('');
  };

  return (
    <section className={`${styles.aiSection} dark-section`}>
      <div className={styles.mesh} aria-hidden />

      <div className={`container ${styles.inner}`}>
        {/* Left Side: Copy */}
        <div className={styles.content}>
          <span className={styles.eyebrow}><Brain size={12} /> AI Grading Assistant</span>
          <h2>Automate grading. Calibrate rubrics. Respect teacher time.</h2>
          <p className={styles.lead}>
            MassEduTech's AI assistant reads essays, scans proctored test histories, and compiles personalized student study recommendations. It cuts administrative grading time by 60% while maintaining grading accuracy.
          </p>

          <div className={styles.featureGrid}>
            <div className={styles.featCard}>
              <Sparkles size={18} className={styles.iconAccent} />
              <div>
                <h5>Rubric Customization</h5>
                <p>Import your institutional guidelines or let our AI auto-generate standard rubrics.</p>
              </div>
            </div>
            <div className={styles.featCard}>
              <Languages size={18} className={styles.iconBlue} />
              <div>
                <h5>Multilingual Capability</h5>
                <p>Grades work across 14 languages, adjusting for regional spelling and grammatical rules.</p>
              </div>
            </div>
            <div className={styles.featCard}>
              <BarChart2 size={18} className={styles.iconCyan} />
              <div>
                <h5>Cohort Calibrations</h5>
                <p>Ensures grading is consistent across multiple classrooms, flagging outliers for manual reviews.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive AI Grading Simulator */}
        <div className={styles.simulatorWrapper}>
          <div className={styles.simContainer}>
            <div className={styles.simHeader}>
              <div className={styles.simTitle}>
                <Sparkles size={14} className={styles.sparkleIcon} />
                <span>AI Grading Simulator</span>
              </div>
              <div className={styles.simActions}>
                {status === 'idle' && (
                  <button onClick={runSimulation} className={styles.actionBtnRun}>
                    <Play size={12} /> Run AI Analysis
                  </button>
                )}
                {status === 'scanning' && (
                  <div className={styles.scanningStatus}>
                    <RefreshCw size={12} className={styles.spinIcon} /> Analyzing...
                  </div>
                )}
                {status === 'done' && (
                  <button onClick={resetSimulation} className={styles.actionBtnReset}>
                    <RefreshCw size={12} /> Reset Demo
                  </button>
                )}
              </div>
            </div>

            <div className={styles.simGrid}>
              {/* Essay Panel */}
              <div className={styles.essayBox}>
                <div className={styles.boxTitle}>Student Essay: "Energy Production"</div>
                <div className={styles.essayText}>
                  <p>
                    Cells need energy to live. They get this energy from food, mostly glucose, in a process called cellular respiration. 
                    {status === 'done' ? (
                      <span className={styles.highlightBlue}>
                         Respiration has three main parts: glycolysis, the citric acid cycle, and oxidative phosphorylation.
                        <span className={styles.annotationTag}>AI: Correct classification of stages</span>
                      </span>
                    ) : (
                      ' Respiration has three main parts: glycolysis, the citric acid cycle, and oxidative phosphorylation.'
                    )}
                  </p>
                  <p>
                    Glycolysis happens in the cytoplasm. It splits glucose into two pyruvates. 
                    {status === 'done' ? (
                      <span className={styles.highlightCyan}>
                         This process makes 2 ATP molecules, which is not very efficient on its own.
                        <span className={styles.annotationTag}>AI: Good efficiency observation</span>
                      </span>
                    ) : (
                      ' This process makes 2 ATP molecules, which is not very efficient on its own.'
                    )}
                  </p>
                  <p>
                    Then, the pyruvates go to the mitochondria. Here, they go through the Krebs cycle. 
                    {status === 'done' ? (
                      <span className={styles.highlightYellow}>
                         Most of the ATP is generated in the final stage, where oxygen is needed as an electron acceptor.
                        <span className={styles.annotationTag}>AI: Clarify "final stage" name (ETC)</span>
                      </span>
                    ) : (
                      ' Most of the ATP is generated in the final stage, where oxygen is needed as an electron acceptor.'
                    )}
                  </p>
                </div>
                {status === 'scanning' && (
                  <div className={styles.simStatusMessage}>
                    <span>{currentStep}</span>
                  </div>
                )}
              </div>

              {/* Feedback panel */}
              <div className={styles.feedbackBox}>
                <div className={styles.boxTitle}>Rubric Assessment</div>
                
                <div className={styles.rubricList}>
                  {/* Item 1 */}
                  <div className={styles.rubricItem}>
                    <div className={styles.rubricLabelRow}>
                      <span>Core Knowledge</span>
                      <strong className={status === 'done' ? styles.scoreVisible : ''}>
                        {status === 'done' ? '18 / 20' : '—'}
                      </strong>
                    </div>
                    <div className={styles.barContainer}>
                      <div 
                        className={styles.barFill} 
                        style={{ width: status === 'done' ? '90%' : '0%', background: '#3b82f6' }}
                      ></div>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className={styles.rubricItem}>
                    <div className={styles.rubricLabelRow}>
                      <span>Clarity & Tone</span>
                      <strong className={status === 'done' ? styles.scoreVisible : ''}>
                        {status === 'done' ? '17 / 20' : '—'}
                      </strong>
                    </div>
                    <div className={styles.barContainer}>
                      <div 
                        className={styles.barFill} 
                        style={{ width: status === 'done' ? '85%' : '0%', background: '#06b6d4' }}
                      ></div>
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className={styles.rubricItem}>
                    <div className={styles.rubricLabelRow}>
                      <span>Vocabulary</span>
                      <strong className={status === 'done' ? styles.scoreVisible : ''}>
                        {status === 'done' ? '8 / 10' : '—'}
                      </strong>
                    </div>
                    <div className={styles.barContainer}>
                      <div 
                        className={styles.barFill} 
                        style={{ width: status === 'done' ? '80%' : '0%', background: '#c084fc' }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className={styles.simTotalScore}>
                  <span>SUGGESTED GRADE</span>
                  <div className={styles.totalScoreNumber}>
                    {status === 'done' ? '86' : '—'}
                    <span className={styles.totalScoreDenom}> / 100</span>
                  </div>
                  {status === 'done' && (
                    <div className={styles.gradingAction}>
                      <div className={styles.verifiedBadge}>
                        <Check size={10} /> Verified by calibration model
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
