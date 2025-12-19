"use client";

import { useState, useCallback } from 'react';
import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    Node,
    Edge
} from 'reactflow';
import 'reactflow/dist/style.css';
import { motion } from 'framer-motion';
import { Terminal, Database, Layers, Share2, Download } from 'lucide-react';
import { generateArchitecture, ArchitectureResult } from '@/lib/generator';
import { cn } from '@/lib/utils';

const nodeTypes = {}; // Default nodes are fine for now

export default function Generator() {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [result, setResult] = useState<ArchitectureResult | null>(null);
    const [activeTab, setActiveTab] = useState<'diagram' | 'stack' | 'schema' | 'features'>('diagram');

    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    const handleGenerate = async () => {
        if (!prompt.trim()) return;
        setIsGenerating(true);

        // Simulate AI delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        const arch = generateArchitecture(prompt);
        setResult(arch);
        setNodes(arch.nodes);
        setEdges(arch.edges);
        setIsGenerating(false);
    };

    return (
        <div className="w-full max-w-6xl mx-auto p-6 space-y-8">
            {/* Input Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-8 rounded-2xl"
            >
                <h2 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                    Describe your project
                </h2>
                <div className="relative">
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., A real-time chat application like WhatsApp with video calling and end-to-end encryption..."
                        className="w-full h-32 bg-secondary/50 border border-white/10 rounded-xl p-4 text-lg focus:ring-2 focus:ring-primary focus:outline-none transition-all resize-none"
                    />
                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating || !prompt}
                        className={cn(
                            "absolute bottom-4 right-4 px-6 py-2 rounded-lg font-semibold transition-all duration-300",
                            isGenerating
                                ? "bg-secondary text-muted-foreground cursor-not-allowed"
                                : "bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-primary/25"
                        )}
                    >
                        {isGenerating ? (
                            <span className="flex items-center gap-2">
                                <span className="animate-spin">⚡</span> Generating...
                            </span>
                        ) : (
                            "Generate Architecture"
                        )}
                    </button>
                </div>
            </motion.div>

            {/* Results Section */}
            {result && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-panel rounded-2xl overflow-hidden min-h-[600px] flex flex-col"
                >
                    {/* Tabs */}
                    <div className="flex border-b border-white/10">
                        <button
                            onClick={() => setActiveTab('diagram')}
                            className={cn(
                                "flex items-center gap-2 px-6 py-4 transition-colors",
                                activeTab === 'diagram' ? "bg-white/5 text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <Share2 size={18} /> Diagram
                        </button>
                        <button
                            onClick={() => setActiveTab('stack')}
                            className={cn(
                                "flex items-center gap-2 px-6 py-4 transition-colors",
                                activeTab === 'stack' ? "bg-white/5 text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <Layers size={18} /> Tech Stack
                        </button>
                        <button
                            onClick={() => setActiveTab('features')}
                            className={cn(
                                "flex items-center gap-2 px-6 py-4 transition-colors",
                                activeTab === 'features' ? "bg-white/5 text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <Terminal size={18} /> Features
                        </button>
                        <button
                            onClick={() => setActiveTab('schema')}
                            className={cn(
                                "flex items-center gap-2 px-6 py-4 transition-colors",
                                activeTab === 'schema' ? "bg-white/5 text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <Database size={18} /> Schema
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 bg-black/20 relative">
                        {activeTab === 'diagram' && (
                            <div className="h-[600px] w-full">
                                <ReactFlow
                                    nodes={nodes}
                                    edges={edges}
                                    onNodesChange={onNodesChange}
                                    onEdgesChange={onEdgesChange}
                                    nodeTypes={nodeTypes}
                                    fitView
                                    className="bg-slate-900/50"
                                >
                                    <Background color="#475569" gap={16} />
                                    <Controls />
                                    <MiniMap style={{ background: '#1e293b' }} nodeColor="#475569" />
                                </ReactFlow>
                            </div>
                        )}

                        {activeTab === 'stack' && (
                            <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {result.stack.map((tech, i) => (
                                    <motion.div
                                        key={tech}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="p-4 bg-secondary/50 border border-white/5 rounded-xl flex items-center gap-3"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-primary" />
                                        <span className="font-medium">{tech}</span>
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'features' && (
                            <div className="p-8">
                                <h3 className="text-xl font-semibold mb-6 text-blue-300">Key Architectural Features</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {result.features?.map((feature, i) => (
                                        <motion.div
                                            key={feature}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="p-4 bg-emerald-900/20 border border-emerald-500/30 rounded-xl flex items-center gap-3"
                                        >
                                            <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                            <span className="font-medium text-emerald-100">{feature}</span>
                                        </motion.div>
                                    ))}
                                    {(!result.features || result.features.length === 0) && (
                                        <p className="text-muted-foreground">No specific features detected.</p>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'schema' && (
                            <div className="p-8 h-[600px] overflow-auto">
                                <pre className="font-mono text-sm text-blue-300 bg-slate-950 p-6 rounded-xl border border-white/10">
                                    {result.schema || "// No schema generated for this architecture"}
                                </pre>
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </div>
    );
}
