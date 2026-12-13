import { ImageResponse } from "next/og";

export const alt = "SohamLabs — AI/ML Engineering Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#06080F",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(56, 189, 248, 0.16), transparent 50%), radial-gradient(circle at 20% 80%, rgba(129, 140, 248, 0.12), transparent 45%)",
          padding: "64px",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "24px",
            color: "#38BDF8",
            letterSpacing: "0.08em",
          }}
        >
          <span>SOHAMLABS // OBSIDIAN NEURAL LAB</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#F8FAFC",
            }}
          >
            Soham Akre — AI/ML Engineer
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#94A3B8",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            SentinelAI • VisionGuard AI • NeuralSearch • PredictIQ
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "20px",
            color: "#64748B",
          }}
        >
          <span>Python</span>
          <span>•</span>
          <span>PyTorch</span>
          <span>•</span>
          <span>XGBoost</span>
          <span>•</span>
          <span>Scikit-learn</span>
          <span>•</span>
          <span>FastAPI</span>
          <span>•</span>
          <span>React</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
