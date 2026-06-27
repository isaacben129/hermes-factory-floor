import { NextResponse } from "next/server";

const AGENTS = [
  { id: 'cherry-social', name: 'Cherry Social', role: 'Marketer', avatar: '🍒', status: 'working', capabilities: ['content', 'social', 'tiktok'], apps: ['cherry'], schedule: '0 9,13,20 * * *', current_task: 'TikTok content scheduling' },
  { id: 'jarvis', name: 'JARVIS', role: 'Orchestrator', avatar: '🤖', status: 'working', capabilities: ['orchestration', 'analytics', 'research'], apps: ['all'], schedule: 'Multiple', current_task: 'Studio orchestration' },
  { id: 'rc-analytics', name: 'RC Analytics', role: 'Analyst', avatar: '📊', status: 'working', capabilities: ['analytics', 'revenue', 'revenuecat'], apps: ['cherry', 'worldcup'], schedule: '0 7,9 * * *', current_task: 'RevenueCat metrics' },
  { id: 'auto-improver', name: 'Auto-Improver', role: 'Optimizer', avatar: '🔄', status: 'working', capabilities: ['optimization', 'skill-extraction'], apps: ['all'], schedule: 'Every 6 hours', current_task: 'Self-improvement loop' },
  { id: 'research-agent', name: 'Researcher', role: 'Researcher', avatar: '🔬', status: 'idle', capabilities: ['research', 'validation', 'competitor-analysis'], apps: ['all'], schedule: 'Monday 13:00', current_task: null },
  { id: 'onboarding-agent', name: 'Onboarding', role: 'Optimizer', avatar: '🎯', status: 'idle', capabilities: ['onboarding', 'analytics'], apps: ['unbloom', 'held', 'worldcup'], schedule: 'Monday 12:00', current_task: null },
  { id: 'content-feedback', name: 'Content Review', role: 'Analyst', avatar: '📈', status: 'idle', capabilities: ['content', 'analytics'], apps: ['cherry'], schedule: 'Friday 10:00', current_task: null },
];

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split("/").pop();
    if (id && id !== "agents") {
      const agent = AGENTS.find((a: any) => a.id === id);
      if (!agent) return NextResponse.json({ error: "Agent not found" }, { status: 404 });
      const agentObj = { ...agent, tasks: [] };
      return NextResponse.json(agentObj);
    }
    return NextResponse.json(AGENTS);
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
