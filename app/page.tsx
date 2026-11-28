"use client";

import { FormEvent, useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [size, setSize] = useState("1024x1024");
  const [quality, setQuality] = useState("medium");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generate(event: FormEvent) {
    event.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError("");
    setImageUrl("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, size, quality }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Image generation failed");
      setImageUrl(data.imageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <nav>
        <div className="brand"><span>✦</span> imagin<span>ai</span></div>
        <a className="github" href="https://github.com/Ed1tman/AI" target="_blank">GitHub ↗</a>
      </nav>

      <section className="workspace">
        <aside className="panel">
          <p className="eyebrow">IMAGE STUDIO</p>
          <h1>Turn ideas into<br /><em>visuals.</em></h1>

          <form onSubmit={generate}>
            <label htmlFor="prompt">Describe your image</label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="A glass greenhouse floating above the clouds..."
              rows={5}
            />

            <div className="controls">
              <div>
                <label htmlFor="size">Aspect ratio</label>
                <select id="size" value={size} onChange={(event) => setSize(event.target.value)}>
                  <option value="1024x1024">Square · 1:1</option>
                  <option value="1536x1024">Landscape · 3:2</option>
                  <option value="1024x1536">Portrait · 2:3</option>
                </select>
              </div>
              <div>
                <label htmlFor="quality">Quality</label>
                <select id="quality" value={quality} onChange={(event) => setQuality(event.target.value)}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <button type="submit" disabled={loading || !prompt.trim()}>
              {loading ? <><span className="spinner" /> Creating...</> : <><span>✦</span> Generate image</>}
            </button>
          </form>
        </aside>

        <section className="canvas">
          {imageUrl ? (
            <>
              <img src={imageUrl} alt={prompt} />
              <a className="download" href={imageUrl} download="generated-image.png">↓ Download</a>
            </>
          ) : (
            <div className={`empty ${loading ? "loading" : ""}`}>
              {loading ? (
                <><div className="orb"><span>✦</span></div><p>Imagining your scene</p></>
              ) : (
                <><div className="placeholder"><span>✦</span></div><p>Your creation will appear here</p></>
              )}
            </div>
          )}
          {error && <div className="error">{error}</div>}
        </section>
      </section>
    </main>
  );
}
