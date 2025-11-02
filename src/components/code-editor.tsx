
"use client";

import type { FC } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { FilePlus, FolderOpen, Save, Play } from "lucide-react";

interface CodeEditorProps {
  code: string;
  onCodeChange: (code: string) => void;
  language: string;
  onLanguageChange: (language: string) => void;
  fontSize: string;
  onFontSizeChange: (size: string) => void;
  isLoading: boolean;
  onNewFile: () => void;
  onOpenFile: () => void;
  onSaveFile: () => void;
  onRun: () => void;
}

const LANGUAGES = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "typescript", label: "TypeScript" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "java", label: "Java" },
  { value: "csharp", label: "C#" },
];

const FONT_SIZES = [
    { value: "12px", label: "12px" },
    { value: "14px", label: "14px" },
    { value: "16px", label: "16px" },
    { value: "18px", label: "18px" },
    { value: "20px", label: "20px" },
];

export const CodeEditor: FC<CodeEditorProps> = ({
  code,
  onCodeChange,
  language,
  onLanguageChange,
  fontSize,
  onFontSizeChange,
  isLoading,
  onNewFile,
  onOpenFile,
  onSaveFile,
  onRun,
}) => {
  return (
    <Card className="flex flex-col h-full border-0 md:border rounded-none md:rounded-lg">
      <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2 p-4 border-b">
         <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <SidebarTrigger />
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" onClick={onNewFile} disabled={isLoading} aria-label="New File">
                <FilePlus className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={onOpenFile} disabled={isLoading} aria-label="Open File">
                <FolderOpen className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={onSaveFile} disabled={isLoading} aria-label="Save File">
                <Save className="h-5 w-5" />
              </Button>
            </div>
        </div>
        <div className="flex w-full md:w-auto items-center justify-end gap-2">
            <Button onClick={onRun} disabled={isLoading} size="sm">
              <Play className="h-4 w-4 mr-2" />
              {language === 'javascript' ? 'Run' : 'Run / Predict'}
            </Button>
            <Select
              value={fontSize}
              onValueChange={onFontSizeChange}
              disabled={isLoading}
            >
              <SelectTrigger
                id="font-size-select"
                className="w-auto h-9"
                aria-label="Select font size"
              >
                <SelectValue placeholder="Font size" />
              </SelectTrigger>
              <SelectContent>
                {FONT_SIZES.map((size) => (
                  <SelectItem key={size.value} value={size.value}>
                    {size.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex items-center gap-2">
              <Label htmlFor="language-select" className="text-sm font-medium sr-only md:not-sr-only">
                Language
              </Label>
              <Select
                value={language}
                onValueChange={onLanguageChange}
                disabled={isLoading}
              >
                <SelectTrigger
                  id="language-select"
                  className="w-auto md:w-[130px] h-9"
                  aria-label="Select language"
                >
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
        </div>
      </CardHeader>
      <CardContent className="p-0 flex-grow">
        <Textarea
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          placeholder="Write your code here..."
          className="w-full h-full resize-none border-0 rounded-none font-code !ring-0 focus-visible:!ring-0"
          style={{ fontSize: fontSize }}
          disabled={isLoading}
          aria-label="Code Editor"
        />
      </CardContent>
    </Card>
  );
};
