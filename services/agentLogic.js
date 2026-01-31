/**
 * Autonomous Assignment & Project Planner (AAPP) - Agent Logic Core
 * Refactored for Master Orchestrator: Dynamic, Context-Aware Reasoning
 */

// Utility: Dynamic Heuristics & Search Builder
const Heuristics = {
  detectType: (text) => {
    const t = text.toLowerCase();
    if (t.includes("react") || t.includes("next.js") || t.includes("frontend") || t.includes("web app")) return "Web Development";
    if (t.includes("cnn") || t.includes("model") || t.includes("ai") || t.includes("machine learning")) return "Machine Learning";
    if (t.includes("research") || t.includes("paper") || t.includes("thesis") || t.includes("essay")) return "Academic Research";
    if (t.includes("database") || t.includes("sql") || t.includes("backend") || t.includes("winston") || t.includes("axios") || t.includes("logger") || t.includes("api")) return "DevOps / Backend";
    return "General Project";
  },
  getComplexity: (text, deadlineDays) => {
    const wordCount = text.split(" ").length;
    if (wordCount > 100 || deadlineDays > 21) return "High";
    if (wordCount > 30 || deadlineDays > 7) return "Medium";
    return "Low";
  }
};

// --- 1. Task Analyzer Agent ---
export class TaskAnalyzerAgent {
  async analyze(context) {
    await new Promise(r => setTimeout(r, 1500));
    const { input_pdf_text, overall_goal } = context;
    const projectType = Heuristics.detectType(input_pdf_text || overall_goal);

    const tasks = [];
    const keywords = (input_pdf_text + " " + overall_goal).toLowerCase().match(/\b(\w+)\b/g) || [];
    const uniqueKeywords = [...new Set(keywords)].filter(w => w.length > 3);

    if (projectType === "Web Development") {
      tasks.push({ task: "Environment Bootstrap", description: `Initialize React/Next setup. Tech detected: ${uniqueKeywords.filter(k => ["react", "tailwind", "next"].includes(k)).join(", ") || "standard stack"}.`, depends_on: null });
      tasks.push({ task: "Component Architecture", description: "Design modular structure and state management.", depends_on: "Environment Bootstrap" });
      tasks.push({ task: "UX/UI Implementation", description: "Build responsive interfaces based on project specifications.", depends_on: "Component Architecture" });
      tasks.push({ task: "Integration & Testing", description: "Connect frontend components and verify user flows.", depends_on: "UX/UI Implementation" });
    } else if (projectType === "DevOps / Backend") {
      if (uniqueKeywords.includes("winston") || uniqueKeywords.includes("logger")) {
        tasks.push({ task: "Logger Implementation", description: "Configure Winston transports for production logging.", depends_on: null });
        tasks.push({ task: "Log Formatting", description: "Create custom JSON formatters for standardized telemetry.", depends_on: "Logger Implementation" });
      }
      if (uniqueKeywords.includes("axios") || uniqueKeywords.includes("api")) {
        tasks.push({ task: "API Debugging", description: "Execute suite to reproduce existing Axios error states.", depends_on: null });
        tasks.push({ task: "Interceptor Setup", description: "Implement global Axios interceptors for error catching.", depends_on: "API Debugging" });
      }
      tasks.push({ task: "Security Hardening", description: "Apply authentication middleware and environment variable protection.", depends_on: tasks.length > 0 ? tasks[tasks.length - 1].task : null });
    } else if (projectType === "Academic Research") {
      tasks.push({ task: "Scope Definition", description: "Define research boundaries and finalized research question.", depends_on: null });
      tasks.push({ task: "Literature Analysis", description: "Critically review sources related to the topic.", depends_on: "Scope Definition" });
      tasks.push({ task: "Thesis Drafting", description: "Synthesize findings into core arguments.", depends_on: "Literature Analysis" });
    } else {
      const cleanGoal = overall_goal.replace(/I want to|please|can you|help me with/gi, "").trim();
      tasks.push({ task: "Mission Planning", description: `Conceptualize: ${cleanGoal.substring(0, 40)}`, depends_on: null });
      tasks.push({ task: "Core Development", description: `Implement primary mechanisms for ${cleanGoal.substring(0, 30)}.`, depends_on: "Mission Planning" });
      tasks.push({ task: "Final Validation", description: "End-to-end verification and cleanup.", depends_on: "Core Development" });
    }

    return {
      success: true,
      agent: "Task Analyzer",
      data: {
        Objective: overall_goal,
        Project_Type: projectType,
        Task_List: tasks,
        Estimated_Effort: Heuristics.getComplexity(input_pdf_text || overall_goal, 7)
      }
    };
  }
}

