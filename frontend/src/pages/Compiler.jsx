import { useState, useEffect } from 'react';
import { Terminal, Play, Code2, ChevronRight, Award, Search, Layout, Plus, Cpu, Rocket, Sparkles, Hash } from 'lucide-react';
import { interviewService } from '../services/api';

const Compiler = () => {
    const [code, setCode] = useState('// Welcome to Preparation AI IDE\n\nfunction solve() {\n  console.log("System initialization complete...");\n}\n\nsolve();');
    const [language, setLanguage] = useState('javascript');
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [selectedQuestion, setSelectedQuestion] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const topic = params.get('topic');
        if (topic) setSearchTerm(topic);
    }, []);

    const codingQuestions = [
        { id: 1, title: "Two Sum", difficulty: "Easy", domain: "Data Structures", company: "Google", desc: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.", testCase: "Input: nums = [2,7,11,15], target = 9 | Output: [0,1]" },
        { id: 2, title: "Longest Substring", difficulty: "Medium", domain: "Algorithms", company: "Meta", desc: "Find the length of the longest substring without repeating characters.", testCase: "Input: s = 'abcabcbb' | Output: 3" },
        { id: 3, title: "Merge K Sorted Lists", difficulty: "Hard", domain: "Data Structures", company: "Amazon", desc: "Merge k sorted linked lists into one sorted linked list.", testCase: "Input: lists = [[1,4,5],[1,3,4],[2,6]] | Output: [1,1,2,3,4,4,5,6]" },
        { id: 4, title: "Reverse Linked List", difficulty: "Easy", domain: "Data Structures", company: "Microsoft", desc: "Reverse a singly linked list and return the head.", testCase: "Input: head = [1,2,3,4,5] | Output: [5,4,3,2,1]" },
        { id: 5, title: "Valid Parentheses", difficulty: "Easy", domain: "Data Structures", company: "Apple", desc: "Determine if the input string has valid matching brackets.", testCase: "Input: s = '()[]{}' | Output: true" },
    ];

    const allQuestions = [...codingQuestions];
    for(let i=6; i<=50; i++) {
        allQuestions.push({
            id: i,
            title: `MNC Challenge #${i}: ${['Optimization', 'Dynamic Programming', 'Graph Theory', 'Logic'][i % 4]}`,
            difficulty: i % 3 === 0 ? "Hard" : (i % 2 === 0 ? "Medium" : "Easy"),
            domain: ['Data Structures', 'Algorithms', 'JavaScript', 'Java', 'Python'][i % 5],
            company: ['Google', 'Meta', 'Amazon', 'Microsoft', 'NVIDIA', 'Netflix'][i % 6],
            desc: "A high-frequency interview challenge focused on computational efficiency and clean architectural implementation.",
            testCase: "Standard competitive programming constraints apply."
        });
    }

    const filteredQuestions = allQuestions.filter(q => 
        q.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        q.domain.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.company.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const runCode = async () => {
        setIsRunning(true);
        setOutput('> Initializing MNC target environment...\n> Compiling source...\n');
        try {
            const data = await interviewService.executeCode(code, language);
            setOutput(prev => prev + data.output);
        } catch (err) {
            setOutput('> ERROR: Communication failure with execution engine.');
        } finally {
            setIsRunning(false);
        }
    };

    const handleLanguageChange = (lang) => {
        setLanguage(lang);
        const templates = {
            javascript: '// High-Performance JavaScript environment\nfunction solve() {\n  // Implement logic here\n}',
            python: '# Professional Python 3.x environment\ndef solve():\n    # Implement logic here\n    pass',
            java: '// Java 17 Enterprise Standard\npublic class Main {\n    public static void main(String[] args) {\n        // Code goes here\n    }\n}',
            cpp: '// C++ 20 Modern Standards\n#include <iostream>\nusing namespace std;\n\nint main() {\n    return 0;\n}'
        };
        setCode(templates[lang]);
    };

    return (
        <div style={{ marginTop: 'var(--nav-height)', height: 'calc(100vh - var(--nav-height))', padding: '1.5rem', overflow: 'hidden' }} className="fade-in">
            <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '1.5rem', height: '100%', maxWidth: '1800px', margin: '0 auto' }}>
                
                {/* Problem Library */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                    <div style={{ padding: '2rem', borderBottom: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.01)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                            <div style={{ background: 'var(--primary-gradient)', padding: '8px', borderRadius: '10px' }}><Cpu size={20} color="white" /></div>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Problem <span className="gradient-text">Matrix</span></h2>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                            <input 
                                type="text" 
                                placeholder="Search MNC challenges..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ paddingLeft: '3rem', width: '100%', background: 'var(--bg-surface)', border: '1px solid var(--border-color)', height: '48px' }}
                            />
                        </div>
                    </div>

                    <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }} className="custom-scrollbar">
                        {filteredQuestions.map(q => (
                            <div 
                                key={q.id} 
                                onClick={() => setSelectedQuestion(q)}
                                className={`problem-item ${selectedQuestion?.id === q.id ? 'active' : ''}`}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.05em' }}>{q.company}</span>
                                    <div className={`mini-tag ${q.difficulty.toLowerCase()}`}>{q.difficulty}</div>
                                </div>
                                <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', fontWeight: 600 }}>{q.title}</h4>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{q.domain}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* IDE Workspace */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', overflow: 'hidden' }}>
                    
                    {/* Active Header */}
                    <div className="glass-card" style={{ padding: '1.5rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(99, 102, 241, 0.03)' }}>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                                <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>{selectedQuestion ? selectedQuestion.title : "Initialization Required"}</h2>
                                {selectedQuestion && <span className="tag tag-success">{selectedQuestion.company} Official</span>}
                            </div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{selectedQuestion ? selectedQuestion.desc : "Select a technical challenge from the repository to begin implementation."}</p>
                        </div>
                        <div className="desktop-only" style={{ marginLeft: '4rem' }}>
                            <Rocket size={40} className="glow-icon" style={{ opacity: 0.2 }} />
                        </div>
                    </div>

                    {/* Editor Space */}
                    <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden', minHeight: 0 }}>
                        <div style={{ padding: '1rem 2rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.01)' }}>
                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <select 
                                    value={language} 
                                    onChange={(e) => handleLanguageChange(e.target.value)}
                                    className="lang-select"
                                >
                                    <option value="javascript">JavaScript V8</option>
                                    <option value="python">Python 3.10</option>
                                    <option value="java">JDK 17</option>
                                    <option value="cpp">C++ 20</option>
                                </select>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-dim)', fontSize: '0.8rem', fontWeight: 600 }}>
                                    <div className="pulse-dot"></div> SYNCED TO MNC STANDARDS
                                </div>
                            </div>
                            <button 
                                onClick={runCode} 
                                disabled={isRunning}
                                className="btn btn-primary" 
                                style={{ padding: '10px 24px' }}
                            >
                                {isRunning ? "EXEUCTING..." : <><Play size={18} fill="white" /> DEPLOY CODE</>}
                            </button>
                        </div>
                        
                        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                            <textarea 
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                className="code-editor-area"
                                spellCheck="false"
                            />
                        </div>
                    </div>

                    {/* Professional Console */}
                    <div className="glass-card console-box" style={{ height: '220px', display: 'flex', flexDirection: 'column', padding: 0, borderTop: '2px solid var(--primary)' }}>
                        <div style={{ padding: '0.75rem 2rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.2)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--primary)' }}>
                                <Terminal size={16} /> SYSTEM CONSOLE
                            </div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>UTF-8 | STDOUT</div>
                        </div>
                        <div className="console-content">
                            <pre style={{ margin: 0 }}>{output || "Waiting for execution telemetry..."}</pre>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .problem-item { 
                    padding: 1.25rem; 
                    border-radius: 12px; 
                    cursor: pointer; 
                    margin-bottom: 1rem; 
                    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1); 
                    border: 1px solid transparent; 
                    background: rgba(255,255,255,0.02);
                }
                .problem-item:hover { background: rgba(255,255,255,0.05); transform: translateX(5px); border-color: rgba(255,255,255,0.1); }
                .problem-item.active { background: rgba(99, 102, 241, 0.1); border-color: var(--primary); }
                
                .mini-tag { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; padding: 2px 8px; border-radius: 4px; }
                .mini-tag.easy { color: var(--success); background: rgba(16, 185, 129, 0.1); }
                .mini-tag.medium { color: var(--warning); background: rgba(245, 158, 11, 0.1); }
                .mini-tag.hard { color: var(--error); background: rgba(239, 68, 68, 0.1); }
                
                .lang-select { background: var(--bg-surface); border: 1px solid var(--border-color); color: white; padding: 6px 12px; border-radius: 8px; font-weight: 600; outline: none; }
                
                .code-editor-area {
                    width: 100%;
                    height: 100%;
                    background: #020617;
                    color: #94a3b8;
                    border: none;
                    padding: 2rem;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 1rem;
                    line-height: 1.6;
                    resize: none;
                    outline: none;
                }
                
                .console-content { flex: 1; padding: 1.5rem 2rem; background: #010413; color: #10b981; font-family: 'JetBrains Mono', monospace; font-size: 0.9rem; overflowY: auto; }
                
                .pulse-dot { width: 8px; height: 8px; background: var(--success); border-radius: 50%; box-shadow: 0 0 10px var(--success); animation: pulse 2s infinite; }
                @keyframes pulse { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }
                
                .glow-icon { filter: drop-shadow(0 0 10px var(--primary)); }
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default Compiler;
