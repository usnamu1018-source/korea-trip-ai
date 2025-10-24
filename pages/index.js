import { useState } from "react";

export default function Home() {
  const [region, setRegion] = useState("");
  const [keyword, setKeyword] = useState("맛집");
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const regions = ["서울", "부산", "대구", "광주", "전주", "제주", "강릉", "인천", "울산", "대전", "세종", "경기", "강원", "충북", "충남", "전북", "전남", "경북", "경남"];
  const keywords = ["맛집", "자연", "친구", "역사", "데이트", "가족"];

  const pickRandomRegion = () => {
    const random = regions[Math.floor(Math.random() * regions.length)];
    setRegion(random);
  };

  const generatePlan = async () => {
    setLoading(true);
    setPlan(null);
    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ region, keyword }),
      });

      const data = await res.text();

      try {
        const parsed = JSON.parse(data);
        setPlan(parsed.result || parsed);
      } catch {
        setPlan(data);
      }
    } catch (e) {
      alert("에러: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Pretendard', sans-serif",
        padding: "20px",
        color: "#222",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "780px",
          background: "rgba(255, 255, 255, 0.85)",
          borderRadius: "24px",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
          padding: "40px",
          backdropFilter: "blur(10px)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <h1
          style={{
            fontSize: "2.4rem",
            fontWeight: "800",
            color: "#1f2937",
            marginBottom: "25px",
            textShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          🗺️ 대한민국 랜덤 여행 일정 생성기
        </h1>

        <button
          onClick={pickRandomRegion}
          style={{
            background: "#6366f1",
            border: "none",
            padding: "12px 24px",
            borderRadius: "12px",
            color: "white",
            fontWeight: "600",
            cursor: "pointer",
            fontSize: "1rem",
            marginBottom: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
          }}
        >
          🎲 랜덤 지역 선택
        </button>

        <p style={{ marginBottom: "10px", fontSize: "1.1rem" }}>
          선택된 지역:{" "}
          <span style={{ color: "#4f46e5", fontWeight: "700" }}>
            {region || "없음"}
          </span>
        </p>

        <label style={{ fontWeight: "600" }}>키워드 선택: </label>
        <select
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{
            padding: "10px 16px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            fontWeight: "600",
            background: "#fff",
            color: "#333",
            marginLeft: "8px",
          }}
        >
          {keywords.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>

        <div style={{ marginTop: "25px" }}>
          <button
            onClick={generatePlan}
            disabled={loading || !region}
            style={{
              background: loading ? "#ccc" : "#f97316",
              border: "none",
              padding: "14px 32px",
              borderRadius: "12px",
              color: "#fff",
              fontWeight: "700",
              fontSize: "1.1rem",
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 6px 20px rgba(249,115,22,0.4)",
            }}
          >
            {loading ? "⏳ 생성 중..." : "🚀 AI로 일정 생성"}
          </button>
        </div>

        {/* ✅ 여행 일정 타임라인 */}
        <div style={{ marginTop: "50px", textAlign: "left" }}>
          <h3
            style={{
              fontSize: "1.5rem",
              fontWeight: "700",
              marginBottom: "30px",
              textAlign: "center",
            }}
          >
            ✨ 여행 일정 타임라인
          </h3>

          {plan ? (
            Array.isArray(plan) ? (
              <div
                style={{
                  position: "relative",
                  marginLeft: "20px",
                  paddingLeft: "30px",
                  borderLeft: "3px solid #6366f1",
                }}
              >
                {plan.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      position: "relative",
                      marginBottom: "30px",
                      padding: "16px 20px",
                      background: "rgba(255,255,255,0.7)",
                      borderRadius: "14px",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        "rgba(255,255,255,0.9)";
                      e.currentTarget.style.transform = "scale(1.03)";
                      e.currentTarget.style.boxShadow =
                        "0 6px 15px rgba(0,0,0,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        "rgba(255,255,255,0.7)";
                      e.currentTarget.style.transform = "scale(1)";
                      e.currentTarget.style.boxShadow =
                        "0 4px 10px rgba(0,0,0,0.1)";
                    }}
                  >
                    {/* ✅ 타임라인 점 */}
                    <div
                      style={{
                        position: "absolute",
                        left: "-37px",
                        top: "20px",
                        width: "16px",
                        height: "16px",
                        background: "#6366f1",
                        borderRadius: "50%",
                        boxShadow: "0 0 10px rgba(99,102,241,0.5)",
                      }}
                    ></div>

                    {/* ✅ 이모지 추가 부분 */}
                    <div
                      style={{
                        fontSize: "1.8rem",
                        marginBottom: "8px",
                        textAlign: "center",
                      }}
                    >
                      {item.emoji || "📍"}
                    </div>

                    <p
                      style={{
                        fontSize: "1.1rem",
                        fontWeight: "700",
                        color: "#1e3a8a",
                        marginBottom: "4px",
                        textAlign: "center",
                      }}
                    >
                      ⏰ {item.time}
                    </p>
                    <p
                      style={{
                        fontSize: "1.15rem",
                        color: "#374151",
                        lineHeight: "1.5",
                        textAlign: "center",
                      }}
                    >
                      {item.activity}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <pre
                style={{
                  background: "#f3f4f6",
                  padding: "12px",
                  borderRadius: "10px",
                  color: "#333",
                  textAlign: "left",
                }}
              >
                {plan}
              </pre>
            )
          ) : (
            <p style={{ textAlign: "center", color: "#555" }}>
              아직 일정이 없습니다.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