// --- 2. Timeline Planner Agent ---
export class TimelinePlannerAgent {
  async plan(context, tasks) {
    await new Promise(r => setTimeout(r, 1200));
    const { deadline, developers } = context;
    const numDevs = developers || 1;

    const startDate = new Date();
    const endDate = new Date(deadline);
    const diffTime = endDate - startDate;
    const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    const dailyTimeline = [];
    const tasksPerChunk = Math.ceil(tasks.length / diffDays);

    for (let i = 0; i < diffDays; i++) {
      const currentDay = new Date(startDate);
      currentDay.setDate(startDate.getDate() + i);

      const dayTasks = [];
      const sliceStart = i * tasksPerChunk;
      const sliceEnd = Math.min((i + 1) * tasksPerChunk, tasks.length);
      const daySlice = tasks.slice(sliceStart, sliceEnd);

      daySlice.forEach((t, tIdx) => {
        const devId = (tIdx % numDevs) + 1;
        const prefix = numDevs > 1 ? `[Dev ${devId}] ` : "";
        dayTasks.push(`${prefix}${t.task}`);
      });

      if (dayTasks.length > 0) {
        dailyTimeline.push({
          day: i + 1,
          date: currentDay.toDateString(),
          tasks_planned: dayTasks
        });
      }
    }

    return {
      success: true,
      agent: "Timeline Planner",
      data: {
        Total_Days: diffDays,
        Daily_Timeline: dailyTimeline,
        Intensity: diffDays < (tasks.length / numDevs) ? "Explosive" : "Manageable"
      }
    };
  }
}

// --- 3. Resource Hunter Agent ---
export class ResourceHunterAgent {
  async hunt(context, projectType) {
    await new Promise(r => setTimeout(r, 1800));
    const { overall_goal } = context;
    const query = encodeURIComponent(overall_goal);

    const baseResources = [
      { task: "Fundamental Core", video_resources: [{ label: "Quick Start Guide", url: `https://www.youtube.com/results?search_query=${query}+tutorial` }] },
      { task: "Technical Implementation", article_resources: [{ label: "Best Practices", url: `https://www.google.com/search?q=${query}+implementation+guide` }] }
    ];

    if (projectType.includes("Backend") || projectType.includes("DevOps")) {
      baseResources.push({
        task: "Engineering Excellence",
        github_resources: [{ label: "Open Source Examples", url: `https://github.com/search?q=${query}+example` }]
      });
    }

    return {
      success: true,
      agent: "Resource Hunter",
      data: { Resources: baseResources }
    };
  }
}

// --- 4. Progress Checker Agent ---
export class ProgressCheckerAgent {
  async check(timeline, completedTasks) {
    await new Promise(r => setTimeout(r, 800));
    const allTasks = timeline.flatMap(day => day.tasks_planned);
    const percentage = allTasks.length > 0 ? Math.round((completedTasks.length / allTasks.length) * 100) : 0;

    return {
      success: true,
      agent: "Progress Checker",
      data: {
        Completion_Percentage: `${percentage}%`,
        Status: percentage === 100 ? "MISSION ACCOMPLISHED" : "OPERATIONAL",
        Remaining_Operations: allTasks.length - completedTasks.length
      }
    };
  }
}

// --- 5. Risk Agent ---
export class RiskAgent {
  async analyzeRisk(context, progressReport) {
    await new Promise(r => setTimeout(r, 1000));
    const completionRaw = progressReport.Completion_Percentage || "0%";
    const completion = parseInt(completionRaw);
    const developers = context.developers || 1;

    let risk = "Minimal";
    let strategies = ["Maintain standard protocols."];

    if (completion < 10) {
      risk = "HIGH CRITICALITY";
      strategies = [
        "Unblock core bottlenecks immediately.",
        developers > 1 ? "Reassign junior resources to support senior lead." : "Cut all non-essential features."
      ];
    } else if (completion < 50) {
      risk = "ELEVATED";
      strategies = ["Double down on testing.", "Finalize documentation by Phase 2."];
    }

    return {
      success: true,
      agent: "Risk Analyzer",
      data: {
        Miss_Deadline_Risk: risk,
        Mitigation_Strategies: strategies
      }
    };
  }
}
