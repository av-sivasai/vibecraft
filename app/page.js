"use client";
import React, { useState } from 'react';
import AgentVisualizer from '../components/AgentVisualizer';
import ResultsDashboard from '../components/ResultsDashboard';
import {
  TaskAnalyzerAgent,
  TimelinePlannerAgent,
  ResourceHunterAgent,
  ProgressCheckerAgent,
  RiskAgent
} from '../services/agentLogic';

export default function Home() {
  const [input, setInput] = useState('');
  const [deadline, setDeadline] = useState('');
  const [status, setStatus] = useState('idle'); // idle, processing, complete
  const [activeStep, setActiveStep] = useState(null);
  const [results, setResults] = useState(null);
  const [completedTasks, setCompletedTasks] = useState([]);

  const handleAnalyze = async () => {
    if (!input || !deadline) return;

    setStatus('processing');
    setResults(null);
    setCompletedTasks([]);

    try {
      const steps = [];
      const devMatch = input.match(/(\d+)\s+developers/i);
      const developerCount = devMatch ? parseInt(devMatch[1]) : 1;

      const context = {
        task_name: "Active Operation",
        task_description: input,
        input_pdf_text: input, // In a real app, this would be the parsed PDF content
        deadline: deadline,
        overall_goal: input,
        developers: developerCount
      };

      // 1. MASTER ORCHESTRATOR: Strict Deadline Check
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const deadDate = new Date(deadline);
      deadDate.setHours(0, 0, 0, 0);

      if (today > deadDate) {
        setResults({
          status: "completed",
          progress: 100,
          steps: [{
            title: "Deadline Check",
            description: "Target window closed.",
            progress: 100,
            output: { deadline_expired: true }
          }]
        });
        setStatus('complete');
        return;
      }

      // 2. Execution Flow
      setActiveStep('analyzer');
      const analyzerInfo = await new TaskAnalyzerAgent().analyze(context);
      steps.push({
        title: "Mission Analysis",
        description: `Decomposed ${analyzerInfo.data.Project_Type} requirements.`,
        progress: 20,
        output: analyzerInfo.data
      });

      setActiveStep('planner');
      const timelineInfo = await new TimelinePlannerAgent().plan(context, analyzerInfo.data.Task_List);
      steps.push({
        title: "Tactical Timeline",
        description: `Devised ${timelineInfo.data.Total_Days}-day operation schedule.`,
        progress: 40,
        output: timelineInfo.data
      });

      setActiveStep('hunter');
      const resourceInfo = await new ResourceHunterAgent().hunt(context, analyzerInfo.data.Project_Type);
      steps.push({
        title: "Intel Acquisition",
        description: "Harvested technical documentation and tutorials.",
        progress: 60,
        output: resourceInfo.data
      });

      setActiveStep('checker');
      const progressInfo = await new ProgressCheckerAgent().check(timelineInfo.data.Daily_Timeline, []);
      steps.push({
        title: "Operational Status",
        description: "Established tracking telemetry.",
        progress: 80,
        output: progressInfo.data
      });

      setActiveStep('risk');
      const riskInfo = await new RiskAgent().analyzeRisk(context, progressInfo.data);
      steps.push({
        title: "Contingency Audit",
        description: "Evaluated mission-critical risks.",
        progress: 100,
        output: riskInfo.data
      });

      const finalOutput = {
        status: "completed",
        progress: 100,
        steps: steps
      };

      await new Promise(r => setTimeout(r, 800));
      setResults(finalOutput);
      setStatus('complete');
      setActiveStep(null);

    } catch (error) {
      console.error("Agent Error:", error);
      setStatus('idle');
      alert("An error occurred during agent orchestration.");
    }
  };

  // --- Update Loop logic ---
  const handleTaskToggle = async (taskName) => {
    // 1. Update local state immediately
    const newCompleted = completedTasks.includes(taskName)
      ? completedTasks.filter(t => t !== taskName)
      : [...completedTasks, taskName];

    setCompletedTasks(newCompleted);

    if (!results || !results.steps) return;

    // 2. Call Progress & Risk Agents (Background update)
    try {
      const timelineData = results.steps.find(s => s.title === 'Tactical Timeline')?.output || {};

      const newProgressInfo = await new ProgressCheckerAgent().check(
        timelineData.Daily_Timeline || [],
        newCompleted
      );

      const devMatch = input.match(/(\d+)\s+developers/i);
      const developerCount = devMatch ? parseInt(devMatch[1]) : 1;

      const newRiskInfo = await new RiskAgent().analyzeRisk(
        { overall_goal: input, developers: developerCount },
        newProgressInfo.data
      );

      // 3. Update Results (Steps Array)
      setResults(prev => {
        const newSteps = prev.steps.map(step => {
          if (step.title === 'Operational Status') return { ...step, output: newProgressInfo.data };
          if (step.title === 'Contingency Audit') return { ...step, output: newRiskInfo.data };
          return step;
        });
        return { ...prev, steps: newSteps };
      });

    } catch (err) {
      console.error("Failed to update progress/risk:", err);
    }
  };

  return (
    <main style={{ minHeight: '100vh', padding: '2rem' }}>
      <div className="container">

        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: '4rem', marginTop: '2rem' }}>
          <h1 style={{
            fontSize: '3.5rem',
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #fff 0%, #94a3b8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 30px rgba(59, 130, 246, 0.3)'
          }}>
            Autonomous Planner AI
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '600px', margin: '0 auto' }}>
            Transform your syllabus, assignments, and projects into actionable plans with a multi-agent AI workforce.
          </p>
        </div>

        {/* Input Section */}
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '3rem', maxWidth: '800px', margin: '0 auto 3rem auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.9rem' }}>
                Assignment / Project Description
              </label>
              <textarea
                className="input-field"
                rows={4}
                placeholder="Paste your assignment details here (e.g., 'Build a React App with Auth', 'Write a 10-page History paper')..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={status === 'processing'}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.9rem' }}>
                Deadline
              </label>
              <input
                type="date"
                className="input-field"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                disabled={status === 'processing'}
              />
            </div>

            <button
              className="btn-primary"
              onClick={handleAnalyze}
              disabled={status === 'processing' || !input || !deadline}
              style={{ padding: '16px', fontSize: '1.1rem', marginTop: '1rem' }}
            >
              {status === 'processing' ? 'Agents Working...' : 'Launch Agents 🚀'}
            </button>
          </div>
        </div>

        {/* Visualization area */}
        {status === 'processing' && (
          <div className="animate-slide-up">
            <AgentVisualizer activeStep={activeStep} />
          </div>
        )}

        {/* Results Area */}
        {status === 'complete' && results && (
          <ResultsDashboard
            data={results}
            onTaskToggle={handleTaskToggle}
            completedTasks={completedTasks}
          />
        )}

      </div>
    </main>
  );
}
