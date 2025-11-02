"use client";

import type { FC } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Bot, Code, Loader, Moon, Sun, User, Zap } from "lucide-react";
import { Logo } from "./icons";
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import remarkGfm from 'remark-gfm';
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

interface AiChatProps {
  messages: Message[];
  handleAnalyze: () => void;
  handleSuggest: () => void;
  handleLearn: () => void;
  isLoading: boolean;
  output: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const QuickPromptButton: FC<React.ComponentProps<typeof Button> & { icon: React.ReactNode }> = ({ children, icon, ...props }) => (
  <Button variant="outline" className="justify-start h-auto py-3" {...props}>
    <div className="flex items-center gap-3">
      {icon}
      <div className="flex flex-col items-start">
        <span className="font-semibold">{children}</span>
      </div>
    </div>
  </Button>
);

const ThemeToggle = () => {
  const { setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("ocean")}>
          Ocean
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("synthwave")}>
          Synthwave
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("gray")}>
          Gray
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export const AiChat: FC<AiChatProps> = ({
  messages,
  handleAnalyze,
  handleSuggest,
  handleLearn,
  isLoading,
  output,
  activeTab,
  onTabChange,
}) => {
  return (
    <Card className="flex flex-col h-full border-0 md:border rounded-none md:rounded-lg">
      <CardHeader className="flex flex-row items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          <Logo className="h-8 w-8 text-primary" />
          <CardTitle className="text-lg font-headline">CodeSutra</CardTitle>
        </div>
        <ThemeToggle />
      </CardHeader>
      <CardContent className="flex-grow p-0 flex flex-col">
        <Tabs value={activeTab} onValueChange={onTabChange} className="flex-grow flex flex-col">
          <TabsList className="m-2">
            <TabsTrigger value="chat">Chat</TabsTrigger>
            <TabsTrigger value="output">Output</TabsTrigger>
          </TabsList>
          <TabsContent value="chat" className="flex-grow mt-0">
            <ScrollArea className="flex-grow h-[calc(100vh-350px)]">
              <div className="p-4 space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex items-start gap-4",
                      message.role === "user" && "justify-end"
                    )}
                  >
                    {message.role === "assistant" && (
                      <Avatar className="h-8 w-8 border">
                        <AvatarFallback>
                          <Bot className="h-5 w-5" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={cn(
                        "max-w-prose rounded-lg px-4 py-3 text-sm prose prose-sm dark:prose-invert prose-p:my-2 prose-headings:my-3 prose-pre:bg-card prose-pre:p-0",
                        message.role === "assistant"
                          ? "bg-secondary text-secondary-foreground"
                          : "bg-primary text-primary-foreground"
                      )}
                    >
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          code({node, inline, className, children, ...props}) {
                            const match = /language-(\w+)/.exec(className || '')
                            return !inline && match ? (
                              <SyntaxHighlighter
                                style={vscDarkPlus}
                                language={match[1]}
                                PreTag="div"
                                {...props}
                              >
                                {String(children).replace(/\n$/, '')}
                              </SyntaxHighlighter>
                            ) : (
                              <code className={className} {...props}>
                                {children}
                              </code>
                            )
                          }
                        }}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>

                    {message.role === "user" && (
                      <Avatar className="h-8 w-8 border">
                        <AvatarFallback>
                          <User className="h-5 w-5" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-start gap-4">
                    <Avatar className="h-8 w-8 border">
                      <AvatarFallback>
                        <Bot className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="max-w-md rounded-lg px-4 py-3 text-sm bg-secondary flex items-center">
                        <Loader className="h-5 w-5 animate-spin"/>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>
          <TabsContent value="output" className="flex-grow mt-0">
            <ScrollArea className="flex-grow h-[calc(100vh-350px)]">
              <pre className="p-4 text-sm font-code whitespace-pre-wrap">
                {output.join('\n')}
              </pre>
            </ScrollArea>
          </TabsContent>
        </Tabs>
        <div className="p-4 border-t bg-background/50 backdrop-blur-sm rounded-b-lg">
          <div className="grid grid-cols-1 gap-2">
              <QuickPromptButton onClick={handleAnalyze} disabled={isLoading} icon={<Zap className="h-5 w-5 text-accent" />}>
              Analyze for bugs
            </QuickPromptButton>
            <QuickPromptButton onClick={handleSuggest} disabled={isLoading} icon={<Code className="h-5 w-5 text-accent" />}>
              Suggest improvements
            </QuickPromptButton>
              <QuickPromptButton onClick={handleLearn} disabled={isLoading} icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="m4 13.5 3-3-3-3"/></svg>}>
              Create learning path
            </QuickPromptButton>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
