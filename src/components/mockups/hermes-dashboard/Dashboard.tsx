import React, { useState } from "react";
import {
  Activity,
  ArrowRight,
  ChevronRight,
  Cpu,
  GripVertical,
  KeyRound,
  Play,
  Plus,
  RotateCcw,
  Server,
  Square,
  Zap,
  MoreVertical,
  CheckCircle2,
  AlertCircle,
  Clock,
  Link as LinkIcon
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";

export function Dashboard() {
  const [chainMode, setChainMode] = useState<"default" | "chain">("chain");
  const [isServiceRunning, setIsServiceRunning] = useState(true);
  const [bootEnabled, setBootEnabled] = useState(true);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="flex h-14 items-center px-6 gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-[0_0_15px_rgba(0,229,255,0.4)]">
              <Zap className="h-5 w-5" />
            </div>
            <span className="font-bold text-lg tracking-tight">Hermes</span>
          </div>
          
          <nav className="ml-auto flex items-center gap-1">
            <Button variant="ghost" size="sm" className="text-primary bg-primary/10 hover:bg-primary/20 font-medium">Status</Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">Models</Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">Profiles</Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">Usage</Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">Config</Button>
          </nav>
        </div>
      </header>

      <main className="p-6 max-w-7xl mx-auto space-y-8 pb-20">
        {/* Service Status Overview */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold tracking-tight flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Service Overview
            </h2>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-8 gap-2 bg-card/30 border-border/50 hover:bg-secondary/50">
                <RotateCcw className="h-3.5 w-3.5" />
                Check for updates
              </Button>
              <Button
                variant="outline"
                size="sm"
                className={`h-8 gap-2 border-border/50 ${bootEnabled ? 'bg-primary/10 border-primary/40 text-primary hover:bg-primary/20' : 'bg-card/30 text-muted-foreground hover:bg-secondary/50 hover:text-foreground'}`}
                onClick={() => setBootEnabled((v) => !v)}
              >
                <CheckCircle2 className={`h-3.5 w-3.5 ${bootEnabled ? '' : 'opacity-40'}`} />
                {bootEnabled ? 'Disable on Boot' : 'Enable on Boot'}
              </Button>
              <div className="flex bg-secondary/30 p-1 rounded-md border border-border/30">
                <Button 
                  variant={isServiceRunning ? "default" : "ghost"} 
                  size="sm" 
                  className={`h-7 px-3 gap-1.5 ${isServiceRunning ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_10px_rgba(0,229,255,0.3)]' : 'text-muted-foreground hover:text-foreground'}`}
                  onClick={() => setIsServiceRunning(true)}
                >
                  <Play className="h-3.5 w-3.5" />
                  Start
                </Button>
                <Button 
                  variant={!isServiceRunning ? "destructive" : "ghost"} 
                  size="sm" 
                  className={`h-7 px-3 gap-1.5 ${!isServiceRunning ? 'shadow-[0_0_10px_rgba(255,50,50,0.3)]' : 'text-muted-foreground hover:text-destructive hover:bg-destructive/10'}`}
                  onClick={() => setIsServiceRunning(false)}
                >
                  <Square className="h-3.5 w-3.5" />
                  Stop
                </Button>
                <Button variant="ghost" size="sm" className="h-7 px-3 gap-1.5 text-muted-foreground hover:text-foreground">
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restart
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-card/30 border-border/50 backdrop-blur-sm overflow-hidden relative group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <CardHeader className="pb-2 pt-4 px-4">
                <CardDescription className="text-xs uppercase tracking-wider font-semibold text-muted-foreground/70">Status</CardDescription>
                <CardTitle className="text-2xl flex items-center gap-3">
                  {isServiceRunning ? (
                    <><span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-primary shadow-[0_0_8px_rgba(0,229,255,0.8)]"></span></span> Running</>
                  ) : (
                    <><span className="relative flex h-3 w-3"><span className="relative inline-flex rounded-full h-3 w-3 bg-destructive shadow-[0_0_8px_rgba(255,50,50,0.8)]"></span></span> Stopped</>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground mt-2 border-t border-border/30 pt-3">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    Uptime
                  </span>
                  <span className="text-foreground font-mono text-xs">2d 14h 32m</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/30 border-border/50 backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <CardHeader className="pb-2 pt-4 px-4">
                <CardDescription className="text-xs uppercase tracking-wider font-semibold text-muted-foreground/70">Active Model</CardDescription>
                <CardTitle className="text-lg font-mono truncate text-blue-100 mt-1">qwen/qwen3-coder</CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <div className="flex flex-col gap-2 mt-2 border-t border-border/30 pt-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground">Provider</span>
                    <span className="text-foreground flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-blue-400"></span> openrouter</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground">API Mode</span>
                    <span className="text-foreground font-mono">chat_completions</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/30 border-border/50 backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <CardHeader className="pb-2 pt-4 px-4">
                <CardDescription className="text-xs uppercase tracking-wider font-semibold text-muted-foreground/70">System</CardDescription>
                <div className="flex items-baseline gap-1 mt-1">
                  <CardTitle className="text-3xl">184</CardTitle>
                  <span className="text-sm text-muted-foreground font-mono">MB</span>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <div className="flex flex-col gap-2 mt-1 border-t border-border/30 pt-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground">PID</span>
                    <span className="font-mono text-foreground">12847</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground">Version</span>
                    <span className="font-mono text-foreground">v0.4.2</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card/30 border-border/50 backdrop-blur-sm relative overflow-hidden group md:col-span-1">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <CardHeader className="pb-2 pt-4 px-4">
                <CardDescription className="text-xs uppercase tracking-wider font-semibold text-muted-foreground/70 flex justify-between">
                  <span>Active Channels</span>
                  <span className="text-primary font-mono bg-primary/10 px-1.5 py-0.5 rounded">3</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="px-4 pb-4 h-full">
                <div className="flex flex-col gap-2 mt-2">
                  <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5 justify-start py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary mr-2"></span> openrouter
                  </Badge>
                  <Badge variant="outline" className="border-border/50 text-muted-foreground justify-start py-1 hover:border-foreground/30 hover:text-foreground transition-colors">
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground mr-2"></span> openai
                  </Badge>
                  <Badge variant="outline" className="border-border/50 text-muted-foreground justify-start py-1 hover:border-foreground/30 hover:text-foreground transition-colors">
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground mr-2"></span> anthropic
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Model Chain Configuration */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight flex items-center gap-2">
                <LinkIcon className="h-5 w-5 text-primary" />
                Routing Chain
              </h2>
              <p className="text-sm text-muted-foreground mt-1">Configure fallback routing sequence for high availability.</p>
            </div>
            
            <div className="flex items-center gap-3 bg-secondary/30 p-1.5 rounded-lg border border-border/30">
              <div className="flex items-center gap-3 px-2">
                <span className={`text-sm font-medium transition-colors ${chainMode === 'default' ? 'text-foreground' : 'text-muted-foreground'}`}>Default</span>
                <Switch 
                  checked={chainMode === 'chain'} 
                  onCheckedChange={(c) => setChainMode(c ? 'chain' : 'default')}
                  className="data-[state=checked]:bg-primary shadow-sm"
                />
                <span className={`text-sm font-medium transition-colors ${chainMode === 'chain' ? 'text-primary shadow-[0_0_10px_rgba(0,229,255,0.2)]' : 'text-muted-foreground'}`}>Chain</span>
              </div>
            </div>
          </div>

          <Card className="border-border/50 bg-card/30 overflow-hidden backdrop-blur-sm shadow-sm">
            {chainMode === 'chain' ? (
              <>
                <div className="p-0">
                  <Table>
                    <TableHeader className="bg-secondary/30 border-b border-border/50">
                      <TableRow className="border-none hover:bg-transparent">
                        <TableHead className="w-[40px] px-2"></TableHead>
                        <TableHead className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Priority</TableHead>
                        <TableHead className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Provider</TableHead>
                        <TableHead className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Model ID</TableHead>
                        <TableHead className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Auth</TableHead>
                        <TableHead className="text-xs uppercase tracking-wider font-semibold text-muted-foreground text-center">Retry on Limit</TableHead>
                        <TableHead className="text-right px-4"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {/* Row 1 */}
                      <TableRow className="border-b border-border/30 hover:bg-secondary/20 transition-colors group relative">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                        <TableCell className="px-2">
                          <GripVertical className="h-4 w-4 text-muted-foreground/30 cursor-grab hover:text-foreground mx-auto" />
                        </TableCell>
                        <TableCell>
                          <div className="font-medium flex items-center gap-2">
                            <span className="bg-primary/20 text-primary text-[10px] px-1.5 py-0.5 rounded font-mono font-bold border border-primary/20">1</span>
                            Primary Coder
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-sm text-foreground/80">
                            <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_5px_rgba(96,165,250,0.5)]"></span>
                            OpenRouter
                          </div>
                        </TableCell>
                        <TableCell><span className="font-mono text-[11px] text-blue-100 bg-secondary/50 border border-border/50 px-2 py-1 rounded">qwen/qwen3-coder</span></TableCell>
                        <TableCell>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-mono bg-background/50 px-2 py-1 rounded border border-border/30">
                                <KeyRound className="h-3 w-3 text-primary/70" />
                                sk-or-v1-••••••••f3a2
                              </TooltipTrigger>
                              <TooltipContent className="text-xs bg-popover border-border/50">API Key Configured</TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </TableCell>
                        <TableCell className="text-center">
                          <Switch defaultChecked className="data-[state=checked]:bg-primary/70 scale-75 shadow-sm" />
                        </TableCell>
                        <TableCell className="text-right px-4">
                          <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-secondary"><MoreVertical className="h-4 w-4 text-muted-foreground" /></Button>
                        </TableCell>
                      </TableRow>
                      
                      {/* Row 2 */}
                      <TableRow className="border-b border-border/30 hover:bg-secondary/20 transition-colors group relative">
                        <TableCell className="px-2">
                          <GripVertical className="h-4 w-4 text-muted-foreground/30 cursor-grab hover:text-foreground mx-auto" />
                        </TableCell>
                        <TableCell>
                          <div className="font-medium flex items-center gap-2">
                            <span className="bg-secondary text-muted-foreground text-[10px] px-1.5 py-0.5 rounded font-mono font-bold border border-border/50">2</span>
                            Fallback Fast
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-sm text-foreground/80">
                            <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_5px_rgba(251,191,36,0.5)]"></span>
                            Anthropic
                          </div>
                        </TableCell>
                        <TableCell><span className="font-mono text-[11px] text-amber-100/90 bg-secondary/50 border border-border/50 px-2 py-1 rounded">claude-3-5-haiku-20241022</span></TableCell>
                        <TableCell>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-mono bg-background/50 px-2 py-1 rounded border border-border/30">
                                <KeyRound className="h-3 w-3 text-primary/70" />
                                sk-ant-api03-••••••••8b1c
                              </TooltipTrigger>
                              <TooltipContent className="text-xs bg-popover border-border/50">API Key Configured</TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </TableCell>
                        <TableCell className="text-center">
                          <Switch defaultChecked className="data-[state=checked]:bg-primary/70 scale-75 shadow-sm" />
                        </TableCell>
                        <TableCell className="text-right px-4">
                          <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-secondary"><MoreVertical className="h-4 w-4 text-muted-foreground" /></Button>
                        </TableCell>
                      </TableRow>

                      {/* Row 3 */}
                      <TableRow className="border-none hover:bg-secondary/20 transition-colors group relative">
                        <TableCell className="px-2">
                          <GripVertical className="h-4 w-4 text-muted-foreground/30 cursor-grab hover:text-foreground mx-auto" />
                        </TableCell>
                        <TableCell>
                          <div className="font-medium flex items-center gap-2">
                            <span className="bg-secondary text-muted-foreground text-[10px] px-1.5 py-0.5 rounded font-mono font-bold border border-border/50">3</span>
                            Last Resort
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-sm text-foreground/80">
                            <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_5px_rgba(59,130,246,0.5)]"></span>
                            Google
                          </div>
                        </TableCell>
                        <TableCell><span className="font-mono text-[11px] text-blue-200/80 bg-secondary/50 border border-border/50 px-2 py-1 rounded">gemini-2.5-flash</span></TableCell>
                        <TableCell>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-mono bg-background/50 px-2 py-1 rounded border border-border/30">
                                <KeyRound className="h-3 w-3 text-primary/70" />
                                AIzaSyC•••••••••••••••••••••z9U
                              </TooltipTrigger>
                              <TooltipContent className="text-xs bg-popover border-border/50">Gemini OAuth Configured</TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </TableCell>
                        <TableCell className="text-center">
                          <Switch className="data-[state=checked]:bg-primary/70 scale-75 shadow-sm" />
                        </TableCell>
                        <TableCell className="text-right px-4">
                          <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-secondary"><MoreVertical className="h-4 w-4 text-muted-foreground" /></Button>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
                
                <div className="p-4 bg-secondary/20 border-t border-border/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="gap-2 bg-background/50 border-border/50 hover:bg-secondary hover:text-foreground">
                      <Plus className="h-3.5 w-3.5" />
                      Add Model
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2 bg-background/50 border-border/50 hover:bg-secondary hover:text-foreground">
                      <Plus className="h-3.5 w-3.5" />
                      From Saved Profile
                    </Button>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm bg-background/30 p-2 rounded-lg border border-border/30">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground text-xs font-medium">Policy:</span>
                      <Select defaultValue="sequential">
                        <SelectTrigger className="h-8 w-[130px] text-xs bg-background/50 border-border/50">
                          <SelectValue placeholder="Select policy" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sequential">Sequential</SelectItem>
                          <SelectItem value="round_robin">Round Robin</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Separator orientation="vertical" className="h-4 bg-border/50 hidden md:block" />
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground text-xs font-medium">Retries/Model:</span>
                      <Input type="number" defaultValue={2} className="h-8 w-14 text-xs text-center font-mono bg-background/50 border-border/50" />
                    </div>
                    <Separator orientation="vertical" className="h-4 bg-border/50 hidden md:block" />
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground text-xs font-medium">Timeout:</span>
                      <div className="relative">
                        <Input type="number" defaultValue={30} className="h-8 w-16 text-xs text-center font-mono bg-background/50 border-border/50 pr-5" />
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-mono">s</span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-12 text-center flex flex-col items-center justify-center">
                <div className="h-12 w-12 rounded-full bg-secondary/50 flex items-center justify-center mb-4 border border-border/50">
                  <Square className="h-5 w-5 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium text-foreground mb-1">Default Mode Active</h3>
                <p className="text-muted-foreground text-sm max-w-md">
                  Only a single model is configured. Fallback routing is disabled. Switch to Chain mode to configure highly available fallback pipelines.
                </p>
                <Button variant="outline" className="mt-6 gap-2" onClick={() => setChainMode('chain')}>
                  <LinkIcon className="h-4 w-4" />
                  Enable Chain Routing
                </Button>
              </div>
            )}
            
            <div className="p-4 border-t border-border/50 bg-background/40 flex justify-end gap-3 backdrop-blur-sm">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">Revert</Button>
              <Button variant="secondary" size="sm" className="bg-secondary hover:bg-secondary/80">Save</Button>
              <Button size="sm" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(0,229,255,0.2)]">
                <RotateCcw className="h-3.5 w-3.5" />
                Save & Restart
              </Button>
            </div>
          </Card>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Saved Profiles */}
          <section className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold tracking-tight flex items-center gap-2">
                <Server className="h-5 w-5 text-primary" />
                Saved Profiles
              </h2>
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 hover:bg-primary/10 gap-1 h-8">
                <Plus className="h-3.5 w-3.5" />
                New Profile
              </Button>
            </div>
            <Card className="border-border/50 bg-card/30 overflow-hidden backdrop-blur-sm shadow-sm">
              <Table>
                <TableHeader className="bg-secondary/30">
                  <TableRow className="border-b border-border/50 hover:bg-transparent">
                    <TableHead className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Profile</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Model ID</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Auth Method</TableHead>
                    <TableHead className="text-right text-xs uppercase tracking-wider font-semibold text-muted-foreground px-4">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-b border-border/30 hover:bg-secondary/20 transition-colors">
                    <TableCell className="py-3">
                      <div className="font-medium text-sm">OpenRouter Haiku</div>
                      <div className="text-[11px] text-muted-foreground/80 mt-0.5">openrouter</div>
                    </TableCell>
                    <TableCell><span className="font-mono text-[11px] text-amber-100/90 bg-secondary/50 border border-border/50 px-2 py-1 rounded">anthropic/claude-3-haiku</span></TableCell>
                    <TableCell><Badge variant="outline" className="text-[10px] font-mono border-border/50 bg-background/50">API Key</Badge></TableCell>
                    <TableCell className="text-right px-4">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ opacity: 1 }}>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-primary hover:bg-primary/10"><Play className="h-3.5 w-3.5" /></Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground"><MoreVertical className="h-3.5 w-3.5" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="border-b border-border/30 hover:bg-secondary/20 transition-colors">
                    <TableCell className="py-3">
                      <div className="font-medium text-sm">Codex Local</div>
                      <div className="text-[11px] text-muted-foreground/80 mt-0.5">openai-codex</div>
                    </TableCell>
                    <TableCell><span className="font-mono text-[11px] text-blue-100/90 bg-secondary/50 border border-border/50 px-2 py-1 rounded">gpt-4o-mini-2024-07-18</span></TableCell>
                    <TableCell><Badge variant="outline" className="text-[10px] font-mono border-border/50 bg-background/50">Codex OAuth</Badge></TableCell>
                    <TableCell className="text-right px-4">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ opacity: 1 }}>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-primary hover:bg-primary/10"><Play className="h-3.5 w-3.5" /></Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground"><MoreVertical className="h-3.5 w-3.5" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="border-none hover:bg-secondary/20 transition-colors">
                    <TableCell className="py-3">
                      <div className="font-medium text-sm">Local Qwen</div>
                      <div className="text-[11px] text-muted-foreground/80 mt-0.5">custom</div>
                    </TableCell>
                    <TableCell><span className="font-mono text-[11px] text-green-100/90 bg-secondary/50 border border-border/50 px-2 py-1 rounded">qwen2.5-coder-32b-instruct</span></TableCell>
                    <TableCell><Badge variant="outline" className="text-[10px] font-mono border-border/50 bg-background/50">API Key</Badge></TableCell>
                    <TableCell className="text-right px-4">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ opacity: 1 }}>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-primary hover:bg-primary/10"><Play className="h-3.5 w-3.5" /></Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground"><MoreVertical className="h-3.5 w-3.5" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
          </section>

          {/* Usage Stats */}
          <section className="lg:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold tracking-tight flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Usage <span className="text-sm font-normal text-muted-foreground">(24h)</span>
              </h2>
            </div>
            <Card className="border-border/50 bg-card/30 p-5 space-y-6 backdrop-blur-sm shadow-sm">
              
              <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                <div>
                  <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-1">Total Req</div>
                  <div className="text-2xl font-mono">12,842</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-1">Success</div>
                  <div className="text-2xl font-mono text-primary flex items-baseline gap-1">
                    99.2<span className="text-sm text-primary/70">%</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-1">Avg Latency</div>
                  <div className="text-xl font-mono flex items-baseline gap-1">
                    842<span className="text-sm text-muted-foreground">ms</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-1">Tokens I/O</div>
                  <div className="text-xl font-mono">4.2<span className="text-sm text-muted-foreground">M</span> <span className="text-muted-foreground/30 font-sans font-light">/</span> 1.1<span className="text-sm text-muted-foreground">M</span></div>
                </div>
              </div>

              <Separator className="bg-border/50" />

              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Traffic Vol</span>
                  <span className="font-mono text-[10px] text-muted-foreground bg-secondary/50 px-1.5 py-0.5 rounded">per hour</span>
                </div>
                <div className="h-20 flex items-end gap-[2px] w-full mt-2 pt-2 border-b border-border/30">
                  {[20, 35, 40, 25, 10, 15, 30, 50, 70, 85, 60, 45, 55, 40, 30, 20, 15, 25, 40, 60, 75, 90, 80, 50].map((val, i) => (
                    <TooltipProvider key={i}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div 
                            className="bg-primary/30 hover:bg-primary transition-colors flex-1 rounded-t-[1px] relative group cursor-crosshair" 
                            style={{ height: `${val}%` }}
                          >
                            <div className="absolute -top-1 left-0 w-full h-[1px] bg-primary opacity-0 group-hover:opacity-100 shadow-[0_0_5px_rgba(0,229,255,1)]"></div>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="bg-popover border-border/50 text-xs font-mono py-1 px-2">
                          {Math.floor(val * 4.2)} req
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ))}
                </div>
                <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
                  <span>-24h</span>
                  <span>Now</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Provider Split</div>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-sm group">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_5px_rgba(96,165,250,0.5)]"></span>
                      <span className="group-hover:text-primary transition-colors">openrouter</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-blue-400 w-[65%]"></div>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground w-10 text-right">8,420</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm group">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_5px_rgba(251,191,36,0.5)]"></span>
                      <span className="group-hover:text-primary transition-colors">anthropic</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-amber-400 w-[24%]"></div>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground w-10 text-right">3,115</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm group">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_5px_rgba(59,130,246,0.5)]"></span>
                      <span className="group-hover:text-primary transition-colors">google</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 w-[10%]"></div>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground w-10 text-right">1,307</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </section>
        </div>
      </main>
    </div>
  );
}
