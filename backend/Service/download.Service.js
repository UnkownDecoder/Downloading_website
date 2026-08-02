import fs from "fs";
import path from "path";
import os from "os";
import { pipeline } from "stream/promises";
import { execFile, execSync } from "child_process";
import { promisify } from "util";
import youtubeDl from "../utils/ytDlp.js";

const execFileAsync = promisify(execFile);

const MIME_TYPES = {
  mp4: "video/mp4",
  webm: "video/webm",
  mkv: "video/x-matroska",
  m4a: "audio/mp4",
  mp3: "audio/mpeg",
  opus: "audio/opus",
  ogg: "audio/ogg",
};

/** Resolve ffmpeg so yt-dlp can merge on Windows even if PATH is messy */
const resolveFfmpeg = () => {
  try {
    if (process.platform === "win32") {
      const out = execSync("where ffmpeg", { encoding: "utf8" }).trim();
      return out
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean)[0];
    }
    return execSync("which ffmpeg", { encoding: "utf8" }).trim();
  } catch {
    const candidates = [
      "C:\\ffmpeg\\bin\\ffmpeg.exe",
      path.join(
        process.env.LOCALAPPDATA || "",
        "Microsoft",
        "WinGet",
        "Links",
        "ffmpeg.exe"
      ),
    ];
    for (const c of candidates) {
      if (c && fs.existsSync(c)) return c;
    }
    return undefined;
  }
};

const FFMPEG_PATH = resolveFfmpeg();
console.log("[zenx] ffmpeg at:", FFMPEG_PATH || "NOT FOUND");

const sanitizeFilename = (title = "ZenX_Media") =>
  String(title)
    .replace(/[\x00-\x1F\x7F]/g, "")
    .replace(/[\/\\?%*:|"<>]/g, "")
    .replace(/\s+/g, "_")
    .slice(0, 100) || "ZenX_Media";

const buildDownloadOptions = (formatId, outputPath) => {
  const isAudio = String(formatId).trim() === "mp3";

  const options = {
    noWarnings: true,
    noCheckCertificates: true,
    output: outputPath,
  };

  if (FFMPEG_PATH) {
    options.ffmpegLocation = FFMPEG_PATH;
  }

  if (isAudio) {
    options.extractAudio = true;
    options.audioFormat = "mp3";
    options.audioQuality = 0;
    return { isAudio: true, needsMerge: false, options };
  }

  const id = String(formatId).trim();
  const videoId = id.includes("+") ? id.split("+")[0].trim() : id;

  // Prefer AAC/m4a audio so Windows players get sound
  options.format = [
    `${videoId}+bestaudio[ext=m4a]`,
    `${videoId}+bestaudio[acodec*=mp4a]`,
    `${videoId}+bestaudio`,
    id,
  ].join("/");

  options.mergeOutputFormat = "mp4";

  return { isAudio: false, needsMerge: true, options };
};

const setResponseHeaders = (res, { isAudio, title, ext, contentLength }) => {
  const safeTitle = sanitizeFilename(title);
  const safeExt = (ext || (isAudio ? "mp3" : "mp4"))
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 8) || (isAudio ? "mp3" : "mp4");

  const contentType =
    MIME_TYPES[safeExt] || (isAudio ? "audio/mpeg" : "video/mp4");

  res.setHeader("Content-Type", contentType);
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${safeTitle}.${safeExt}"`
  );
  res.setHeader("Cache-Control", "no-store");

  if (contentLength && Number.isFinite(contentLength)) {
    res.setHeader("Content-Length", contentLength);
  }
};

const cleanupProcess = (subprocess) => {
  if (subprocess && !subprocess.killed) {
    try {
      subprocess.kill("SIGKILL");
    } catch (_) {}
  }
};

const safeRm = async (targetPath) => {
  if (!targetPath) return;
  try {
    await fs.promises.rm(targetPath, { recursive: true, force: true });
  } catch (_) {}
};

const probeBin = () => {
  if (FFMPEG_PATH) {
    return FFMPEG_PATH.replace(/ffmpeg\.exe$/i, "ffprobe.exe");
  }
  return "ffprobe";
};

