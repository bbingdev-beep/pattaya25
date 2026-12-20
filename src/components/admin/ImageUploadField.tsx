"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, CheckCircle2 } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

async function compressToWebP(
  file: File,
  maxWidth = 1400,
  quality = 0.82
): Promise<{ blob: Blob; ext: string; mime: string }> {
  const bitmap = await createImageBitmap(file);
  const scale = bitmap.width > maxWidth ? maxWidth / bitmap.width : 1;
  const targetWidth = Math.round(bitmap.width * scale);
  const targetHeight = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    return { blob: file, ext: "jpg", mime: file.type || "image/jpeg" };
  }

  ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
  bitmap.close();

  const webpBlob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", quality)
  );

  if (webpBlob && webpBlob.size > 0) {
    return { blob: webpBlob, ext: "webp", mime: "image/webp" };
  }

  const jpegBlob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.85)
  );
  return {
    blob: jpegBlob ?? file,
    ext: "jpg",
    mime: "image/jpeg",
  };
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ImageUploadField({
  label,
  folder,
  value,
  onChange,
  required = false,
}: {
  label: string;
  folder: "venues" | "articles";
  value: string;
  onChange: (url: string) => void;
  required?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setErrorMsg("이미지 파일만 업로드할 수 있습니다.");
      return;
    }

    setUploading(true);
    setErrorMsg(null);
    setStatusNote(null);

    try {
      const originalSize = file.size;
      const { blob, ext, mime } = await compressToWebP(file);
      const uniqueName = `${folder}/${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}.${ext}`;

      const supabase = getSupabaseBrowserClient();
      const { error: uploadError } = await supabase.storage
        .from("media")
        .upload(uniqueName, blob, {
          contentType: mime,
          cacheControl: "31536000",
          upsert: true,
        });

      if (uploadError) {
        setErrorMsg(`업로드 실패: ${uploadError.message}`);
        setUploading(false);
        return;
      }

      const { data } = supabase.storage.from("media").getPublicUrl(uniqueName);
      onChange(data.publicUrl);
      setStatusNote(
        `자동 최적화 완료: ${formatBytes(originalSize)} → ${formatBytes(blob.size)} (${ext.toUpperCase()})`
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "이미지 처리 중 오류가 발생했습니다."
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-zinc-700">
          {label} {required ? "*" : ""}
        </label>
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#d94e34] bg-[#fdf2f0] px-2.5 py-1 text-xs font-semibold text-[#c03e26] transition hover:bg-[#fae2dd] disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              압축·업로드 중...
            </>
          ) : (
            <>
              <ImagePlus className="h-3.5 w-3.5" />
              이미지 파일 업로드 (자동 WebP)
            </>
          )}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
          }}
        />
      </div>

      {/* Preview + URL Input */}
      <div className="flex items-center gap-3">
        {value && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt="Preview"
            className="h-14 w-20 shrink-0 rounded-lg border border-zinc-200 object-cover"
          />
        )}
        <input
          type="url"
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="직접 파일 업로드 또는 이미지 URL 붙여넣기"
          className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm outline-none focus:border-zinc-900 focus:bg-white"
        />
      </div>

      {statusNote && (
        <p className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {statusNote}
        </p>
      )}
      {errorMsg && (
        <p className="text-xs font-medium text-red-600">{errorMsg}</p>
      )}
    </div>
  );
}
