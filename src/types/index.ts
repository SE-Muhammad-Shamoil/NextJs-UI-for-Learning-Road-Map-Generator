export interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  estimated_hours: number;
  concepts: string[];
  deliverable: string;
  success_criteria: string[];
  milestone: string | null;
}

export interface RoadmapEdge {
  source: string;
  target: string;
  reason: string;
}

export interface Resource {
  title: string;
  url: string;
  source: string;
  summary: string;
  resource_type: string;
  confidence: number;
}

export interface RoadmapResponse {
  status: string;
  message?: string;
  roadmap?: {
    title: string;
    nodes: RoadmapNode[];
    edges: RoadmapEdge[];
    resources: Record<string, Resource[]>;
  } | null;
  metadata: {
    iterations: number;
    duration_seconds: number;
    generated_at: string;
  };
}

export interface GenerateRoadmapPayload {
  goal: string;
  weekly_hours: number;
  deadline_months: number;
  experience_level: string;
  experience_description: string;
  interests: string;
  learning_objectives: string[];
}
