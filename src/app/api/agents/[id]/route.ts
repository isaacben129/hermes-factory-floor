import { NextResponse } from "next/server";

const AGENTS: Record<string, any> = {
  'cherry-social': { id: 'cherry-social', name: 'Cherry Social', role: 'Marketer', avatar: '🍒', status: 'working', capabilities: ['content', 'social', 'tiktok'], apps: ['cherry'], schedule: '0 9,13,20 * * *', current_task: 'TikTok content scheduling' },
  'jarvis': { id: 'jarvis', name: 'JARVIS', role: 'Orchestrator', avatar: '🤖', status: 'working', capabilities: ['orchestration', 'analytics', 'research'], apps: ['all'], schedule: 'Multiple', current_task: 'Studio orchestration' },
  'rc-analytics': { id: 'rc-analytics', name: 'RC Analytics', role: 'Analyst', avatar: '📊', status: 'working', capabilities: ['analytics', 'revenue', 'revenuecat'], apps: ['cherry', 'worldcup'], schedule: '0 7,9 * * *', current_task: 'RevenueCat metrics' },
  'auto-improver': { id: 'auto-improver', name: 'Auto-Improver', role: 'Optimizer', avatar: '🔄', status: 'working', capabilities: ['optimization', 'skill-extraction'], apps: ['all'], schedule: 'Every 6 hours', current_task: 'Self-improvement loop' },
  'research-agent': { id: 'research-agent', name: 'Researcher', role: 'Researcher', avatar: '🔬', status: 'idle', capabilities: ['research', 'validation', 'competitor-analysis'], apps: ['all'], schedule: 'Monday 13:00', current_task: null },
  'onboarding-agent': { id: 'onboarding-agent', name: 'Onboarding', role: 'Optimizer', avatar: '🎯', status: 'idle', capabilities: ['onboarding', 'analytics'], apps: ['unbloom', 'held', 'worldcup'], schedule: 'Monday 12:00', current_task: null },
  'content-feedback': { id: 'content-feedback', name: 'Content Review', role: 'Analyst', avatar: '📈', status: 'idle', capabilities: ['content', 'analytics'], apps: ['cherry'], schedule: 'Friday 10:00', current_task: null },
};

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split("/").pop();
    if (!id) return NextResponse.json({ error: "No ID provided" }, { status: 400 });
    const agent = AGENTS[id];
    if (!agent) return NextResponse.json({ error: "Agent not found" }, { status: 404 });
    return NextResponse.json({ ...agent, tasks: [] });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
