import React, { useEffect, useRef, useState } from 'react';
import { Share2, ZoomIn, ZoomOut, RefreshCw, Info, Layers, CheckCircle2, Sparkles } from 'lucide-react';
import { GraphNode, GraphLink } from '../types/innovation';
import { mockGraphNodes, mockGraphLinks } from '../services/innovationMockData';

export const InnovationGraphView: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [nodes, setNodes] = useState<GraphNode[]>([]);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [filterType, setFilterType] = useState<string>('All');
  const [zoomLevel, setZoomLevel] = useState<number>(1.0);

  useEffect(() => {
    // Initialize node positions in a circle layout
    const width = 800;
    const height = 500;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = 180;

    const initializedNodes: GraphNode[] = mockGraphNodes.map((node, index) => {
      const angle = (index / mockGraphNodes.length) * 2 * Math.PI;
      return {
        ...node,
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
        vx: 0,
        vy: 0,
      };
    });

    setNodes(initializedNodes);
    setSelectedNode(initializedNodes[1]); // Default to AI Crop Disease Detection
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || nodes.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(zoomLevel, zoomLevel);

      // Draw Links
      mockGraphLinks.forEach((link) => {
        const sourceNode = nodes.find((n) => n.id === link.source);
        const targetNode = nodes.find((n) => n.id === link.target);

        if (sourceNode && targetNode && sourceNode.x && sourceNode.y && targetNode.x && targetNode.y) {
          ctx.beginPath();
          ctx.moveTo(sourceNode.x, sourceNode.y);
          ctx.lineTo(targetNode.x, targetNode.y);
          ctx.strokeStyle = 'rgba(59, 130, 246, 0.35)';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Link relation text
          const midX = (sourceNode.x + targetNode.x) / 2;
          const midY = (sourceNode.y + targetNode.y) / 2;
          ctx.font = '9px Inter';
          ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
          ctx.fillText(link.relation, midX - 15, midY - 5);
        }
      });

      // Draw Nodes
      nodes.forEach((node) => {
        if (!node.x || !node.y) return;
        const isSelected = selectedNode?.id === node.id;
        const isFilteredOut = filterType !== 'All' && node.type !== filterType;

        ctx.beginPath();
        ctx.arc(node.x, node.y, isSelected ? 22 : 16, 0, 2 * Math.PI);
        ctx.fillStyle = isFilteredOut ? '#1e293b' : node.color || '#3b82f6';
        ctx.shadowColor = isSelected ? node.color || '#06b6d4' : 'transparent';
        ctx.shadowBlur = isSelected ? 20 : 0;
        ctx.fill();
        ctx.lineWidth = isSelected ? 3 : 1;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        // Node Label Text
        ctx.shadowBlur = 0;
        ctx.font = isSelected ? 'bold 11px Inter' : '10px Inter';
        ctx.fillStyle = isFilteredOut ? '#64748b' : '#f8fafc';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, node.x, node.y + (isSelected ? 36 : 30));
      });

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [nodes, selectedNode, filterType, zoomLevel]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = (e.clientX - rect.left) / zoomLevel;
    const clickY = (e.clientY - rect.top) / zoomLevel;

    const clicked = nodes.find((node) => {
      if (!node.x || !node.y) return false;
      const dx = node.x - clickX;
      const dy = node.y - clickY;
      return Math.sqrt(dx * dx + dy * dy) <= 25;
    });

    if (clicked) {
      setSelectedNode(clicked);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-[#0f1420] rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold">
          <Share2 className="w-3.5 h-3.5" />
          <span>Multi-Dimensional Knowledge Graph</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Innovation Knowledge Graph</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Visualizing connected innovation ecosystems: Ideas ↔ Students ↔ Colleges ↔ Companies ↔ Challenges ↔ Investors.
        </p>

        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-800 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Entity Filter:</span>
            {['All', 'Student', 'Project', 'College', 'Company', 'Challenge', 'Investor'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  filterType === type
                    ? 'bg-cyan-500 text-[#07090e] font-bold'
                    : 'bg-[#07090e] text-slate-400 hover:text-slate-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.1))}
              className="p-2 rounded-lg bg-[#07090e] text-slate-300 hover:bg-slate-800 border border-slate-800"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.1))}
              className="p-2 rounded-lg bg-[#07090e] text-slate-300 hover:bg-slate-800 border border-slate-800"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Graph Visualizer + Node Drawer Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas Workspace */}
        <div className="lg:col-span-2 bg-[#07090e] rounded-3xl p-4 border border-slate-800 flex items-center justify-center relative overflow-hidden">
          <canvas
            ref={canvasRef}
            width={800}
            height={500}
            onClick={handleCanvasClick}
            className="cursor-pointer w-full h-[500px]"
          />
        </div>

        {/* Selected Node Details Drawer */}
        <div className="bg-[#0f1420] rounded-3xl p-6 border border-slate-800 space-y-4">
          {selectedNode ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-bold border border-cyan-500/20">
                  {selectedNode.type} Node
                </span>
                <span className="text-[10px] font-mono text-slate-400">{selectedNode.id}</span>
              </div>

              <h2 className="text-xl font-extrabold text-white">{selectedNode.label}</h2>
              <p className="text-xs text-slate-300">{selectedNode.subtext}</p>

              {/* Connected Relationships */}
              <div className="bg-[#07090e] p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                <span className="text-slate-400 font-bold uppercase tracking-wider block text-[10px]">
                  Graph Relationships:
                </span>
                <div className="space-y-1 text-slate-200">
                  {mockGraphLinks
                    .filter((l) => l.source === selectedNode.id || l.target === selectedNode.id)
                    .map((l, idx) => (
                      <div key={idx} className="flex items-center justify-between text-[11px]">
                        <span className="font-mono text-cyan-400">{l.relation}</span>
                        <span className="text-slate-400">
                          {l.source === selectedNode.id ? `-> ${l.target}` : `<- ${l.source}`}
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              <div className="pt-2 text-xs text-slate-400">
                <p>Click any canvas node to inspect ecosystem linkages in real-time.</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs">Click a node on the canvas to inspect.</div>
          )}
        </div>
      </div>
    </div>
  );
};