const hasAudioStream = async (filePath) => {
  try {
    const { stdout } = await execFileAsync(probeBin(), [
      "-v",
      "error",
      "-select_streams",
      "a",
      "-show_entries",
      "stream=codec_name",
      "-of",
      "csv=p=0",
      filePath,
    ]);
    return Boolean(stdout && stdout.trim());
  } catch {
    return false;
  }
};

const ensureAacAudio = async (inputPath, outputPath) => {
  const audioOk = await hasAudioStream(inputPath);
  if (!audioOk) {
    throw new Error(
      "Downloaded file has no audio stream. Format selection failed (video-only)."
    );
  }

  const bin = FFMPEG_PATH || "ffmpeg";
  await execFileAsync(bin, [
    "-y",
    "-i",
    inputPath,
    "-c:v",
    "copy",
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    "-movflags",
    "+faststart",
    outputPath,
  ]);
};

/** MP3 — pure stdout */
const streamToStdout = (url, options, res, sendErrorOnce, cleanupOnAbort) => {
  return new Promise((resolve) => {
    const subprocess = youtubeDl.exec(url, options);

    if (!subprocess?.stdout) {
      sendErrorOnce(
        500,
        "yt-dlp process did not return a readable stream (check ytDlp.js)"
      );
      return resolve();
    }

    cleanupOnAbort(subprocess);
    subprocess.stdout.pipe(res);

    subprocess.stdout.on("error", (err) => {
      console.error("stdout stream error:", err);
      sendErrorOnce(500, "Stream error while sending file");
      cleanupProcess(subprocess);
      resolve();
    });

    subprocess.stderr.on("data", (data) => {
      console.error("[yt-dlp]", data.toString());
    });

    subprocess.on("error", (err) => {
      console.error("yt-dlp process error:", err);
      sendErrorOnce(500, err.message || "yt-dlp failed to start");
      cleanupProcess(subprocess);
      resolve();
    });

    subprocess.on("close", (code) => {
      if (code !== 0) {
        if (!res.headersSent) {
          sendErrorOnce(
            500,
            `Download failed, yt-dlp exited with code ${code}`
          );
        } else {
          res.destroy();
        }
      }
      resolve();
    });
  });
};

/**
 * Video: yt-dlp → temp → (manual merge if needed) → AAC fix → stream
 */
