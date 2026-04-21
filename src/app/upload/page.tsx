"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import {
  UploadCloud,
  FileSpreadsheet,
  X,
  CheckCircle2,
  Shield,
  Lock,
  Clock,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { formatFileSize, formatDate, formatNumber } from "@/lib/format";
import { uploadsData } from "@/data/mock-data";
import type { UploadStatus } from "@/types";

interface StagedFile {
  file: File;
  status: "uploading" | "ready" | "error";
}

const statusDisplay: Record<UploadStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "text-zinc-500 bg-zinc-100" },
  processing: { label: "Processing", className: "text-kixzo-orange-700 bg-kixzo-orange-50" },
  completed: { label: "Completed", className: "text-kixzo-green-700 bg-kixzo-green-50" },
  error: { label: "Error", className: "text-red-700 bg-red-50" },
};

export default function UploadPage() {
  const [stagedFiles, setStagedFiles] = useState<StagedFile[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles = acceptedFiles.map((file) => ({
      file,
      status: "uploading" as const,
    }));
    setStagedFiles((prev) => [...prev, ...newFiles]);

    setTimeout(() => {
      setStagedFiles((prev) =>
        prev.map((f) =>
          newFiles.some((nf) => nf.file === f.file)
            ? { ...f, status: "ready" as const }
            : f
        )
      );
    }, 1200);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
      "application/vnd.ms-excel": [".xls"],
    },
  });

  const removeFile = (index: number) => {
    setStagedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const readyCount = stagedFiles.filter((f) => f.status === "ready").length;

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-kixzo-blue-700">
          <div className="h-2 w-2 rounded-full bg-kixzo-blue-500" />
          Current State
        </div>
        <PageHeader
          title="Data Intake"
          description="Upload your district's financial records to establish a baseline for optimization"
        />
      </div>

      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-14 transition-all ${
          isDragActive
            ? "border-kixzo-blue-400 bg-kixzo-blue-50"
            : "border-zinc-300 bg-white hover:border-kixzo-blue-300 hover:bg-kixzo-blue-50/30"
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-kixzo-blue-50">
          <UploadCloud
            className={`h-6 w-6 ${isDragActive ? "text-kixzo-blue-600" : "text-kixzo-blue-400"}`}
          />
        </div>
        <p className="mt-4 text-sm font-medium text-zinc-700">
          {isDragActive ? "Drop files here..." : "Drag & drop financial data files"}
        </p>
        <p className="mt-1 text-xs text-zinc-400">
          CSV, XLS, and XLSX files up to 50MB
        </p>
        <Button variant="secondary" size="sm" className="mt-4">
          Browse Files
        </Button>
      </div>

      {stagedFiles.length > 0 && (
        <Card>
          <CardContent className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Staged for Analysis
            </p>
            {stagedFiles.map((f, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-lg border border-zinc-100 bg-zinc-50 px-4 py-3"
              >
                <FileSpreadsheet className="h-5 w-5 shrink-0 text-kixzo-blue-500" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-zinc-900">{f.file.name}</p>
                  <p className="text-xs text-zinc-400">{formatFileSize(f.file.size)}</p>
                </div>
                {f.status === "uploading" && (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-kixzo-blue-200 border-t-kixzo-blue-600" />
                )}
                {f.status === "ready" && (
                  <CheckCircle2 className="h-4 w-4 text-kixzo-green-500" />
                )}
                <button
                  onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                  className="rounded p-1 text-zinc-300 hover:bg-zinc-100 hover:text-zinc-500"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            <Button size="lg" className="w-full" disabled={readyCount === 0}>
              Run Kixzo Analysis on {readyCount} {readyCount === 1 ? "file" : "files"}
            </Button>
          </CardContent>
        </Card>
      )}

      {uploadsData.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-zinc-900">Processed Files</h2>
          <Card>
            <div className="overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-100 text-left">
                    <th className="px-6 py-3 text-xs font-medium text-zinc-400">File</th>
                    <th className="px-6 py-3 text-xs font-medium text-zinc-400">Rows</th>
                    <th className="px-6 py-3 text-xs font-medium text-zinc-400">Size</th>
                    <th className="px-6 py-3 text-xs font-medium text-zinc-400">Status</th>
                    <th className="px-6 py-3 text-xs font-medium text-zinc-400">Uploaded</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  {uploadsData.map((upload) => {
                    const status = statusDisplay[upload.status];
                    return (
                      <tr key={upload.id} className="hover:bg-zinc-50">
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-2.5">
                            <FileSpreadsheet className="h-4 w-4 text-kixzo-blue-500" />
                            <span className="font-medium text-zinc-900">{upload.filename}</span>
                          </div>
                        </td>
                        <td className="px-6 py-3 tabular-nums text-zinc-600">{formatNumber(upload.rowCount)}</td>
                        <td className="px-6 py-3 text-zinc-500">{formatFileSize(upload.fileSize)}</td>
                        <td className="px-6 py-3">
                          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${status.className}`}>
                            {upload.status === "processing" && <Clock className="mr-1 h-3 w-3 animate-spin" />}
                            {status.label}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-zinc-400">{formatDate(upload.createdAt)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            icon: Shield,
            title: "Data Privacy",
            description: "Your financial data is encrypted in transit and at rest. District data is never shared or used for training.",
          },
          {
            icon: Lock,
            title: "SOC 2 Compliant",
            description: "Enterprise-grade security controls for sensitive financial information.",
          },
          {
            icon: FileSpreadsheet,
            title: "Supported Formats",
            description: "CSV, XLS, XLSX from any accounting system — QuickBooks, Munis, Sage, and more.",
          },
        ].map((item) => (
          <div key={item.title} className="flex gap-3 rounded-lg border border-zinc-100 bg-white p-4">
            <item.icon className="h-5 w-5 shrink-0 text-zinc-400" />
            <div>
              <p className="text-sm font-medium text-zinc-900">{item.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
