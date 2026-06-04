import React, { memo } from "react";
import { Handle, Position, NodeProps, Node } from "@xyflow/react";
import { BookOpen, Clock, CheckCircle2 } from "lucide-react";
import { RoadmapNode, Resource } from "@/types";

export type CustomNodeType = Node<Record<string, unknown>, 'custom'>;

const CustomNode = ({ data, isConnectable }: NodeProps<CustomNodeType>) => {
  const nodeData = data as unknown as (RoadmapNode & {
    resources: Resource[];
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "bg-green-100 text-green-700 border-green-200";
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "hard":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getSourceColor = (source: string) => {
    const s = source?.toLowerCase() || '';
    if (s.includes('youtube')) return 'bg-red-100 text-red-700 border-red-200';
    if (s.includes('arxiv')) return 'bg-orange-100 text-orange-700 border-orange-200';
    if (s.includes('tavily')) return 'bg-teal-100 text-teal-700 border-teal-200';
    if (s.includes('medium')) return 'bg-neutral-800 text-white border-neutral-700';
    if (s.includes('github')) return 'bg-slate-800 text-white border-slate-700';
    return 'bg-blue-100 text-blue-700 border-blue-200';
  };

  return (
    <div className="group relative">
      {/* Node itself - Only shows name */}
      <div className="glass-panel min-w-[200px] max-w-[250px] rounded-full px-6 py-4 shadow-md border-2 border-indigo-200 bg-white/90 text-center cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 hover:border-indigo-500">
        <Handle type="target" position={Position.Top} isConnectable={isConnectable} className="w-3 h-3 border-2 border-indigo-500 bg-white" />
        <h3 className="font-bold text-slate-800 text-base leading-tight group-hover:text-indigo-600 transition-colors">
          {nodeData.title}
        </h3>
        <Handle type="source" position={Position.Bottom} isConnectable={isConnectable} className="w-3 h-3 border-2 border-indigo-500 bg-white" />
      </div>

      {/* Hover Popover */}
      <div className="absolute top-[110%] left-1/2 -translate-x-1/2 w-[420px] bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-slate-200/60 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[100] pointer-events-none group-hover:pointer-events-auto transform group-hover:translate-y-1">
        
        {/* Header */}
        <div className="flex justify-between items-start mb-4 border-b border-slate-100 pb-3">
          <h3 className="font-extrabold text-slate-800 text-xl leading-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            {nodeData.title}
          </h3>
        </div>
        
        {/* Description & Badges */}
        <p className="text-sm text-slate-600 mb-4 font-medium leading-relaxed">{nodeData.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-5">
          <span className={`text-xs px-3 py-1.5 rounded-full font-bold border shadow-sm ${getDifficultyColor(nodeData.difficulty)}`}>
            {nodeData.difficulty}
          </span>
          <span className="text-xs px-3 py-1.5 rounded-full font-bold border bg-indigo-50 text-indigo-700 border-indigo-100 flex items-center gap-1.5 shadow-sm">
            <Clock className="w-3.5 h-3.5" /> {nodeData.estimated_hours} Hours
          </span>
        </div>

        {/* Concepts Grid */}
        {nodeData.concepts?.length > 0 && (
          <div className="mb-5">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Related Concepts</h4>
            <div className="flex flex-wrap gap-1.5">
              {nodeData.concepts.map((c, i) => (
                <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md text-[11px] font-semibold border border-slate-200/60">
                  {c}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Deliverables */}
        <div className="bg-gradient-to-br from-slate-50 to-indigo-50/30 rounded-xl p-3.5 border border-indigo-100/50 mb-5 shadow-sm">
          <h4 className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" /> Deliverable
          </h4>
          <p className="text-sm text-slate-700 font-semibold">{nodeData.deliverable}</p>
        </div>

        {/* Resources */}
        {nodeData.resources?.length > 0 && (
          <div className="border-t border-slate-100 pt-4">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Recommended Resources</h4>
            <div className="space-y-2.5 max-h-[180px] overflow-y-auto custom-scrollbar pr-2">
              {nodeData.resources.map((res, i) => (
                <a 
                  key={i} 
                  href={res.url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all group/res"
                >
                  <div className="mt-0.5">
                    {res.resource_type === 'video' ? (
                      <div className="p-1.5 bg-red-100 text-red-600 rounded-lg group-hover/res:bg-red-500 group-hover/res:text-white transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      </div>
                    ) : (
                      <div className="p-1.5 bg-blue-100 text-blue-600 rounded-lg group-hover/res:bg-blue-500 group-hover/res:text-white transition-colors">
                        <BookOpen className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-800 truncate group-hover/res:text-indigo-600 transition-colors">{res.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 mb-1.5 truncate">{res.summary}</p>
                    <div className="flex gap-1.5">
                      <span className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md border shadow-sm ${getSourceColor(res.source)}`}>
                        {res.source}
                      </span>
                      {(res.resource_type === 'video' || (res.url && res.url.includes('youtube.com'))) && (
                        <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md border shadow-sm bg-red-100 text-red-700 border-red-200">
                          YOUTUBE
                        </span>
                      )}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(CustomNode);