const streamViaTempFile = async (
  url,
  options,
  res,
  sendErrorOnce,
  headerMeta,
  cleanupOnAbort
) => {
  const jobId = `zenx-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const tmpDir = path.join(os.tmpdir(), jobId);

  await fs.promises.mkdir(tmpDir, { recursive: true });

  options.output = path.join(tmpDir, "media.%(ext)s");

  let stderrBuf = "";
  const subprocess = youtubeDl.exec(url, options);
  cleanupOnAbort(subprocess, tmpDir);

  subprocess.stderr.on("data", (data) => {
    const text = data.toString();
    stderrBuf += text;
    console.error("[yt-dlp]", text);
  });

  await new Promise((resolve, reject) => {
    subprocess.on("error", reject);
    subprocess.on("close", (code) => {
      if (code !== 0) {
        reject(
          new Error(
            `yt-dlp exited with code ${code}${
              stderrBuf ? `: ${stderrBuf.slice(-500)}` : ""
            }`
          )
        );
      } else {
        resolve();
      }
    });
  });

  const files = await fs.promises.readdir(tmpDir);
  console.log("[zenx] temp files:", files);

  const isIntermediate = (f) => /\.f\d+\./i.test(f);

  const candidates = files.filter((f) => {
    try {
      const st = fs.statSync(path.join(tmpDir, f));
      return (
        st.isFile() &&
        st.size > 0 &&
        !f.endsWith(".part") &&
        !f.endsWith(".ytdl") &&
        !f.endsWith(".temp")
      );
    } catch {
      return false;
    }
  });

  // Prefer merged file (media.mp4), not intermediate (media.f136.mp4)
  let mediaFile = candidates.find((f) => !isIntermediate(f));

  // Merge failed → only intermediates → manual ffmpeg join
  if (!mediaFile) {
    const videoPart = candidates.find((f) =>
      /\.f\d+\.(mp4|webm|mkv)$/i.test(f)
    );
    const audioPart = candidates.find(
      (f) =>
        f !== videoPart && /\.f\d+\.(m4a|mp4|webm|opus|ogg)$/i.test(f)
    );

    console.log("[zenx] merge missing, manual join", {
      videoPart,
      audioPart,
    });

    if (videoPart && audioPart && FFMPEG_PATH) {
      const merged = path.join(tmpDir, "media.mp4");
      await execFileAsync(FFMPEG_PATH, [
        "-y",
        "-i",
        path.join(tmpDir, videoPart),
        "-i",
        path.join(tmpDir, audioPart),
        "-c:v",
        "copy",
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        "-movflags",
        "+faststart",
        "-shortest",
        merged,
      ]);
      mediaFile = "media.mp4";
    } else if (videoPart && !audioPart) {
      throw new Error(
        `yt-dlp downloaded video only (${videoPart}), no audio file. ffmpeg=${
          FFMPEG_PATH || "missing"
        }`
      );
    }
  }

  if (!mediaFile) {
    throw new Error(
      `No usable media file. temp files: [${files.join(", ")}], ffmpeg=${
        FFMPEG_PATH || "missing"
      }`
    );
  }

  const rawPath = path.join(tmpDir, mediaFile);
  const fixedPath = path.join(tmpDir, "final.mp4");

  console.log(
    "[zenx] using file:",
    rawPath,
    "size:",
    fs.statSync(rawPath).size
  );
  console.log(
    "[zenx] has audio before ffmpeg?",
    await hasAudioStream(rawPath)
  );

  await ensureAacAudio(rawPath, fixedPath);

  const stat = await fs.promises.stat(fixedPath);
  if (stat.size === 0) {
    throw new Error("Final file is empty after ffmpeg");
  }

  setResponseHeaders(res, {
    ...headerMeta,
    ext: "mp4",
    contentLength: stat.size,
  });

  const readStream = fs.createReadStream(fixedPath);
  try {
    await pipeline(readStream, res);
  } finally {
    await safeRm(tmpDir);
  }
};

export const downloadFile = async (url, formatId, res, meta = {}) => {
  let subprocess = null;
  let tmpTarget = null;
  let responseHandled = false;

  const sendErrorOnce = (status, message) => {
    if (!responseHandled && !res.headersSent) {
      responseHandled = true;
      res.status(status).json({ success: false, message });
    }
  };

  const cleanupOnAbort = (proc, targetPath) => {
    subprocess = proc;
    if (targetPath) tmpTarget = targetPath;
    res.on("close", () => {
      if (!res.writableEnded) {
        console.log("Client disconnected, cleaning up");
        cleanupProcess(subprocess);
        safeRm(tmpTarget);
      }
    });
  };

  try {
    console.log("[zenx] download request formatId=", JSON.stringify(formatId));

    if (!FFMPEG_PATH) {
      console.warn(
        "[zenx] WARNING: ffmpeg not found — video+audio merge will fail"
      );
    }

    const { isAudio, options } = buildDownloadOptions(formatId, "-");

    const headerMeta = {
      isAudio,
      title: meta.title,
      ext: isAudio ? "mp3" : "mp4",
    };

    if (isAudio) {
      setResponseHeaders(res, headerMeta);
      await streamToStdout(url, options, res, sendErrorOnce, cleanupOnAbort);
      responseHandled = true;
    } else {
      await streamViaTempFile(
        url,
        options,
        res,
        sendErrorOnce,
        headerMeta,
        cleanupOnAbort
      );
      responseHandled = true;
    }
  } catch (error) {
    console.error(error);
    cleanupProcess(subprocess);
    await safeRm(tmpTarget);
    sendErrorOnce(500, error.message || "download failed");
  }
};