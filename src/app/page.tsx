
"use client";

import { useState, useRef } from "react";
import { CodeEditor } from "@/components/code-editor";
import { AiChat, type Message } from "@/components/ai-chat";
import {
  analyzeCode,
  suggestImprovements,
  createLearningPath,
  predictOutput,
} from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Bot, Code, History, Zap, Play } from "lucide-react";
import { saveAs } from "file-saver";

const defaultCode = ``;

const defaultMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content:
      "Welcome to CodeSutra! Paste your code on the left, then use the prompts below to get started.",
  },
];

type HistoryItem = {
  id: string;
  code: string;
  language: string;
  messages: Message[];
  summary: string;
  timestamp: Date;
};

const languageExtensions: { [key: string]: string } = {
    javascript: ".js",
    python: ".py",
    typescript: ".ts",
    html: ".html",
    css: ".css",
    java: ".java",
    csharp: ".cs",
};


export default function Home() {
  const [code, setCode] = useState<string>(defaultCode);
  const [language, setLanguage] = useState<string>("javascript");
  const [fontSize, setFontSize] = useState<string>("14px");
  const [messages, setMessages] = useState<Message[]>(defaultMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeHistoryId, setActiveHistoryId] = useState<string | null>(null);
  const [fileName, setFileName] = useState("untitled.js");
  const [output, setOutput] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("chat");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleRunCode = async () => {
    setOutput([]);
    setActiveTab("output");

    if (language === 'javascript') {
      setIsLoading(true);
      const capturedOutput: string[] = [];
      const originalConsoleLog = console.log;
      console.log = (...args: any[]) => {
        capturedOutput.push(
          args.map(arg => {
            try {
              if (typeof arg === 'object' && arg !== null) {
                return JSON.stringify(arg, null, 2);
              }
              return String(arg);
            } catch {
              return 'Unserializable object';
            }
          }).join(' ')
        );
      };

      try {
        // eslint-disable-next-line no-new-func
        new Function(code)();
        setOutput(capturedOutput.length > 0 ? capturedOutput : ['Code executed successfully. No output was logged to the console.']);
      } catch (e: any) {
        setOutput([`Error: ${e.message}`]);
      } finally {
        console.log = originalConsoleLog;
        setIsLoading(false);
      }
    } else {
      // Use AI to predict output for other languages
      setIsLoading(true);
      try {
        const response = await predictOutput(code, language);
        if ('error' in response) {
          setOutput([`Error: ${response.error}`]);
        } else {
          setOutput([response.result]);
        }
      } catch (e: any) {
        setOutput([`Error predicting output: ${e.message}`]);
      } finally {
        setIsLoading(false);
      }
    }
  };


  const handleAction = async (
    actionFn: (
      code: string,
      lang: string
    ) => Promise<{ result: string } | { error: string }>,
    actionName: string
  ) => {
    setIsLoading(true);
    setActiveTab("chat");
    const loadingMessageId = crypto.randomUUID();
    const userMessageContent = `*${actionName}...*`;
    setMessages((prev) => [
      ...prev,
      {
        id: loadingMessageId,
        role: "user",
        content: userMessageContent,
      },
    ]);

    try {
      const response = await actionFn(code, language);
      
      const newMessages = messages.filter(m => m.id !== loadingMessageId);

      if ("error" in response) {
        setMessages(newMessages); // remove loading message
        toast({
          variant: "destructive",
          title: "An error occurred",
          description: response.error,
        });
      } else {
        const finalUserMessage: Message = {
            id: crypto.randomUUID(),
            role: 'user',
            content: `*${actionName}*`,
        };
        const assistantMessage: Message = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: response.result,
        };
        
        const updatedMessages = [...newMessages, finalUserMessage, assistantMessage];
        setMessages(updatedMessages);

        const newHistoryItem: HistoryItem = {
          id: crypto.randomUUID(),
          code,
          language,
          messages: updatedMessages,
          summary: actionName,
          timestamp: new Date(),
        };

        setHistory(prev => [newHistoryItem, ...prev]);
        setActiveHistoryId(newHistoryItem.id);
      }
    } catch (error) {
       setMessages(messages.filter(m => m.id !== loadingMessageId));
      toast({
        variant: "destructive",
        title: "An unexpected error occurred",
        description: "Please check the console for more details.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleHistoryClick = (item: HistoryItem) => {
    setCode(item.code);
    setLanguage(item.language);
    setMessages(item.messages);
    setActiveHistoryId(item.id);
  };

  const handleAnalyze = () => handleAction(analyzeCode, "Analyze for bugs");
  const handleSuggest = () =>
    handleAction(suggestImprovements, "Suggest improvements");
  const handleLearn = () =>
    handleAction(createLearningPath, "Create learning path");
    
  const handleNewFile = () => {
    setCode("");
    setFileName("untitled.txt");
    setMessages(defaultMessages);
    setActiveHistoryId(null);
  };

  const handleOpenFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setCode(content);
        setFileName(file.name);
      };
      reader.readAsText(file);
    }
    // Reset file input to allow opening the same file again
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const handleSaveFile = () => {
    const extension = languageExtensions[language] || ".txt";
    const name = fileName.includes('.') ? fileName.split('.').slice(0, -1).join('.') : fileName;
    const newFileName = `${name}${extension}`;
    
    const blob = new Blob([code], { type: "text/plain;charset=utf-t" });
    saveAs(blob, newFileName);
    setFileName(newFileName);
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
           <div className="flex items-center gap-2">
             <History className="h-5 w-5 text-primary" />
             <h2 className="text-lg font-semibold">History</h2>
           </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {history.map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  isActive={activeHistoryId === item.id}
                  onClick={() => handleHistoryClick(item)}
                  className="h-auto py-2"
                >
                  <div className="flex flex-col items-start text-left">
                    <span className="font-semibold text-sm">{item.summary}</span>
                    <span className="text-xs text-muted-foreground">
                      {item.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <main className="flex h-svh flex-col md:flex-row gap-0 md:gap-4 md:p-4 bg-background">
          <div className="w-full md:w-3/5 h-1/2 md:h-full relative">
            <div className="absolute top-2 left-2 z-10 md:hidden">
              <SidebarTrigger />
            </div>
            <CodeEditor
              code={code}
              onCodeChange={setCode}
              language={language}
              onLanguageChange={setLanguage}
              fontSize={fontSize}
              onFontSizeChange={setFontSize}
              isLoading={isLoading}
              onNewFile={handleNewFile}
              onOpenFile={handleOpenFileClick}
              onSaveFile={handleSaveFile}
              onRun={handleRunCode}
            />
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
          <div className="w-full md:w-2/5 h-1/2 md:h-full">
            <AiChat
              messages={messages}
              handleAnalyze={handleAnalyze}
              handleSuggest={handleSuggest}
              handleLearn={handleLearn}
              isLoading={isLoading}
              output={output}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
